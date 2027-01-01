/**
 * "Report this answer" on TC Coach (Google Play AI-content rule, 2027-01-01).
 *
 * The app posts to /api/bug-report with kind: 'coach_answer' and NO name,
 * email or club, for every age (Sam's read). The account comes only from the
 * sign-in token. Normal bug reports (no kind) are unchanged.
 */
export const COACH_ANSWER_KIND = 'coach_answer';

export function isCoachAnswerReport(body: unknown): boolean {
  return !!body && typeof body === 'object' && (body as { kind?: unknown }).kind === COACH_ANSWER_KIND;
}

/** What gets stored / emailed for a Coach answer report. */
export function coachAnswerReportIdentity(userId: string) {
  return {
    memberName: `Account ${userId}`,
    memberEmail: '', // never stored for these reports
    clubId: 'none', // bug_reports.club_id is NOT NULL; "none" = no club sent
    subject: 'New Coach answer report',
  };
}

/**
 * The team email for a Coach answer report says ONLY that one came in and where
 * to read it (2027-01-01, Sam + coordinator): no answer text, no account, in the
 * email or its subject, so the answer never sits in an inbox or Resend's logs.
 * The answer lives only in bug_reports, read on the admin page.
 */
export const COACH_REPORT_ADMIN_URL = 'https://trophycast.app/admin/bugs';

export function coachAnswerReportEmail(reportId: string) {
  const text = [
    'A new Coach answer report came in.',
    `Open the admin page to read it: ${COACH_REPORT_ADMIN_URL}`,
    `Report ID: ${reportId}`,
  ].join('\n');
  const html = `<!DOCTYPE html><html lang="en"><body style="font-family:Arial,sans-serif;background:#0B1A2F;color:#e2e8f0;padding:24px;">
<p style="font-size:15px;margin:0 0 12px;">A new Coach answer report came in.</p>
<p style="font-size:15px;margin:0 0 12px;"><a href="${COACH_REPORT_ADMIN_URL}" style="color:#C9A646;">Open the admin page to read it</a></p>
<p style="font-size:12px;color:#94a3b8;margin:0;">Report ID: ${reportId.replace(/[^a-zA-Z0-9-]/g, '')}</p>
</body></html>`;
  return { subject: 'New Coach answer report', text, html };
}

/** Limits for Coach answer reports (Sam, 2027-01-01). */
export const COACH_REPORT_MAX_CHARS = 2000;
export const COACH_REPORT_DAILY_LIMIT = 10;
export const COACH_REPORT_PAGE_PATH = 'coach-chat/report-answer';
export const COACH_REPORT_PREFIX = 'COACH ANSWER REPORT:';

/**
 * The text we store: cut at 2,000 characters, and always starting with the
 * app's marker, so the 90-day delete (docs/database/drafts in the app repo)
 * can find exactly these rows and never a normal bug report.
 */
export function coachReportDescription(raw: string): string {
  let d = raw.trim();
  if (!d.startsWith(COACH_REPORT_PREFIX)) d = `${COACH_REPORT_PREFIX} ${d}`;
  return d.length > COACH_REPORT_MAX_CHARS ? d.slice(0, COACH_REPORT_MAX_CHARS - 1) + '\u2026' : d;
}

/**
 * Race-safe daily limit, with no database change: save first, then find this
 * row's place among the account's Coach reports in the last 24 hours, ordered
 * by (created_at, id). Two reports sent at the same moment get different places,
 * so only the first 10 stay; any later one is deleted and refused.
 */
export function isOverDailyLimit(
  mine: { id: string; created_at: string },
  todays: Array<{ id: string; created_at: string }>,
): boolean {
  const before = todays.filter(
    (r) => r.created_at < mine.created_at || (r.created_at === mine.created_at && r.id < mine.id),
  ).length;
  return before >= COACH_REPORT_DAILY_LIMIT;
}
