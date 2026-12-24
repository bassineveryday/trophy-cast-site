import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Brute-force brake on the password-protected surfaces.
 *
 * WHY THIS EXISTS (2026-09-10). Every `/api/admin/*` route is
 * guarded by a SHARED password, compared constant-time and
 * failing closed — that part was already correct. What was missing was a limit on
 * how many times you may guess it. Measured against production: **12 wrong
 * passwords in a row against `/api/admin/dashboard-stats` returned 401 twelve
 * times and never once blocked.** An attacker could sit there forever.
 *
 * Doing it here rather than in each route is deliberate: there are 19 admin routes
 * today, and a route added tomorrow would silently ship without a brake. Middleware
 * cannot be forgotten.
 *
 * ⚠️ This is per-instance memory, not a shared store. On serverless it blunts a
 * single-source brute force, it does not defeat a distributed one. The password
 * itself is still the real wall — this buys time and makes hammering loud.
 *
 * WHAT COUNTS AS A GUESS (2026-12-24). This used to count POSTs only, but the password
 * also arrives in a PATCH body and in the `x-admin-password` header on GETs
 * (`/api/admin/surveys` and `/api/admin/surveys/[id]/results`), so those guesses were
 * free. Now every method that can carry a body counts, and so does a GET/HEAD that
 * brings the password header. A plain GET (an officer's bearer token) is never counted.
 */

const WINDOW_MS = 60_000; // 1 minute
const MAX_ATTEMPTS = 10; // per IP, per minute, per protected surface

const attempts = new Map<string, number[]>();

function tooManyAttempts(key: string): boolean {
  const now = Date.now();
  const recent = (attempts.get(key) ?? []).filter((t) => now - t < WINDOW_MS);

  if (recent.length >= MAX_ATTEMPTS) {
    attempts.set(key, recent);
    return true;
  }

  recent.push(now);
  attempts.set(key, recent);

  // Keep the map from growing without bound on a long-lived instance.
  if (attempts.size > 5000) attempts.clear();

  return false;
}

function clientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for') ?? '';
  return forwarded.split(',')[0]?.trim() || 'unknown';
}

function carriesPasswordGuess(request: NextRequest): boolean {
  if (request.method === 'OPTIONS') return false;
  if (request.method === 'GET' || request.method === 'HEAD') {
    return request.headers.has('x-admin-password');
  }
  return true;
}

/**
 * One counter per route, not per survey: the id in `/surveys/<id>/results` can be any
 * text and the password is still checked, so a new id each time would mean a new counter.
 */
function surface(pathname: string): string {
  return pathname.replace(/^(\/api\/admin\/surveys\/)[^/]+(\/[^/]+)/, '$1[id]$2');
}

export function middleware(request: NextRequest) {
  if (!carriesPasswordGuess(request)) return NextResponse.next();

  const key = `${surface(request.nextUrl.pathname)}:${clientIp(request)}`;

  if (tooManyAttempts(key)) {
    return NextResponse.json(
      { error: 'Too many attempts. Wait a minute and try again.' },
      {
        status: 429,
        headers: { 'Retry-After': '60' },
      }
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/api/admin/:path*'],
};
