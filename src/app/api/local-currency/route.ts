import { NextResponse, type NextRequest } from "next/server";
import { currencyForCountry } from "@/lib/local-currency";

/**
 * The visitor's country (from Vercel's geo header), its currency and the USD → currency rate.
 * Used to show an estimated local price next to USD prices. Rates come from the free
 * open.er-api.com feed (attribution shown on the page) and are cached for 12 hours.
 */
export async function GET(request: NextRequest) {
  const country = request.headers.get("x-vercel-ip-country");
  const currency = currencyForCountry(country);
  let rate: number | null = currency === "USD" ? 1 : null;

  if (currency && currency !== "USD") {
    try {
      const res = await fetch("https://open.er-api.com/v6/latest/USD", { next: { revalidate: 43200 } });
      if (res.ok) {
        const data = (await res.json()) as { result?: string; rates?: Record<string, number> };
        const r = data.result === "success" ? data.rates?.[currency] : undefined;
        if (typeof r === "number" && r > 0) rate = r;
      }
    } catch (error) {
      console.error("[local-currency] rate lookup failed:", error);
    }
  }

  return NextResponse.json(
    { country, currency: rate ? currency : null, rate },
    { headers: { "Cache-Control": "private, max-age=3600" } },
  );
}
