/** The facts about Trophy Cast texts, shared by /sms-consent and /sms-optin-proof so they always agree. */
export const FINE_PRINT =
  "Msg frequency varies. Msg & data rates may apply. Reply HELP for help, STOP to cancel.";

export const SIGN_UP_WAYS: { title: string; where: string; words: string; more?: string }[] = [
  {
    title: "The Text alerts switch",
    where: "In Settings → Text alerts and privacy, in Edit Profile, or in your notification settings.",
    words: `Text alerts. ${FINE_PRINT}`,
    more: `In notification settings the switch says: “Text me when it's urgent. Texts from Trophy Cast for tournament-day updates, results, pairings, catch reviews, meetings, chat and urgent club news.” The same fine print is under it.`,
  },
  {
    title: "The texts box when you set up your account",
    where: "The box starts empty. You can finish setup without it.",
    words: `Enable SMS alerts for tournament reminders and urgent club announcements from Trophy Cast. ${FINE_PRINT}`,
  },
  {
    title: "A one-time question in the app",
    where: "You can say yes or no. We save your answer and don't ask again.",
    words: `Trophy Cast can text you about tournament-day updates, results, pairings, catch reviews, meetings, chat and urgent club news. ${FINE_PRINT}`,
  },
  {
    title: "The texts box when you sign up for Hard Water Hunters",
    where: "The box starts empty. You can sign up without it.",
    words:
      "Text me Hard Water Hunters event updates from Trophy Cast, up to 5 event texts. Msg & data rates may apply. Reply STOP to cancel, HELP for help. We never sell your number or share it for marketing.",
  },
];

export const TEXT_RULES = [
  "Who we text: adults who have texts turned on. We text only accounts confirmed as 18 or older.",
  "What texts cover: tournament reminders, changes and cancellations, results, pairings, catch reviews, big fish, meetings, chat messages and urgent club news. We never send marketing texts.",
  "Your choice: you don't need texts to have an account or fish a tournament.",
  "Starting setting: texts start off for new accounts. If you had texts on before we started saving each yes, we paused them. Open the app and tap yes to turn them back on.",
  "How often: it depends on your club and your events. Some months you may get none. Message and data rates may apply.",
  "To stop: reply STOP to any Trophy Cast text, or turn off Text alerts in Settings → Text alerts and privacy.",
  "For help: reply HELP or email cast@trophycast.app.",
  "Phone needed: a valid mobile number must be on your profile before you can turn texts on.",
];

export const SAMPLE_TEXTS = [
  "Trophy Cast: Norton Lake tournament start time moved to 6AM due to weather. Msg & data rates may apply. Reply HELP for help, STOP to cancel.",
  "Trophy Cast [URGENT]: Tomorrow's Bartlett Lake tournament is cancelled. Check the app for details. Reply HELP for help, STOP to cancel.",
  "Trophy Cast: Reminder - your club's monthly meeting is this Wednesday at 7PM. Msg & data rates may apply. Reply HELP for help, STOP to cancel.",
  "Trophy Cast: Pairings are live for Chatfield Reservoir. Open the app to confirm your boat and partner. Msg & data rates may apply. Reply HELP for help, STOP to cancel.",
];
