import { DeviceFrame } from "@/components/DeviceFrame";
import { FeaturePageHero } from "@/components/FeaturePageHero";
import { Section } from "@/components/Section";
import { SignUpCta } from "@/components/SignUpCta";
import { siteContent } from "@/lib/content";

export default function ClubsPage() {
  return (
    <>
      <FeaturePageHero
        eyebrow="Your people"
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

      {/* ── Screenshots ──────────────────────────────────────── */}
      <Section variant="surfaceLifted">
        <div className="flex flex-wrap items-start justify-center gap-8">
          <DeviceFrame
            src="/screenshots/clubhouse.png"
            alt="Club home screen on phone"
            type="phone"
            label="Clubhouse on your phone"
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


      {/* ── CTA ──────────────────────────────────────────────── */}
      <Section id="get-started" variant="accent">
        <div className="space-y-6 text-center">
          <p className="font-heading text-sm font-bold uppercase tracking-[0.3em] text-trophyGold">
            Bring your people
          </p>
          <p className="mx-auto max-w-2xl text-sm text-copyMuted">
            Everyone makes their own account and gets their own TC Coach. Then fish together.
          </p>
          <SignUpCta />
        </div>
      </Section>
    </>
  );
}
