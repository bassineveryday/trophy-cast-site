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
