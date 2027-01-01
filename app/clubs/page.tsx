import { FeaturePageHero } from "@/components/FeaturePageHero";
import { Section } from "@/components/Section";
import { SignUpCta } from "@/components/SignUpCta";
import { siteContent } from "@/lib/content";

export const metadata = {
  title: "Fish with your people — Trophy Cast",
  description:
    "No club needed. Fish on your own or with family, and everyone gets their own TC Coach.",
};

export default function ClubsPage() {
  return (
    <>
      <FeaturePageHero
        eyebrow="Your people"
        signUpSrc="site-clubs"
        title={siteContent.clubs.title}
        description={siteContent.clubs.lead}
      />

      {/* ── Club features ────────────────────────────────────── */}
      <Section variant="surface">
        <div className="space-y-5">
          <p className="font-heading text-sm font-bold uppercase tracking-[0.3em] text-trophyGold">
            No club needed — and room for yours
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {siteContent.clubs.items.map((item) => (
              <div
                key={item.title}
                className="card-hover gold-top-bar rounded-2xl border border-trophyGold/10 bg-deepPanel/70 p-4"
              >
                <p className="mt-2 font-heading text-sm font-bold text-trophyGold">
                  {item.title}
                </p>
                <p className="mt-1 text-xs text-copyMuted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <Section id="waitlist" variant="accent">
        <div className="space-y-6 text-center">
          <p className="font-heading text-sm font-bold uppercase tracking-[0.3em] text-trophyGold">
            Bring your people
          </p>
          <p className="mx-auto max-w-2xl text-sm text-copyMuted">
            Everyone 13 and older makes their own account and gets their own TC Coach.
          </p>
          <SignUpCta src="site-clubs" />
        </div>
      </Section>
    </>
  );
}
