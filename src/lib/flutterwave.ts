import "server-only";
import { env } from "@/lib/email";

/**
 * Flutterwave Standard (hosted checkout) for naira payments. Configure with:
 *   FLUTTERWAVE_SECRET_KEY  – server-only secret key (Dashboard → Settings → API keys)
 * The student pays on Flutterwave's page, then returns to /payment/flutterwave,
 * where the transaction is verified with Flutterwave before anything is marked paid.
 */
const API = "https://api.flutterwave.com/v3";

export function isFlutterwaveConfigured() {
  return Boolean(env("FLUTTERWAVE_SECRET_KEY"));
}

function headers() {
  return { Authorization: `Bearer ${env("FLUTTERWAVE_SECRET_KEY")}`, "Content-Type": "application/json" };
}

/** A unique reference that also records what was bought: "<route>.<time>.<random>". */
export function newTxRef(route: string) {
  return `${route}.${Date.now().toString(36)}.${Math.random().toString(36).slice(2, 8)}`;
}

export function routeFromTxRef(txRef: string) {
  return txRef.split(".")[0] ?? "";
}

export async function createNairaPayment(input: {
  txRef: string;
  amount: number;
  redirectUrl: string;
  customer: { email: string; name: string; phone: string };
  title: string;
  description: string;
}): Promise<{ ok: true; link: string } | { ok: false; error: string }> {
  try {
    const res = await fetch(`${API}/payments`, {
      method: "POST",
      headers: headers(),
      cache: "no-store",
      body: JSON.stringify({
        tx_ref: input.txRef,
        amount: input.amount,
        currency: "NGN",
        redirect_url: input.redirectUrl,
        customer: { email: input.customer.email, name: input.customer.name, phonenumber: input.customer.phone },
        customizations: { title: input.title, description: input.description },
      }),
    });
    const body = await res.json().catch(() => null);
    const link = body?.data?.link;
    if (!res.ok || body?.status !== "success" || typeof link !== "string") {
      console.error("[flutterwave] payment init failed:", res.status, body?.message);
      return { ok: false, error: "Could not start the payment" };
    }
    return { ok: true, link };
  } catch (err) {
    console.error("[flutterwave] payment init error:", err);
    return { ok: false, error: "Could not reach Flutterwave" };
  }
}

export interface VerifiedPayment {
  txRef: string;
  transactionId: string;
  amount: number;
  currency: string;
  email: string;
  name: string;
}

/** Asks Flutterwave whether a transaction really succeeded. Never trust the redirect's query string alone. */
export async function verifyNairaPayment(transactionId: string): Promise<{ ok: true; payment: VerifiedPayment } | { ok: false; error: string }> {
  if (!/^\d{1,20}$/.test(transactionId)) return { ok: false, error: "Invalid transaction id" };
  try {
    const res = await fetch(`${API}/transactions/${transactionId}/verify`, { headers: headers(), cache: "no-store" });
    const body = await res.json().catch(() => null);
    const d = body?.data;
    if (!res.ok || body?.status !== "success" || d?.status !== "successful") {
      return { ok: false, error: `Payment not successful (${d?.status ?? res.status})` };
    }
    return {
      ok: true,
      payment: {
        txRef: String(d.tx_ref ?? ""),
        transactionId: String(d.id ?? transactionId),
        amount: Number(d.amount),
        currency: String(d.currency ?? ""),
        email: String(d.customer?.email ?? ""),
        name: String(d.customer?.name ?? ""),
      },
    };
  } catch (err) {
    console.error("[flutterwave] verify error:", err);
    return { ok: false, error: "Could not reach Flutterwave" };
  }
}
