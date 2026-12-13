import { redirect } from "next/navigation";

/**
 * Retired 2026-12-12 (website break-test).
 *
 * This was a one-day flyer for the May 23, 2026 DBM Juniors tournament. It asked
 * juniors (many of them under 13) to scan a QR code and "create your account and
 * join your club". Trophy Cast is now 13+ only, anglers no longer join clubs in
 * the app, and the event is over, so the page now sends people to the home page.
 * The old flyer is in git history (before this commit) if it is ever needed.
 */
export default function DBMJuniorsFlyerPage() {
  redirect("/");
}
