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
    subject: 'Coach answer report',
  };
}
