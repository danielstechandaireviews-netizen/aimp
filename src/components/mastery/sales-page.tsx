import Image from "next/image";
import Link from "next/link";
import { masteryBundle, masteryPrograms, nairaLabel, priceLabel, type MasteryProgram } from "@/content/mastery";
import { siteConfig, whatsappUrl } from "@/content/site";
import { JsonLd } from "@/components/shared/json-ld";
import { isFlutterwaveConfigured } from "@/lib/flutterwave";
import { faqJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { MasteryCountdown } from "./countdown";
import { lora, montserrat } from "./fonts";
import { LocalPrice } from "./local-price";
import { MasteryRegistrationForm, type Ticket, type TicketOption } from "./registration-form";

const REGISTER = "#register";

function Stars() {
  return <span className="text-xl tracking-[3px] text-amber-500">★★★★★</span>;
}

function Break() {
  return (
    <div aria-hidden className="my-12 text-center text-3xl tracking-[1rem] text-gray-300">
      ***
    </div>
  );
}

function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  // mb-2 overrides the parent's space-y gap (Tailwind 4 applies it as margin-bottom), keeping the label tight to its heading.
  return <p className={cn("mb-2 font-sans text-sm font-black tracking-widest text-gray-400 uppercase", className)}>{children}</p>;
}

function CtaButton({ children, sub, className }: { children: React.ReactNode; sub?: React.ReactNode; className?: string }) {
  return (
    <a
      href={REGISTER}
      className={cn(
        "dr-button mx-auto block w-full rounded-md px-4 py-4 text-center font-sans text-lg font-black tracking-wide uppercase no-underline sm:px-6 sm:py-5 sm:text-xl md:w-4/5 md:text-3xl",
        className,
      )}
    >
      {children}
      {sub && <span className="mt-2 block text-xs font-semibold tracking-normal text-orange-100 normal-case [text-shadow:none] sm:text-sm md:text-base">{sub}</span>}
    </a>
  );
}

function Portrait({ size }: { size: "sm" | "lg" }) {
  return (
    <Image
      src={siteConfig.owner.image}
      alt={siteConfig.owner.name}
      width={size === "lg" ? 256 : 128}
      height={size === "lg" ? 256 : 128}
      priority={size === "sm"}
      className={cn(
        "rounded-full border-[3px] border-white object-cover shadow-[0_8px_20px_rgba(0,0,0,0.10)]",
        size === "lg" ? "size-32 sm:size-40" : "size-24 sm:size-32",
      )}
    />
  );
}

const BUNDLE_HREF = "?ticket=bundle#register";

export function MasterySalesPage({ program: p, source, defaultTicket }: { program: MasteryProgram; source: string; defaultTicket?: Ticket }) {
  const price = priceLabel(p);
  const bundlePrice = priceLabel(masteryBundle);
  const bundleSaving = p.price * masteryPrograms.length - masteryBundle.price;
  const testimonials = p.testimonials;
  const local = <LocalPrice usd={p.price} ngn={p.priceNGN} />;
  const bundleLocal = <LocalPrice usd={masteryBundle.price} ngn={masteryBundle.priceNGN} />;
  const naira = isFlutterwaveConfigured();
  const tickets: Record<Ticket, TicketOption> = {
    single: {
      label: p.title,
      note: `${p.dates} · 3 live evenings`,
      usd: price,
      amount: p.price,
      amountNGN: p.priceNGN,
      ngn: naira && p.priceNGN ? nairaLabel(p.priceNGN) : null,
      card: Boolean(p.selfanyUrl),
    },
    bundle: {
      label: "All 3 masterclasses (best value)",
      note: `Agent, App and Automation Mastery · save $${bundleSaving}`,
      usd: bundlePrice,
      amount: masteryBundle.price,
      amountNGN: masteryBundle.priceNGN,
      ngn: naira && masteryBundle.priceNGN ? nairaLabel(masteryBundle.priceNGN) : null,
      card: Boolean(masteryBundle.selfanyUrl),
    },
  };
  const askOnWhatsApp = whatsappUrl(`Hi Daniel, I have a question about the ${p.title}.`);
  const countdown = <MasteryCountdown to={p.startsAt} state={`Live Online · ${p.dates}`} sub={p.starts} />;
  const year = new Date().getFullYear();

  return (
    <div className={cn("mastery pb-24", montserrat.variable, lora.variable)}>
      <JsonLd data={faqJsonLd(p.faqs)} />

      {/* HERO */}
      <section className="bg-white px-4 pt-12 pb-12 sm:pt-16">
        <div className="mx-auto max-w-[760px] text-center">
          <div className="mb-4 inline-block border-2 border-red-600 bg-red-50 px-3 py-1 font-sans text-[11px] font-bold tracking-wide whitespace-nowrap text-red-600 uppercase sm:px-4 sm:text-sm sm:tracking-wider">
            🔴 Live · {p.dates} · 3-Day Masterclass
          </div>

          <div className="mb-6 flex flex-col items-center sm:mb-8">
            <Portrait size="sm" />
            <p className="mt-2.5 font-sans text-[13px] font-semibold tracking-[0.1em] text-gray-900 uppercase">{siteConfig.owner.name}</p>
            <p className="mt-1 font-sans text-xs font-medium text-gray-500">Host · {p.title}</p>
          </div>

          <h1 className="mb-6 text-3xl leading-[1.15] font-black tracking-tight text-gray-900 sm:text-4xl md:text-[46px] md:leading-[1.1]">
            {p.hero.headline}
            <br />
            <span className="text-blue-700 underline decoration-yellow-400 decoration-4 underline-offset-4 md:decoration-8 md:underline-offset-8">{p.hero.highlight}</span>
          </h1>

          <div className="mx-auto mb-8 max-w-[680px] rounded-[10px] bg-slate-900 px-4 py-3.5 font-sans text-base leading-snug font-black text-white sm:text-xl">
            Build it once. Charge a <span className="text-yellow-400">setup fee</span>. Then get paid <span className="text-yellow-400">every month</span> to keep it running.
          </div>

          <h2 className="mx-auto mb-10 max-w-2xl text-lg leading-snug font-semibold text-gray-700 sm:text-xl md:text-2xl">{p.hero.sub}</h2>

          <div className="flex flex-col">
            <div className="order-2 mx-auto mb-6 max-w-2xl md:order-1">{countdown}</div>
            <div className="order-2 mx-auto mb-10 max-w-2xl border-l-4 border-yellow-500 bg-yellow-100 p-4 text-left font-sans text-sm font-semibold text-gray-900 md:order-1 md:text-base">
              <span className="font-black text-red-600">ATTENTION:</span> {p.name} goes live <strong>{p.dates}</strong>. Seats are kept small so
              everyone gets real help on Day 3. Your seat is just <strong>{price}</strong>
              {local}, or{" "}
              <a href={BUNDLE_HREF} className="text-blue-700 underline">
                get all 3 masterclasses for <strong>{bundlePrice}</strong>
                {bundleLocal}
              </a>
              .
            </div>
            <div className="order-1 mb-10 md:order-2 md:mb-0">
              <CtaButton
                sub={
                  <>
                    Click here to reserve your seat for just {price}
                    {local}.
                  </>
                }
              >Secure Your Spot Now →</CtaButton>
            </div>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF STRIP */}
      <section className="mx-auto mt-6 max-w-[920px] px-4">
        <div className="mb-4 text-center font-sans">
          <Stars />
          <p className="text-[clamp(19px,4.2vw,26px)] leading-tight font-black text-gray-900">What Daniel&apos;s students are saying</p>
          <p className="mt-1 text-sm font-semibold text-gray-500">400+ students trained across Canada, the US, the UK, Europe and Nigeria</p>
        </div>
        <ul className="flex flex-wrap items-stretch justify-center gap-3.5">
          {testimonials.slice(0, 3).map((t) => (
            <li
              key={t.name}
              className="flex max-w-[290px] min-w-[240px] flex-1 flex-col rounded-[14px] border border-[#e8e8ee] bg-white p-5 font-sans shadow-[0_3px_14px_rgba(15,23,42,0.08)]"
            >
              <p className="text-sm tracking-[2px] text-amber-500">★★★★★</p>
              <p className="mt-2 flex-1 text-[15px] leading-relaxed text-gray-800">&ldquo;{t.quote}&rdquo;</p>
              <p className="mt-3 text-sm font-black text-gray-900">
                {t.name} <span className="font-medium text-gray-500">· {t.role}, {t.location}</span>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mx-auto my-8 max-w-4xl border-b-2 border-gray-200" />

      {/* SALES LETTER */}
      <section className="px-4 py-8">
        <div className="mx-auto max-w-[760px] space-y-8 text-left">
          {/* Phase 1 */}
          <Eyebrow>Phase 1: The Problem</Eyebrow>
          <h2 className="text-2xl leading-tight font-black sm:text-3xl md:text-4xl">
            {p.problem.title}
            <br />
            <span className="text-red-600">{p.problem.titleRed}</span>
          </h2>
          <p>{p.problem.intro}</p>
          <div className="space-y-6 border-l-4 border-gray-300 pl-4 md:pl-8">
            {p.problem.pains.map((pain) => (
              <p key={pain.lead}>
                <strong>{pain.lead}</strong>
                <br />
                {pain.body}
              </p>
            ))}
          </div>
          <p className="text-lg font-bold sm:text-xl">
            The real problem? They&apos;re learning how to <span className="highlight-yellow">{p.problem.use}</span>. Not how to{" "}
            <span className="highlight-yellow">{p.problem.build}</span>.
          </p>
          <p>{p.problem.after}</p>

          <Break />

          {/* Phase 2 */}
          <Eyebrow>Phase 2: The Opportunity</Eyebrow>
          <h2 className="text-2xl leading-tight font-black sm:text-3xl md:text-4xl">{p.opportunity.title}</h2>
          {p.opportunity.paragraphs.map((para) => (
            <p key={para}>{para}</p>
          ))}
          <div className="dashed-box solid-shadow my-8 p-6 font-sans md:p-8">
            <ul className="space-y-4 text-base font-bold sm:text-lg">
              {p.opportunity.tasks.map((t, i) => (
                <li
                  key={t.task}
                  className={cn("flex items-center justify-between gap-4", i < p.opportunity.tasks.length - 1 ? "border-b border-gray-200 pb-2" : "pt-2")}
                >
                  <span>{t.task}</span>
                  <span className="shrink-0 rounded bg-green-50 px-2 py-1 text-xs tracking-widest text-green-700 uppercase sm:text-sm">{t.tag}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-lg font-bold sm:text-xl">{p.opportunity.closing}</p>

          <Break />

          {/* Honest check */}
          <Eyebrow>The Honest Check</Eyebrow>
          <h2 className="text-2xl leading-tight font-black sm:text-3xl md:text-4xl">
            {p.check.title} <span className="underline decoration-red-600">Actually</span> {p.check.titleUnderline}
          </h2>
          <p>Forget the hype for a minute. Read these slowly, and count how many sound like you.</p>
          <div className="dashed-box solid-shadow my-8 p-6 font-sans md:p-8">
            <div className="space-y-7">
              {p.check.groups.map((g) => (
                <div key={g.title}>
                  <h3 className="mb-2 text-lg font-black">
                    {g.emoji} {g.title}
                  </h3>
                  <ul className="space-y-2 text-base text-gray-800">
                    {g.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="font-black text-red-600">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <p className="text-lg font-bold sm:text-xl">
            If you counted <span className="highlight-yellow">two or more</span>, this skill can pay you, and these three evenings are where you start.
          </p>

          <Break />

          {/* Distinction */}
          <Eyebrow>The Core Distinction</Eyebrow>
          <h2 className="mb-8 text-2xl leading-tight font-black sm:text-3xl md:text-4xl">
            {p.distinction.title}
            <br />
            These are <span className="underline decoration-red-600">not</span> the same thing.
          </h2>
          <div className="my-10 grid gap-8 font-sans text-base md:grid-cols-2">
            <div className="border-t-4 border-red-600 bg-gray-100 p-6">
              <h3 className="mb-4 text-lg font-black text-gray-900">What Most People Are Doing</h3>
              <ul className="x-list font-medium text-gray-700">
                {p.distinction.most.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
            <div className="border-t-4 border-blue-600 bg-blue-50 p-6 shadow-md">
              <h3 className="mb-4 text-lg font-black text-blue-900">What You&apos;ll Be Doing After {p.name}</h3>
              <ul className="check-list font-semibold text-blue-900">
                {p.distinction.after.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="border-l-2 border-gray-300 py-2 pl-4 text-sm text-gray-600 italic">
            <strong>A quick note:</strong> {p.distinction.note}
          </p>

          <Break />

          {/* Curriculum */}
          <div className="-mx-4 bg-gray-900 p-6 text-white shadow-2xl sm:p-8 md:mx-0 md:p-12">
            <p className="mb-2 font-sans text-sm font-black tracking-widest text-yellow-400 uppercase">The Curriculum</p>
            <h2 className="mb-4 text-2xl leading-tight font-black sm:text-3xl md:text-4xl">{p.title}</h2>
            <p className="mb-8 font-sans text-base text-gray-300 sm:text-lg md:mb-10 md:text-xl">{p.curriculum.subtitle}</p>
            <div className="space-y-8 font-sans">
              {p.curriculum.days.map((d, i) =>
                i < 2 ? (
                  <div key={d.title} className="border-l-4 border-yellow-400 py-2 pl-6">
                    <p className="mb-1 text-sm font-bold tracking-widest text-yellow-400 uppercase">Day 0{i + 1}</p>
                    <h3 className="mb-3 text-xl font-black sm:text-2xl">{d.title}</h3>
                    <p className="mb-3 font-serif text-base text-gray-300 sm:text-lg">{d.body}</p>
                    <p className="text-xs font-bold tracking-wider text-gray-500 uppercase">Tags: {d.tags.join(" • ")}</p>
                  </div>
                ) : (
                  <div key={d.title} className="mt-10 border-t-8 border-green-600 bg-white p-6 text-gray-900 md:p-8">
                    <p className="mb-1 flex items-center gap-2 text-sm font-bold tracking-widest text-green-600 uppercase">
                      <span>Day 0{i + 1}</span>
                      <span className="rounded bg-red-600 px-2 py-1 text-[10px] text-white uppercase">The Climax</span>
                    </p>
                    <h3 className="mb-3 text-xl font-black text-gray-900 sm:text-2xl">⚡ {d.title}</h3>
                    <p className="mb-3 font-serif text-base text-gray-700 sm:text-lg">{d.body}</p>
                    <p className="text-xs font-bold tracking-wider text-gray-400 uppercase">Tags: {d.tags.join(" • ")}</p>
                  </div>
                ),
              )}
            </div>
            <div className="mt-10 bg-yellow-400 p-6 font-sans text-base font-medium text-black">
              <h4 className="mb-2 text-xl font-black">💰 {p.curriculum.cash.title}</h4>
              <p className="font-serif text-base text-gray-900 sm:text-lg">{p.curriculum.cash.body}</p>
            </div>
          </div>

          <Break />

          {/* Deliverables */}
          <Eyebrow className="text-center">The Deliverables</Eyebrow>
          <h2 className="mb-10 text-center text-2xl leading-tight font-black sm:text-3xl md:text-4xl">After 3 Days, You Will Have…</h2>
          <div className="grid gap-x-8 gap-y-10 font-sans md:grid-cols-2">
            {p.deliverables.map((d) => (
              <div key={d.title}>
                <h3 className="mb-1 text-lg font-black">
                  {d.emoji} {d.title}
                </h3>
                <p className="text-sm text-gray-600 md:text-base">{d.body}</p>
              </div>
            ))}
          </div>

          <div className="pt-6">
            <CtaButton sub={`${p.dates} · Live online · ${price}`}>Yes! Save My Seat →</CtaButton>
          </div>

          <Break />

          {/* Fit check */}
          <h2 className="mb-8 text-3xl font-black">Read This Before You Register.</h2>
          <div className="space-y-8 font-sans">
            <div className="border border-gray-200 bg-gray-50 p-6 md:p-8">
              <h3 className="mb-4 border-b-2 border-green-200 pb-2 text-xl font-black text-green-700">✓ This IS For You If…</h3>
              <ul className="check-list font-medium text-gray-800">
                {p.forYou.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
            <div className="border border-gray-200 bg-gray-50 p-6 md:p-8">
              <h3 className="mb-4 border-b-2 border-red-200 pb-2 text-xl font-black text-red-700">✗ This is NOT For You If…</h3>
              <ul className="x-list font-medium text-gray-800">
                {p.notForYou.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* More testimonials */}
          {testimonials.length > 3 && (
            <div className="my-16">
              <p className="mb-2 text-center font-sans text-sm font-black tracking-widest text-gray-400 uppercase">Real People. Real Words.</p>
              <h2 className="mb-8 text-center text-2xl leading-tight font-black sm:text-3xl md:text-4xl">What Students Are Saying</h2>
              <ul className="grid gap-4 font-sans sm:grid-cols-2">
                {testimonials.slice(3).map((t) => (
                  <li key={t.name} className="rounded-[14px] border border-[#e8e8ee] bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.06)]">
                    <p className="text-sm tracking-[2px] text-amber-500">★★★★★</p>
                    <p className="mt-2 text-[15px] leading-relaxed text-gray-800">&ldquo;{t.quote}&rdquo;</p>
                    <p className="mt-3 text-sm font-black text-gray-900">
                      {t.name} <span className="font-medium text-gray-500">· {t.role}, {t.location}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* BUNDLE */}
          <div className="border-4 border-gray-900 bg-yellow-400 p-6 font-sans text-gray-900 shadow-[6px_6px_0_0_rgba(0,0,0,0.9)] md:p-8">
            <p className="text-sm font-black tracking-widest text-red-700 uppercase">🔥 Best value · Save ${bundleSaving}</p>
            <h2 className="mt-2 text-2xl leading-tight font-black sm:text-3xl md:text-4xl">Get All 3 Masterclasses for Just {bundlePrice}
              <LocalPrice usd={masteryBundle.price} ngn={masteryBundle.priceNGN} className="block text-xl font-black sm:text-2xl" />
            </h2>
            <p className="mt-3 font-serif text-base sm:text-lg">
              Agents, apps and automations are three different ways to get paid with AI. Learn all three and you can offer businesses the full
              package, for less than the price of three separate tickets.
            </p>
            <ul className="mt-5 space-y-2">
              {masteryPrograms.map((m) => (
                <li key={m.route} className="flex flex-wrap items-baseline justify-between gap-x-4 border-b-2 border-gray-900/15 pb-2 last:border-0">
                  <span className="font-black">
                    ✓{" "}
                    {m.route === p.route ? (
                      m.title
                    ) : (
                      <Link href={m.path} className="underline">
                        {m.title}
                      </Link>
                    )}
                  </span>
                  <span className="text-sm font-bold">{m.dates}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-bold">
              Separately: <span className="line-through">${p.price * masteryPrograms.length}</span> · Bundle: {bundlePrice}
              {bundleLocal}
            </p>
            <a href={BUNDLE_HREF} className="dr-button mt-5 block rounded-md px-4 py-4 text-center text-lg font-black uppercase no-underline sm:text-xl">
              Get the Bundle — {bundlePrice} →
            </a>
          </div>

          {/* REGISTRATION */}
          <div id="register" className="dashed-box solid-shadow my-16 scroll-mt-6 bg-yellow-50 p-6 md:p-10">
            <p className="mb-6 text-center font-sans text-sm font-black tracking-widest text-red-600 uppercase sm:text-base">
              📅 {p.dates} · Live Online · 3 Evenings
            </p>

            {/* Ticket */}
            <div className="mx-auto mb-8 flex max-w-lg overflow-hidden rounded-xl border-2 border-gray-900 bg-white font-sans shadow-[4px_4px_0_0_rgba(0,0,0,0.85)]">
              <div className="flex-1 border-r-2 border-dashed border-gray-300 p-5">
                <p className="text-[10px] font-black tracking-[0.25em] text-red-600 uppercase">General Admission</p>
                <p className="mt-1 text-xl leading-tight font-black text-gray-900 sm:text-2xl">{p.title}</p>
                <p className="mt-2 text-xs font-semibold text-gray-600">
                  {p.dates} · Live online · Host: {siteConfig.owner.name}
                </p>
              </div>
              <div className="flex w-24 flex-col items-center justify-center bg-gray-900 p-3 text-center text-white sm:w-28">
                <p className="text-[10px] font-bold tracking-[0.2em] text-yellow-400 uppercase">Admit</p>
                <p className="text-3xl font-black">1</p>
              </div>
            </div>

            <h2 className="mb-4 text-center text-2xl leading-tight font-black text-red-600 sm:text-3xl md:text-4xl">
              Your Ticket to {p.name}.
              <br />
              Lock In {price} Today.
            </h2>
            <p className="mb-8 text-center font-bold">
              {p.name} is a live, 3-evening masterclass: <strong>{p.dates}</strong>. Your seat is just <strong>{price}</strong>
              {local}, or {bundlePrice}
              {bundleLocal} for all three masterclasses.{" "}
              <span className="highlight-yellow">The only question is whether you&apos;re in the room when it happens, or hearing about it after.</span>
            </p>

            <div className="mb-8 border border-gray-300 bg-white p-6 text-center font-sans">
              <p className="mb-1 text-sm font-bold tracking-widest text-gray-600 uppercase">Live Online · {p.dates}</p>
              <p className="mb-1 flex items-baseline justify-center gap-3">
                <span className="text-4xl font-black text-gray-900 sm:text-5xl">{price}</span>
                {p.compareAtPrice && <span className="text-xl font-bold text-gray-400 line-through">${p.compareAtPrice}</span>}
              </p>
              <LocalPrice usd={p.price} ngn={p.priceNGN} className="mb-2 block text-xl font-black text-gray-600" />
              <p className="mb-1 text-sm font-bold tracking-wider text-green-700 uppercase">Live admission · 3 evenings · {p.replay}</p>
              <p className="mb-6 text-sm font-bold text-gray-700">
                Or all 3 masterclasses for <strong>{bundlePrice}</strong>
                {bundleLocal} · save ${bundleSaving}
              </p>
              {countdown}
            </div>

            <div className="border-t-8 border-green-500 bg-gray-900 p-6 text-center font-sans text-white sm:p-8">
              <h3 className="mb-3 text-xl font-black tracking-widest text-yellow-400 uppercase">Ready to Register?</h3>
              <p className="mb-6 text-sm text-gray-300 sm:text-base">
                Choose your ticket and fill in your details. Your seat is confirmed as soon as your payment goes through.
              </p>
              <div className="rounded-lg bg-white p-5 text-gray-900 sm:p-6">
                <MasteryRegistrationForm route={p.route} source={source} tickets={tickets} defaultTicket={defaultTicket} />
              </div>
            </div>
          </div>

          {/* FAQ */}
          <Eyebrow className="text-center">Questions</Eyebrow>
          <h2 className="mb-6 text-center text-2xl leading-tight font-black sm:text-3xl md:text-4xl">Frequently Asked Questions</h2>
          <div className="divide-y-2 divide-gray-200 border-y-2 border-gray-200 font-sans">
            {p.faqs.map((f) => (
              <details key={f.question} className="group py-4">
                <summary className="flex items-center justify-between gap-4 text-base font-black text-gray-900 sm:text-lg">
                  {f.question}
                  <span aria-hidden className="faq-sign shrink-0 text-2xl leading-none font-black text-amber-600 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 font-serif text-base text-gray-700 sm:text-lg">{f.answer}</p>
              </details>
            ))}
          </div>
          <p className="text-center font-sans text-sm text-gray-600">
            Still have a question?{" "}
            <a href={askOnWhatsApp} target="_blank" rel="noopener noreferrer" className="font-bold text-blue-700 underline">
              Ask Daniel on WhatsApp
            </a>
          </p>

          <Break />

          {/* CLOSE */}
          <div className="text-center">
            <h2 className="mb-4 text-2xl leading-tight font-black sm:text-3xl md:text-4xl">
              Lock In Your Seat.
              <br />
              <span className="text-red-600">Before Registration Closes.</span>
            </h2>
            <p className="mb-8 font-bold">
              {p.dates} · Live online · Just {price}
              {local} · or all 3 for {bundlePrice}
              {bundleLocal}
            </p>
            <CtaButton sub="Takes one minute, then pay securely online.">Secure Your Spot — {price} →</CtaButton>
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="mt-12 bg-gray-900 px-4 py-14 text-white">
        <figure className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <Portrait size="lg" />
          <blockquote className="mt-6 text-xl leading-relaxed italic sm:text-2xl">&ldquo;{p.closingQuote}&rdquo;</blockquote>
          <figcaption className="mt-4 font-sans text-sm font-bold tracking-widest text-yellow-400 uppercase">— {siteConfig.owner.name}</figcaption>
        </figure>
      </section>

      {/* FOOTER */}
      <footer className="px-4 py-10 text-center font-sans text-sm text-gray-500">
        <p className="mx-auto max-w-2xl text-xs">
          Results vary. We teach practical skills and how to sell them, but we don&apos;t guarantee any income. What you earn depends on your effort,
          your market and your follow-through.
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-xs">
          Prices are charged in US dollars, or in naira where shown. Amounts in other currencies are estimates; your bank converts at checkout.{" "}
          <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener noreferrer" className="underline">
            Rates By Exchange Rate API
          </a>
        </p>
        <p className="mt-6">
          © {year} {siteConfig.name} · {p.title}
        </p>
        <nav aria-label="Legal" className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1">
          <Link href="/legal/privacy" className="underline">
            Privacy Policy
          </Link>
          <Link href="/legal/terms" className="underline">
            Terms &amp; Conditions
          </Link>
          <Link href="/legal/refunds" className="underline">
            Refund Policy
          </Link>
          <Link href="/about" className="underline">
            About Us
          </Link>
        </nav>
        <p className="mt-3">
          Questions?{" "}
          <a href={askOnWhatsApp} target="_blank" rel="noopener noreferrer" className="underline">
            WhatsApp {siteConfig.contact.whatsappDisplay}
          </a>{" "}
          ·{" "}
          <a href={`mailto:${siteConfig.contact.email}`} className="underline">
            {siteConfig.contact.email}
          </a>
        </p>
      </footer>

      {/* STICKY BAR */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t-4 border-amber-500 bg-gray-900/95 px-3 py-2.5 font-sans text-white backdrop-blur">
        <div className="mx-auto flex max-w-[760px] items-center justify-between gap-3">
          <p className="text-xs leading-tight sm:text-sm">
            <span className="block font-black text-yellow-400 uppercase">{p.name} · Live</span>
            <strong>{price}</strong>
            {local} · all 3 for <strong>{bundlePrice}</strong>
            {bundleLocal}
          </p>
          <a href={REGISTER} className="dr-button shrink-0 rounded-md px-4 py-2.5 text-sm font-black uppercase no-underline sm:px-6 sm:text-base">
            Secure My Spot →
          </a>
        </div>
      </div>
    </div>
  );
}
