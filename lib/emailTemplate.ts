// Shared email template logic — used by both the send and preview API routes.
import { TC_EMAIL_LOGOS } from './brandAssets';
import { copyrightYear } from './copyrightYear';

const MEET_LINK = 'https://meet.google.com/kys-cuub-idb';
const MEET_DIAL = '+1 423-657-0191 · PIN: 272 760 211#';
const MEET_SCHEDULE = 'Every Monday · 7:00–8:00 PM Mountain Time';
const EMAIL_LOGO_URL = TC_EMAIL_LOGOS.emailHeader;

/**
 * Renders the club + TC co-branded header block.
 * When clubLogoUrl is provided the club logo appears first (larger),
 * followed by a subtle divider, then the TC logo and "Trophy Cast" wordmark.
 * When clubLogoUrl is null/undefined only the TC header is rendered.
 */

/** Sanitize a URL for use in HTML attribute context. Only http/https allowed. */
function sanitizeUrl(url: string | undefined | null): string | null {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!/^https?:\/\//i.test(trimmed)) return null;
  return trimmed;
}

function buildEmailHeader(opts: {
  clubLogoUrl?: string | null;
  clubDisplayName?: string;
  subtitle?: string;
}): string {
  const { clubLogoUrl, clubDisplayName, subtitle = 'Weekly Community Update' } = opts;
  const safeClubLogoUrl = sanitizeUrl(clubLogoUrl);

  if (!safeClubLogoUrl) {
    return `
      <img src="${EMAIL_LOGO_URL}" alt="TC" width="120" height="120" style="display:block;margin:0 auto 8px;border:0;outline:none;text-decoration:none;font-size:0;line-height:0;">
      <h1 style="color:#C9A646;font-size:26px;font-weight:700;margin:8px 0 4px;font-family:Georgia,serif;">Trophy Cast</h1>
      <p style="color:#8FA6BE;font-size:14px;margin:0;">${escapeHtml(subtitle)}</p>`;
  }

  const clubAlt = clubDisplayName ? escapeHtml(clubDisplayName) : 'Club';
  return `
      <img src="${safeClubLogoUrl}" alt="${clubAlt}" width="96" height="96" style="display:block;margin:0 auto 6px;border:0;outline:none;text-decoration:none;font-size:0;line-height:0;">
      <p style="color:#8FA6BE;font-size:15px;font-weight:700;margin:0 0 12px;font-family:Georgia,serif;">${escapeHtml(clubDisplayName ?? '')}</p>
      <p style="color:#546674;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;margin:0 0 10px;">presented by</p>
      <img src="${EMAIL_LOGO_URL}" alt="Trophy Cast" width="120" height="120" style="display:block;margin:0 auto 4px;border:0;outline:none;text-decoration:none;font-size:0;line-height:0;">
      <p style="color:#C9A646;font-size:13px;font-weight:700;margin:0 0 4px;font-family:Georgia,serif;">Trophy Cast</p>
      <p style="color:#8FA6BE;font-size:13px;margin:0;">${escapeHtml(subtitle)}</p>`;
}

export const DEEP_DIVE_DESCRIPTIONS: Record<string, string> = {
  'Dock Talk': "Team chat built for bass clubs — channels for tournaments, announcements, and your crew. Know what's happening at the lake before you get there.",
  'Voice Catch Logging': 'Log your catches hands-free with your voice. Describe the fish, it gets logged automatically. No more typing with wet hands.',
  'TC Coach': 'Get smart feedback on your catches and fishing patterns. Your personal TC Coach learns your tendencies and helps you find more fish.',
  'Tournament Dashboard': 'Everything a tournament director needs — draw pairings, track weights, calculate payouts, and post results in real time.',
  'AOY Standings': 'Live Angler of the Year standings that update automatically after every tournament. No manual spreadsheets needed.',
  'Trophy Room': 'Your personal fishing trophy case — best fish, season highlights, and stats that tell the story of your season.',
  'Member Directory': 'Find your fellow club members, see their profiles, and connect. The full club roster in your pocket.',
  'Weather & Conditions': 'Integrated weather and lake conditions at the tournament location so you can plan your day before the co-angler draw.',
  'Video Notes': 'Record short video notes about techniques, spots, or catches right within the app. Your personal fishing journal, upgraded.',
  'Board & Officer Tools': 'Agenda builder, meeting notes, treasurer tools, and member management — everything the board needs to run the club smoothly.',
};

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

export function buildEmailHtml(opts: {
  subject: string;
  bullets: string[];
  deepDive: string;
  deepDiveNote?: string;
  meetingFocus?: string;
  /** Absolute URL for the sending club's logo — shown above the TC logo */
  clubLogoUrl?: string | null;
  /** Display name for the sending club, e.g. "Denver BassMasters" */
  clubDisplayName?: string;
}): string {
  const { subject, bullets, deepDive, deepDiveNote, meetingFocus, clubLogoUrl, clubDisplayName } = opts;
  const desc =
    deepDiveNote?.trim() ||
    DEEP_DIVE_DESCRIPTIONS[deepDive] ||
    `This week we're spotlighting ${deepDive}.`;

  const bulletHtml = bullets
    .map((b) => `<li style="margin-bottom:8px;color:#EAF1F8;">${escapeHtml(b)}</li>`)
    .join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#0B1A2F;font-family:Arial,Helvetica,sans-serif;">
  <div style="max-width:600px;margin:0 auto;padding:32px 20px;">

    <!-- Header -->
    <div style="text-align:center;padding:32px 0 24px;">
      ${buildEmailHeader({ clubLogoUrl, clubDisplayName, subtitle: 'Weekly Community Update' })}
    </div>

    <!-- What's New -->
    <div style="background:#10233C;border-radius:12px;padding:24px;margin-bottom:20px;">
      <h2 style="color:#1EBCC8;font-size:18px;font-weight:700;margin:0 0 16px;font-family:Georgia,serif;">🎣 What&apos;s New</h2>
      <ul style="margin:0;padding:0 0 0 20px;">
        ${bulletHtml}
      </ul>
    </div>

    <!-- Deep Dive -->
    <div style="background:#152B47;border-radius:12px;padding:24px;margin-bottom:20px;">
      <h2 style="color:#C9A646;font-size:18px;font-weight:700;margin:0 0 12px;font-family:Georgia,serif;">🔍 Deep Dive: ${escapeHtml(deepDive)}</h2>
      <p style="color:#8FA6BE;font-size:15px;line-height:1.6;margin:0;">${escapeHtml(desc)}</p>
    </div>

    <!-- Monday Meeting -->
    <div style="background:#2E6E3D;border-radius:12px;padding:28px;text-align:center;margin-bottom:20px;">
      <h2 style="color:#ffffff;font-size:20px;font-weight:700;margin:0 0 8px;font-family:Georgia,serif;">📅 Monday Night Community Call</h2>
      <p style="color:rgba(255,255,255,0.9);font-size:15px;margin:0 0 12px;">${MEET_SCHEDULE}</p>
      ${meetingFocus ? `<p style="color:#ffffff;font-size:16px;font-weight:600;margin:0 0 20px;background:rgba(0,0,0,0.2);border-radius:8px;padding:10px 16px;">This week: ${escapeHtml(meetingFocus)}</p>` : ''}
      <a href="${MEET_LINK}"
         style="display:inline-block;background:#ffffff;color:#2E6E3D;padding:12px 32px;border-radius:8px;text-decoration:none;font-weight:700;font-size:16px;">
        Join on Google Meet
      </a>
      <p style="color:rgba(255,255,255,0.75);font-size:13px;margin:16px 0 0;">Dial-in: ${escapeHtml(MEET_DIAL)}</p>
    </div>

    <!-- Footer -->
    <div style="text-align:center;padding:24px 0 8px;">
      <p style="color:#546674;font-size:13px;margin:0;">© ${copyrightYear()} Trophy Cast, Inc. &middot; <a href="https://trophycast.app" style="color:#546674;text-decoration:none;">trophycast.app</a></p>
      <p style="color:#546674;font-size:12px;margin:8px 0 0;">
        <a href="mailto:cast@trophycast.app?subject=Unsubscribe" style="color:#546674;text-decoration:underline;">Unsubscribe from these emails</a>
      </p>
    </div>

  </div>
</body>
</html>`;
}

export interface PromoEmailStep {
  title: string;
  body: string;
}

export function buildPromoEmailHtml(opts: {
  subject: string;
  eyebrow: string;
  title: string;
  intro: string;
  steps: PromoEmailStep[];
  primaryCtaLabel: string;
  primaryCtaUrl: string;
  secondaryCtaLabel?: string;
  secondaryCtaUrl?: string;
  footerNote?: string;
  clubLogoUrl?: string | null;
  clubDisplayName?: string;
}): string {
  const {
    subject,
    eyebrow,
    title,
    intro,
    steps,
    primaryCtaLabel,
    primaryCtaUrl,
    secondaryCtaLabel,
    secondaryCtaUrl,
    footerNote,
    clubLogoUrl,
    clubDisplayName,
  } = opts;

  const stepCards = steps
    .map(
      (step, index) => `
        <tr>
          <td style="padding:0 0 12px;">
            <div style="background:#152B47;border:1px solid rgba(30,188,200,0.14);border-radius:12px;padding:16px 18px;">
              <p style="margin:0 0 8px;color:#1EBCC8;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">Step ${index + 1}</p>
              <p style="margin:0 0 6px;color:#EAF1F8;font-size:17px;font-weight:700;font-family:Georgia,serif;">${escapeHtml(step.title)}</p>
              <p style="margin:0;color:#8FA6BE;font-size:14px;line-height:1.6;">${escapeHtml(step.body)}</p>
            </div>
          </td>
        </tr>`
    )
    .join('');

  const secondaryCta =
    secondaryCtaLabel && secondaryCtaUrl
      ? `<a href="${escapeHtml(secondaryCtaUrl)}" style="display:inline-block;margin-top:12px;color:#1EBCC8;font-size:14px;font-weight:700;text-decoration:underline;">${escapeHtml(secondaryCtaLabel)}</a>`
      : '';

  const noteBlock = footerNote?.trim()
    ? `
      <div style="background:#2E6E3D;border-radius:12px;padding:18px 20px;margin-bottom:20px;">
        <p style="margin:0;color:#ffffff;font-size:14px;line-height:1.6;">${escapeHtml(footerNote)}</p>
      </div>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#0B1A2F;font-family:Arial,Helvetica,sans-serif;">
  <div style="max-width:600px;margin:0 auto;padding:32px 20px;">

    <div style="text-align:center;padding:32px 0 24px;">
      ${buildEmailHeader({ clubLogoUrl, clubDisplayName, subtitle: 'Catch Rate Registration' })}
    </div>

    <div style="background:#10233C;border-radius:16px;padding:28px 24px;margin-bottom:20px;text-align:center;">
      <p style="margin:0 0 10px;color:#C9A646;font-size:12px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;">${escapeHtml(eyebrow)}</p>
      <h2 style="margin:0 0 12px;color:#EAF1F8;font-size:28px;font-weight:700;line-height:1.2;font-family:Georgia,serif;">${escapeHtml(title)}</h2>
      <p style="margin:0 auto 22px;color:#8FA6BE;font-size:15px;line-height:1.7;max-width:480px;">${escapeHtml(intro)}</p>
      <a href="${escapeHtml(primaryCtaUrl)}" style="display:inline-block;background:#C9A646;color:#0B1A2F;padding:14px 28px;border-radius:10px;text-decoration:none;font-weight:700;font-size:16px;">${escapeHtml(primaryCtaLabel)}</a>
      ${secondaryCta}
    </div>

    <div style="background:#10233C;border-radius:12px;padding:24px;margin-bottom:20px;">
      <h2 style="color:#1EBCC8;font-size:18px;font-weight:700;margin:0 0 16px;font-family:Georgia,serif;">How it works</h2>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
        ${stepCards}
      </table>
    </div>

    ${noteBlock}

    <div style="text-align:center;padding:24px 0 8px;">
      <p style="color:#546674;font-size:13px;margin:0;">© ${copyrightYear()} Trophy Cast, Inc. &middot; <a href="https://trophycast.app" style="color:#546674;text-decoration:none;">trophycast.app</a></p>
      <p style="color:#546674;font-size:12px;margin:8px 0 0;">
        <a href="mailto:cast@trophycast.app?subject=Unsubscribe" style="color:#546674;text-decoration:underline;">Unsubscribe from these emails</a>
      </p>
    </div>

  </div>
</body>
</html>`;
}

/**
 * Builds the HTML body for a survey invitation email.
 * Shared by the survey send API route — extracted here so survey emails
 * get the same club-branding treatment as weekly campaign emails.
 */
export function buildSurveyEmailHtml(opts: {
  title: string;
  description: string;
  surveyUrl: string;
  clubName?: string;
  /** Absolute URL for the sending club's logo */
  clubLogoUrl?: string | null;
  /** Display name for the sending club */
  clubDisplayName?: string;
}): string {
  const { title, description, surveyUrl, clubName, clubLogoUrl, clubDisplayName } = opts;
  const headerSubtitle = clubName ? escapeHtml(clubName) + ' Survey' : 'Denver Bassmasters Survey';
  const feedbackLine = clubName
    ? `Your feedback directly shapes how ${escapeHtml(clubName)} runs. The board reviews every response — and Trophy Cast pulls every response together into one report so nothing gets missed.`
    : `Your feedback directly shapes how Denver Bassmasters runs. The board reviews every response — and Trophy Cast pulls every response together into one report so nothing gets missed.`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:#0B1A2F;font-family:Arial,Helvetica,sans-serif;">
  <div style="max-width:600px;margin:0 auto;padding:32px 20px;">

    <!-- Header -->
    <div style="text-align:center;padding:32px 0 24px;">
      ${buildEmailHeader({ clubLogoUrl, clubDisplayName, subtitle: headerSubtitle })}
      ${!clubLogoUrl ? `<p style="color:#8FA6BE;font-size:14px;margin:4px 0 0;">${headerSubtitle}</p>` : `<p style="color:#8FA6BE;font-size:13px;margin:6px 0 0;">${headerSubtitle}</p>`}
    </div>

    <!-- Survey Invite -->
    <div style="background:#10233C;border-radius:12px;padding:28px;margin-bottom:20px;">
      <h2 style="color:#1EBCC8;font-size:20px;font-weight:700;margin:0 0 12px;font-family:Georgia,serif;">📋 ${escapeHtml(title)}</h2>
      <p style="color:#8FA6BE;font-size:15px;line-height:1.6;margin:0 0 20px;">${escapeHtml(description)}</p>
      <div style="text-align:center;">
        <a href="${escapeHtml(surveyUrl)}" style="display:inline-block;background:#C9A646;color:#0B1A2F;font-size:16px;font-weight:700;padding:14px 32px;border-radius:8px;text-decoration:none;font-family:Arial,Helvetica,sans-serif;">Take the Survey</a>
      </div>
    </div>

    <!-- Why it matters -->
    <div style="background:#152B47;border-radius:12px;padding:24px;margin-bottom:20px;">
      <p style="color:#8FA6BE;font-size:14px;line-height:1.6;margin:0;">${feedbackLine}</p>
    </div>

    <!-- Footer -->
    <div style="text-align:center;padding:24px 0 0;">
      <p style="color:#546674;font-size:12px;margin:0;">&copy; ${copyrightYear()} Trophy Cast &middot; <a href="https://trophycast.app" style="color:#546674;">trophycast.app</a></p>
    </div>
  </div>
</body>
</html>`;
}
