import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { createClient } from '@supabase/supabase-js';
import { corsHeaders } from '@/lib/apiAuth';
import { bugReportHtml, bugReportText, BugReportData } from '@/lib/emails/bugReportNotification';
import {
  isCoachAnswerReport,
  coachAnswerReportIdentity,
  coachAnswerReportEmail,
  coachReportDescription,
  isOverDailyLimit,
  COACH_REPORT_PAGE_PATH,
} from '@/lib/coachAnswerReport';

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

// Handle CORS preflight
export async function OPTIONS(request: Request) {
  const origin = request.headers.get('origin');
  return new NextResponse(null, { status: 204, headers: corsHeaders(origin) });
}

// Service-role client — used to INSERT and to bypass RLS for rate-limit check
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const NOTIFY_EMAIL = process.env.SUPPORT_ADMIN_EMAIL ?? 'tai@trophycast.app';

function parseScreenshotDataUrl(input: unknown) {
  if (typeof input !== 'string' || !input.trim()) {
    return { attachmentContent: null, extension: null, included: false };
  }

  const trimmed = input.trim();
  const match = trimmed.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (!match) {
    return { attachmentContent: null, extension: null, included: false, error: 'Screenshot must be a valid image data URL.' };
  }

  if (trimmed.length > 3_500_000) {
    return { attachmentContent: null, extension: null, included: false, error: 'Screenshot is too large to email. Please choose a smaller image.' };
  }

  const mimeType = match[1];
  const extension = mimeType === 'image/png' ? 'png' : 'jpg';
  return {
    attachmentContent: match[2],
    extension,
    included: true,
  };
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  const cors = corsHeaders(origin);

  try {
    // ── 1. Auth — verify JWT from Authorization header ───────────────────────
    const authHeader = request.headers.get('authorization') ?? '';
    const token = authHeader.replace(/^Bearer\s+/i, '').trim();

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: cors });
    }

    const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(token);

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: cors });
    }

    // ── 2. Parse + validate body ─────────────────────────────────────────────
    const body = await request.json();
    const { description, buildTime, deviceInfo, pagePath, screenshotDataUrl } = body;
    // Coach answer reports (2027-01-01) carry no name, email or club: the
    // account comes from the token only. Everything else is a normal bug report.
    const coachReport = isCoachAnswerReport(body);
    const coachIdentity = coachReport ? coachAnswerReportIdentity(user.id) : null;
    const memberName: string = coachIdentity ? coachIdentity.memberName : body.memberName;
    const memberEmail: string = coachIdentity ? coachIdentity.memberEmail : body.memberEmail;
    const clubId: string | undefined = coachIdentity ? coachIdentity.clubId : body.clubId;

    if (!description || typeof description !== 'string' || description.trim().length < 10) {
      return NextResponse.json(
        { error: 'Description must be at least 10 characters.' },
        { status: 400, headers: cors }
      );
    }

    if (!coachReport && (!memberEmail || !memberName)) {
      return NextResponse.json({ error: 'Missing member info.' }, { status: 400, headers: cors });
    }

    // Coach answer reports never carry a picture: anything sent is ignored.
    const screenshot = coachReport
      ? { attachmentContent: null, extension: null, included: false as const, error: undefined }
      : parseScreenshotDataUrl(screenshotDataUrl);
    if (screenshot.error) {
      return NextResponse.json({ error: screenshot.error }, { status: 400, headers: cors });
    }

    // ── 3. Rate limit — 1 report per user per 60 seconds ────────────────────
    const since = new Date(Date.now() - 60_000).toISOString();
    const { count } = await supabaseAdmin
      .from('bug_reports')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .gte('created_at', since);

    if ((count ?? 0) > 0) {
      return NextResponse.json(
        { error: 'Please wait 60 seconds before submitting another report.' },
        { status: 429, headers: cors }
      );
    }

    const effectiveClubId = clubId || 'DBM';

    // ── 4. Insert to Supabase (persist first — if email fails, report is safe) ─
    const { data: inserted, error: insertError } = await supabaseAdmin
      .from('bug_reports')
      .insert({
        user_id: user.id,
        club_id: effectiveClubId,
        member_name: memberName,
        member_email: memberEmail,
        description: coachReport ? coachReportDescription(description) : description.trim(),
        build_time: buildTime ?? null,
        device_info: deviceInfo ?? null,
        page_path: coachReport ? COACH_REPORT_PAGE_PATH : pagePath ?? null,
      })
      .select('id, created_at')
      .single();

    if (insertError || !inserted) {
      console.error('[bug-report] Insert error:', insertError);
      return NextResponse.json({ error: 'Failed to save report.' }, { status: 500, headers: cors });
    }

    const reportId: string = inserted.id;

    // ── 4b. Coach answer reports: at most 10 a day per account (race-safe) ──
    if (coachReport) {
      const dayAgo = new Date(Date.now() - 24 * 60 * 60_000).toISOString();
      const { data: todays, error: countError } = await supabaseAdmin
        .from('bug_reports')
        .select('id, created_at')
        .eq('user_id', user.id)
        .eq('page_path', COACH_REPORT_PAGE_PATH)
        .gte('created_at', dayAgo);
      // Fail closed: if we can't count, we don't keep it.
      if (countError || !todays || isOverDailyLimit(inserted as { id: string; created_at: string }, todays)) {
        await supabaseAdmin.from('bug_reports').delete().eq('id', reportId);
        return NextResponse.json(
          { error: 'You have sent the most reports for today. Please try again tomorrow.' },
          { status: 429, headers: cors },
        );
      }
    }
    const submittedAt = new Date().toLocaleString('en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'America/New_York',
    });

    // ── 5. Send email via Resend (non-blocking on failure) ───────────────────
    let emailSent = false;
    let emailError: string | null = null;

    if (resend) {
      const emailData: BugReportData = {
        memberName,
        memberEmail,
        description: description.trim(),
        buildTime,
        deviceInfo,
        pagePath,
        submittedAt,
        clubId: effectiveClubId,
        reportId,
        screenshotIncluded: screenshot.included,
      };

      // Coach answer reports: the email holds NO answer text and no account,
      // only "a report came in, open the admin page" (2027-01-01).
      const coachEmail = coachReport ? coachAnswerReportEmail(reportId) : null;
      const { data: emailResult, error: resendError } = await resend.emails.send(
        coachEmail
          ? {
              from: 'Trophy Cast <cast@trophycast.app>',
              to: NOTIFY_EMAIL,
              subject: coachEmail.subject,
              html: coachEmail.html,
              text: coachEmail.text,
            }
          : {
              from: 'Trophy Cast <cast@trophycast.app>',
              to: NOTIFY_EMAIL,
              replyTo: memberEmail,
              subject: `🐛 Bug Report from ${memberName}`,
              html: bugReportHtml(emailData),
              text: bugReportText(emailData),
              attachments: screenshot.attachmentContent
                ? [{ filename: `bug-report-${reportId}.${screenshot.extension}`, content: screenshot.attachmentContent }]
                : undefined,
            }
      );

      if (resendError) {
        emailError = resendError.message ?? JSON.stringify(resendError);
        console.error('[bug-report] Resend error (report still saved):', resendError);
      } else {
        emailSent = true;
        console.log('[bug-report] Email sent, id:', emailResult?.id);
      }
    } else {
      emailError = 'RESEND_API_KEY not configured';
      console.warn('[bug-report] RESEND_API_KEY not set — email skipped. Report ID:', reportId);
    }

    return NextResponse.json({ success: true, reportId, emailSent, emailError }, { headers: cors });
  } catch (err) {
    console.error('[bug-report] Unexpected error:', err);
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500, headers: cors });
  }
}
