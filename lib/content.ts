export const siteContent = {
  brand: {
    name: "Trophy Cast",
    motto: "Where Every Cast Counts.",
    logoText: "TC",
    tagline: "Fish more. Learn faster. Connect deeper.",
    northStar:
      "Trophy Cast exists to get people outside, fishing, and connected — building confidence and community through a sport they love, powered by an app that learns how they fish.",
  },
  seo: {
    title: "Trophy Cast — A Fishing Coach That Learns How You Fish",
    description:
      "TC Coach is your own fishing coach. The more you tell it, the smarter it gets about how you fish. Get a plan for your lake, log a fish in seconds (even from an old photo), and learn what works for you, lake by lake. Join the waitlist. Where Every Cast Counts.",
  },
  // Tai, 2026-12-13: the app is NOT open to the public yet. Every "get
  // started" button on this site joins the waitlist. Do not point buttons at
  // the app until Tai says the app is open.
  waitlist: {
    email: "cast@trophycast.app",
    subject: "Trophy Cast Waitlist",
    body: "I would like to join the Trophy Cast waitlist.",
    primaryCta: "Join the waitlist",
    secondaryCta: "Meet TC Coach",
    secondaryHref: "/coach",
  },
  // Words inside the waitlist form itself (components/WaitlistForm.tsx).
  // Fish choices match the app's first Coach questions.
  waitlistForm: {
    fishQuestion: "What do you fish for most?",
    optional: "(optional)",
    fishChoices: [
      { value: "bass", label: "Bass" },
      { value: "trout", label: "Trout" },
      { value: "walleye", label: "Walleye" },
      { value: "ice", label: "Ice fishing" },
      { value: "mixed", label: "A bit of everything" },
    ],
    emailPlaceholder: "Your email",
    joining: "Joining...",
    finePrint: "For anglers 13 and older. No spam. One email when it's your turn.",
    successTitle: "You're on the list.",
    successLead: "Here's what happens next:",
    successSteps: [
      "We let anglers in a few at a time.",
      "When it's your turn, you get an email from Trophy Cast with your link.",
      "TC Coach asks you 4 quick questions, then builds your first plan.",
    ],
    successSpam: "Not seeing it? Check your spam or promotions folder.",
  },
  // The words under each page's waitlist form.
  signUp: {
    waitlistHref: "/#waitlist",
    primaryCta: "Join the waitlist",
    note: "Trophy Cast is in beta and not open to the public yet. Join the waitlist and we'll email you when it's your turn. For anglers 13 and older.",
    questions: "Questions? Email cast@trophycast.app",
    questionsHref: "mailto:cast@trophycast.app",
  },
  nav: [
    { label: "TC Coach", href: "/coach" },
    { label: "For anglers", href: "/anglers" },
    { label: "How it works", href: "/#how" },
    { label: "See the app", href: "/#screenshots" },
    { label: "Your people", href: "/clubs" },
    { label: "Trust", href: "/#trust" },
  ],
  hero: {
    eyebrow: "Now in beta · Meet TC Coach",
    brandEyebrow: "Built on the water",
    title: "Every cast teaches your coach something.",
    description:
      "TC Coach is your own fishing coach. The more you tell it, the smarter it gets about how you fish — your water, your patterns, the adjustments that actually work for you.",
    highlights: [
      {
        label: "A plan for your lake",
        value: "Tell TC Coach your lake and how you like to fish. It gives you a plan for this time of year — and says so when it doesn't know your water.",
      },
      {
        label: "Log a fish in seconds",
        value: "Snap it, or pick an old photo. The catch keeps the photo's date, so past trips count too.",
      },
      {
        label: "Learn what works for you",
        value: "Your catches become your record: your best lures, conditions and lakes — lake by lake — plus 30 trophies to chase.",
      },
    ],
    statRibbon: "A plan for your lake · Pick up past chats · Bite forecast · Log a fish from an old photo · 30 trophies · Lessons that fit how you fish · Your spots stay yours.",
  },
  what: {
    id: "what",
    title: "What makes Trophy Cast different",
    summary:
      "Every fishing app tracks catches. Trophy Cast learns from them — so the time you put in actually makes you better.",
    items: [
      {
        emoji: "🧠",
        title: "It learns how YOU fish",
        description:
          "Log a catch. Tell it what you were thinking, what you changed, what the water looked like. Over time it connects dots you'd miss — your best conditions, your go-to patterns, the adjustments that work for YOU.",
      },
      {
        emoji: "📈",
        title: "You can see yourself getting better",
        description:
          "Your own catch photos become your trophies. Your waters fill in. Your personal bests move. It's the proof that the hours are adding up to something.",
      },
      {
        emoji: "🎣",
        title: "No club needed",
        description:
          "Fish on your own and get your own TC Coach from day one. Got a family that fishes? You can make a family group too.",
      },
    ],
  },
  how: {
    id: "how",
    title: "How it works",
    tagline: "Fish → Log → Get better",
    steps: [
      {
        emoji: "📸",
        title: "Fish & log",
        description:
          "Snap a photo, pick an old one, or type it in. With location on, Trophy Cast adds the weather, barometric pressure, and moon phase for you.",
      },
      {
        emoji: "🧠",
        title: "Ask TC Coach",
        description:
          "Ask about your catch, your lake, or your next trip. TC Coach answers from the fish you've logged and the conditions, not generic tips.",
      },
      {
        emoji: "🏆",
        title: "Unlock & level up",
        description:
          "Every catch moves you closer to your next trophy and shapes the lessons TC Coach picks for you. See your progress right away — then come back next trip to keep it going.",
      },
    ],
  },
  anglers: {
    id: "anglers",
    title: "Built for anglers first",
    description:
      "Whether you fish bass, walleye, trout, or everything in between — Trophy Cast adapts to how you fish, not the other way around. The more you use it, the more it gives back.",
    bulletPoints: [
      { emoji: "🕰️", text: "Got old fishing photos? Log them. The catch keeps the photo's date, so last season's fish count too." },
      { emoji: "🌅", text: "A bite forecast on your home screen — one honest verdict on whether today is worth fishing, one reason why, and your best window." },
      { emoji: "🏆", text: "30 trophies to chase — from First Catch to 10 Bass Day. The Trophy Room shows you the three you're closest to." },
      { emoji: "📚", text: "Lessons picked for how you fish — a bass angler doesn't get buried in trout tips. Short reads you can finish at the ramp." },
      { emoji: "🌦️", text: "Weather that matters for fishing — barometric pressure, wind, and moon phase, saved with each catch when location is on." },
      { emoji: "🗺️", text: "A catch map only you can see. Fish logged with a location show up as pins, colored by species." },
      { emoji: "🎬", text: "Video notes — record a quick clip when you're on a pattern and keep your own library of what worked." },
      { emoji: "🎙️", text: "Hands full? Anglers 18 and older can say the catch out loud and Trophy Cast fills it in. Anyone can type it." },
      { emoji: "📸", text: "Proud of one? Make a share card with your fish, the size, and the lake name. Never your exact spot." },
    ],
    seeAll: { label: "Everything for anglers", href: "/anglers" },
  },
  coachInsights: {
    id: "coach",
    title: "TC Coach — it's paying attention",
    // The one place the word "AI" is allowed (Tai, 2026-12-23): same words as the label in the app.
    aiLabel: "TC Coach is AI, not a person.",
    description:
      "Log a catch and something quietly gets smarter. TC Coach remembers what you throw, where your confidence is, what worked when the pressure dropped — and coaches you like it's been in the boat all season. It doesn't tell you how to fish. It shows you how YOU fish, and helps you do it better.",
    bullets: [
      { emoji: "🗺️", text: "New to a lake? Tell TC Coach your lake and how you like to fish, and it gives you a plan for this time of year — and says so when it doesn't know your water." },
      { emoji: "🎯", text: "The more you fish, the better it knows you. Every catch you log gives it more to work with." },
      { emoji: "📊", text: "Ask before a trip. It looks at the season, the weather, and YOUR fish from that water — not someone else's averages." },
      { emoji: "🔒", text: "Your spots stay yours. TC Coach never shows them, or your chats, to another angler." },
      { emoji: "💬", text: "Pick up any past chat right where you left off." },
      { emoji: "🎙️", text: "Anglers 18 and older can also talk to TC Coach out loud. Everyone 13 and up can type." },
    ],
    seeAll: { label: "More about TC Coach", href: "/coach" },
  },
  gamificationLoop: {
    id: "loop",
    title: "See yourself get better",
    tagline: "Catch → Log → Learn",
    description:
      "Trophy Cast isn't just a fishing log. Every fish you log teaches your coach, moves you toward trophies, and adds to a record of what works for you.",
    features: [
      {
        emoji: "🏆",
        title: "30 trophies to earn",
        description:
          "First Catch, 10 Bass Day, Lake Specialist, Skunk-Proof — each trophy tracks a real fishing milestone. Earn them through effort, not luck.",
      },
      {
        emoji: "📚",
        title: "Lessons that fit you",
        description:
          "TC Coach picks lessons for the fish you chase and the way you fish. The more you log, the better the picks get.",
      },
      {
        emoji: "🔥",
        title: "Streaks & momentum",
        description:
          "Keep fishing and logging, and your streak grows. Anglers 13 to 17 choose whether to turn streaks on.",
      },
      {
        emoji: "📸",
        title: "Share your wins",
        description:
          "Made a good catch? Make a share card with your fish, its size, and the lake name. Never your exact spot.",
      },
    ],
  },
  clubs: {
    id: "clubs",
    title: "Fish with your people",
    lead:
      "Trophy Cast is built to help every angler get better, and TC Coach is at the heart of it. You don't need a club. Fish on your own, or make a family group. If you're in a club, its page in the app is there for info.",
    items: [
      {
        emoji: "🧠",
        title: "A coach for everyone",
        description:
          "Every angler gets their own TC Coach. It learns from each person's own catches, so a first-timer and a longtime angler both get help that fits them.",
      },
      {
        emoji: "🤝",
        title: "Family groups",
        description:
          "Make a family group and see the family's big fish together on one wall. Kids under 13 don't get their own account.",
      },
      {
        emoji: "🏠",
        title: "Club pages",
        description:
          "Clubs have info pages in the app. Want to join a club? You join through the club itself — clubs handle their own membership.",
      },
      {
        emoji: "🏆",
        title: "Tournaments & Angler of the Year",
        description:
          "Clubs that run tournaments can post results and Angler of the Year standings in Trophy Cast, so members see them in one place.",
      },
    ],
  },
  screenshots: {
    id: "screenshots",
    title: "See the app",
    caption:
      "Real screens from the Trophy Cast app. The angler, the fish, and the Coach answer shown are made up.",
    images: [
      { src: "/screenshots/coach-plan.png", alt: "TC Coach chat with a plan for Chatfield Reservoir built from the angler's own fish", label: "A plan from TC Coach", comingSoon: false },
      { src: "/screenshots/tc-coach.png", alt: "The TC Coach page", label: "Your coach's home base", comingSoon: false },
      { src: "/screenshots/log-catch.png", alt: "Log a fish: from an old photo, by voice for adults, or typed in", label: "Log a fish your way", comingSoon: false },
      { src: "/screenshots/home-bite.png", alt: "Today's bite call for the angler's home lake", label: "Today's bite call", comingSoon: false },
      { src: "/screenshots/catch-weather.png", alt: "A saved catch with its weather, pressure, wind, and moon phase", label: "Every catch keeps its weather", comingSoon: false },
      { src: "/screenshots/trophy-room.png", alt: "Trophy Room showing the three trophies the angler is closest to", label: "Trophy Room", comingSoon: false },
    ],
  },
  trust: {
    id: "trust",
    title: "Trust + transparency",
    pillars: [
      {
        emoji: "🔒",
        title: "Your spots stay yours",
        description:
          "Your fishing spots, map pins, and patterns are private to your account. We never show them to other anglers, put them on a public map, or sell them.",
      },
      {
        emoji: "🗑️",
        title: "Leave any time",
        description:
          "Delete your account yourself in the app (Settings, then Delete my account), or from trophycast.app/delete-account. Your Coach notes, fish log, and spots go with it.",
      },
      {
        emoji: "💻",
        title: "Works on any device",
        description:
          "Open Trophy Cast in any browser — phone, tablet, or desktop. No app store needed.",
      },
    ],
  },
  midCta: {
    message:
      "Fish solo or with family — no club needed. Join the waitlist and we'll email you when it's your turn.",
  },
  finalCta: {
    id: "waitlist",
    title: "Get on the waitlist",
    description:
      "Trophy Cast is in beta and not open to the public yet. Leave your email and we'll let you know when it's your turn to meet TC Coach.",
    message: "Leave your email and we'll be in touch.",
  },
  footer: {
    motto: "Where Every Cast Counts.",
    tagline: "Fish more. Learn faster. Connect deeper.",
    aiDisclaimer: "TC Coach is AI, not a person. Trophy Cast is in beta and not open to the public yet.",
    ageNote: "Trophy Cast is for anglers 13 and older.",
    links: [
      { label: "TC Coach", href: "/coach" },
      { label: "For anglers", href: "/anglers" },
      { label: "Your people", href: "/clubs" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "SMS consent", href: "/sms-consent" },
      { label: "Delete account", href: "/delete-account" },
      { label: "Email", href: "mailto:cast@trophycast.app" },
    ],
  },
};

export type SiteContent = typeof siteContent;
