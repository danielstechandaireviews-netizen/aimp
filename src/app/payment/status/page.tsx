import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getMasteryProgram, masteryBundle, studentDashboardUrl } from "@/content/mastery";
import { whatsappUrl } from "@/content/site";
import { lora, montserrat } from "@/components/mastery/fonts";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Payment status",
  robots: { index: false, follow: false },
};

const results = {
  success: {
    emoji: "🎉",
    title: "Payment confirmed. You're in!",
    body: "Your seat is confirmed and a receipt is on its way to your email. Joining links are sent before Day 1.",
  },
  cancelled: {
    emoji: "↩️",
    title: "Payment cancelled",
    body: "No money was taken. Your details are saved, so you can try again whenever you're ready.",
  },
  failed: {
    emoji: "⚠️",
    title: "We couldn't confirm your payment",
    body: "If money left your account, don't worry: message Daniel on WhatsApp with your payment reference and he'll sort it out quickly.",
  },
};

export default async function PaymentStatusPage({ searchParams }: PageProps<"/payment/status">) {
  const q = await searchParams;
  const result = results[q.result as keyof typeof results] ?? results.failed;
  const isSuccess = result === results.success;
  const forRoute = typeof q.for === "string" ? q.for : "";
  // Successful payments get the full thank-you page.
  if (isSuccess) redirect(`/thank-you${forRoute ? `?for=${encodeURIComponent(forRoute)}` : ""}`);
  const ticket = forRoute === masteryBundle.route ? masteryBundle : getMasteryProgram(forRoute);
  const back = getMasteryProgram(forRoute)?.path ?? "/AgentMastery";

  return (
    <div className={cn("mastery flex min-h-dvh items-center px-4 py-16", montserrat.variable, lora.variable)}>
      <div className="dashed-box solid-shadow mx-auto w-full max-w-xl bg-white p-8 text-center">
        <p className="text-5xl" aria-hidden>
          {result.emoji}
        </p>
        <h1 className="mt-4 text-3xl leading-tight font-black text-gray-900">{result.title}</h1>
        {ticket && <p className="mt-2 font-sans text-sm font-bold tracking-widest text-red-600 uppercase">{ticket.title}</p>}
        <p className="mt-4 text-gray-700">{result.body}</p>
        <div className="mt-8 space-y-3 font-sans">
          {isSuccess && studentDashboardUrl && (
            <a href={studentDashboardUrl} className="dr-button block rounded-md px-4 py-4 text-lg font-black uppercase no-underline">
              Go to my dashboard →
            </a>
          )}
          {!isSuccess && (
            <Link href={`${back}#register`} className="dr-button block rounded-md px-4 py-4 text-lg font-black uppercase no-underline">
              Try again →
            </Link>
          )}
          <a
            href={whatsappUrl(`Hi Daniel, about my payment for the ${ticket?.title ?? "masterclass"}…`)}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-md bg-green-600 px-4 py-3 font-bold text-white hover:bg-green-700"
          >
            Message Daniel on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
