// Waitlist emails, Tai said yes to "small waves" on 2026-12-14.
// Both are switched OFF. Nothing here sends by itself:
//  - Welcome: sent by /api/waitlist ONLY when WAITLIST_WELCOME_EMAIL=1 on Vercel.
//  - Invite ("it's your turn"): no route sends it. A wave goes out only after
//    Tai taps send on the exact list + words (see db/waitlist_wave_list.sql).
// WORDS-PENDING: Tai has not OK'd these words yet. No "AI" word anywhere.
// Invite goes ONLY to people who joined through the website form (the form says
// 13+ since 12-11; the app sign-up asks age either way). Never the bulk-loaded club rows.
import { TC_EMAIL_LOGOS } from '../brandAssets';

const APP_SIGNUP = 'https://trophy-cast-mvp-v2.vercel.app/?signup=1';
const SITE = 'https://trophycast.app';
const GOLD = '#C9A646';

export const WAITLIST_WELCOME_SUBJECT = "You're on the TC Coach list";
export const WAITLIST_INVITE_SUBJECT = 'Your TC Coach is ready';

/** App sign-up link with a wave tag, e.g. waitlist-w1. Tag: a-z 0-9 - only. */
export function inviteLink(wave: number): string {
  const n = Math.max(1, Math.min(99, Math.floor(wave)));
  return `${APP_SIGNUP}&src=waitlist-w${n}`;
}

function shell(title: string, bodyHtml: string): string {
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><title>${title}</title></head>
<body style="margin:0;padding:0;background:#0a0e1a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#0a0e1a;padding:32px 16px;"><tr><td align="center">
<table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;">
<tr><td align="center" style="padding:0 0 24px 0;">
<img src="${TC_EMAIL_LOGOS.emailHeader}" alt="Trophy Cast" width="72" height="72" style="display:block;margin:0 auto 10px auto;" />
<div style="font-size:12px;color:${GOLD};letter-spacing:2px;text-transform:uppercase;">Where Every Cast Counts.</div>
</td></tr>
<tr><td style="background:#111827;border-radius:16px;padding:32px;border:1px solid #1e2d40;color:#cbd5e1;font-size:16px;line-height:1.6;">
${bodyHtml}
<p style="margin:24px 0 0 0;font-size:14px;color:#94a3b8;">Tai, Trophy Cast</p>
</td></tr>
<tr><td align="center" style="padding:20px 0 0 0;font-size:12px;color:#546674;line-height:1.6;">
You get this because you joined the waitlist at <a href="${SITE}" style="color:${GOLD};text-decoration:none;">trophycast.app</a>. Trophy Cast is for anglers 13 and older.<br/>
<a href="mailto:cast@trophycast.app?subject=Unsubscribe" style="color:#546674;text-decoration:underline;">Unsubscribe</a>
</td></tr>
</table></td></tr></table></body></html>`;
}

export function waitlistWelcomeHtml(): string {
  return shell(
    WAITLIST_WELCOME_SUBJECT,
    `<p style="margin:0 0 16px 0;font-size:20px;font-weight:700;color:#ffffff;">Thanks for getting on the list.</p>
<p style="margin:0 0 8px 0;">Here's what happens next:</p>
<ol style="margin:0 0 16px 20px;padding:0;">
<li>We let anglers in a few at a time.</li>
<li>When it's your turn, you'll get one email from us with your link.</li>
<li>TC Coach asks you 4 quick questions, then builds your first plan for your lake.</li>
</ol>
<p style="margin:0;">Want to move up the list? Just reply and tell us your home lake.</p>`,
  );
}

export function waitlistWelcomeText(): string {
  return `Thanks for getting on the list.

Here's what happens next:
1. We let anglers in a few at a time.
2. When it's your turn, you'll get one email from us with your link.
3. TC Coach asks you 4 quick questions, then builds your first plan for your lake.

Want to move up the list? Just reply and tell us your home lake.

Tai, Trophy Cast
Where Every Cast Counts.

You get this because you joined the waitlist at trophycast.app. Trophy Cast is for anglers 13 and older.
To unsubscribe, reply with "Unsubscribe".
`;
}

export function waitlistInviteHtml(wave: number): string {
  const link = inviteLink(wave);
  return shell(
    WAITLIST_INVITE_SUBJECT,
    `<p style="margin:0 0 16px 0;font-size:20px;font-weight:700;color:#ffffff;">It's your turn.</p>
<p style="margin:0 0 24px 0;">Tap below to make your account.</p>
<p style="margin:0 0 24px 0;text-align:center;"><a href="${link}" style="display:inline-block;background:${GOLD};color:#0a0e1a;font-weight:700;text-decoration:none;padding:14px 28px;border-radius:999px;">Meet TC Coach</a></p>
<p style="margin:0 0 16px 0;">TC Coach asks you 4 quick questions: what you fish for, your lake, the lures you like, and how you like to fish. Then it builds your first plan.</p>
<p style="margin:0;">Log one fish, even from an old photo, and it starts learning how you fish.</p>`,
  );
}

export function waitlistInviteText(wave: number): string {
  return `It's your turn.

Make your account here: ${inviteLink(wave)}

TC Coach asks you 4 quick questions: what you fish for, your lake, the lures you like, and how you like to fish. Then it builds your first plan.

Log one fish, even from an old photo, and it starts learning how you fish.

Tai, Trophy Cast
Where Every Cast Counts.

You get this because you joined the waitlist at trophycast.app. Trophy Cast is for anglers 13 and older.
To unsubscribe, reply with "Unsubscribe".
`;
}
