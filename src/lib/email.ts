import "server-only";
import { Resend } from "resend";
import { allRoutes, isExternal, nextStepOffers, offerPriceLabel } from "@/content/next-steps";
import { absoluteUrl } from "@/lib/utils";

/**
 * Email delivery via Resend. Configure with:
 *   RESEND_API_KEY      – your Resend API key
 *   RESEND_FROM_EMAIL   – optional sender on a domain verified in Resend
 *                         (defaults to DEFAULT_FROM)
 *   CONTACT_TO_EMAIL    – where enquiries are delivered (defaults to OWNER_INBOX)
 */

/** Inbox that receives every form submission (contact, enquiries, newsletter sign-ups). */
const OWNER_INBOX = "danielstechandaireviews@gmail.com";

export type SendResult = { ok: true } | { ok: false; error: string };

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Default sender — aimonipoint.com is verified in Resend. */
const DEFAULT_FROM = "AIMoniPoint <daniel@aimonipoint.com>";

/** Reads an env var, ignoring stray whitespace and wrapping quotes pasted into the hosting dashboard. */
export function env(name: string) {
  return process.env[name]?.trim().replace(/^(["'])(.*)\1$/, "$2").trim() || undefined;
}

function isConfigured() {
  return Boolean(env("RESEND_API_KEY"));
}

async function send(opts: { to: string; subject: string; html: string; text: string; replyTo?: string }): Promise<SendResult> {
  if (!isConfigured()) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[email:dev] Resend not configured — would send "${opts.subject}" to ${opts.to}\n${opts.text}`);
      return { ok: true };
    }
    console.error("[email] RESEND_API_KEY is not set.");
    return { ok: false, error: "Email is not configured" };
  }

  try {
    const resend = new Resend(env("RESEND_API_KEY"));
    const { error } = await resend.emails.send({
      from: env("RESEND_FROM_EMAIL") ?? DEFAULT_FROM,
      to: opts.to,
      subject: opts.subject,
      html: opts.html,
      text: opts.text,
      ...(opts.replyTo ? { replyTo: opts.replyTo } : {}),
    });
    if (error) {
      console.error("[email] Resend error:", error);
      return { ok: false, error: error.message };
    }
    return { ok: true };
  } catch (err) {
    console.error("[email] Unexpected error:", err);
    return { ok: false, error: "Unexpected error" };
  }
}

/** Sends a form submission to the site owner as a simple table. */
export async function sendNotification(subject: string, fields: Record<string, string | undefined>, replyTo?: string) {
  const to = env("CONTACT_TO_EMAIL") ?? OWNER_INBOX;

  const rows = Object.entries(fields).filter(([, v]) => v);
  const html = `
    <div style="font-family:Inter,Arial,sans-serif;font-size:14px;color:#111">
      <h2 style="margin:0 0 16px">${escapeHtml(subject)}</h2>
      <table cellpadding="8" style="border-collapse:collapse">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="border:1px solid #ddd;font-weight:600;vertical-align:top">${escapeHtml(k)}</td><td style="border:1px solid #ddd;white-space:pre-wrap">${escapeHtml(v!)}</td></tr>`,
          )
          .join("")}
      </table>
    </div>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  return send({ to, subject: `[AIMoniPoint] ${subject}`, html, text, replyTo });
}

/** Confirms a cohort registration and tells the student what happens next. */
export async function sendRegistrationConfirmation(
  to: string,
  firstName: string,
  details: { track: string; cohort: string; dates: string; price: string; whatsappUrl: string; program?: string },
) {
  const registeredFor = details.program
    ? { html: `the <strong>${escapeHtml(details.program)}</strong>`, text: `the ${details.program}` }
    : {
        html: `the <strong>${escapeHtml(details.track)}</strong> route of the AIMoniPoint ${escapeHtml(details.cohort)}`,
        text: `the ${details.track} route of the AIMoniPoint ${details.cohort}`,
      };
  const html = `
    <div style="font-family:Inter,Arial,sans-serif;font-size:15px;color:#111;line-height:1.6">
      <p>Hi ${escapeHtml(firstName)},</p>
      <p>You're registered for ${registeredFor.html} (${escapeHtml(details.dates)}).</p>
      <p><strong>Next step:</strong> Daniel will message you on WhatsApp with the payment details for your ${escapeHtml(details.price)} seat. Your seat is confirmed once payment is received.</p>
      <p><a href="${escapeHtml(details.whatsappUrl)}" style="display:inline-block;background:#3ee08f;color:#100e22;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:600">Message Daniel on WhatsApp</a></p>
      <p>— Daniel, AIMoniPoint</p>
    </div>`;
  const text = `Hi ${firstName},\n\nYou're registered for ${registeredFor.text} (${details.dates}).\n\nNext step: Daniel will message you on WhatsApp with the payment details for your ${details.price} seat. Your seat is confirmed once payment is received.\n\nWhatsApp: ${details.whatsappUrl}\n\n— Daniel, AIMoniPoint`;
  const subject = details.program ? `You're registered: ${details.program}` : `You're registered: ${details.track} bootcamp, ${details.cohort}`;
  return send({ to, subject, html, text });
}

/** Tells a student their payment went through and where to go next. */
export async function sendPaymentConfirmation(
  to: string,
  firstName: string,
  details: { title: string; dates: string; amount: string; reference: string; nextUrl: string; thankYouUrl: string },
) {
  const offersHtml = nextStepOffers
    .map(
      (o) =>
        `<li style="margin-bottom:10px"><strong>${escapeHtml(o.name)}</strong> (${escapeHtml(offerPriceLabel(o))}, ${escapeHtml(o.priceNote)}): ${escapeHtml(o.body)} <a href="${escapeHtml((isExternal(o.href) ? o.href : absoluteUrl(o.href)))}">${escapeHtml(o.cta)}</a></li>`,
    )
    .join("");
  const offersText = nextStepOffers.map((o) => `- ${o.name} (${offerPriceLabel(o)}, ${o.priceNote}): ${(isExternal(o.href) ? o.href : absoluteUrl(o.href))}`).join("\n");
  const html = `
    <div style="font-family:Inter,Arial,sans-serif;font-size:15px;color:#111;line-height:1.6">
      <p>Hi ${escapeHtml(firstName)},</p>
      <p><strong>Thank you!</strong> Your payment of <strong>${escapeHtml(details.amount)}</strong> for the <strong>${escapeHtml(details.title)}</strong> (${escapeHtml(details.dates)}) was successful. Your seat is confirmed, and I'm genuinely excited to have you in the room.</p>
      <p>Payment reference: ${escapeHtml(details.reference)}</p>
      <p><a href="${escapeHtml(details.nextUrl)}" style="display:inline-block;background:#f59e0b;color:#111;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:600">Go to your dashboard</a></p>
      <p>Joining links are sent before Day 1. See you there!</p>
      <h3 style="margin-top:28px">Ready to go further?</h3>
      <p>When you're ready to go deeper, every option below is available for ${escapeHtml(allRoutes)}:</p>
      <ul style="padding-left:18px">${offersHtml}</ul>
      <p>Not sure which is right for you? Just reply to this email, or see all the options here: <a href="${escapeHtml(details.thankYouUrl)}">${escapeHtml(details.thankYouUrl)}</a></p>
      <p>— Daniel, AIMoniPoint</p>
    </div>`;
  const text = `Hi ${firstName},\n\nThank you! Your payment of ${details.amount} for the ${details.title} (${details.dates}) was successful. Your seat is confirmed.\n\nPayment reference: ${details.reference}\nYour dashboard: ${details.nextUrl}\n\nJoining links are sent before Day 1.\n\nReady to go further? Every option below is available for ${allRoutes}:\n${offersText}\n\nNot sure which is right for you? Just reply to this email.\n\n— Daniel, AIMoniPoint`;
  return send({ to, subject: `Thank you! Payment confirmed: ${details.title}`, html, text, replyTo: OWNER_INBOX });
}

/** Sends the lead-magnet download link to the subscriber. */
export async function sendLeadMagnet(to: string, firstName: string, title: string, url: string) {
  const html = `
    <div style="font-family:Inter,Arial,sans-serif;font-size:15px;color:#111;line-height:1.6">
      <p>Hi ${escapeHtml(firstName)},</p>
      <p>Thanks for requesting <strong>${escapeHtml(title)}</strong>. You can download it here:</p>
      <p><a href="${escapeHtml(url)}" style="display:inline-block;background:#14b8a6;color:#04141a;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:600">Download the roadmap</a></p>
      <p>If you'd like help choosing your path, reply to this email or book a free discovery call on the website.</p>
      <p>— Daniel, AIMoniPoint</p>
    </div>`;
  const text = `Hi ${firstName},\n\nThanks for requesting ${title}. Download it here: ${url}\n\n— Daniel, AIMoniPoint`;
  return send({ to, subject: `Your copy of ${title}`, html, text });
}
