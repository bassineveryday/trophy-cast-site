import { DeviceFrame } from "@/components/DeviceFrame";
import { FeaturePageHero } from "@/components/FeaturePageHero";
import { Section } from "@/components/Section";
import { WaitlistForm } from "@/components/WaitlistForm";
import { siteContent } from "@/lib/content";

export default function ClubsPage() {
  const page = siteContent.clubsPage;
  return (
    <>
      <FeaturePageHero
        eyebrow={page.eyebrow}
        title={siteContent.clubs.title}
        description={siteContent.clubs.lead}
      />

      {/* ── Coach first, better together ─────────────────────── */}
      <Section variant="surface">
        <div className="space-y-5">
          <p className="font-heading text-sm font-bold uppercase tracking-[0.3em] text-trophyGold">
            {page.featuresTitle}
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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

      {/* ── Screenshots ──────────────────────────────────────── */}
      <Section variant="surfaceLifted">
        <div className="flex flex-wrap items-start justify-center gap-8">
          <DeviceFrame
            src="/screenshots/tc-coach.png"
            alt="TC Coach on phone"
            type="phone"
            label="TC Coach on your phone"
            className="w-48"
          />
          <DeviceFrame
            src="/screenshots/ask-dbm.png"
            alt="Ask DBM chat on phone"
            type="phone"
            label="Dock Talk — Ask DBM"
            className="w-48"
          />
        </div>
      </Section>

      {/* ── Tournaments & AOY (supporting) ───────────────────── */}
      <Section variant="surface">
        <div className="mx-auto max-w-3xl space-y-6">
          <div className="space-y-3 text-center">
            <p className="font-heading text-sm font-bold uppercase tracking-[0.3em] text-trophyGold">
              {page.tournamentsTitle}
            </p>
            <p className="text-sm text-copyMuted">{page.tournamentsLead}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {page.partners.map((org) => (
              <div
                key={org.title}
                className="card-hover rounded-2xl border border-trophyGold/10 bg-deepPanel/70 p-4 text-center"
              >
                <p className="mt-2 font-heading text-sm font-bold text-trophyGold">
                  {org.title}
                </p>
                <p className="mt-1 text-xs text-copyMuted">{org.detail}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-copyMuted">{page.joinNote}</p>
        </div>
      </Section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <Section id="waitlist" variant="accent">
        <div className="space-y-6 text-center">
          <p className="font-heading text-sm font-bold uppercase tracking-[0.3em] text-trophyGold">
            {page.ctaTitle}
          </p>
          <p className="mx-auto max-w-2xl text-sm text-copyMuted">{page.ctaText}</p>
          <WaitlistForm waitlist={siteContent.waitlist} message={siteContent.finalCta.message} />
        </div>
      </Section>
    </>
  );
}
