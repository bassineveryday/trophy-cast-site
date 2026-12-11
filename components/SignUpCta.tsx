import Link from "next/link";
import { CTAButton } from "@/components/CTAButton";
import { siteContent } from "@/lib/content";

/**
 * The "get started" block at the bottom of each page. Sign-up is open in the
 * app itself, so this sends people straight to the app's front door instead
 * of a waitlist.
 */
export function SignUpCta() {
  const s = siteContent.signUp;
  return (
    <div className="space-y-4 text-center">
      <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
        <CTAButton href={s.appHref} label={s.primaryCta} variant="primary" />
        <CTAButton href={s.appHref} label={s.signInCta} variant="secondary" />
      </div>
      <p className="mx-auto max-w-xl text-sm text-copyMuted">{s.note}</p>
      <p className="text-xs text-copyMuted">
        <Link href={s.questionsHref} className="underline decoration-trophyGold/40 hover:text-copyLight">
          {s.questions}
        </Link>
      </p>
    </div>
  );
}
