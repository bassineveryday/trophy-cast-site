import { Container } from "@/components/Container";

export const metadata = {
  title: "Delete your Trophy Cast account",
  description:
    "How to delete your Trophy Cast account and the data tied to it, from the app or by email.",
};

/**
 * Account deletion page (2026-12-11, app-store prep).
 * Google Play's Data safety form asks for a web link where people can ask to
 * delete their account without reinstalling the app. Apple also wants the
 * steps easy to find. Keep this page in step with the privacy page
 * ("Your Rights & Data Deletion": complete within 30 days).
 */
export default function DeleteAccountPage() {
  return (
    <div className="py-14 min-h-screen">
      <Container>
        <div className="mx-auto max-w-3xl space-y-8 text-sm leading-relaxed text-copyMuted">
          <div>
            <p className="font-heading text-sm font-bold uppercase tracking-[0.3em] text-trophyGold mb-3">
              Your account
            </p>
            <h1 className="font-heading text-3xl font-extrabold text-white mb-4">
              Delete your Trophy Cast account
            </h1>
            <p>
              You can ask us to delete your Trophy Cast account and the data tied to it at any time.
              You don&rsquo;t need the app installed to do this.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">In the app</h2>
            <p className="mb-4">
              Open Trophy Cast, go to Settings, then Account Actions, and tap &ldquo;Delete my
              account&rdquo;. The app shows what goes and what stays, then asks you to type DELETE
              to confirm.
            </p>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">Without the app</h2>
            <ol className="list-decimal pl-5 space-y-2">
              <li>
                Email{" "}
                <a href="mailto:cast@trophycast.app?subject=Delete%20my%20Trophy%20Cast%20account" className="text-trophyGold hover:underline">
                  cast@trophycast.app
                </a>{" "}
                from the email address you use to sign in.
              </li>
              <li>Use the subject line &ldquo;Delete my Trophy Cast account&rdquo;.</li>
              <li>We reply to confirm it&rsquo;s really you, then delete the account.</li>
            </ol>
          </div>

          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">What gets deleted</h2>
            <p>
              Your profile, sign-in, fishing log, catch photos, videos and voice notes, TC Coach chats
              and what TC Coach remembers about you. We finish within 30 days of confirming it&rsquo;s you.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">What can stay</h2>
            <p>
              Tournament results (weights and places) stay so other anglers&rsquo; standings don&rsquo;t
              change. They show as &ldquo;Former angler&rdquo;, not your name. Fish photos and videos you
              sent in to a tournament stay with that tournament&rsquo;s records. Your club&rsquo;s own
              records, like a club roster, belong to the club. We also keep payment records the law says
              we must keep. A question we reviewed to write notes or test TC Coach may stay in our private work files, worded as you typed it, without your account name. Backups clear on their normal schedule. See the{" "}
              <a href="/privacy" className="text-trophyGold hover:underline">Privacy Policy</a> for details.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
