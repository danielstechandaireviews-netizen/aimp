import Image from "next/image";
import Link from "next/link";
import { masteryBundle, masteryProductNames, masteryPrograms, type MasteryProgram } from "@/content/mastery";
import { siteConfig, whatsappUrl } from "@/content/site";
import { lora, montserrat } from "@/components/mastery/fonts";
import { LocalPrice } from "@/components/mastery/local-price";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl, cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "AI Mastery 2027: pick your masterclass",
  description: `Learn new AI skills that pay you forever. Choose AI Agents, AI App Development or AI Automation Mastery for $${masteryPrograms[0].price}, or get all 3 for $${masteryBundle.price}. Live + downloadable video.`,
  path: "/Mastery",
  eyebrow: "AI Mastery 2027",
  image: absoluteUrl("/flyer/new-year?format=landscape"),
});

/** Card accent per masterclass, matching the banners. */
const accents: Record<MasteryProgram["route"], { bar: string; tag: string }> = {
  "agent-mastery": { bar: "bg-violet-500", tag: "text-violet-700" },
  "app-mastery": { bar: "bg-emerald-500", tag: "text-emerald-700" },
  "automation-mastery": { bar: "bg-amber-400", tag: "text-amber-700" },
};

/** Selfany checkout when it's set, otherwise the masterclass's own registration form. */
const buyUrl = (selfanyUrl: string, fallback: string) => selfanyUrl || fallback;

/**
 * /Mastery: the product picker printed on the banners (short link + QR code).
 * Lists the 3 masterclasses and the all-3 bundle; each Buy button goes straight to its Selfany checkout.
 * No dates here: buyers see their date and time on /thank-you after paying.
 */
export default function MasteryPickerPage() {
  const singleTotal = masteryPrograms.reduce((sum, p) => sum + p.price, 0);
  const saving = singleTotal - masteryBundle.price;

  return (
    <div className={cn("mastery min-h-dvh bg-white px-4 py-12 sm:py-16", montserrat.variable, lora.variable)}>
      <div className="mx-auto max-w-[980px]">
        {/* HERO */}
        <div className="text-center">
          <Link href="/" className="block font-sans text-lg font-black text-gray-900 no-underline">
            AIMoni<span className="text-emerald-600">Point</span>
          </Link>
          <p className="mt-8 inline-block rounded-full bg-gray-900 px-5 py-2 font-sans text-sm font-black tracking-widest text-amber-400 uppercase">
            AI Mastery 2027
          </p>
          <h1 className="mx-auto mt-5 max-w-3xl text-4xl leading-tight font-black text-gray-900 sm:text-5xl">
            2027 is already before you. <span className="text-blue-700">What&apos;s your AI plan?</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-700 sm:text-xl">
            Maximize AI for business profit. <strong>Learn new AI skills that pay you forever.</strong> Pick the masterclass you want below, or
            get all 3 and save.
          </p>
          <p className="mt-4 font-sans text-sm font-bold text-gray-600">
            Every masterclass: live with {siteConfig.owner.name} + a downloadable video to keep · 100% online
          </p>
        </div>

        {/* BUNDLE */}
        <div className="dashed-box solid-shadow mt-12 bg-yellow-50 p-6 sm:p-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-center">
            <div className="flex-1">
              <p className="font-sans text-sm font-black tracking-widest text-red-600 uppercase">⭐ Best value · Save ${saving}</p>
              <h2 className="mt-2 text-3xl leading-tight font-black text-gray-900 sm:text-4xl">{masteryProductNames["mastery-bundle"]}</h2>
              <p className="mt-3 text-base text-gray-700 sm:text-lg">All 3 masterclasses and all 3 videos. Build AI agents, AI apps and AI automations, then sell all three.</p>
              <ul className="mt-4 space-y-1 font-sans text-sm font-bold text-gray-800 sm:text-base">
                {masteryPrograms.map((p) => (
                  <li key={p.route}>✅ {masteryProductNames[p.route]}</li>
                ))}
              </ul>
            </div>
            <div className="text-center md:w-[300px]">
              <p className="font-sans text-lg font-bold text-gray-500 line-through">${singleTotal} USD</p>
              <p className="font-sans text-5xl font-black text-gray-900">${masteryBundle.price} USD</p>
              <LocalPrice usd={masteryBundle.price} ngn={masteryBundle.priceNGN} className="mt-1 block font-sans text-base font-semibold text-gray-600" />
              <a
                href={buyUrl(masteryBundle.selfanyUrl, `${masteryPrograms[0].path}?ticket=bundle#register`)}
                className="dr-button mt-5 block rounded-md px-4 py-4 text-lg font-black uppercase no-underline sm:text-xl"
              >
                Get All 3 for ${masteryBundle.price} →
              </a>
              <Link href={`${masteryPrograms[0].path}?ticket=bundle#register`} className="mt-3 inline-block font-sans text-sm font-bold text-blue-700 underline">
                Prefer to pay in naira?
              </Link>
            </div>
          </div>
        </div>

        {/* SINGLE MASTERCLASSES */}
        <div className="mt-16 text-center">
          <p className="mb-2 font-sans text-sm font-black tracking-widest text-gray-400 uppercase">Or pick one</p>
          <h2 className="text-3xl leading-tight font-black text-gray-900 sm:text-4xl">Choose the AI skill you want first</h2>
        </div>

        <div className="mt-8 grid gap-6 font-sans md:grid-cols-3">
          {masteryPrograms.map((p) => (
            <div key={p.route} className="flex flex-col overflow-hidden rounded-lg border-2 border-gray-900 bg-white shadow-[4px_4px_0_0_rgba(0,0,0,0.85)]">
              <div className={cn("h-2", accents[p.route].bar)} />
              <div className="flex flex-1 flex-col p-5">
                <p className={cn("text-xs font-black tracking-widest uppercase", accents[p.route].tag)}>Live + downloadable video</p>
                <h3 className="mt-2 text-xl leading-tight font-black text-gray-900">{masteryProductNames[p.route]}</h3>
                <p className="mt-3 font-serif text-base text-gray-700">{p.hero.sub}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-gray-800">
                  {p.deliverables.slice(0, 3).map((d) => (
                    <li key={d.title}>
                      {d.emoji} {d.title}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-5">
                  <p className="text-3xl font-black text-gray-900">${p.price} USD</p>
                  <LocalPrice usd={p.price} ngn={p.priceNGN} className="block text-sm font-semibold text-gray-500" />
                  <a
                    href={buyUrl(p.selfanyUrl, `${p.path}#register`)}
                    className="dr-button mt-4 block rounded-md px-4 py-3 text-center text-base font-black uppercase no-underline"
                  >
                    Buy for ${p.price} →
                  </a>
                  <Link href={p.path} className="mt-3 block text-center text-sm font-bold text-blue-700 underline">
                    See full details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* HOW IT WORKS */}
        <div className="mt-16 rounded-lg border-2 border-dashed border-gray-300 p-6 font-sans sm:p-8">
          <h2 className="text-center text-2xl font-black text-gray-900">How it works</h2>
          <ol className="mt-6 grid gap-5 md:grid-cols-3">
            {[
              { n: "1", title: "Pick and pay", body: "Choose a masterclass or the bundle and pay securely by card. Your bank converts it to your own currency." },
              { n: "2", title: "Get your access page", body: "Right after paying you land on your personal page with your schedule, plus a receipt by email." },
              { n: "3", title: "Learn live, keep the video", body: "Join the live session, then watch or download the video from your page whenever you like." },
            ].map((s) => (
              <li key={s.n} className="flex gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gray-900 text-base font-black text-amber-400">{s.n}</span>
                <span>
                  <strong className="block text-gray-900">{s.title}</strong>
                  <span className="text-sm text-gray-700">{s.body}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* HELP */}
        <div className="mt-10 flex flex-col items-center gap-5 rounded-lg bg-gray-900 p-6 text-center font-sans text-white sm:flex-row sm:p-8 sm:text-left">
          <Image
            src={siteConfig.owner.image}
            alt={siteConfig.owner.name}
            width={96}
            height={96}
            className="size-20 shrink-0 rounded-full border-[3px] border-white object-cover"
          />
          <div className="flex-1">
            <p className="text-lg font-black text-yellow-400">Not sure which to pick?</p>
            <p className="mt-1 text-sm text-gray-300 sm:text-base">Message {siteConfig.owner.name} and he&apos;ll point you to the right masterclass for your goals.</p>
          </div>
          <a
            href={whatsappUrl("Hi Daniel, I'm on the AI Mastery page. Which masterclass is right for me?")}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-md bg-green-600 px-6 py-3 font-bold text-white hover:bg-green-700"
          >
            Ask on WhatsApp
          </a>
        </div>

        <p className="mt-10 text-center font-sans text-xs text-gray-500">
          Prices are charged in US dollars. Amounts in brackets are estimates in your local currency.{" "}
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
