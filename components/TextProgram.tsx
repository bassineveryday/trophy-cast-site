import { FINE_PRINT, SAMPLE_TEXTS, SIGN_UP_WAYS, TEXT_RULES } from "@/lib/textProgram";

const card = "rounded-3xl border border-white/8 bg-deepPanel/55 p-6 space-y-4";
const heading = "font-heading text-2xl font-extrabold text-white";

/** How people sign up for Trophy Cast texts, the rules, and sample texts. */
export function TextProgram() {
  return (
    <>
      <section className={card}>
        <h2 className={heading}>How people turn texts on</h2>
        <p>
          There are four ways, all inside the Trophy Cast app. Our Privacy Policy and Terms are linked
          beside each one.
        </p>
        <ol className="space-y-3">
          {SIGN_UP_WAYS.map((way, index) => (
            <li key={way.title} className="rounded-2xl border border-white/8 bg-midnight/55 p-4">
              <p className="font-semibold text-copyLight">
                {index + 1}. {way.title}
              </p>
              <p className="mt-1">{way.where}</p>
              <p className="mt-2">
                Words shown: <span className="text-copyLight">&ldquo;{way.words}&rdquo;</span>
              </p>
              {way.more ? <p className="mt-2">{way.more}</p> : null}
            </li>
          ))}
        </ol>
      </section>

      <section className={card}>
        <h2 className={heading}>The rules</h2>
        <ul className="space-y-3">
          {TEXT_RULES.map((rule) => (
            <li key={rule} className="flex gap-2">
              <span className="text-trophyGold shrink-0">·</span>
              <span>{rule}</span>
            </li>
          ))}
        </ul>
        <p>
          Text messaging originator opt-in data and consent will not be shared with any third parties
          or affiliates for marketing or promotional purposes. We use providers such as Twilio only to
          deliver the texts you asked for. Carriers are not liable for delayed or undelivered messages.
        </p>
        <p className="flex flex-wrap gap-4">
          <a href="/privacy" className="text-trophyGold hover:underline">
            Privacy Policy
          </a>
          <a href="/terms" className="text-trophyGold hover:underline">
            Terms of Service
          </a>
          <a href="mailto:cast@trophycast.app" className="text-trophyGold hover:underline">
            cast@trophycast.app
          </a>
        </p>
      </section>

      <section className={card}>
        <h2 className={heading}>Sample texts</h2>
        <ul className="space-y-3">
          {SAMPLE_TEXTS.map((text) => (
            <li key={text} className="rounded-xl border border-white/8 bg-white/5 p-3 text-copyLight">
              {text}
            </li>
          ))}
        </ul>
        <p>Words beside the switches and boxes: &ldquo;{FINE_PRINT}&rdquo;</p>
      </section>
    </>
  );
}
