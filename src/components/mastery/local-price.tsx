"use client";

import { useEffect, useState } from "react";

const nairaLabel = (amount: number) => `₦${amount.toLocaleString("en-NG")}`;

interface LocalCurrency {
  country: string | null;
  currency: string | null;
  rate: number | null;
}

let pending: Promise<LocalCurrency> | null = null;

/** Fetched once per page view and shared by every price on the page. */
function loadLocalCurrency() {
  pending ??= fetch("/api/local-currency")
    .then((r) => (r.ok ? (r.json() as Promise<LocalCurrency>) : null))
    .catch(() => null)
    .then((d) => d ?? { country: null, currency: null, rate: null });
  return pending;
}

function formatLocal(amount: number, currency: string) {
  const big = amount >= 1000;
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    ...(big ? { maximumSignificantDigits: 3 } : { maximumFractionDigits: 0 }),
  }).format(big ? amount : Math.ceil(amount));
}

/**
 * Shows the price in the visitor's own currency, in brackets after a USD price:
 * - Nigeria (or unknown location): the fixed naira price, e.g. "(₦20,000)".
 * - Elsewhere: an estimate from today's exchange rate, e.g. "(≈ CA$21)".
 * - US: nothing extra.
 */
export function LocalPrice({ usd, ngn, className }: { usd: number; ngn?: number | null; className?: string }) {
  const [local, setLocal] = useState<LocalCurrency | null>(null);

  useEffect(() => {
    let active = true;
    loadLocalCurrency().then((d) => active && setLocal(d));
    return () => {
      active = false;
    };
  }, []);

  if (!local) return null;

  let label: string | null = null;
  if (ngn && (local.country === "NG" || !local.country)) label = nairaLabel(ngn);
  else if (local.currency && local.rate && local.currency !== "USD") label = `≈ ${formatLocal(usd * local.rate, local.currency)}`;
  if (!label) return null;

  return <span className={className ?? "whitespace-nowrap font-semibold opacity-80"}> ({label})</span>;
}
