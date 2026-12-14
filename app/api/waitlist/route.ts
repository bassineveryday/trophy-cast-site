import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import { rateLimit, clientKey } from '@/lib/apiAuth';
import {
  WAITLIST_WELCOME_SUBJECT,
  waitlistWelcomeHtml,
  waitlistWelcomeText,
} from '@/lib/emails/waitlistWave';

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

// Welcome email on join. OFF until Tai OKs the words and WAITLIST_WELCOME_EMAIL=1
// is set on Vercel. Only sent to a NEW email (a repeat join gets nothing).
const sendWelcome = process.env.WAITLIST_WELCOME_EMAIL === '1' && !!process.env.RESEND_API_KEY;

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

    // Was this email already on the list? (so a repeat join never re-sends)
    let isNew = false;
    if (sendWelcome) {
      const { count } = await supabase
        .from('waitlist_subscribers')
        .select('id', { count: 'exact', head: true })
        .eq('email', rawEmail);
      isNew = (count ?? 0) === 0;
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

    if (sendWelcome && isNew) {
      try {
        const resend = new Resend(process.env.RESEND_API_KEY);
        await resend.emails.send({
          from: 'Trophy Cast <cast@trophycast.app>',
          to: rawEmail,
          replyTo: 'cast@trophycast.app',
          subject: WAITLIST_WELCOME_SUBJECT,
          html: waitlistWelcomeHtml(),
          text: waitlistWelcomeText(),
        });
      } catch (mailError) {
        // The join already saved; a failed welcome email must not fail the form.
        console.error('[waitlist] welcome email failed:', mailError);
      }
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
