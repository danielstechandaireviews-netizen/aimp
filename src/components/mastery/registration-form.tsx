"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { useFormStatus } from "react-dom";
import { registerForMastery } from "@/lib/actions";
import { HONEYPOT_FIELD, initialFormState, type FormState } from "@/lib/form-state";
import { LocalPrice } from "./local-price";

const experienceLevels = ["Complete beginner", "I've used AI tools like ChatGPT", "I can code a little", "Experienced developer"];

const inputClass =
  "block w-full rounded-md border-2 border-gray-300 bg-white px-3 py-3 text-base text-gray-900 placeholder:text-gray-400 focus:border-amber-500 focus:outline-none aria-invalid:border-red-500";

function Field({
  name,
  label,
  state,
  required,
  hint,
  children,
}: {
  name: string;
  label: string;
  state: FormState;
  required?: boolean;
  hint?: string;
  children: (props: { id: string; "aria-invalid"?: boolean; "aria-describedby"?: string; defaultValue?: string }) => React.ReactNode;
}) {
  const id = `mastery-${name}`;
  const error = state.fieldErrors?.[name]?.[0];
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div className="space-y-1.5 text-left">
      <label htmlFor={id} className="block text-sm font-bold text-gray-900">
        {label} {!required && <span className="font-normal text-gray-500">(optional)</span>}
      </label>
      {children({ id, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy, defaultValue: state.values?.[name] })}
      {hint && (
        <p id={`${id}-hint`} className="text-xs text-gray-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm font-semibold text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="dr-button block w-full cursor-pointer rounded-md px-4 py-4 text-lg font-black tracking-wide uppercase disabled:opacity-70 sm:text-xl">
      {pending ? "Reserving your seat…" : label}
    </button>
  );
}

export interface TicketOption {
  label: string;
  note: string;
  usd: string;
  /** USD and naira amounts, for the local-currency estimate. */
  amount: number;
  amountNGN: number | null;
  /** Naira price label, when naira payment is available for this ticket. */
  ngn: string | null;
  /** Card (Selfany) checkout is set up for this ticket. */
  card: boolean;
}
export type Ticket = "single" | "bundle";
type PayWith = "card" | "naira" | "whatsapp";

function methodsFor(t: TicketOption): PayWith[] {
  const m: PayWith[] = [];
  if (t.card) m.push("card");
  if (t.ngn) m.push("naira");
  return m.length ? m : ["whatsapp"];
}

const choiceClass = (active: boolean) =>
  `flex cursor-pointer items-start gap-3 rounded-md border-2 p-3 text-left transition-colors ${active ? "border-amber-500 bg-amber-50" : "border-gray-300 bg-white hover:border-gray-400"}`;

export function MasteryRegistrationForm({
  route,
  source,
  tickets,
  defaultTicket = "single",
}: {
  route: string;
  source: string;
  tickets: Record<Ticket, TicketOption>;
  defaultTicket?: Ticket;
}) {
  const [state, action] = useActionState(registerForMastery, initialFormState);
  const initialTicket = (state.values?.ticket as Ticket) ?? defaultTicket;
  const [ticket, setTicket] = useState<Ticket>(initialTicket in tickets ? initialTicket : "single");
  const methods = methodsFor(tickets[ticket]);
  const [chosen, setChosen] = useState<PayWith>((state.values?.payWith as PayWith) ?? methods[0]);
  const payWith = methods.includes(chosen) ? chosen : methods[0];
  const t = tickets[ticket];
  const submitLabel =
    payWith === "card" ? `Continue to payment — ${t.usd} →` : payWith === "naira" ? `Pay ${t.ngn} with Flutterwave →` : `Reserve My Seat — ${t.usd} →`;

  if (state.status === "success") {
    return (
      <div role="status" className="text-center">
        <p className="text-5xl" aria-hidden>
          🎉
        </p>
        <h3 className="mt-3 text-2xl font-black text-gray-900">You&apos;re in!</h3>
        <p className="mt-2 text-base text-gray-700">{state.message}</p>
        {state.data?.whatsappUrl && (
          <a
            href={state.data.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 block w-full rounded-md bg-green-600 px-4 py-4 font-sans text-lg font-black text-white hover:bg-green-700"
          >
            Message Daniel on WhatsApp now
          </a>
        )}
      </div>
    );
  }

  return (
    <form action={action} noValidate className="relative space-y-4 font-sans">
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this field empty
          <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input type="hidden" name="route" value={route} />
      <input type="hidden" name="source" value={source} />
      <input type="hidden" name="payWith" value={payWith} />

      <fieldset className="space-y-2 text-left">
        <legend className="mb-2 block text-sm font-bold text-gray-900">Choose your ticket</legend>
        {(Object.keys(tickets) as Ticket[]).map((key) => (
          <label key={key} className={choiceClass(ticket === key)}>
            <input type="radio" name="ticket" value={key} checked={ticket === key} onChange={() => setTicket(key)} className="mt-1 accent-amber-600" />
            <span className="flex-1">
              <span className="flex flex-wrap items-baseline justify-between gap-x-3">
                <span className="font-black text-gray-900">{tickets[key].label}</span>
                <span className="font-black text-gray-900">
                  {tickets[key].usd}
                  <LocalPrice usd={tickets[key].amount} ngn={tickets[key].amountNGN} className="ml-1 text-sm font-semibold text-gray-500" />
                </span>
              </span>
              <span className="mt-0.5 block text-xs text-gray-600">{tickets[key].note}</span>
            </span>
          </label>
        ))}
      </fieldset>

      {methods.length > 1 && (
        <fieldset className="space-y-2 text-left">
          <legend className="mb-2 block text-sm font-bold text-gray-900">How would you like to pay?</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            <label className={choiceClass(payWith === "card")}>
              <input type="radio" name="payWithChoice" checked={payWith === "card"} onChange={() => setChosen("card")} className="mt-1 accent-amber-600" />
              <span>
                <span className="block font-black text-gray-900">Card · {t.usd}</span>
                <span className="block text-xs text-gray-600">Pay in US dollars</span>
              </span>
            </label>
            <label className={choiceClass(payWith === "naira")}>
              <input type="radio" name="payWithChoice" checked={payWith === "naira"} onChange={() => setChosen("naira")} className="mt-1 accent-amber-600" />
              <span>
                <span className="block font-black text-gray-900">Naira · {t.ngn}</span>
                <span className="block text-xs text-gray-600">Card, bank transfer or USSD via Flutterwave</span>
              </span>
            </label>
          </div>
        </fieldset>
      )}

      <Field name="name" label="Full name" state={state} required>
        {(p) => <input {...p} name="name" autoComplete="name" required className={inputClass} />}
      </Field>
      <Field name="email" label="Email" state={state} required>
        {(p) => <input {...p} name="email" type="email" autoComplete="email" required className={inputClass} />}
      </Field>
      <Field name="whatsapp" label="WhatsApp number" state={state} required hint="Include your country code. Payment details are sent here.">
        {(p) => <input {...p} name="whatsapp" type="tel" autoComplete="tel" placeholder="+234 800 000 0000" required className={inputClass} />}
      </Field>
      <Field name="country" label="Country" state={state} required>
        {(p) => <input {...p} name="country" autoComplete="country-name" required className={inputClass} />}
      </Field>
      <Field name="experience" label="Your experience" state={state} required>
        {({ defaultValue, ...p }) => (
          <select {...p} name="experience" required defaultValue={defaultValue ?? ""} className={inputClass}>
            <option value="" disabled>
              Please choose…
            </option>
            {experienceLevels.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        )}
      </Field>
      <Field name="goal" label="What do you want to build or earn from this?" state={state}>
        {(p) => <textarea {...p} name="goal" rows={3} className={inputClass} />}
      </Field>
      {state.status === "error" && state.message && (
        <p role="alert" className="rounded-md border-2 border-red-300 bg-red-50 p-3 text-sm font-semibold text-red-700">
          {state.message}
        </p>
      )}
      <Submit label={submitLabel} />
      {payWith !== "whatsapp" && <p className="text-center text-xs font-semibold text-gray-600">🔒 You&apos;ll be taken to a secure checkout page to pay.</p>}
      <p className="text-center text-xs text-gray-500">
        We only use your details to manage your registration. See our{" "}
        <Link href="/legal/privacy" className="underline">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
