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
    email: "hello@trophycast.app",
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
    questions: "Questions? Email hello@trophycast.app",
    questionsHref: "mailto:hello@trophycast.app",
  },
  nav: [
    { label: "TC Coach", href: "/coach" },
    { label: "For anglers", href: "/anglers" },
    { label: "How it works", href: "/#how" },
    { label: "Your people", href: "/clubs" },
    { label: "The loop", href: "/#loop" },
    { label: "Screenshots", href: "/#screenshots" },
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
    statRibbon: "Talk to TC Coach by voice · Pick up past chats · Bite forecast · Log a fish from an old photo · 30 trophies · Lessons that fit how you fish · Your spots stay yours.",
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
          "Join on your own and get your own TC Coach from day one. Fish solo, or with family and friends — the point isn't the app, it's getting out on the water.",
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
          "Snap a photo, speak your catch details — species, weight, lure, what you were thinking. Trophy Cast captures weather, GPS, barometric pressure, and moon phase automatically.",
      },
      {
        emoji: "🧠",
        title: "TC Coach responds",
        description:
          "Your coach reads the catch, the conditions, and your day — then gives you one specific insight. Not generic tips. YOUR patterns.",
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
      { emoji: "🎙️", text: "Voice-first logging — record catches without putting down your rod. Speak naturally and it handles the rest." },
      { emoji: "🌦️", text: "Real-time weather with barometric pressure, moon phases, and conditions scoring — know what the fish know before you hit the water." },
      { emoji: "🗺️", text: "Interactive catch map shows every fish you've logged, colored by species, with GPS pins on the water." },
      { emoji: "🏆", text: "30 trophies to chase — from Photo Pro to 10 Bass Day. Your own catch photo becomes the trophy, and the room shows you the three you're closest to." },
      { emoji: "📚", text: "Lessons picked for how you fish — a bass angler doesn't get buried in trout tips. Short reads you can finish at the ramp." },
      { emoji: "🕰️", text: "Got old fishing photos? Log them. The catch keeps the photo's date, so last season's fish count too." },
      { emoji: "🌅", text: "A bite forecast on your home screen — one honest verdict on whether today is worth fishing, one reason why, and your best window." },
      { emoji: "🎬", text: "Video notes on the water — record a quick clip when you're on a pattern, build a personal library of techniques tied to real catches." },
      { emoji: "💬", text: "Group chats for your crew — make a group like 'Jig Fishing Crew' or 'Weekend Crew' and share catch photos with the people you fish with." },
    ],
  },
  coachInsights: {
    id: "coach",
    title: "TC Coach — it's paying attention",
    description:
      "Log a catch and something quietly gets smarter. TC Coach remembers what you throw, where your confidence is, what worked when the pressure dropped — and coaches you like it's been in the boat all season. It doesn't tell you how to fish. It shows you how YOU fish, and helps you do it better.",
    bullets: [
      { emoji: "🎯", text: "The more you fish, the better it knows you. Every catch teaches it something new about how you operate on the water." },
      { emoji: "📊", text: "Pre-trip read-outs matched against YOUR history on YOUR water — not someone else's averages." },
      { emoji: "🏆", text: "It knows your trophy progress. Unlock Photo Pro and it celebrates. One catch away from a milestone? It'll remind you." },
      { emoji: "🔒", text: "Your spots never go anywhere — not to the internet, not to other anglers, not to us. Only you see your coaching." },
      { emoji: "🎙️", text: "Talk it out. Type, or call TC Coach and just talk — then pick up any past chat right where you left off." },
      { emoji: "🗺️", text: "New to a lake? Tell TC Coach your lake and how you like to fish, and it gives you a plan for this time of year — and says so when it doesn't know your water." },
    ],
  },
  gamificationLoop: {
    id: "loop",
    title: "The engagement loop",
    tagline: "Catch → Log → Learn → Unlock → Repeat",
    description:
      "Trophy Cast isn't just a fishing log — it's a system designed to get you outside more. Every catch feeds your coach, moves you toward trophies, and builds your fishing identity. The loop is simple: the more you fish, the more you unlock. The more you unlock, the more you want to fish.",
    features: [
      {
        emoji: "🏆",
        title: "30 trophies to earn",
        description:
          "Photo Pro, 10 Bass Day, Lake Specialist, Skunk-Proof — each trophy tracks a real fishing milestone. Earn them through effort, not luck.",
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
          "Keep fishing and logging, and your streak grows. It's proof you're putting in the work.",
      },
      {
        emoji: "📸",
        title: "Share your wins",
        description:
          "Unlock a trophy? Generate a screenshot-ready share card — your trophy name, your photo, your stats. Show your crew what you earned.",
      },
    ],
  },
  clubs: {
    id: "clubs",
    title: "Fish with your people",
    lead:
      "Trophy Cast is built to help every angler get better, and TC Coach is at the heart of it. You don't need a club. Fish on your own, or bring your family and friends along and cheer each other on. If you're in a club, its page in the app is there for info.",
    items: [
      {
        emoji: "🧠",
        title: "A coach for everyone",
        description:
          "Every angler gets their own TC Coach. It learns from each person's own catches, so a first-timer and a longtime angler both get help that fits them.",
      },
      {
        emoji: "🤝",
        title: "Family and friends",
        description:
          "Fish with the people you care about. Share the day, celebrate each other's catches, and cheer each other on.",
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
      "Real screens from the live Trophy Cast app — built with anglers, tested on the water.",
    images: [
      {
        src: "/screenshots/home-dashboard.png",
        alt: "Trophy Cast home dashboard with weather, streak tracking, and trophy carousel",
        label: "Home dashboard",
        comingSoon: false,
      },
      {
        src: "/screenshots/log-catch.png",
        alt: "Voice-first catch logging with photo capture",
        label: "Catch logging",
        comingSoon: false,
      },
      {
        src: "/screenshots/tc-coach.png",
        alt: "TC Coach insights drawn from your own catch history",
        label: "TC Coach",
        comingSoon: false,
      },
      {
        src: "/screenshots/trophy-room.png",
        alt: "Trophy Room — 30 trophies to earn, with collection progress",
        label: "Trophy Room",
        comingSoon: false,
      },
      {
        src: "/screenshots/tournament-info.png",
        alt: "Tournament info with schedule, launch times, and registration",
        label: "Tournaments",
        comingSoon: false,
      },
      {
        src: "/screenshots/my-catches.png",
        alt: "My Catches — every catch sorted and filtered by species, lure, and water",
        label: "My Catches",
        comingSoon: false,
      },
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
          "Other fishing apps burn spots — yours never leave your account. Your GPS points, your fishing spots, and your patterns are locked to you. Not other users, not the internet, not us. Nobody.",
      },
      {
        emoji: "🗑️",
        title: "Leave any time",
        description:
          "Delete your account yourself in the app (Settings, then Delete my account), or from trophycast.app/delete-account. Your Coach notes, fish log, and spots are wiped.",
      },
      {
        emoji: "💻",
        title: "Works on any device",
        description:
          "Open Trophy Cast in any browser — phone, tablet, or desktop. No app store download required. You're fishing in seconds.",
      },
    ],
  },
  midCta: {
    message:
      "Fish solo or bring your crew — no club needed. Join the waitlist and we'll email you when it's your turn.",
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
    aiDisclaimer: "Trophy Cast is in beta and not open to the public yet.",
    ageNote: "Trophy Cast is for anglers 13 and older.",
    links: [
      { label: "TC Coach", href: "/coach" },
      { label: "For anglers", href: "/anglers" },
      { label: "Your people", href: "/clubs" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "SMS consent", href: "/sms-consent" },
      { label: "Delete account", href: "/delete-account" },
      { label: "Email", href: "mailto:hello@trophycast.app" },
    ],
  },
};

export type SiteContent = typeof siteContent;
