/**
 * AIMoniPoint products offered to students after they buy a Mastery masterclass
 * (on the /thank-you page and in the payment confirmation email).
 * ⚠️ These prices are promises to buyers: keep them in step with /training and /courses.
 */
export interface NextStepOffer {
  id: string;
  emoji: string;
  name: string;
  /** USD price, or null when the price is negotiated. */
  price: number | null;
  /** Shown after the price, e.g. "per route". */
  priceUnit?: string;
  priceNote: string;
  routes: string;
  body: string;
  cta: string;
  href: string;
}

export const allRoutes = "AI App Development, AI Automation and AI Agents";

export const nextStepOffers: NextStepOffer[] = [
  {
    id: "bootcamp",
    emoji: "🚀",
    name: "Interactive Bootcamp",
    price: 200,
    priceUnit: "per route",
    priceNote: "1 month, live",
    routes: allRoutes,
    body: "One month of live, hands-on training in the route you choose, with Daniel and a small cohort. Build real projects with feedback, and leave with work you can show clients. Runs every March, June, September and December.",
    cta: "See the bootcamps",
    href: "/courses",
  },
  {
    id: "deep-dive",
    emoji: "🎓",
    name: "Deep Dive Courses",
    price: 100,
    priceUnit: "per route",
    priceNote: "self-paced",
    routes: allRoutes,
    body: "Go much further than the masterclass, at your own pace, in the route you choose. Full video courses with hands-on portfolio projects, lessons on selling your skills, and a certificate of completion.",
    cta: "Browse the courses",
    href: "/courses",
  },
  {
    id: "community",
    emoji: "🤝",
    name: "Community Courses",
    price: null,
    priceNote: "price by negotiation",
    routes: allRoutes,
    body: "Lead a community, school or team? License Daniel's courses for your members, branded with your community's name and backed by live Q&A sessions with Daniel.",
    cta: "Talk about your community",
    href: "/training#community",
  },
  {
    id: "mentoring",
    emoji: "🧭",
    name: "1-on-1 Mentoring",
    price: 350,
    priceNote: "personal",
    routes: allRoutes,
    body: "Work directly with Daniel on a plan built around your goals: live 1-on-1 sessions, project reviews, and help packaging and pricing your services until you land paying clients.",
    cta: "Apply for mentoring",
    href: "/training#mentorship",
  },
];

export const offerPriceLabel = (o: NextStepOffer) => (o.price === null ? "Negotiable" : `$${o.price} USD${o.priceUnit ? ` ${o.priceUnit}` : ""}`);
