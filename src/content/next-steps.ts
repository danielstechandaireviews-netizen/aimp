import { whatsappUrl } from "./site";

/**
 * AIMoniPoint products offered to students after they buy a Mastery package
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
  body: string;
  cta: string;
  /** A site path ("/courses") or a full URL. */
  href: string;
}

export const allRoutes = "AI App Development, AI Automation and AI Agents";
export const teachingCountries = "Canada, the US, the UK and Europe";

/** February bootcamp registration. Replace with a registration page link when one exists. */
const februaryBootcampHref = whatsappUrl("Hi Daniel, I'd like to register for the February AI Bootcamp. My route is: ");

export const nextStepOffers: NextStepOffer[] = [
  {
    id: "full-courses",
    emoji: "🎓",
    name: "Full Courses",
    price: 100,
    priceUnit: "per route",
    priceNote: "self-paced",
    body: "Go much further than the webinar, at your own pace. Complete video courses with hands-on portfolio projects, lessons on selling your skills, and a certificate of completion.",
    cta: "See the full courses",
    href: "/courses",
  },
  {
    id: "february-bootcamp",
    emoji: "🚀",
    name: "February Bootcamp",
    price: 200,
    priceUnit: "per route",
    priceNote: "1 month, live",
    body: "One month of live, hands-on training with Daniel and a small cohort, in the route you choose. Build real projects with feedback and leave with work you can show clients.",
    cta: "Register for February",
    href: februaryBootcampHref,
  },
  {
    id: "mentoring",
    emoji: "🧭",
    name: "1-on-1 Mentoring",
    price: 350,
    priceNote: "personal",
    body: "Work directly with Daniel on a plan built around your goals: live 1-on-1 sessions, project reviews, and help packaging and pricing your services until you land paying clients.",
    cta: "Apply for mentoring",
    href: "/training#mentorship",
  },
];

/** Shown as a smaller note under the main offers. */
export const communityOffer = {
  name: "Community Courses",
  priceLabel: "Negotiable",
  body: "Lead a community, school or team? License Daniel's courses for your members, branded with your name and backed by live Q&A.",
  cta: "Talk about your community",
  href: "/training#community",
};

export const offerPriceLabel = (o: NextStepOffer) => (o.price === null ? "Negotiable" : `$${o.price} USD${o.priceUnit ? ` ${o.priceUnit}` : ""}`);

export const isExternal = (href: string) => /^https?:\/\//.test(href);
