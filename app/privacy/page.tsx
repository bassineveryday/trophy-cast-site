import { Container } from "@/components/Container";
import { CopyrightYear } from "@/components/CopyrightYear";
import { Check, X } from "lucide-react";

export const metadata = {
  title: "Privacy Policy — Trophy Cast",
  description:
    "Trophy Cast Privacy Policy. Your data belongs to you. We never sell your personal information, and we never share it for marketing.",
};

export default function PrivacyPage() {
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
              Privacy Policy
            </h1>
            <p className="text-sm">
              <strong className="text-copyLight">Effective Date:</strong> December 24, 2026
              &nbsp;·&nbsp;
              <strong className="text-copyLight">Operator:</strong> Trophy Cast, Inc.
              &nbsp;·&nbsp;
              <a href="mailto:cast@trophycast.app" className="text-trophyGold hover:underline">
                cast@trophycast.app
              </a>
            </p>
            <div className="mt-4 border-l-2 border-trophyGold/40 pl-4 italic">
              Trophy Cast is currently in beta. This Privacy Policy applies during the beta period
              and will be updated when we exit beta. Our core commitments — especially around data
              ownership and never selling your information — will not change.
            </div>
          </div>

          {/* Angler Intro */}
          <div className="rounded-2xl border border-trophyGold/20 bg-deepPanel/60 p-5 space-y-3">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.3em] text-trophyGold">From the team</p>
            <p className="text-copyLight leading-relaxed">
              This app was built by a tournament angler who knows exactly what it costs when your practice gets out. We&rsquo;ve pre-fished the night before weigh-in. We know what it means to protect water. Your spots, your routes, your strategy — that&rsquo;s not our data to share. The Vault is Sealed.
            </p>
            <p className="text-sm text-copyMuted">
              The sections below say the same thing in the language a policy has to use. The commitment above is the one we actually mean.
            </p>
          </div>

          {/* Short Version */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              The Short Version
            </h2>
            <ul className="space-y-2">
              {[
                "We never sell your personal information. Ever.",
                "We never share your email, phone number, name, or fishing data with third parties for marketing purposes.",
                "Your GPS locations and fishing spots stay inside your account.",
                "Your tournament prep, scouting marks, and private strategy are sealed in your vault — never shared with other users or contributed to any public map.",
                "Your catch patterns are never shared with other users without your explicit consent.",
                "TC Coach learns from your own fish and what you tell it. It does not learn from other anglers' data, and nothing about you reaches another angler through TC Coach.",
                "You own your catch data. You can request deletion at any time.",
                "SMS alerts are opt-in only — you control whether you receive them.",
              ].map((item, i) => (
                <li key={i} className="flex gap-2">
                  <Check className="text-trophyGold shrink-0 mt-0.5 h-4 w-4" strokeWidth={2.4} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Your Vault */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              Your Vault
            </h2>
            <p className="mb-4">
              Some data in Trophy Cast is more sensitive than a password. We treat it that way.
            </p>
            <div className="space-y-4">
              <div>
                <p className="font-semibold text-copyLight mb-1">What&rsquo;s in the Vault</p>
                <p>
                  Your GPS coordinates, fishing spots, scouting marks, private notes, waypoint names, tournament prep, and the order you plan to fish your water. This is your private strategy — the product of your hours on the water. It never leaves your account.
                </p>
              </div>
              <div>
                <p className="font-semibold text-copyLight mb-1">The Vault is Sealed</p>
                <p>
                  Vault contents are never shared with other users, never contributed to any public fishing map, never sold, and never used in any way that exposes your location data. Full stop.
                </p>
              </div>
              <div>
                <p className="font-semibold text-copyLight mb-1">How TC Coach gets smarter without opening the Vault</p>
                <p>
                  Today TC Coach learns from two places only: your own account (your catches, conditions, and the things you tell it, all private to you) and fishing lessons our team writes. It does not learn from other anglers. If we ever add learning from patterns across many anglers, it will be adults only, it will never include spots or coordinates, and we will update this page before it starts.
                </p>
              </div>
            </div>
          </div>

          {/* What We Collect */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              What We Collect
            </h2>
            <p className="mb-4">When you use Trophy Cast, we may collect:</p>
            <div className="space-y-4">
              <div>
                <p className="font-semibold text-copyLight mb-1">Account Information</p>
                <p>
                  Your name, email address, and phone number when you create an account or complete
                  onboarding.
                </p>
              </div>
              <div>
                <p className="font-semibold text-copyLight mb-1">Catch Data</p>
                <p>
                  Species, weight, GPS location, lure, technique, water conditions, photos, and
                  video notes that you voluntarily log in the app.
                </p>
              </div>
              <div>
                <p className="font-semibold text-copyLight mb-1">Tournament &amp; Club Data</p>
                <p>
                  Tournament registration, results, AOY standings, and club membership data —
                  entered by you or your club officers.
                </p>
              </div>
              <div>
                <p className="font-semibold text-copyLight mb-1">Anonymous Usage Data</p>
                <p>
                  Aggregated, non-personally-identifiable usage statistics collected via Vercel
                  Analytics. We use this solely to understand how the app is used so we can improve
                  it.
                </p>
              </div>
            </div>
          </div>

          {/* How We Use It */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              How We Use Your Information
            </h2>
            <ul className="space-y-2">
              <li>
                To power <strong className="text-copyLight">TC Coach</strong> — your personalized
                fishing coaching engine. Your patterns stay inside your account.
              </li>
              <li>
                To run tournament and club management features for your club.
              </li>
              <li>
                To send SMS alerts you have explicitly opted into (see SMS section below).
              </li>
              <li>
                To improve Trophy Cast using counts that do not identify you (for example, how many
                new anglers log a first fish) — never in a way that identifies you personally.
              </li>
              <li>To respond to support requests when you contact us.</li>
            </ul>
          </div>

          {/* What We Never Do */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              What We Never Do
            </h2>
            <ul className="space-y-2">
              {[
                "Sell, rent, or trade your personal information to any third party.",
                "Share your email, phone number, name, or fishing data with third parties for advertising or marketing.",
                "Share your GPS coordinates or specific fishing locations outside your account.",
                "Build advertising profiles from your data.",
                "Share your individual catch patterns with other users without your explicit consent.",
              ].map((item, i) => (
                <li key={i} className="flex gap-2">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-red-400" strokeWidth={2.4} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* SMS */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              SMS Notifications
            </h2>
            <p className="mb-4">
              Trophy Cast can text adults who have texts turned on. We text only accounts confirmed
              as 18 or older. Texts can cover tournament reminders, changes and cancellations,
              results, pairings, catch reviews, big fish, meetings, chat messages and urgent club
              news. We never send marketing texts.
            </p>
            <div className="space-y-4">
              <div>
                <p className="font-semibold text-copyLight mb-1">How to Opt In</p>
                <p className="mb-2">You can turn texts on in any of these places:</p>
                <ul className="space-y-2 mb-3">
                  {[
                    "The Text alerts switch in Settings → Text alerts and privacy, in Edit Profile, or in your notification settings",
                    "The texts box when you set up your account",
                    "A one-time question in the app",
                    "The texts box when you sign up for Hard Water Hunters",
                  ].map((place) => (
                    <li key={place} className="flex gap-2">
                      <span className="text-trophyGold shrink-0 mt-0.5">·</span>
                      <span>{place}</span>
                    </li>
                  ))}
                </ul>
                <p>
                  The boxes start empty. Texts are your choice. You don&apos;t need them to have an
                  account or fish a tournament. Texts start off for new accounts. If you had
                  texts on before we started saving each yes, we paused them. Open the app and tap yes to
                  turn them back on.
                </p>
              </div>
              <div>
                <p className="font-semibold text-copyLight mb-1">How to Opt Out</p>
                <p>
                  Turn off Text alerts in{" "}
                  <strong className="text-copyLight">Settings → Text alerts and privacy</strong> at any time,
                  or reply <strong className="text-copyLight">STOP</strong> to any Trophy Cast text.
                </p>
              </div>
              <div>
                <p className="font-semibold text-copyLight mb-1">Message Frequency &amp; Rates</p>
                <p>
                  How many texts you get depends on your club and your events. Some months you may
                  get none. Message and data rates may apply. For help, reply{" "}
                  <strong className="text-copyLight">HELP</strong> or email{" "}
                  <a href="mailto:cast@trophycast.app" className="text-trophyGold hover:underline">
                    cast@trophycast.app
                  </a>.
                </p>
              </div>
              <div>
                <p className="font-semibold text-copyLight mb-1">No Sharing</p>
                <p>
                  Your phone number is never shared with any third party for marketing purposes. Text
                  messaging originator opt-in data and consent will not be shared with any third
                  parties or affiliates for marketing or promotional purposes. We use providers such
                  as Twilio only as service providers to deliver the messages you asked to receive.
                </p>
              </div>
              <div>
                <p className="font-semibold text-copyLight mb-1">Public Program Details</p>
                <p>
                  A public explanation of the Trophy Cast SMS program and the current in-app opt-in
                  flow is available at{" "}
                  <a href="https://trophycast.app/sms-consent" className="text-trophyGold hover:underline">
                    trophycast.app/sms-consent
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>

          {/* Children & Minors */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              Children &amp; Anglers Under 18
            </h2>
            <p className="mb-4">
              Trophy Cast is used by teenagers, and we treat that as a responsibility rather than a
              footnote.
            </p>
            <ul className="space-y-3">
              <li>
                <p className="font-semibold text-copyLight mb-1">Nobody under 13 gets an account</p>
                <p>
                  You must be at least 13 years old to create a Trophy Cast account. Sign-up blocks
                  anyone younger, and that block is enforced in our database as well as in the app —
                  not just on a form. We do not knowingly collect personal information from anyone
                  under 13, except the one case below. If we learn that we have, we delete it.
                </p>
              </li>
              <li>
                <p className="font-semibold text-copyLight mb-1">
                  A child under 13 on a parent&rsquo;s tournament ticket
                </p>
                <p>
                  A parent or guardian buying a tournament ticket can add a child under 13 to their
                  order. For that child we keep only a first name and last initial on the event&rsquo;s
                  sign-up list, so the organizers know who is fishing. The child gets no account, no
                  email, no phone number, no photo or video, and no TC Coach. Only the event&rsquo;s
                  organizers and Trophy Cast staff can see the name. A parent can ask us to delete it at
                  any time by emailing{' '}
                  <a href="mailto:cast@trophycast.app" className="text-trophyGold underline">
                    cast@trophycast.app
                  </a>
                  .
                </p>
              </li>
              <li>
                <p className="font-semibold text-copyLight mb-1">
                  Anglers 13 to 17 choose what turns on
                </p>
                <p>
                  A confirmed 13-to-17-year-old angler can use TC Coach, log fish, and join tournaments.
                  Following Colorado law for anglers under 18, two things start OFF and only the
                  angler can turn them on in Settings, under &ldquo;Your choices&rdquo;: streaks and
                  goals (features meant to keep you coming back), and saving exact spots (phone GPS,
                  photo GPS, and map pins). While exact spots are on, the app shows a &ldquo;Location
                  on&rdquo; sign the whole time. Texts, phone alerts, and welcome or club emails go to adults
                  only. Sign-in emails, like a password reset, go to everyone. Anglers under 18 see their
                  messages inside the app. Until an angler
                  confirms their age, age-dependent features stay switched off. TC Coach does not
                  search the web for anglers under 18.
                </p>
                <p className="mt-2">
                  For anglers under 18, TC Coach is typed only. Talking to TC Coach, logging a fish by
                  voice, reading a photo for you, and looking up gear are for anglers 18 and older. One
                  exception: when you log a fish, the app can read its length, and may suggest what
                  kind it is, from your picture or video of it on a ruler or measuring board.
                </p>
              </li>
              <li>
                <p className="font-semibold text-copyLight mb-1">
                  A minor&rsquo;s data is never used to train anything
                </p>
                <p>
                  Minors are excluded from all model training, without exception. Raw locations,
                  coordinates, and personal notes never enter any learning pipeline for any angler,
                  of any age.
                </p>
              </li>
              <li>
                <p className="font-semibold text-copyLight mb-1">
                  What other people see about anglers 13 to 17
                </p>
                <p>
                  In a youth club, other members see a first name and last initial, with no profile
                  photo. In an adult club and its tournaments, other people there can see the full
                  name and profile photo. That includes fish feeds, leaderboards, results, sign-up
                  and boat lists, chats, and the angler&rsquo;s profile. Some lists show less. In a
                  family group, the family sees the angler&rsquo;s name and photo.
                  The family also sees that angler&rsquo;s biggest fish (photo, kind, size and date) and their
                  points, even if the angler didn&rsquo;t share it.
                  A fish shared with a club can show its photo and the name of the lake, but the
                  exact spot is never included.
                </p>
                <p className="mt-2">
                  Some things show up for the family by themselves, without the angler choosing it: how
                  many fish that angler caught this week, and their fishing records and trophies. When the family runs a contest, every fish the
                  angler logs that counts shows up there too, with the kind, the size, and the date and
                  time it was caught.
                </p>
                <p className="mt-2">
                  In a family chat, everyone in that chat can read what an angler 13 to 17 posts there.
                  Only people in that family&rsquo;s group can be added.
                </p>
              </li>
              <li>
                <p className="font-semibold text-copyLight mb-1">Parents and guardians</p>
                <p>
                  A parent or guardian may contact us at{" "}
                  <a href="mailto:cast@trophycast.app" className="text-trophyGold hover:underline">
                    cast@trophycast.app
                  </a>{" "}
                  to review, correct, or delete their child&rsquo;s information, or to close the
                  account. We will act on that request.
                </p>
              </li>
            </ul>
          </div>

          {/* Data Storage */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              Data Storage &amp; Security
            </h2>
            <p>
              Your data is stored securely via{" "}
              <strong className="text-copyLight">Supabase</strong> on servers located in the United
              States. We use industry-standard encryption for data in transit and at rest. We do not
              sell, rent, or hand your personal data to anyone for their own use. Some of the
              providers listed below deliver content over global networks, so a photo or page you
              request may be served from an edge location near you.
            </p>
            <p className="mt-3">
              Row-level security (RLS) policies ensure that each user can only access their own
              data. Club data is scoped to club members only.
            </p>
          </div>

          {/* Retention */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              How Long We Keep Your Data
            </h2>
            <p className="mb-3">
              Your catch history is the point of Trophy Cast — it is what lets TC Coach learn how you
              fish — so we keep it for as long as your account is open.
            </p>
            <ul className="space-y-2">
              <li>
                <strong className="text-copyLight">While your account is open</strong> — catches,
                photos, and the patterns built from them are retained so your history and your
                coaching stay intact.
              </li>
              <li>
                <strong className="text-copyLight">When you delete your account</strong> — we delete
                your personal information and your catch data, including photos, within 30 days.
              </li>
              <li>
                <strong className="text-copyLight">What can outlive deletion</strong> — results and
                standings from a tournament you competed in remain part of that club&rsquo;s official
                record and show as &ldquo;Former angler&rdquo;, fish photos and videos you sent in to a
                tournament stay with that tournament&rsquo;s records, a line showing if you said yes or no to texts stays with
                your phone number removed, and anonymized, aggregated statistics that cannot identify you may be
                retained. We may also keep information we are legally required to keep.
              </li>
              <li>
                <strong className="text-copyLight">Backups</strong> — deleted data may persist in
                encrypted backups for a short period before those backups age out.
              </li>
            </ul>
          </div>

          {/* Breach */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              If Something Goes Wrong
            </h2>
            <p>
              If we discover a breach affecting your personal information, we will notify affected
              anglers without undue delay by email and in-app notice, and we will tell you what
              happened, what was involved, and what we are doing about it. If a minor&rsquo;s
              information is involved, we will notify the parent or guardian on file where we have
              one.
            </p>
          </div>

          {/* Beta */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              Beta Program
            </h2>
            <p>
              Trophy Cast is in beta for anglers 13 or older, with or without a fishing club. A paid
              tournament sign-up is open now; the price is always shown before you pay. We protect your data with the same
              standards as a production service. In rare cases where data maintenance requires
              migration or reset, we will provide advance notice.
            </p>
            <p className="mt-3">
              Beta participation is voluntary. You may request account deletion at any time (see
              below).
            </p>
          </div>

          {/* Your Rights */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              Your Rights &amp; Data Deletion
            </h2>
            <p className="mb-4">You have the right to:</p>
            <ul className="space-y-2">
              <li className="flex gap-2">
                <span className="text-trophyGold shrink-0 mt-0.5">→</span>
                <span>
                  <strong className="text-copyLight">Access</strong> the personal information we
                  hold about you.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-trophyGold shrink-0 mt-0.5">→</span>
                <span>
                  <strong className="text-copyLight">Correct</strong> inaccurate data in your
                  profile.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-trophyGold shrink-0 mt-0.5">→</span>
                <span>
                  <strong className="text-copyLight">Delete</strong> your account and all associated
                  data. In the app, go to Settings, then Account Actions, and tap &ldquo;Delete my
                  account&rdquo;. Or email{" "}
                  <a href="mailto:cast@trophycast.app" className="text-trophyGold hover:underline">
                    cast@trophycast.app
                  </a>{" "}
                  from the email on your account. We act on deletion requests as soon as we verify
                  them, and complete deletion within 30 days.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-trophyGold shrink-0 mt-0.5">→</span>
                <span>
                  <strong className="text-copyLight">Opt out</strong> of analytics, TC Coach
                  features, or SMS notifications at any time via Settings → Text alerts and privacy.
                </span>
              </li>
            </ul>
            <p className="mt-4">
              To exercise any of these rights, email{" "}
              <a href="mailto:cast@trophycast.app" className="text-trophyGold hover:underline">
                cast@trophycast.app
              </a>
              .
            </p>
          </div>

          {/* Third Party */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              Third-Party Services
            </h2>
            <p>
              Trophy Cast uses the following third-party services to operate. Each is bound by its
              own privacy policy:
            </p>
            <ul className="mt-3 space-y-2">
              <li>
                <strong className="text-copyLight">Supabase</strong> — database and authentication
                (supabase.com)
              </li>
              <li>
                <strong className="text-copyLight">Vercel</strong> — hosting and anonymous analytics
                (vercel.com)
              </li>
              <li>
                <strong className="text-copyLight">Twilio</strong> — transactional SMS delivery to
                opted-in members (twilio.com)
              </li>
              <li>
                <strong className="text-copyLight">Anthropic (Claude)</strong> — writes most TC
                Coach chat replies. When a question needs current public facts (like rules or
                conditions), TC Coach may search the web through Anthropic for anglers 18 and
                older. The search words are public facts only (a lake, a fish, a rule); your name,
                catches, spots, and anything else you told TC Coach are never put in a search.
                TC Coach never searches the web for anglers under 18. It also reads the length of a
                fish, and may suggest what kind it is, from pictures of it on a ruler or measuring
                board, for anglers 13 and older. That helps fill in the length, and lets a tournament
                director check the length you typed. For anglers 13 to 17, we do not save extra copies
                of the pictures it reads. A fish photo or video you add is still saved with your fish.
                For anglers 18 and older it also writes short lines about your catches, your day, your
                patterns, and your challenges, plus club answers, announcements, meeting
                minutes, and lessons. It picks the lake and depth out of a voice note once it is in
                words, helps TC Coach save what you have told it and look up fishing notes, looks up
                gear, and reads a scale, gear, tournament card, or notebook photo when you ask the app
                to read it for you.
                Anthropic deletes what we send it within 30 days, unless it must keep it longer to
                enforce its rules or follow the law.
              </li>
              <li>
                <strong className="text-copyLight">Google Cloud (Vertex AI)</strong> — for anglers 18
                and older only. It writes some TC Coach replies, steps in when Claude is unavailable
                for any job listed above except reading a ruler or measuring board, powers TC
                Coach&rsquo;s voice, turns your speech into words, and helps search club records and
                fishing notes. These features are off for accounts of anglers under 18, and for
                accounts where the angler has not confirmed their age.
              </li>
              <li>
                <strong className="text-copyLight">What TC Coach sends them</strong> — only what is
                needed to answer: your question, plus the fish, notes, and facts you have shared with
                TC Coach, and any photo you choose to show TC Coach with your message (anglers 18
                and older only). The app removes the photo&rsquo;s hidden location data before it is
                sent, and that photo is not saved in your chat history. For club questions this can
                include club members&rsquo; names. We do not send your email address or phone number.
              </li>
              <li>
                <strong className="text-copyLight">Cloudinary</strong> — stores and delivers your
                catch photos and videos. Media is served through expiring signed links, not public
                URLs (cloudinary.com)
              </li>
              <li>
                <strong className="text-copyLight">Resend</strong> — delivers transactional email
                such as club announcements, weekly updates, and account notices (resend.com)
              </li>
              <li>
                <strong className="text-copyLight">Sentry</strong> — crash and error reports so we
                can fix bugs: what broke, the device type and app version, and your account id
                (sentry.io)
              </li>
              <li>
                <strong className="text-copyLight">Stripe</strong> — takes card payments for
                tournament tickets. Your card number goes to Stripe, never to us (stripe.com)
              </li>
              <li>
                <strong className="text-copyLight">OpenWeather</strong> — weather for a lake or a
                catch. It gets a map point only, never your name or account (openweathermap.org)
              </li>
              <li>
                <strong className="text-copyLight">Expo</strong> — delivers phone alerts to the
                phone app. It gets your phone&rsquo;s alert address and the alert text (expo.dev)
              </li>
            </ul>
            <p className="mt-3 text-xs text-copyMuted">
              These providers process data on our behalf and are not permitted to use it for their
              own purposes. We do not use advertising networks, data brokers, or social media
              tracking pixels.
            </p>
            <p className="mt-3">
              We do not use advertising networks, sell data to data brokers, or integrate with social
              media tracking platforms.
            </p>
          </div>

          {/* Changes */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">
              Changes to This Policy
            </h2>
            <p>
              We will update this Privacy Policy as Trophy Cast evolves, especially as we exit beta.
              Significant changes will be communicated via in-app notice or email. Continued use of
              Trophy Cast after changes constitutes acceptance.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h2 className="font-heading text-lg font-bold text-trophyGold mb-3">Contact</h2>
            <p>
              Questions about this Privacy Policy? Contact us at{" "}
              <a href="mailto:cast@trophycast.app" className="text-trophyGold hover:underline">
                cast@trophycast.app
              </a>
              .
            </p>
            <p className="mt-2 text-xs text-copyMuted">
              © <CopyrightYear /> Trophy Cast, Inc. All rights reserved.
            </p>
          </div>

        </div>
      </Container>
    </div>
  );
}
