import { Container } from "@/components/Container";
import { Check, X } from "lucide-react";

export const metadata = {
  title: "Terms of Service — Trophy Cast",
  description:
    "Trophy Cast Terms of Service. Your rights, our commitments, and what we both agree to during the Trophy Cast beta.",
};

export default function TermsPage() {
  return (
    <div className="py-14 min-h-screen">
      <Container>
        <div className="mx-auto max-w-3xl space-y-10 text-sm leading-relaxed text-copyMuted">

          {/* Header */}
          <div>
            <p className="font-heading text-sm font-bold uppercase tracking-[0.3em] text-trophyGold mb-3">
              Legal
            </p>
            <h1 className="font-heading text-3xl font-extrabold text-white mb-4">
              Terms of Service
            </h1>
            <p className="text-sm">
              <strong className="text-copyLight">Effective Date:</strong> December 11, 2026
              &nbsp;·&nbsp;
              <strong className="text-copyLight">Operator:</strong> Trophy Cast, Inc.
              &nbsp;·&nbsp;
              <a href="mailto:hello@trophycast.app" className="text-trophyGold hover:underline">
                hello@trophycast.app
              </a>
            </p>
            <div className="mt-4 border-l-2 border-trophyGold/40 pl-4 italic">
              Trophy Cast is currently in beta. These Terms of Service apply during the beta period
              and will be updated when we exit beta. By using Trophy Cast, you agree to these terms.
            </div>
          </div>

          {/* Acceptance */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              1. Acceptance of Terms
            </h2>
            <p>
              By creating an account or using Trophy Cast (the &ldquo;Service&rdquo;), you agree to
              these Terms of Service and our{" "}
              <a href="/privacy" className="text-trophyGold hover:underline">
                Privacy Policy
              </a>
              . If you do not agree, please do not use the Service.
            </p>
            <p className="mt-3">
              The Service is operated by Trophy Cast, Inc. These terms constitute a binding agreement
              between you and Trophy Cast, Inc.
            </p>
          </div>

          {/* Beta */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              2. Beta Program
            </h2>
            <p className="mb-4">
              Trophy Cast is currently in a free beta, open to anyone 13 or older, with or without a
              fishing club.
            </p>
            <div className="space-y-4">
              <div>
                <p className="font-semibold text-copyLight mb-2">Our commitments to you during beta:</p>
                <ul className="space-y-2">
                  {[
                    "We will protect your data with the same diligence as a production service.",
                    "We will notify you before any significant data migration or reset.",
                    "We will never sell or share your personal information with third parties.",
                    "Trophy Cast stays free to use. TC Coach Plus is an optional paid plan (see section 4). We will never move a feature you use for free today behind a paid plan without at least 30 days' notice.",
                  ].map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <Check className="text-trophyGold shrink-0 mt-0.5 h-4 w-4" strokeWidth={2.4} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-semibold text-copyLight mb-2">What we ask of you during beta:</p>
                <ul className="space-y-2">
                  {[
                    "Please don't publicly share screenshots of unreleased features. We're building in the open with our early community — but things change quickly and out-of-context previews can mislead.",
                    "If you find a bug or security issue, please report it to hello@trophycast.app rather than exploiting it or sharing it publicly.",
                    "Don't share your login credentials or beta access link with others.",
                    "Understand that features may change, be removed, or be redesigned during beta. Your feedback helps — we read every message.",
                  ].map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-copyMuted shrink-0 mt-0.5">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Account */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              3. Your Account
            </h2>
            <ul className="space-y-3">
              <li>
                You are responsible for maintaining the confidentiality of your account credentials.
              </li>
              <li>
                You must provide accurate information when creating your account. Impersonating
                another person or using a false identity is prohibited.
              </li>
              <li>
                You must be at least 13 years old to use Trophy Cast. Accounts for anyone under 13
                are blocked at sign-up. If you are under 18, you confirm that you have permission
                from a parent or guardian. How we handle a minor&apos;s information is set out in
                our{" "}
                <a href="/privacy" className="text-trophyGold hover:underline">
                  Privacy Policy
                </a>
                .
              </li>
              <li>
                You are responsible for all activity that occurs under your account.
              </li>
              <li>
                Notify us immediately at{" "}
                <a href="mailto:hello@trophycast.app" className="text-trophyGold hover:underline">
                  hello@trophycast.app
                </a>{" "}
                if you believe your account has been compromised.
              </li>
            </ul>
          </div>

          {/* TC Coach Plus (paid plan) */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              4. TC Coach Plus (Paid Plan)
            </h2>
            <ul className="space-y-3">
              <li>
                <strong className="text-copyLight">What it is.</strong> Trophy Cast is free. TC Coach Plus is an optional paid plan. Today it gives you 100 TC Coach chats a day instead of 30. Everything else in Trophy Cast stays free. We only list perks that already work.
              </li>
              <li>
                <strong className="text-copyLight">Who can buy it.</strong> You must be 18 or older. If we learn someone under 18 bought it, we cancel it and refund every payment.
              </li>
              <li>
                <strong className="text-copyLight">Price.</strong> $4.99 a month, in US dollars. You see the price and the renewal terms before you pay.
              </li>
              <li>
                <strong className="text-copyLight">It renews by itself.</strong> Your plan renews every month on the same day you started, and your card is charged $4.99 each time, until you cancel.
              </li>
              <li>
                <strong className="text-copyLight">How to cancel.</strong> Open Trophy Cast on the web, go to Settings &rarr; Your Plan &rarr; Manage or cancel, and tap Cancel plan. You can also email hello@trophycast.app from the email on your account and we will cancel it for you. You never have to call anyone.
              </li>
              <li>
                <strong className="text-copyLight">What happens when you cancel.</strong> You are not charged again. You keep TC Coach Plus until the end of the month you already paid for. Then your account goes back to Free. Your catches, photos, lessons, and TC Coach history stay right where they are. Nothing is deleted because you cancel.
              </li>
              <li>
                <strong className="text-copyLight">Refunds.</strong> If you are charged by mistake (charged twice, or charged after you cancelled), we refund it in full. For your first payment, if you ask within 7 days, we refund it in full and end the plan. After that, we don&apos;t give refunds for part of a month; you keep the plan until the month ends. To ask, email hello@trophycast.app from the email on your account. Refunds go back to the card you paid with.
              </li>
              <li>
                <strong className="text-copyLight">If a payment fails.</strong> We keep your plan on while our payment company tries your card again for a short time. If it still fails, your plan ends and you go back to Free. You can update your card in Settings &rarr; Your Plan.
              </li>
              <li>
                <strong className="text-copyLight">If you delete your account.</strong> Deleting your account cancels TC Coach Plus right away, and you will not be charged again. We don&apos;t refund the rest of that month.
              </li>
              <li>
                <strong className="text-copyLight">Price changes.</strong> If the price ever changes, we email you at least 30 days before your next charge at the new price. You can cancel before then and never pay the new price.
              </li>
              <li>
                <strong className="text-copyLight">Who handles payments.</strong> Stripe handles all card payments. We never see or store your full card number.
              </li>
              <li>
                <strong className="text-copyLight">Phone apps.</strong> Right now you can only buy TC Coach Plus on the web. If you have it, it works in the phone app too.
              </li>
              <li>
                <strong className="text-copyLight">A yearly reminder.</strong> Once a year we email you to remind you that your plan renews, what it costs, and how to cancel.
              </li>
              <li>
                <strong className="text-copyLight">Tournament fees are separate.</strong> Paying a club or tournament entry fee is not part of TC Coach Plus, and TC Coach Plus does not pay any entry fee.
              </li>
            </ul>
          </div>

          {/* Data Ownership */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              5. Data Ownership
            </h2>
            <p className="mb-4">
              <strong className="text-copyLight">You own your catch data.</strong> The fish you log,
              the spots you fish, the patterns you build — that&rsquo;s yours.
            </p>
            <ul className="space-y-3">
              <li>
                By using the Service, you grant Trophy Cast, Inc. a limited, non-exclusive license
                to store, process, and use your data solely to operate and improve the Service.
              </li>
              <li>
                We may use anonymized, aggregated fishing insights (e.g., &ldquo;green pumpkin is
                trending in Colorado&rdquo;) to power regional TC Coach recommendations. This data
                never identifies you individually.
              </li>
              <li>
                If you delete your account, we act on it as soon as we verify the request and complete deletion within 30 days, as described in our Privacy Policy. Anonymized
                aggregate contributions may remain in aggregate models but cannot be traced back to
                you.
              </li>
              <li>
                Tournament results and club records may be retained by your club after account
                deletion, as they are part of club records, not personal accounts.
              </li>
            </ul>
          </div>

          {/* Acceptable Use */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              6. Acceptable Use
            </h2>
            <p className="mb-3">You agree not to:</p>
            <ul className="space-y-2">
              {[
                "Use the Service for any unlawful purpose.",
                "Upload false, misleading, or fraudulent catch data in club tournaments.",
                "Attempt to gain unauthorized access to other users' accounts or data.",
                "Reverse engineer, decompile, or attempt to extract source code from the app.",
                "Use automated bots or scrapers against the Service.",
                "Interfere with or disrupt the integrity of the Service.",
                "Post abusive, harassing, or hateful content in any messaging or social features.",
              ].map((item, i) => (
                <li key={i} className="flex gap-2">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-red-400" strokeWidth={2.4} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4">
              Violations may result in immediate account suspension. Serious violations will be
              reported to the appropriate authorities.
            </p>
          </div>

          {/* SMS */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              7. SMS Notifications
            </h2>
            <p className="mb-3">
              The Trophy Cast SMS Notifications program sends transactional club-management alerts to
              members who have deliberately enabled SMS Notifications in Settings → Trust Center →
              SMS Notifications. The toggle is off by default and consent is separate from account
              creation, tournament registration, or any other agreement. These messages are limited
              to:
            </p>
            <ul className="space-y-2 mb-4">
              <li className="flex gap-2">
                <span className="text-trophyGold shrink-0 mt-0.5">·</span>
                <span>Tournament reminders and cancellation notices</span>
              </li>
              <li className="flex gap-2">
                <span className="text-trophyGold shrink-0 mt-0.5">·</span>
                <span>Urgent club announcements</span>
              </li>
              <li className="flex gap-2">
                <span className="text-trophyGold shrink-0 mt-0.5">·</span>
                <span>Direct messages within the app (if enabled)</span>
              </li>
            </ul>
            <div className="space-y-3">
              <p>
                We never send marketing SMS messages. Message frequency varies based on tournament
                schedules and club activity and typically ranges from 5 to 20 messages per month
                across all recipients. Message and data rates may apply.
              </p>
              <p>
                To opt out, toggle SMS Notifications off in Settings → Trust Center, or reply{" "}
                <strong className="text-copyLight">STOP</strong> to any Trophy Cast message. For
                support, reply <strong className="text-copyLight">HELP</strong> or contact{" "}
                <a href="mailto:hello@trophycast.app" className="text-trophyGold hover:underline">
                  hello@trophycast.app
                </a>
                .
              </p>
              <p>
                Full public program details, current opt-in flow, and message samples are published
                at{" "}
                <a href="https://trophycast.app/sms-consent" className="text-trophyGold hover:underline">
                  https://trophycast.app/sms-consent
                </a>
                .
              </p>
              <p>
                Carriers are not liable for delayed or undelivered messages.
              </p>
            </div>
          </div>

          {/* TC Coach / AI */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              8. TC Coach &amp; Fishing Advice Disclaimer
            </h2>
            <p>
              TC Coach recommendations are provided for educational and informational purposes only.
              They are not guarantees of fishing success and should not be treated as professional
              advice. Trophy Cast is not responsible for:
            </p>
            <ul className="mt-3 space-y-2">
              {[
                "Fishing outcomes or catch results based on TC Coach recommendations.",
                "Safety decisions made on the water.",
                "Decisions made based on weather, conditions, or solunar data provided by the app.",
                "Discrepancies in tournament results or AOY standings managed by club officers.",
              ].map((item, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-copyMuted shrink-0 mt-0.5">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3">
              Tournament result disputes should be directed to your club officers, not Trophy Cast.
            </p>
          </div>

          {/* IP */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              9. Intellectual Property
            </h2>
            <p>
              The Trophy Cast name, TC Coach brand, logo, app design, and all original content
              are the property of Trophy Cast, Inc. and protected by applicable intellectual
              property laws.
            </p>
            <p className="mt-3">
              Your fishing photos, catch notes, and personal data remain yours. You grant us only
              the limited license described in Section 5.
            </p>
          </div>

          {/* Service Availability */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              10. Service Availability
            </h2>
            <p>
              We aim for high availability but make no guarantees during beta. We reserve the right
              to modify, suspend, or discontinue any feature at any time. For significant changes,
              we will provide reasonable in-app or email notice.
            </p>
          </div>

          {/* Liability */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              11. Limitation of Liability
            </h2>
            <p>
              To the maximum extent permitted by law, Trophy Cast, Inc. shall not be liable for any
              indirect, incidental, special, or consequential damages, including but not limited to
              loss of data, loss of fishing records, or missed tournament notifications.
            </p>
            <p className="mt-3">
              Our total liability to you for any claim arising from the use of the Service shall not
              exceed the amount you paid for the Service in the preceding 12 months (this is $0 if you have not bought TC Coach Plus).
            </p>
          </div>

          {/* Governing Law */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              12. Governing Law
            </h2>
            <p>
              These Terms are governed by the laws of the State of Colorado, without regard to
              conflict-of-law principles. Any disputes shall be resolved in the courts of Colorado.
            </p>
          </div>

          {/* Changes */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              13. Changes to These Terms
            </h2>
            <p>
              We will update these Terms as Trophy Cast evolves, especially as we exit beta.
              Significant changes will be communicated via in-app notice or email at least 7 days
              before they take effect. Continued use of the Service after changes constitutes
              acceptance.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">14. Contact</h2>
            <p>
              Questions about these Terms? Contact us at{" "}
              <a href="mailto:hello@trophycast.app" className="text-trophyGold hover:underline">
                hello@trophycast.app
              </a>
              .
            </p>
            <p className="mt-4">
              <a href="/privacy" className="text-trophyGold hover:underline">
                ← View Privacy Policy
              </a>
            </p>
            <p className="mt-2 text-xs text-copyMuted">
              © 2026 Trophy Cast, Inc. All rights reserved.
            </p>
          </div>

        </div>
      </Container>
    </div>
  );
}
