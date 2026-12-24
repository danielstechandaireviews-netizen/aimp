import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { getMasteryProgram, masteryBundle, masteryPrograms, studentDashboardUrl, type MasteryRoute } from "@/content/mastery";
import { communityOffer, isExternal, nextStepOffers, teachingCountries } from "@/content/next-steps";
import { siteConfig, whatsappUrl } from "@/content/site";
import { lora, montserrat } from "@/components/mastery/fonts";
import { LocalPrice } from "@/components/mastery/local-price";
import { MasteryCountdown } from "@/components/mastery/countdown";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Thank you!",
  robots: { index: false, follow: false },
};

/** Product names as they appear on Selfany. */
const productNames: Record<MasteryRoute | typeof masteryBundle.route, string> = {
  "app-mastery": "AI App Development Mastery",
  "automation-mastery": "AI Automation Mastery",
  "agent-mastery": "AI Agents Mastery",
  "mastery-bundle": "AI Mastery Bundle",
};

/**
 * Where students land after paying: set it as the post-purchase redirect for each Selfany product,
 * e.g. https://aimonipoint.com/thank-you?for=agent-mastery (or app-mastery, automation-mastery, mastery-bundle).
 * Flutterwave (naira) payments come here too.
 * Webinar links come from `webinarUrl` in src/content/mastery.ts. Each stays locked (and out of the page's HTML)
 * until its masterclass's `startsAt`; before that the student sees the date, time and a countdown.
 */
/** The time of this request: rendered per request so the webinar lock is checked against the current time. */
async function requestTime() {
  await connection();
  return Date.now();
}

export default async function ThankYouPage({ searchParams }: PageProps<"/thank-you">) {
  const q = await searchParams;
  const forRoute = typeof q.for === "string" ? q.for : "";
  const isBundle = forRoute === masteryBundle.route;
  const program = getMasteryProgram(forRoute);
  const productName = isBundle || program ? productNames[forRoute as keyof typeof productNames] : null;

  const now = await requestTime();

  // The bundle unlocks all three webinars; a single package unlocks its own.
  const included = isBundle ? masteryPrograms : program ? [program] : [];
  const webinars = included.map((p) => {
    const locked = now < new Date(p.startsAt).getTime();
    return { name: productNames[p.route], starts: p.starts, schedule: p.schedule, startsAt: p.startsAt, locked, url: locked ? "" : p.webinarUrl };
  });
  if (isBundle && masteryBundle.webinarUrl && webinars.length && !webinars[0].locked) {
    webinars.unshift({ ...webinars[0], name: "AI Mastery Bundle", url: masteryBundle.webinarUrl });
  }
  const ready = webinars.filter((w) => w.url);
  const waiting = webinars.filter((w) => w.locked);
  const missing = webinars.filter((w) => !w.locked && !w.url);
  const firstLocked = [...waiting].sort((a, b) => a.startsAt.localeCompare(b.startsAt))[0];

  const askDaniel = whatsappUrl(`Hi Daniel, I just bought ${productName ?? "a Mastery package"}. Which next step is right for me?`);

  return (
    <div className={cn("mastery min-h-dvh bg-white px-4 py-12 sm:py-16", montserrat.variable, lora.variable)}>
      <div className="mx-auto max-w-[760px]">
        {/* THANK YOU + WEBINAR */}
        <div className="dashed-box solid-shadow bg-yellow-50 p-6 text-center sm:p-10">
          <p className="text-5xl" aria-hidden>
            🎉
          </p>
          <h1 className="mt-4 text-3xl leading-tight font-black text-gray-900 sm:text-4xl">Thank You! You&apos;re In.</h1>
          {productName && <p className="mt-3 font-sans text-sm font-bold tracking-widest text-red-600 uppercase">{productName}</p>}
          <div className="mt-6 flex flex-col items-center gap-4 text-left sm:flex-row sm:items-start">
            <Image
              src={siteConfig.owner.image}
              alt={siteConfig.owner.name}
              width={128}
              height={128}
              className="size-20 shrink-0 rounded-full border-[3px] border-white object-cover shadow-[0_8px_20px_rgba(0,0,0,0.10)]"
            />
            <div className="space-y-3 text-base text-gray-800 sm:text-lg">
              <p>
                Thank you for your purchase{productName ? (
                  <>
                    {" "}
                    of the <strong>{productName}</strong>
                  </>
                ) : (
                  ""
                )}. I&apos;m genuinely excited to have you here, and
                I can&apos;t wait to see what you build.
              </p>
              <p>
                {waiting.length > 0
                  ? `Your webinar${webinars.length > 1 ? "s unlock" : " unlocks"} on this page at the time below. Bookmark this page and come back then to watch or download. Your receipt is in your email.`
                  : ready.length > 0
                    ? "Your webinar is ready below. Watch it now, or download it to keep. Your receipt is in your email."
                    : "Your webinar link and receipt are on their way to your email."}
              </p>
              <p className="font-sans text-sm font-bold text-gray-900">— {siteConfig.owner.name}</p>
            </div>
          </div>

          <div className="mt-8 space-y-3 font-sans">
            {waiting.length > 0 && (
              <div className="rounded-md border-2 border-gray-900 bg-white p-5 text-left text-gray-900">
                <p className="text-center text-lg font-black">🔒 Your webinar{waiting.length > 1 ? "s" : ""} unlock{waiting.length > 1 ? "" : "s"} here</p>
                <div className="mt-4">
                  <MasteryCountdown to={firstLocked.startsAt} state={waiting.length > 1 ? `First up: ${firstLocked.name}` : firstLocked.name} sub={firstLocked.starts} />
                </div>
                <ul className="mt-4 space-y-2 text-sm">
                  {waiting.map((w) => (
                    <li key={w.name} className="rounded border border-gray-200 bg-gray-50 px-3 py-2">
                      <strong>{w.name}</strong>
                      <span className="block text-gray-700">{w.starts.replace(/^Starts /, "")}</span>
                      <span className="block text-xs text-gray-500">{w.schedule}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-gray-600">When the countdown ends, refresh this page and the Watch / Download button appears.</p>
              </div>
            )}
            {ready.map((w) => (
              <a
                key={w.name}
                href={w.url}
                target="_blank"
                rel="noopener noreferrer"
                className="dr-button block rounded-md px-4 py-4 text-lg font-black uppercase no-underline sm:text-xl"
              >
                ▶ Watch / Download {webinars.length > 1 ? `${w.name} Webinar` : "Your Webinar Here"}
                <span className="mt-1 block text-xs font-semibold tracking-normal text-orange-100 normal-case [text-shadow:none] sm:text-sm">
                  Opens Google Drive in a new tab · 30 minutes
                </span>
              </a>
            ))}
            {(missing.length > 0 || webinars.length === 0) && (
              <div className="rounded-md border-2 border-amber-500 bg-white p-4 text-left text-gray-900">
                <p className="font-black">📩 Your webinar link is in your email</p>
                <p className="mt-1 text-sm text-gray-700">
                  Look for your Selfany receipt (check your spam folder too). Can&apos;t find it? Message Daniel on WhatsApp and he&apos;ll send it right
                  away.
                </p>
              </div>
            )}
            {studentDashboardUrl && (
              <a href={studentDashboardUrl} className="block rounded-md bg-gray-900 px-4 py-3 font-bold text-white hover:bg-gray-800">
                Go to my dashboard →
              </a>
            )}
            <a
              href={whatsappUrl(`Hi Daniel, I just bought ${productName ?? "a Mastery package"}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-md bg-green-600 px-4 py-3 font-bold text-white hover:bg-green-700"
            >
              Say hello to Daniel on WhatsApp
            </a>
          </div>
        </div>

        {/* NEXT STEPS */}
        <div className="mt-16 text-center">
          <p className="mb-2 font-sans text-sm font-black tracking-widest text-gray-400 uppercase">Your next step</p>
          <h2 className="text-2xl leading-tight font-black text-gray-900 sm:text-3xl md:text-4xl">
            Ready to Go Further? <span className="text-blue-700">Keep Growing With AIMoniPoint.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-700 sm:text-lg">
            The webinar gets you started. When you&apos;re ready to go deeper, choose your route: AI App Development, AI Automation or AI Agents.
          </p>
          <p className="mx-auto mt-4 inline-block rounded-full bg-gray-900 px-5 py-2 font-sans text-sm font-bold text-white">
            🌍 We teach students across {teachingCountries}, 100% online.
          </p>
        </div>

        <div className="mt-8 grid gap-5 font-sans md:grid-cols-3">
          {nextStepOffers.map((o) => {
            const external = isExternal(o.href);
            const className = "dr-button mt-5 block rounded-md px-4 py-3 text-center text-base font-black uppercase no-underline";
            return (
              <div key={o.id} className="flex flex-col rounded-lg border-2 border-gray-900 bg-white p-5 shadow-[4px_4px_0_0_rgba(0,0,0,0.85)]">
                <p className="text-3xl" aria-hidden>
                  {o.emoji}
                </p>
                <h3 className="mt-2 text-xl font-black text-gray-900">{o.name}</h3>
                <p className="mt-1 text-xs font-bold tracking-wider text-red-600 uppercase">{o.priceNote}</p>
                <p className="mt-3 text-2xl font-black whitespace-nowrap text-gray-900">
                  {o.price === null ? "Negotiable" : `$${o.price} USD`}
                  {o.priceUnit && <span className="block text-sm font-bold text-gray-600">{o.priceUnit}</span>}
                </p>
                {o.price !== null && <LocalPrice usd={o.price} className="text-sm font-semibold text-gray-500" />}
                <p className="mt-3 flex-1 font-serif text-base text-gray-700">{o.body}</p>
                {external ? (
                  <a href={o.href} target="_blank" rel="noopener noreferrer" className={className}>
                    {o.cta} →
                  </a>
                ) : (
                  <Link href={o.href} className={className}>
                    {o.cta} →
                  </Link>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-lg border-2 border-dashed border-gray-300 p-5 font-sans sm:flex-row sm:items-center">
          <p className="text-sm text-gray-700">
            🤝 <strong>{communityOffer.name}</strong> ({communityOffer.priceLabel}): {communityOffer.body}
          </p>
          <Link href={communityOffer.href} className="shrink-0 text-sm font-black text-blue-700 underline">
            {communityOffer.cta} →
          </Link>
        </div>

        <div className="mt-10 rounded-lg bg-gray-900 p-6 text-center font-sans text-white sm:p-8">
          <p className="text-lg font-black text-yellow-400">Not sure which is right for you?</p>
          <p className="mt-2 text-sm text-gray-300 sm:text-base">Message Daniel and he&apos;ll point you to the best next step for your goals.</p>
          <a
            href={askDaniel}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block rounded-md bg-green-600 px-6 py-3 font-bold text-white hover:bg-green-700"
          >
            Ask Daniel on WhatsApp
          </a>
        </div>

        <p className="mt-10 text-center font-sans text-xs text-gray-500">
          Prices in US dollars. Amounts in brackets are estimates in your local currency.{" "}
          <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener noreferrer" className="underline">
            Rates By Exchange Rate API
          </a>
          {" · "}
          <Link href="/" className="underline">
            {siteConfig.name}
          </Link>
        </p>
      </div>
    </div>
  );
}
