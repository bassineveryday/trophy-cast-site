import Link from "next/link";
import { SignUpButton } from "@/components/SignUpButton";
import { siteContent } from "@/lib/content";

/** The "get started" block at the bottom of each page. */
export function SignUpCta({ src }: { src: string }) {
  const s = siteContent.signUp;
  return (
    <div className="space-y-4 text-center">
      <SignUpButton src={src} />
      <p className="mx-auto max-w-xl text-sm text-copyMuted">{s.note}</p>
      <p className="text-xs text-copyMuted">
        <Link href={s.questionsHref} className="underline decoration-trophyGold/40 hover:text-copyLight">
          {s.questions}
        </Link>
      </p>
    </div>
  );
}
