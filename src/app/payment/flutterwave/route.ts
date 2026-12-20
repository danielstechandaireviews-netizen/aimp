import { type NextRequest, NextResponse } from "next/server";
import { getMasteryProgram, masteryBundle, nairaLabel, studentDashboardUrl } from "@/content/mastery";
import { sendNotification, sendPaymentConfirmation } from "@/lib/email";
import { routeFromTxRef, verifyNairaPayment } from "@/lib/flutterwave";
import { markRegistrationPaid } from "@/lib/registrations";
import { absoluteUrl } from "@/lib/utils";

/**
 * Flutterwave sends the student back here after checkout:
 *   /payment/flutterwave?status=successful&tx_ref=…&transaction_id=…
 * The query string is only a hint: the payment is verified with Flutterwave before the seat is marked paid.
 */
export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams;
  const txRef = q.get("tx_ref") ?? "";
  const route = routeFromTxRef(txRef);
  const ticket = route === masteryBundle.route ? masteryBundle : getMasteryProgram(route);
  const status = (result: string) => NextResponse.redirect(absoluteUrl(`/payment/status?result=${result}${ticket ? `&for=${ticket.route}` : ""}`));

  if (!ticket || ticket.priceNGN === null) return status("failed");
  if (q.get("status") === "cancelled") return status("cancelled");

  const verified = await verifyNairaPayment(q.get("transaction_id") ?? "");
  if (!verified.ok) {
    console.error("[flutterwave] verification failed:", txRef, verified.error);
    return status("failed");
  }
  const p = verified.payment;
  if (p.txRef !== txRef || p.currency !== "NGN" || p.amount < ticket.priceNGN) {
    console.error("[flutterwave] payment does not match the order:", { txRef, got: p });
    return status("failed");
  }

  const marked = await markRegistrationPaid({ cohort: ticket.id, route: ticket.route, email: p.email }, { ref: p.transactionId, amount: p.amount, currency: p.currency });
  if (!marked.ok) console.error("[flutterwave] could not mark registration paid:", marked.error);

  const thankYouUrl = absoluteUrl(`/thank-you?for=${ticket.route}`);
  const nextUrl = studentDashboardUrl || thankYouUrl;
  const amount = nairaLabel(p.amount);
  await Promise.all([
    sendNotification(`Payment received: ${ticket.name} (${amount})`, {
      Ticket: `${ticket.title}, ${ticket.dates}`,
      Amount: amount,
      "Flutterwave transaction": p.transactionId,
      Reference: p.txRef,
      Name: p.name,
      Email: p.email,
      "Saved to dashboard": marked.ok ? "Yes" : `No (${marked.error})`,
    }),
    sendPaymentConfirmation(p.email, p.name.split(" ")[0] || "there", {
      title: ticket.title,
      dates: ticket.dates,
      amount,
      reference: p.transactionId,
      nextUrl,
      thankYouUrl,
    }),
  ]);

  // The thank-you page links on to the dashboard and offers the next AIMoniPoint products.
  return NextResponse.redirect(thankYouUrl);
}
