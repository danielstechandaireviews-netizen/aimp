"use client";

import { useActionState } from "react";
import Link from "next/link";
import { useFormStatus } from "react-dom";
import { registerForMastery } from "@/lib/actions";
import { HONEYPOT_FIELD, initialFormState, type FormState } from "@/lib/form-state";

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

export function MasteryRegistrationForm({ route, source, submitLabel }: { route: string; source: string; submitLabel: string }) {
  const [state, action] = useActionState(registerForMastery, initialFormState);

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
