import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { rateLimit, clientKey } from '@/lib/apiAuth';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://placeholder.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY ?? 'placeholder',
);

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FISH = new Set(['bass', 'trout', 'walleye', 'ice', 'mixed']);

// fish + src need two new columns on waitlist_subscribers (draft:
// db/migrations/20261214_waitlist_fish_src.sql). The DB change needs Tai's
// yes, so they are only saved once WAITLIST_EXTRA_COLUMNS=1 is set on Vercel
// AFTER that migration is applied. Until then the form works exactly as before.
const saveExtras = process.env.WAITLIST_EXTRA_COLUMNS === '1';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rawEmail = String(body?.email ?? '').trim().toLowerCase();
    const joinAs = body?.joinAs === 'club' ? 'club' : 'waitlist';
    const rawClubName = String(body?.clubName ?? '').trim().slice(0, 200);
    const fish = FISH.has(String(body?.fish)) ? String(body.fish) : null;
    const src = String(body?.src ?? '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40) || null;

    if (!rawEmail) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    if (!emailRegex.test(rawEmail)) {
      return NextResponse.json({ error: 'Please enter a valid email address' }, { status: 400 });
    }

    // Public endpoint — throttle so the subscriber list can't be scripted full.
    if (!rateLimit(clientKey(request, 'waitlist'), 5, 60_000)) {
      return NextResponse.json({ error: 'Too many requests. Try again shortly.' }, { status: 429 });
    }

    const { error } = await supabase
      .from('waitlist_subscribers')
      .upsert(
        {
          email: rawEmail,
          role: joinAs,
          club_name: joinAs === 'club' && rawClubName ? rawClubName : 'Trophy Cast',
          ...(saveExtras ? { fish, src } : {}),
        },
        { onConflict: 'email' },
      );

    if (error) {
      console.error('[waitlist] Supabase upsert failed:', error);
      return NextResponse.json(
        { error: 'Could not save your registration. Please try again.' },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[waitlist] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 },
    );
  }
}
