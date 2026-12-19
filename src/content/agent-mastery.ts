import { currentCohort } from "./bootcamps";

/**
 * Agent Mastery: a 3-day live masterclass on building AI agents and getting paid for them.
 * Landing page: /AgentMastery. Registrations are stored under `id` (see /admin/registrations?cohort=…).
 *
 * ⚠️ CONFIRM BEFORE PROMOTING: dates, times, price and replay window are promises to buyers.
 */
export const agentMastery = {
  id: "agent-mastery-2027-01",
  route: "agent-mastery",
  name: "Agent Mastery",
  title: "Agent Mastery Masterclass",
  path: "/AgentMastery",
  dates: "January 16 – 18, 2027",
  schedule: "Fri – Sun · 7:00 PM WAT (6:00 PM GMT) · about 2.5 hours a day",
  /** Countdown target: the first session. */
  startsAt: "2027-01-16T19:00:00+01:00",
  price: { USD: 49 },
  /** Optional "was" price, shown struck through. Set to null to hide it. */
  compareAtPrice: { USD: 99 } as { USD: number } | null,
  replay: "14-day replay access",
};

export const agentMasteryPrice = `$${agentMastery.price.USD} USD`;

/** Cohorts the admin dashboard can switch between. The first is the default. */
export const registrationCohorts = [
  { id: currentCohort.id, title: currentCohort.title },
  { id: agentMastery.id, title: `${agentMastery.title}, ${agentMastery.dates}` },
];

export function getRegistrationCohort(id: string | string[] | undefined) {
  return registrationCohorts.find((c) => c.id === id) ?? registrationCohorts[0];
}

/** The gap the page sells: businesses want agents, few people can build them. */
export const pains = [
  {
    title: "You use AI. You don't earn from it.",
    body: "Chatting with ChatGPT makes you faster, but it doesn't put a single invoice in your name. Using AI is free. Building AI is what businesses pay for.",
  },
  {
    title: "You've watched the tutorials.",
    body: "Hours of videos, a folder of saved prompts, and still nothing you could show a client. Watching isn't building.",
  },
  {
    title: "You hit a wall at setup.",
    body: "API keys, tools, webhooks, a workflow that breaks on step four. Most people quit right here, which is exactly why the few who push through get paid.",
  },
];

export const usingVsBuilding = {
  using: [
    "Typing prompts into a chat box",
    "Copying \"100 best prompts\" threads",
    "Doing the same tasks a little faster",
    "Paying for AI tools every month",
    "Hoping AI won't replace your job",
  ],
  building: [
    "Building agents that work 24/7 on their own",
    "Connecting AI to email, WhatsApp, sheets and CRMs",
    "Selling done-for-you agents to businesses",
    "Charging a setup fee plus a monthly care plan",
    "Being the person businesses call about AI",
  ],
};

/** Agents small businesses will pay for, and why. */
export const sellableAgents = [
  {
    icon: "message",
    title: "AI receptionist",
    body: "Answers customer questions on WhatsApp or a website day and night, and books appointments while the owner sleeps.",
    buyers: "Clinics, salons, real estate, restaurants",
  },
  {
    icon: "target",
    title: "Lead follow-up agent",
    body: "Replies to every new enquiry in seconds, qualifies it and nudges cold leads, so no sale slips through.",
    buyers: "Coaches, agencies, sales teams",
  },
  {
    icon: "pen",
    title: "Content agent",
    body: "Turns one idea into posts, captions and newsletters in the brand's voice, ready for a human to approve.",
    buyers: "Creators, brands, marketing teams",
  },
  {
    icon: "inbox",
    title: "Admin & inbox agent",
    body: "Sorts email, drafts replies, logs orders to a spreadsheet and sends daily summaries.",
    buyers: "Online stores, consultants, busy founders",
  },
  {
    icon: "search",
    title: "Research agent",
    body: "Searches sources, compares options and writes a clean report, the kind of work people bill by the hour for.",
    buyers: "Analysts, recruiters, procurement",
  },
  {
    icon: "headset",
    title: "Customer support agent",
    body: "Handles the repetitive questions from the business's own FAQs and hands the hard ones to a human.",
    buyers: "E-commerce, SaaS, service businesses",
  },
];

/** How one skill turns into several income streams. */
export const earningModels = [
  { title: "Setup fee", body: "Charge a one-off fee to build and launch an agent for a business." },
  { title: "Monthly care plan", body: "Charge every month to host, monitor and improve it. This is your recurring income." },
  { title: "Templates & starter kits", body: "Package an agent you've already built and sell it again and again." },
  { title: "Your own AI agency", body: "Productise one agent, find a niche, and serve more clients than you could alone." },
  { title: "Your own time back", body: "Put agents to work in your own business or job and reclaim hours every week." },
];

export const curriculum = [
  {
    day: "Day 1",
    title: "Build your first agent from zero",
    summary: "No code required. By the end of the night you have an agent that receives a message, thinks and replies on its own.",
    points: [
      "What an AI agent really is: trigger → brain → tools → action",
      "Setting up your free toolkit, step by step",
      "Build and test your first working agent live",
      "Giving it knowledge: your FAQs, documents and prices",
    ],
  },
  {
    day: "Day 2",
    title: "Agents that do work businesses pay for",
    summary: "Turn your agent into a worker: connect it to the apps businesses already run on.",
    points: [
      "Connect agents to WhatsApp, email, Google Sheets and calendars",
      "Multi-step workflows: lead capture, booking, follow-up",
      "Guardrails and human approval, so clients can trust it",
      "Build the money-makers: an AI receptionist and a lead follow-up agent",
    ],
  },
  {
    day: "Day 3",
    title: "Live build, then turn it into income",
    summary: "You build while Daniel watches and helps. Then we turn your agent into an offer you can sell this week.",
    points: [
      "Supervised build: you ship your own agent with live feedback",
      "Packaging: the offer, the demo and the deliverables",
      "Pricing: setup fee + monthly care plan, and how to set yours",
      "Finding your first client: who to approach and exactly what to say",
    ],
  },
];

export const outcomes = [
  { title: "A working AI agent", body: "Built by you, running, and ready to demo." },
  { title: "A portfolio piece that sells", body: "Something you can show a client instead of telling them." },
  { title: "A ready-to-sell offer", body: "What you'll build, what's included and what to charge." },
  { title: "A first-client plan", body: "Who to approach, where to find them and the message to send." },
  { title: "Recurring-income know-how", body: "How to turn one build into a monthly care plan." },
  { title: "A skill most people don't have", body: "Most people around you use AI. You'll be the one who builds with it." },
];

export const forYou = [
  "You're not technical, but you're serious about learning a skill that pays",
  "You want a side income or a new income stream in 2027",
  "You're a freelancer or creator who wants a premium service to sell",
  "You run a business and want AI to do the repetitive work",
  "You'll show up for three evenings and actually build",
];

export const notForYou = [
  "You want a magic button that makes money with no work",
  "You only want theory and won't build anything",
  "You're looking for a guaranteed income. Nobody honest can promise that",
];

export const faqs = [
  {
    question: "Do I need to know how to code?",
    answer: "No. We build with no-code and low-code tools, and every step is shown live. If you can use WhatsApp and a spreadsheet, you can follow along.",
  },
  {
    question: "Is it live or recorded?",
    answer: `It's live online over three evenings: ${agentMastery.schedule}. You can ask questions as we build. You also get ${agentMastery.replay}.`,
  },
  {
    question: "What if I miss a session?",
    answer: `Every session is recorded, and you get ${agentMastery.replay}. Day 3's supervised build is most valuable live, so try to attend it.`,
  },
  {
    question: "What do I need to attend?",
    answer: "A laptop or desktop computer, a stable internet connection and a free Google account. We set up every other tool together on Day 1.",
  },
  {
    question: "Can I sell what I build to businesses?",
    answer: "Yes. That's the whole point. Day 3 covers packaging, pricing and finding your first client, so you leave with an offer, not just a demo.",
  },
  {
    question: "Will I definitely make money?",
    answer: "No one can honestly guarantee that. You'll leave with a sellable skill, a working agent and a plan to land a first client. What you earn depends on the work you put in after the masterclass.",
  },
  {
    question: "How do I pay and get access?",
    answer: `Register with the form. Daniel sends payment details on WhatsApp, and your seat is confirmed once your ${agentMasteryPrice} is received. Joining links are sent before Day 1.`,
  },
  {
    question: "Can I get a refund?",
    answer: "Yes. You get a full refund if you cancel more than 7 days before the masterclass starts. See the Refund Policy for the details.",
  },
];
