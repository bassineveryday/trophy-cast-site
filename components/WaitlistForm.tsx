"use client";

import { useEffect, useState } from "react";
import { siteContent } from "@/lib/content";

interface WaitlistFormProps {
  waitlist: {
    email: string;
    subject: string;
    body: string;
    primaryCta: string;
  };
  message?: string;
  /** Smaller layout for the top of a page (no intro line). */
  compact?: boolean;
}

const FISH_VALUES = ["bass", "trout", "walleye", "ice", "mixed"] as const;
type Fish = (typeof FISH_VALUES)[number];

/** Reads ?src=tag from the page link (e.g. a social post or flyer) so we know
 *  which links bring anglers. Only letters, numbers, - and _. */
function readSrcTag(): string | null {
  if (typeof window === "undefined") return null;
  const raw = new URLSearchParams(window.location.search).get("src");
  if (!raw) return null;
  const clean = raw.toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40);
  return clean || null;
}

export function WaitlistForm({ waitlist, message, compact = false }: WaitlistFormProps) {
  const [email, setEmail] = useState("");
  const [fish, setFish] = useState<Fish | null>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const w = siteContent.waitlistForm;

  useEffect(() => {
    setSrc(readSrcTag());
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatus("loading");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, fish, src }),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.error || "Failed to join waitlist");
      }

      setStatus("success");
      setEmail("");
    } catch (error) {
      console.error(error);
      setStatus("idle");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-3xl border border-trophyGold/20 bg-deepPanel/80 p-6 text-left sm:p-8">
        <p className="font-heading text-lg text-trophyGold">{w.successTitle}</p>
        <p className="mt-2 text-sm text-copyLight">{w.successLead}</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-copyMuted">
          {w.successSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="mt-3 text-xs text-copyMuted">{w.successSpam}</p>
      </div>
    );
  }

  const chip =
    "rounded-full border px-3 py-1.5 text-xs font-semibold transition sm:text-sm";

  return (
    <div className={`rounded-3xl border border-white/10 bg-deepPanel/80 text-left ${compact ? "p-5" : "p-6"}`}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {!compact && message && <p className="text-sm text-copyMuted">{message}</p>}

        <fieldset className="space-y-2">
          <legend className="text-sm text-copyLight">
            {w.fishQuestion} <span className="text-copyMuted">{w.optional}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {w.fishChoices.map((c) => (
              <button
                key={c.value}
                type="button"
                onClick={() => setFish(fish === c.value ? null : (c.value as Fish))}
                aria-pressed={fish === c.value}
                className={`${chip} ${
                  fish === c.value
                    ? "border-trophyGold bg-trophyGold text-midnight"
                    : "border-white/15 text-copyMuted hover:text-copyLight"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </fieldset>

        {errorMessage && <p className="text-sm text-red-400">{errorMessage}</p>}
        <div className="flex w-full flex-col gap-3 sm:flex-row">
          <input
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            aria-label={w.emailPlaceholder}
            placeholder={w.emailPlaceholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-full border border-white/10 bg-midnight/50 px-4 py-3 text-base text-copyLight placeholder:text-white/30 focus:border-trophyGold/50 focus:outline-none focus:ring-1 focus:ring-trophyGold/50 sm:flex-1"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-trophyGold px-6 py-3 text-sm font-semibold text-midnight transition hover:bg-trophyGold/90 disabled:opacity-50"
          >
            {status === "loading" ? w.joining : waitlist.primaryCta}
          </button>
        </div>
        <p className="text-xs text-copyMuted">{w.finePrint}</p>
      </form>
    </div>
  );
}
