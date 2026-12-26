import { currentCohort } from "./bootcamps";
import { testimonials as siteTestimonials } from "./testimonials";

/** The site’s existing testimonials are from AI App Development students. */
const appTestimonials = siteTestimonials.map((t) => ({ quote: t.quote, name: t.name, role: t.role, location: t.location }));

/**
 * "Mastery" masterclasses: 3-evening live sales-letter pages.
 *   /AgentMastery · /AppMastery · /AutomationMastery
 * Each one's registrations are stored under its own `id` (see /admin/registrations).
 *
 * ⚠️ CONFIRM BEFORE PROMOTING: dates, times, prices and replay windows are promises to buyers.
 * The copy is written in Daniel's voice. Read it through and change anything that isn't true for you.
 */

export const masteryRoutes = ["agent-mastery", "app-mastery", "automation-mastery"] as const;
export type MasteryRoute = (typeof masteryRoutes)[number];

export interface MasteryProgram {
  route: MasteryRoute;
  /** Registrations are stored under this cohort id. */
  id: string;
  path: string;
  name: string;
  title: string;
  dates: string;
  /** Shown under the countdown, e.g. "Starts Friday, January 1 · 3:00 PM WAT". */
  starts: string;
  schedule: string;
  startsAt: string;
  /** USD price, shown on the page and charged on Selfany. */
  price: number;
  compareAtPrice: number | null;
  /** Naira price charged through Flutterwave. Leave null to hide the naira option. */
  priceNGN: number | null;
  /** Selfany checkout link for this masterclass. Leave "" to fall back to WhatsApp payment. */
  selfanyUrl: string;
  /**
   * The pre-recorded webinar students get after paying (YouTube unlisted, Vimeo, Google Drive…).
   * Shown as a Watch / Download button on the /thank-you page from `startsAt` onwards (locked with a countdown before that).
   * Leave "" to point students to their Selfany receipt email.
   */
  webinarUrl: string;
  replay: string;
  /** Shown on this page only. Real, consented quotes. */
  testimonials: MasteryTestimonial[];
  hero: { headline: string; highlight: string; sub: string };
  problem: { title: string; titleRed: string; intro: string; pains: { lead: string; body: string }[]; use: string; build: string; after: string };
  opportunity: { title: string; paragraphs: string[]; tasks: { task: string; tag: string }[]; closing: string };
  check: { title: string; titleUnderline: string; groups: { emoji: string; title: string; items: string[] }[] };
  distinction: { title: string; most: string[]; after: string[]; note: string };
  curriculum: { subtitle: string; days: { title: string; body: string; tags: string[] }[]; cash: { title: string; body: string } };
  deliverables: { emoji: string; title: string; body: string }[];
  forYou: string[];
  notForYou: string[];
  faqs: { question: string; answer: string }[];
  closingQuote: string;
}

export interface MasteryTestimonial {
  quote: string;
  name: string;
  role: string;
  location?: string;
}

export const priceLabel = (p: Pick<MasteryProgram, "price">) => `$${p.price} USD`;
export const nairaLabel = (amount: number) => `₦${amount.toLocaleString("en-NG")}`;

/**
 * The 3-masterclass bundle, offered on every Mastery page.
 * Registrations are stored under `id` with route "mastery-bundle".
 */
export const masteryBundle = {
  route: "mastery-bundle" as const,
  id: "mastery-bundle-2027-01",
  name: "Mastery Bundle",
  title: "All 3 Mastery Masterclasses",
  dates: "January 1–3, 2027",
  price: 35,
  /** Naira price charged through Flutterwave. Leave null to hide the naira option. */
  priceNGN: 52183 as number | null,
  /** Selfany checkout link for the bundle. Leave "" to fall back to WhatsApp payment. */
  selfanyUrl: "https://selfany.com/aibundlemastery",
  webinarUrl: "",
};
export type MasteryTicketRoute = MasteryRoute | typeof masteryBundle.route;

/** Product names as they appear on Selfany, the /Mastery picker and the /thank-you page. */
export const masteryProductNames: Record<MasteryTicketRoute, string> = {
  "app-mastery": "AI App Development Mastery",
  "automation-mastery": "AI Automation Mastery",
  "agent-mastery": "AI Agents Mastery",
  "mastery-bundle": "AI Mastery Bundle",
};

/**
 * Where students land after paying (e.g. your course app's dashboard).
 * Set NEXT_PUBLIC_STUDENT_DASHBOARD_URL; until then they see a confirmation page on this site.
 * In Selfany, set each product's post-purchase redirect to https://aimonipoint.com/thank-you?for=<route>
 * (agent-mastery, app-mastery, automation-mastery or mastery-bundle): it thanks the student, links to this
 * dashboard and offers the next AIMoniPoint products.
 */
export const studentDashboardUrl = process.env.NEXT_PUBLIC_STUDENT_DASHBOARD_URL?.trim() || "";

/** FAQs every masterclass shares. */
function commonFaqs(p: { replay: string; schedule: string; price: number; priceNGN: number }) {
  return [
    {
      question: "Is it live or pre-recorded?",
      answer: `It's live online over three evenings (${p.schedule}). You can ask questions as we build. Day 3 is a hands-on build, so you need to be there for it.`,
    },
    {
      question: "What if I miss a session?",
      answer: `Every session is recorded and you get ${p.replay}. Day 3's supervised build is most valuable live, so try to attend it.`,
    },
    {
      question: "What do I need to attend?",
      answer: "A laptop or desktop computer, a stable internet connection and a free Google account. We set up every other tool together on Day 1.",
    },
    {
      question: "Will I definitely make money?",
      answer: "No honest person can promise that. You'll leave with a sellable skill, something you've built and a plan to land your first client. What you earn depends on the work you put in after the masterclass.",
    },
    {
      question: "How do I pay and confirm my seat?",
      answer: `Fill in the short registration form, then pay securely online: $${p.price} USD (${nairaLabel(p.priceNGN)}) for one masterclass, or $${masteryBundle.price} USD (${nairaLabel(masteryBundle.priceNGN ?? 0)}) for all three. Pay by card in US dollars and your bank converts it to your own currency, or pay in naira through Flutterwave where available. The local-currency amounts on this page are estimates to help you plan. Your seat is confirmed as soon as payment goes through, and joining links are sent before Day 1.`,
    },
    {
      question: "Can I join all three masterclasses?",
      answer: `Yes. The Mastery Bundle gets you Agent Mastery, App Mastery and Automation Mastery for $${masteryBundle.price} USD instead of $${p.price * 3}. Choose "All 3 masterclasses" on the registration form.`,
    },
    {
      question: "Can I get a refund?",
      answer: "Yes. You get a full refund if you cancel more than 7 days before the masterclass starts. See the Refund Policy for details.",
    },
  ];
}

const forYouBase = [
  "You want a new income stream in 2027, not just another AI tip",
  "You're not technical, but you're serious about learning",
  "You've tried AI tools and felt they weren't paying off for you",
  "You can commit three evenings to actually building something",
];

const notForYouBase = [
  "You're looking for a magic button that makes money with no work",
  "You're not willing to show up and implement",
  "You want theory without practice",
  "You're expecting guaranteed income. Nobody honest can promise that",
];

const agentSchedule = "Fri – Sun · 3:00 PM WAT (2:00 PM GMT) · about 2 hours a day";
const agent: MasteryProgram = {
  route: "agent-mastery",
  id: "agent-mastery-2027-01",
  path: "/AgentMastery",
  name: "Agent Mastery",
  title: "Agent Mastery Masterclass",
  dates: "January 1–3, 2027",
  starts: "Starts Friday, January 1 · 3:00 PM WAT",
  schedule: agentSchedule,
  startsAt: "2027-01-01T15:00:00+01:00",
  price: 15,
  compareAtPrice: null,
  replay: "14-day replay access",
  priceNGN: 22364,
  selfanyUrl: "https://selfany.com/aiagentsmastery",
  webinarUrl: "",
  testimonials: [
    { quote: "Dan, well done! Your course is good and explanatory.", name: "Joy", role: "AI Agents student", location: "Canada" },
    { quote: "I thought I knew a few things until I took time to watch your course. I have picked up a lot from you. Well done, Daniel.", name: "Cecilia", role: "AI Agents student" },
    { quote: "I would be happy to take your full AI course after seeing your Agent course.", name: "Lawson", role: "AI Agents student" },
  ],
  hero: {
    headline: "Most People Use AI for Free.",
    highlight: "In 3 Evenings, I'll Show You How to Build AI Agents That Businesses Pay You For.",
    sub: "You'll build a working AI agent with no code, then learn exactly how to package it, price it and sell it. That's a brand-new income stream, in 3 focused days.",
  },
  problem: {
    title: "Everyone is talking about AI.",
    titleRed: "Almost nobody is getting paid for it.",
    intro: "Here's what's actually happening out there…",
    pains: [
      { lead: "They watch hours of AI tutorials.", body: "They take notes. They feel productive. They close the laptop… and their bank account looks exactly the same." },
      { lead: "They try to build something and hit a wall.", body: "API keys, webhooks, a step the video skipped. The tool looks different from the tutorial. They give up and go back to chatting with ChatGPT." },
      { lead: "They pay for AI every month, and AI never pays them.", body: "Subscriptions to tools they barely use. Meanwhile, businesses around them would happily pay someone to build an agent that answers customers and follows up leads, if only they knew someone who could." },
    ],
    use: "USE AI",
    build: "BUILD AI that businesses pay for",
    after: "That difference is everything. A user pays for AI. A builder gets paid for it.",
  },
  opportunity: {
    title: "The Work Businesses Will Pay an AI Agent to Do",
    paragraphs: [
      "I've spent over a decade building software and data systems, and I now build AI agents for small and medium businesses. I've taught these skills to more than 400 students across Canada, the US, the UK, Europe and Nigeria.",
      "Here's what I see every week: business owners drowning in repetitive work that an AI agent could handle, day and night. Every one of these is a job you can build and get paid for.",
    ],
    tasks: [
      { task: "Answering customer questions on WhatsApp", tag: "Agent-ready" },
      { task: "Booking appointments and sending reminders", tag: "Agent-ready" },
      { task: "Following up every new lead in seconds", tag: "Agent-ready" },
      { task: "Writing posts, captions and newsletters", tag: "Agent-ready" },
      { task: "Sorting email and drafting replies", tag: "Agent-ready" },
    ],
    closing: "One agent can do all of this, every single day, without a salary. Businesses know they need it. Very few people around them can build it. That gap is your income.",
  },
  check: {
    title: "How to Know This Skill Can",
    titleUnderline: "Pay You",
    groups: [
      { emoji: "⏳", title: "You have the time", items: ["You can find a few hours a week outside your job or business.", "You'd rather build something once and get paid for it again and again."] },
      { emoji: "💸", title: "You want more income", items: ["Your salary or business income alone isn't enough for the life you want.", "You want an income stream that isn't tied to one employer or one country."] },
      { emoji: "🤝", title: "You know businesses", items: ["You know business owners who complain about answering the same messages all day.", "You've seen a business lose a sale because nobody replied fast enough."] },
      { emoji: "🧠", title: "You're ready to learn", items: ["You've used ChatGPT and thought, \"there must be more to this\".", "You can follow step-by-step instructions, even if you've never coded."] },
    ],
  },
  distinction: {
    title: "Using AI vs. Getting Paid for AI.",
    most: [
      "Watching tutorials, taking notes, getting excited",
      "Copying prompts from social media threads",
      "Using ChatGPT like a search engine",
      "Paying for AI subscriptions every month",
      "Closing the laptop with nothing built",
      "Hoping AI won't take their job",
    ],
    after: [
      "Building agents that do real work on their own",
      "Connecting AI to WhatsApp, email, sheets and calendars",
      "Showing businesses a working demo, not a pitch",
      "Charging a setup fee plus a monthly care plan",
      "Running agents in your own business too",
      "Being the person businesses call about AI",
    ],
    note: "Most AI teachers are tech people talking to tech people. I've worked as a software engineer and a data engineer, but I teach everyday people. If you can use WhatsApp, you can follow this.",
  },
  curriculum: {
    subtitle: "How to build AI agents and get paid for them. Three evenings. One new income stream.",
    days: [
      { title: "Agent Creation: Building From Zero", body: "We start at the beginning. You'll learn exactly how AI agents work, set up your free toolkit, and build your first agent, one that receives a message, thinks and replies on its own. No assumptions about what you already know.", tags: ["Agent architecture", "First build", "Knowledge & prompts"] },
      { title: "Money-Making Agents: Work Businesses Pay For", body: "Now we go deeper. You'll connect agents to WhatsApp, email, Google Sheets and calendars, and build the two agents small businesses buy most: an AI receptionist and a lead follow-up agent, with guardrails so clients can trust them.", tags: ["Integrations", "Lead capture", "Booking", "Guardrails"] },
      { title: "Supervised Build: You Build, I Watch", body: "Day three is not more teaching. It's implementation, with me in the room. You build your own working agent during this session, with live feedback. Not after. During. You don't leave without something that works.", tags: ["Live build", "Real-time feedback", "Working agent"] },
    ],
    cash: { title: "And Then: How to Turn This Into Cash", body: "We finish by turning your agent into an offer: what to build for whom, how to price a setup fee and a monthly care plan, how to demo it, and exactly what to say to land your first client. There are businesses everywhere that need this skill and almost nobody near them who can deliver it." },
  },
  deliverables: [
    { emoji: "🤖", title: "A Working AI Agent", body: "Built, tested and running. Not a concept. A real agent doing a real task." },
    { emoji: "🎯", title: "A Demo That Sells", body: "Something you can show a business owner instead of trying to explain it." },
    { emoji: "💵", title: "A Ready-to-Sell Offer", body: "What you'll build, what's included, and what to charge for setup and monthly care." },
    { emoji: "📇", title: "A First-Client Plan", body: "Who to approach, where to find them and the message to send." },
    { emoji: "🔁", title: "Recurring Income Know-How", body: "How one build becomes a monthly care plan that pays you every month." },
    { emoji: "🏆", title: "A Skill Few People Have", body: "Most people around you use AI. You'll be the one who builds with it." },
  ],
  forYou: [...forYouBase, "You want to offer AI agent services to businesses", "You run a business and want agents doing the repetitive work"],
  notForYou: notForYouBase,
  faqs: [
    { question: "Do I need to know how to code?", answer: "No. Not even close. We build with visual, no-code tools and every step is shown live." },
    ...commonFaqs({ replay: "14-day replay access", schedule: agentSchedule, price: 15, priceNGN: 22364 }),
    { question: "Can I sell what I build to businesses?", answer: "Yes. That's the whole point. Day 3 covers packaging, pricing and finding your first client, so you leave with an offer, not just a demo." },
  ],
  closingQuote: "Using AI saves you time. Building AI pays you. I want you on the side that gets paid.",
};

const appSchedule = "Fri – Sun · 5:00 PM WAT (4:00 PM GMT) · about 2 hours a day";
const app: MasteryProgram = {
  route: "app-mastery",
  id: "app-mastery-2027-01",
  path: "/AppMastery",
  name: "App Mastery",
  title: "App Mastery Masterclass",
  dates: "January 1–3, 2027",
  starts: "Starts Friday, January 1 · 5:00 PM WAT",
  schedule: appSchedule,
  startsAt: "2027-01-01T17:00:00+01:00",
  price: 15,
  compareAtPrice: null,
  replay: "14-day replay access",
  priceNGN: 22364,
  selfanyUrl: "https://selfany.com/aiappmastery",
  webinarUrl: "",
  testimonials: appTestimonials,
  hero: {
    headline: "You Don't Need to Be a Developer Anymore.",
    highlight: "In 3 Evenings, I'll Show You How to Build Real AI Apps, and Get Paid to Build Them.",
    sub: "With today's AI coding tools, you describe the app and AI writes the code. You'll ship a live AI app of your own, then learn how to sell apps to businesses or launch your own micro-SaaS.",
  },
  problem: {
    title: "Everyone has an app idea.",
    titleRed: "Almost nobody ships one.",
    intro: "Here's what usually happens…",
    pains: [
      { lead: "They think they need to learn to code first.", body: "So they buy a 60-hour programming course, get stuck on chapter three, and the idea dies in a notebook." },
      { lead: "They try an AI app builder and get lost.", body: "The demo looked magic. Then the app breaks, the login doesn't work, and they have no idea how to fix it or put it online." },
      { lead: "They pay developers, or never start.", body: "Quotes for thousands of dollars for a simple app. Meanwhile, the people who can build quickly with AI are charging those same fees." },
    ],
    use: "WATCH AI BUILD DEMOS",
    build: "SHIP APPS people pay for",
    after: "That difference is everything. One group consumes demos. The other sends invoices.",
  },
  opportunity: {
    title: "The Apps Businesses Will Pay You to Build",
    paragraphs: [
      "I've worked as a software engineer and a data engineer for over a decade, and I now build AI apps for small and medium businesses. I've taught these skills to more than 400 students in five countries.",
      "What used to take a team of developers months, one person with the right AI tools can now ship in days. Small businesses want simple, useful apps, and they'll pay for them.",
    ],
    tasks: [
      { task: "Customer portals and booking apps", tag: "Buildable" },
      { task: "AI quote and proposal generators", tag: "Buildable" },
      { task: "Internal dashboards and trackers", tag: "Buildable" },
      { task: "AI chat assistants trained on a business's documents", tag: "Buildable" },
      { task: "Niche tools you sell as a monthly subscription", tag: "Buildable" },
    ],
    closing: "Each of these is something a business will pay for, or something you can sell to hundreds of people as your own product. AI writes the code. You bring the idea and the client.",
  },
  check: {
    title: "How to Know This Skill Can",
    titleUnderline: "Pay You",
    groups: [
      { emoji: "💡", title: "You have ideas", items: ["You've had an app idea for months but never built it.", "You've noticed a tool that's missing in your industry."] },
      { emoji: "💸", title: "You want more income", items: ["You want income from products or projects, not just a salary.", "You'd like something that earns while you sleep, like a subscription app."] },
      { emoji: "🤝", title: "You know businesses", items: ["You know business owners still running everything on paper or WhatsApp.", "You've seen a business pay a developer far too much for something simple."] },
      { emoji: "🧠", title: "You're ready to learn", items: ["You're curious about AI coding tools but don't know where to start.", "You can follow step-by-step instructions, even if you've never coded."] },
    ],
  },
  distinction: {
    title: "Watching AI Demos vs. Shipping AI Apps.",
    most: [
      "Watching \"I built an app in 10 minutes\" videos",
      "Starting coding courses they never finish",
      "Keeping app ideas in a notes app for years",
      "Paying developers for simple tools",
      "Stuck the moment something breaks",
      "Nothing live, nothing to sell",
    ],
    after: [
      "Describing an app and guiding AI to build it",
      "Fixing bugs with AI instead of giving up",
      "Adding logins, databases and payments",
      "Putting your app online with a real link",
      "Selling apps to businesses, or as your own product",
      "Having a portfolio that proves you can build",
    ],
    note: "I've spent years as a software engineer, so I know which parts AI handles well and which parts trip beginners up. I'll walk you around every one of those traps.",
  },
  curriculum: {
    subtitle: "How to build real AI apps and get paid for them. Three evenings. One live app.",
    days: [
      { title: "From Idea to Working App", body: "We start from zero. You'll set up your AI coding toolkit, learn how to describe an app so AI builds it properly, and get your first app running. No programming background needed.", tags: ["AI coding tools", "Prompting for apps", "First build"] },
      { title: "Make It Real: Data, Logins, AI and Going Live", body: "Now we turn a demo into a product. You'll add a database, user logins and an AI feature, learn to fix problems with AI's help, and put your app online with a real link you can share.", tags: ["Database", "Authentication", "AI features", "Deployment"] },
      { title: "Supervised Build: You Ship, I Watch", body: "Day three is implementation, with me in the room. You build and launch your own app during this session, with live feedback. Not after. During. You leave with something live.", tags: ["Live build", "Real-time feedback", "Live app"] },
    ],
    cash: { title: "And Then: How to Turn This Into Cash", body: "We finish with the business side: which apps businesses buy, how to scope and price a client project, how to charge monthly for hosting and support, and how to turn a niche tool into your own subscription product." },
  },
  deliverables: [
    { emoji: "🚀", title: "A Live AI App", body: "Built by you, online, with a link you can share." },
    { emoji: "🛠️", title: "A Repeatable Build Process", body: "A step-by-step way to go from idea to live app, again and again." },
    { emoji: "💵", title: "A Ready-to-Sell Offer", body: "How to scope, price and deliver app projects for businesses." },
    { emoji: "📦", title: "A Product Path", body: "How to turn one useful app into a subscription product." },
    { emoji: "🗂️", title: "A Portfolio Piece", body: "Proof that you can build, for clients or employers." },
    { emoji: "🏆", title: "A Skill Few People Have", body: "Most people have ideas. You'll be the one who ships them." },
  ],
  forYou: [...forYouBase, "You have an app idea you've never been able to build", "You want to sell app development to businesses"],
  notForYou: notForYouBase,
  faqs: [
    { question: "Do I need to know how to code?", answer: "No. AI writes the code. You'll learn how to describe what you want, check the result and fix problems with AI's help. Some comfort with computers helps." },
    ...commonFaqs({ replay: "14-day replay access", schedule: appSchedule, price: 15, priceNGN: 22364 }),
    { question: "Will my app really be online?", answer: "Yes. On Day 2 we put apps online with a real link, using free or low-cost hosting." },
  ],
  closingQuote: "An idea in your notes app pays you nothing. A live app with a price tag can. Let's build yours.",
};

const automationSchedule = "Fri – Sun · 7:00 PM WAT (6:00 PM GMT) · about 2 hours a day";
const automation: MasteryProgram = {
  route: "automation-mastery",
  id: "automation-mastery-2027-02",
  path: "/AutomationMastery",
  name: "Automation Mastery",
  title: "Automation Mastery Masterclass",
  dates: "January 1–3, 2027",
  starts: "Starts Friday, January 1 · 7:00 PM WAT",
  schedule: automationSchedule,
  startsAt: "2027-01-01T19:00:00+01:00",
  price: 15,
  compareAtPrice: null,
  replay: "14-day replay access",
  priceNGN: 22364,
  selfanyUrl: "https://selfany.com/aiautomationmastery",
  webinarUrl: "",
  testimonials: [
    { quote: "Daniel has a way of breaking these things down that makes them look very simple, direct and straight to the point.", name: "Ruth", role: "AI Automation student", location: "Canada" },
    { quote: "I really enjoyed your class. You are a good teacher.", name: "Light", role: "AI Automation student", location: "Canada" },
    { quote: "Thank you so much for yesterday’s session, it was a blast. I will update you about my daily progress.", name: "Nurat", role: "AI Automation student", location: "Canada" },
  ],
  hero: {
    headline: "Businesses Waste Hours Every Day on Copy-and-Paste Work.",
    highlight: "In 3 Evenings, I'll Show You How to Automate It with AI, and Get Paid Every Month to Do It.",
    sub: "You'll build real AI automations that move data, send messages and update records on their own, then learn how to sell them to businesses with a monthly retainer.",
  },
  problem: {
    title: "Every business has boring, repetitive work.",
    titleRed: "Almost nobody is getting paid to remove it.",
    intro: "Look around and you'll see it everywhere…",
    pains: [
      { lead: "Staff copy the same data between apps all day.", body: "From the website form to a spreadsheet, from the spreadsheet to an invoice, from the invoice to an email. Every single day, by hand." },
      { lead: "People try automation tools and give up.", body: "They open Zapier or n8n, see a blank canvas full of nodes, and close the tab. The tutorial never matched their business." },
      { lead: "Businesses pay for it in time, mistakes and lost sales.", body: "Missed follow-ups. Wrong numbers. Late invoices. They'd happily pay someone to fix it, if only they knew someone who could." },
    ],
    use: "DO REPETITIVE WORK",
    build: "AUTOMATE IT for money",
    after: "That difference is everything. One person does the task. The other builds the system that does it, and gets paid every month to keep it running.",
  },
  opportunity: {
    title: "The Work Businesses Will Pay You to Automate",
    paragraphs: [
      "I've spent years as a data engineer building pipelines that move information between systems, and I now build AI automations for small and medium businesses. I've taught these skills to more than 400 students across five countries.",
      "Every business I talk to has the same problem: people doing work a machine should do. Each of these is an automation you can build once and charge for every month.",
    ],
    tasks: [
      { task: "Logging new leads and orders to a spreadsheet or CRM", tag: "Automatable" },
      { task: "Sending invoices, receipts and payment reminders", tag: "Automatable" },
      { task: "Replying to and sorting incoming email", tag: "Automatable" },
      { task: "Turning one piece of content into posts for every platform", tag: "Automatable" },
      { task: "Weekly reports that write and send themselves", tag: "Automatable" },
    ],
    closing: "Each automation saves a business hours every week. Build it once, then charge a monthly fee to host, monitor and improve it. That's recurring income.",
  },
  check: {
    title: "How to Know This Skill Can",
    titleUnderline: "Pay You",
    groups: [
      { emoji: "🔁", title: "You spot repetition", items: ["You've caught yourself doing the same task over and over and thought, \"a computer should do this\".", "You like making things run smoothly."] },
      { emoji: "💸", title: "You want recurring income", items: ["You want income that comes in every month, not just one-off gigs.", "You'd like clients who stay with you for years."] },
      { emoji: "🤝", title: "You know businesses", items: ["You know business owners buried in admin, spreadsheets and WhatsApp messages.", "You've seen sales lost because a follow-up was forgotten."] },
      { emoji: "🧠", title: "You're ready to learn", items: ["You're comfortable with spreadsheets and apps, even if you've never coded.", "You can follow step-by-step instructions."] },
    ],
  },
  distinction: {
    title: "Doing the Work vs. Automating It for Money.",
    most: [
      "Copying data between apps by hand",
      "Opening automation tools and closing them again",
      "Following tutorials that don't fit real businesses",
      "Doing the same admin every single week",
      "Charging per hour, so income stops when they stop",
      "Nothing built that runs without them",
    ],
    after: [
      "Building workflows that run on their own, 24/7",
      "Adding AI to read, write and decide inside workflows",
      "Connecting forms, email, sheets, CRMs and WhatsApp",
      "Charging a setup fee plus a monthly retainer",
      "Running automations in your own work too",
      "Being the person businesses call to save time",
    ],
    note: "I've built data pipelines for banking, telecoms and oil & gas companies. Automation is the same idea at small-business scale, and I'll show you how to make it simple.",
  },
  curriculum: {
    subtitle: "How to build AI automations and get paid for them. Three evenings. One new income stream.",
    days: [
      { title: "Automation Foundations: Your First Workflow", body: "We start from zero. You'll learn how triggers, actions and data flow work, set up your tools, and build your first automation that runs on its own. No coding needed.", tags: ["Triggers & actions", "First workflow", "n8n / Make basics"] },
      { title: "AI-Powered Workflows Businesses Buy", body: "Now we add AI. You'll build workflows that read emails, classify leads, write replies and update spreadsheets and CRMs, plus the error handling that makes them reliable enough to sell.", tags: ["AI steps", "Lead & invoice flows", "Integrations", "Reliability"] },
      { title: "Supervised Build: You Automate, I Watch", body: "Day three is implementation, with me in the room. You build a complete automation for a real business process during this session, with live feedback. Not after. During.", tags: ["Live build", "Real-time feedback", "Working automation"] },
    ],
    cash: { title: "And Then: How to Turn This Into Cash", body: "We finish with the business side: how to find the most valuable process to automate, how to price a setup fee and a monthly retainer, how to show a business the hours you'll save, and exactly what to say to land your first client." },
  },
  deliverables: [
    { emoji: "⚙️", title: "Working AI Automations", body: "Built by you and running on their own." },
    { emoji: "🧩", title: "A Workflow Toolkit", body: "Reusable patterns for leads, invoices, email and reports." },
    { emoji: "💵", title: "A Ready-to-Sell Offer", body: "What to automate, what's included, and what to charge." },
    { emoji: "🔁", title: "A Retainer Model", body: "How to turn one build into income that comes in every month." },
    { emoji: "📇", title: "A First-Client Plan", body: "Who to approach, where to find them and the message to send." },
    { emoji: "🏆", title: "A Skill Few People Have", body: "Everyone complains about admin. You'll be the one who makes it disappear." },
  ],
  forYou: [...forYouBase, "You want to sell automation services with a monthly retainer", "You run a business drowning in admin"],
  notForYou: notForYouBase,
  faqs: [
    { question: "Do I need to know how to code?", answer: "No. We build with visual tools like n8n and Make, where you connect steps on a canvas. Every step is shown live." },
    ...commonFaqs({ replay: "14-day replay access", schedule: automationSchedule, price: 15, priceNGN: 22364 }),
    { question: "Which tools will we use?", answer: "Mainly n8n, with notes on Make and Zapier, plus Google Sheets, Gmail, WhatsApp and an AI model. We use free tiers wherever possible." },
  ],
  closingQuote: "Every business has work a machine should be doing. Learn to build that machine, and get paid every month to keep it running.",
};

export const masteryPrograms: MasteryProgram[] = [agent, app, automation];

export function getMasteryProgram(route: string) {
  return masteryPrograms.find((p) => p.route === route);
}

/** Cohorts the admin dashboard can switch between. The first is the default. */
export const registrationCohorts = [
  { id: currentCohort.id, title: currentCohort.title, path: currentCohort.path },
  ...masteryPrograms.map((p) => ({ id: p.id, title: `${p.title}, ${p.dates}`, path: p.path })),
  { id: masteryBundle.id, title: `${masteryBundle.title} (bundle)`, path: masteryPrograms[0].path },
];

export function getRegistrationCohort(id: string | string[] | undefined) {
  return registrationCohorts.find((c) => c.id === id) ?? registrationCohorts[0];
}

/** Display name for a stored registration route. */
export function routeLabel(route: string, bootcampTrack?: string) {
  return bootcampTrack ?? getMasteryProgram(route)?.name ?? (route === masteryBundle.route ? masteryBundle.name : route);
}
