import { Container } from "./Container";
import { CTAButton } from "./CTAButton";
import { siteContent } from "@/lib/content";

interface FeaturePageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  waitlistHref?: string;
}

export function FeaturePageHero({ eyebrow, title, description, waitlistHref = "#waitlist" }: FeaturePageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-midnight bg-heroMesh py-10 sm:py-14">
      <Container>
        <div className="mx-auto max-w-3xl space-y-5 text-center">
          <p className="font-heading text-sm font-bold uppercase tracking-[0.3em] text-trophyGold">
            {eyebrow}
          </p>
          <h1 className="font-heading text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
            {title}
          </h1>
          <p className="text-sm leading-relaxed text-copyMuted sm:text-base">
            {description}
          </p>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <CTAButton
              href={waitlistHref}
              label={siteContent.waitlist.primaryCta}
              variant="primary"
              className="w-full max-w-[220px] sm:w-auto sm:max-w-none"
            />
            <CTAButton href="/" label="← Back to home" variant="ghost" className="w-auto" />
          </div>
        </div>
      </Container>
    </section>
  );
}
