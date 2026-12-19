import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  Globe2,
  Headset,
  Inbox,
  MessageCircle,
  PenLine,
  Search,
  Target,
  Ticket,
  X,
  type LucideIcon,
} from "lucide-react";
import { stats } from "@/content/about";
import {
  agentMastery,
  agentMasteryPrice,
  curriculum,
  earningModels,
  faqs,
  forYou,
  notForYou,
  outcomes,
  pains,
  sellableAgents,
  usingVsBuilding,
} from "@/content/agent-mastery";
import { siteConfig, whatsappUrl } from "@/content/site";
import { testimonials } from "@/content/testimonials";
import { Countdown } from "@/components/december/countdown";
import { RegistrationForm } from "@/components/forms/registration-form";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { FaqAccordion } from "@/components/shared/faq-accordion";
import { JsonLd } from "@/components/shared/json-ld";
import { ProfilePhoto } from "@/components/shared/profile-photo";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { buildMetadata, faqJsonLd } from "@/lib/seo";
import { sourceFrom } from "../december/source";

export const metadata = buildMetadata({
  title: "Agent Mastery: build AI agents and get paid for them",
  description: `A 3-day live masterclass with Daniel Makonor, ${agentMastery.dates}. Build a working AI agent with no code, then package, price and sell it to businesses. ${agentMasteryPrice}.`,
  path: agentMastery.path,
  eyebrow: `Agent Mastery · ${agentMastery.dates}`,
});

const agentIcons: Record<string, LucideIcon> = {
  message: MessageCircle,
  target: Target,
  pen: PenLine,
  inbox: Inbox,
  search: Search,
  headset: Headset,
};

const register = "#register";
const askOnWhatsApp = whatsappUrl(`Hi Daniel, I have a question about the ${agentMastery.title}.`);

export default async function AgentMasteryPage({ searchParams }: PageProps<"/AgentMastery">) {
  const source = sourceFrom((await searchParams).ref);

  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b bg-mesh">
        <div className="container-page grid items-center gap-12 pt-28 pb-14 md:pt-36 md:pb-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="flex w-fit items-center gap-2 rounded-full border border-cta/50 bg-cta/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-cta uppercase">
              <span aria-hidden className="size-2 animate-pulse rounded-full bg-cta" />
              Live · {agentMastery.dates} · 3-day masterclass
            </p>
            <h1 className="mt-6 text-5xl leading-[1.02] font-extrabold sm:text-7xl">
              Build AI agents. <span className="text-gradient">Get paid for them.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Most people use AI for free. Businesses <em>pay</em> people who can build it. In three live evenings, you&apos;ll build a working AI
              agent with no code, then turn it into a service you can sell. That gives you a new income stream for 2027.
            </p>
            <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
              <div className="flex items-center gap-2">
                <CalendarDays aria-hidden className="size-5 text-brand-text" />
                <dt className="sr-only">Dates</dt>
                <dd className="font-semibold">{agentMastery.dates}</dd>
              </div>
              <div className="flex items-center gap-2">
                <Globe2 aria-hidden className="size-5 text-brand-text" />
                <dt className="sr-only">Location</dt>
                <dd className="font-semibold">Live online, worldwide</dd>
              </div>
              <div className="flex items-center gap-2">
                <Ticket aria-hidden className="size-5 text-brand-text" />
                <dt className="sr-only">Price</dt>
                <dd className="font-semibold">{agentMasteryPrice}</dd>
              </div>
            </dl>
            <div className="mt-8">
              <Countdown to={agentMastery.startsAt} label="Time until Agent Mastery starts" />
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="cta" size="xl">
                <a href={register}>
                  Reserve my seat <ArrowRight aria-hidden />
                </a>
              </Button>
              <Button asChild variant="outline" size="xl">
                <a href={askOnWhatsApp} target="_blank" rel="noopener noreferrer">
                  Ask Daniel on WhatsApp
                </a>
              </Button>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">No coding needed · {agentMastery.replay} · Taught by Daniel Makonor</p>
          </div>
          <div className="mx-auto w-full max-w-sm lg:col-span-5">
            <ProfilePhoto priority />
          </div>
        </div>
      </section>

      {/* The problem */}
      <section aria-labelledby="problem-title" className="section container-page">
        <SectionHeading
          id="problem-title"
          eyebrow="The problem"
          title={
            <>
              Everyone is using AI. <span className="text-gradient">Very few are getting paid for it.</span>
            </>
          }
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {pains.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 0.1} className="h-full rounded-3xl border bg-card p-7">
                <h3 className="text-xl font-bold">{p.title}</h3>
                <p className="mt-3 text-muted-foreground">{p.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Using vs building */}
      <section aria-labelledby="shift-title" className="section border-y bg-surface">
        <div className="container-page">
          <SectionHeading
            id="shift-title"
            eyebrow="The shift"
            title="Using AI costs you money. Building AI makes you money."
            description="Both use the same tools. Only one gets you paid."
          />
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
            <div className="rounded-3xl border bg-card p-7">
              <h3 className="text-lg font-bold text-muted-foreground">What most people do</h3>
              <ul className="mt-5 space-y-3">
                {usingVsBuilding.using.map((item) => (
                  <li key={item} className="flex gap-3 text-muted-foreground">
                    <X aria-hidden className="mt-0.5 size-5 shrink-0 text-destructive" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-brand/50 bg-card p-7 glow-ring">
              <h3 className="text-lg font-bold">What you&apos;ll do after Agent Mastery</h3>
              <ul className="mt-5 space-y-3">
                {usingVsBuilding.building.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-text" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Agents businesses pay for */}
      <section aria-labelledby="agents-title" className="section container-page">
        <SectionHeading
          id="agents-title"
          eyebrow="The opportunity"
          title={
            <>
              Six agents small businesses <span className="text-gradient">will pay you to build</span>
            </>
          }
          description="Every business has repetitive work it wants off its plate. Each of these is a service you could sell after the masterclass."
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sellableAgents.map((a, i) => {
            const Icon = agentIcons[a.icon];
            return (
              <li key={a.title}>
                <Reveal delay={(i % 3) * 0.1} className="flex h-full flex-col rounded-3xl border bg-card p-7 card-interactive">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-brand/15 text-brand-text">
                    <Icon aria-hidden className="size-6" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold">{a.title}</h3>
                  <p className="mt-2 flex-1 text-muted-foreground">{a.body}</p>
                  <p className="mt-5 text-sm">
                    <span className="font-semibold">Who buys it:</span> <span className="text-muted-foreground">{a.buyers}</span>
                  </p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>

      {/* How the money works */}
      <section aria-labelledby="money-title" className="section border-y bg-surface">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="money-title"
              align="left"
              eyebrow="How the money works"
              title="One skill. Several streams of income."
              description="Build an agent once and you can earn from it in more than one way. We cover each of these on Day 3."
            />
            <Button asChild variant="cta" size="lg" className="mt-8">
              <a href={register}>
                Learn to earn with agents <ArrowRight aria-hidden />
              </a>
            </Button>
          </div>
          <ol className="grid gap-4 lg:col-span-7">
            {earningModels.map((m, i) => (
              <li key={m.title} className="flex gap-4 rounded-2xl border bg-card p-5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-cta font-bold text-cta-foreground">{i + 1}</span>
                <div>
                  <p className="font-semibold">{m.title}</p>
                  <p className="text-sm text-muted-foreground">{m.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Curriculum */}
      <section id="curriculum" aria-labelledby="curriculum-title" className="section container-page scroll-mt-24">
        <SectionHeading
          id="curriculum-title"
          eyebrow="The masterclass"
          title="Three evenings. From zero to a sellable AI agent."
          description={agentMastery.schedule}
        />
        <ol className="mt-12 grid gap-6 lg:grid-cols-3">
          {curriculum.map((d, i) => (
            <li key={d.day}>
              <Reveal delay={i * 0.1} className={`flex h-full flex-col rounded-3xl border bg-card p-7 ${i === 2 ? "border-cta/60 glow-ring" : ""}`}>
                <p className="text-xs font-semibold tracking-widest text-brand-text uppercase">{d.day}</p>
                <h3 className="mt-3 text-2xl leading-tight font-bold">{d.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{d.summary}</p>
                <ul className="mt-6 space-y-2 text-sm">
                  {d.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-text" />
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* Outcomes */}
      <section aria-labelledby="outcomes-title" className="section border-y bg-surface">
        <div className="container-page">
          <SectionHeading id="outcomes-title" eyebrow="What you walk away with" title="After three days, you'll have…" />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {outcomes.map((o) => (
              <li key={o.title} className="flex gap-3 rounded-2xl border bg-card p-5">
                <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-text" />
                <div>
                  <p className="font-semibold">{o.title}</p>
                  <p className="text-sm text-muted-foreground">{o.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Instructor */}
      <section aria-labelledby="instructor-title" className="section container-page">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="mx-auto w-full max-w-xs lg:col-span-4">
            <ProfilePhoto />
          </div>
          <div className="lg:col-span-8">
            <SectionHeading
              id="instructor-title"
              align="left"
              eyebrow="Your instructor"
              title={siteConfig.owner.name}
              description="Software engineer, data engineer and AI educator. Daniel builds AI apps, automations and agents for small and medium businesses, and teaches everyday people to do the same, then turn it into income."
            />
            <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col rounded-2xl border bg-card p-4">
                  <dt className="text-xs text-muted-foreground">{s.label}</dt>
                  <dd className="order-first font-display text-3xl font-bold">{s.value}</dd>
                </div>
              ))}
            </dl>
            <Link href="/about" className="mt-6 inline-block text-sm font-medium text-brand-text underline-offset-4 hover:underline">
              More about Daniel
            </Link>
          </div>
        </div>
      </section>

      <TestimonialsSection items={testimonials.slice(0, 3)} title="What Daniel's students say" />

      {/* Fit check */}
      <section aria-labelledby="fit-title" className="section container-page">
        <SectionHeading id="fit-title" eyebrow="Honest check" title="Read this before you register" />
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-brand/50 bg-card p-7">
            <h3 className="text-lg font-bold">This is for you if…</h3>
            <ul className="mt-5 space-y-3">
              {forYou.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-text" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border bg-card p-7">
            <h3 className="text-lg font-bold">This is not for you if…</h3>
            <ul className="mt-5 space-y-3">
              {notForYou.map((item) => (
                <li key={item} className="flex gap-3 text-muted-foreground">
                  <X aria-hidden className="mt-0.5 size-5 shrink-0 text-destructive" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Ticket + registration */}
      <section id="register" aria-labelledby="register-title" className="section scroll-mt-24 border-y bg-mesh">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              id="register-title"
              align="left"
              eyebrow="Your seat"
              title={
                <>
                  Three evenings that could <span className="text-gradient">pay for themselves.</span>
                </>
              }
              description="One small client project can cover this masterclass many times over. Seats are limited, so live questions and Day 3 feedback get real attention."
            />
            <div className="mt-8 rounded-3xl border bg-card p-7">
              <p className="text-xs font-semibold tracking-widest text-cta uppercase">{agentMastery.title}</p>
              <p className="mt-3 flex items-baseline gap-3">
                <span className="font-display text-5xl font-extrabold">{agentMasteryPrice}</span>
                {agentMastery.compareAtPrice && (
                  <span className="text-lg text-muted-foreground line-through">${agentMastery.compareAtPrice.USD}</span>
                )}
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                {[
                  `3 live evenings, ${agentMastery.dates}`,
                  agentMastery.replay,
                  "Build a working AI agent with no code",
                  "Packaging, pricing and first-client plan",
                  "Live Q&A and supervised build with Daniel",
                ].map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-text" />
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                <Clock aria-hidden className="size-4" /> {agentMastery.schedule}
              </p>
            </div>
            <div className="mt-6">
              <Countdown to={agentMastery.startsAt} label="Time until Agent Mastery starts" />
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-3xl border bg-card p-6 glow-ring sm:p-8 lg:sticky lg:top-24">
              <h2 className="text-2xl font-bold">Reserve your seat</h2>
              <p className="mt-2 mb-6 text-sm text-muted-foreground">
                Takes one minute. Daniel sends payment details on WhatsApp, and your seat is confirmed once your {agentMasteryPrice} is received.
              </p>
              <RegistrationForm route={agentMastery.route} source={source} program="agent-mastery" />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="section container-page max-w-3xl">
        <SectionHeading id="faq-title" eyebrow="Questions" title="Before you register" />
        <FaqAccordion items={faqs} className="mt-10" />
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Still unsure?{" "}
          <a href={askOnWhatsApp} target="_blank" rel="noopener noreferrer" className="font-medium text-brand-text underline-offset-4 hover:underline">
            Ask Daniel on WhatsApp
          </a>
          .
        </p>
      </section>

      {/* Final CTA */}
      <section className="section border-t bg-surface">
        <div className="container-page max-w-3xl text-center">
          <h2 className="text-4xl leading-tight font-extrabold sm:text-5xl">
            Stop using AI for free. <span className="text-gradient">Start getting paid to build it.</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            {agentMastery.dates} · Live online · {agentMasteryPrice}
          </p>
          <Button asChild variant="cta" size="xl" className="mt-8">
            <a href={register}>
              Reserve my seat <ArrowRight aria-hidden />
            </a>
          </Button>
          <p className="mx-auto mt-6 max-w-xl text-xs text-muted-foreground">
            Results vary. We teach practical skills and how to sell them, but we don&apos;t guarantee any income. What you earn depends on your effort,
            market and follow-through.
          </p>
        </div>
      </section>
    </>
  );
}
