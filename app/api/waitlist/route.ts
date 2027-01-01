import { NextResponse } from 'next/server';

/**
 * The waitlist is closed: sign-up is open, and no page has the form any more. The address still took any
 * email sent to it, with no age check, so it now saves nothing and says so. People already on the list stay.
 */
export function POST() {
  return NextResponse.json(
    { error: 'The waitlist is closed. Sign up at trophycast.app/join.' },
    { status: 410 },
  );
}
