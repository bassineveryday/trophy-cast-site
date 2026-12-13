import Link from "next/link";
import { WaitlistForm } from "@/components/WaitlistForm";
import { siteContent } from "@/lib/content";

/**
 * The "get started" block at the bottom of each page. The app is not open to
 * the public yet (Tai, 2026-12-13), so this is the waitlist form.
 */
export function SignUpCta() {
  const s = siteContent.signUp;
  return (
    <div className="space-y-4 text-center">
      <WaitlistForm waitlist={siteContent.waitlist} message={siteContent.finalCta.message} />
      <p className="mx-auto max-w-xl text-sm text-copyMuted">{s.note}</p>
      <p className="text-xs text-copyMuted">
        <Link href={s.questionsHref} className="underline decoration-trophyGold/40 hover:text-copyLight">
          {s.questions}
        </Link>
      </p>
    </div>
  );
}
