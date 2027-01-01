// Check the Coach report limits. Run: npx esbuild lib/coachAnswerReport.ts --format=esm --outfile=/tmp/coachlib.mjs && node scripts/check-coach-report-limits.mjs /tmp/coachlib.mjs
const { isOverDailyLimit, coachReportDescription, COACH_REPORT_PREFIX } = await import(process.argv[2] || '/tmp/coachlib.mjs');
const mk = (i, t) => ({ id: 'id' + String(i).padStart(2, '0'), created_at: t });
let ok = true; const check = (c, m) => { if (!c) { ok = false; console.log('FAIL', m); } };
const nine = Array.from({ length: 9 }, (_, i) => mk(i, '2027-01-01T01:00:0' + i + 'Z'));
const a = mk(50, '2027-01-01T02:00:00Z'), b = mk(51, '2027-01-01T02:00:00Z'); // same moment
const all = [...nine, a, b];
check(!isOverDailyLimit(a, all), '10th report (a) should stay');
check(isOverDailyLimit(b, all), '11th report (b, same moment) should be refused');
check(!isOverDailyLimit(nine[0], all), 'first stays');
const twenty = Array.from({ length: 20 }, (_, i) => mk(i, '2027-01-01T03:00:00Z'));
check(twenty.filter((r) => !isOverDailyLimit(r, twenty)).length === 10, '20 at once -> exactly 10 stay');
const long = coachReportDescription(COACH_REPORT_PREFIX + ' ' + 'x'.repeat(5000));
check(long.length === 2000, 'cut at 2000, got ' + long.length);
check(coachReportDescription('plain words here').startsWith(COACH_REPORT_PREFIX), 'marker added');
console.log(ok ? 'ALL LIMIT CHECKS PASSED' : 'SOME FAILED');
