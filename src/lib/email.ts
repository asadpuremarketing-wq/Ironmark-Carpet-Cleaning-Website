import "server-only";
import nodemailer from "nodemailer";
import { business } from "./site";
import { getService } from "@/content/services";
import { addOns, packages } from "@/content/pricing";
import { timeOfDayOptions } from "./booking";
import type { CleanRequest } from "./request";

export type Photo = { filename: string; content: Buffer; contentType: string };

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

export const emailConfigured = () => Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
export const webhookConfigured = () => Boolean(process.env.LEAD_WEBHOOK_URL);

const listCounts = (o: Record<string, number>) => Object.entries(o).map(([k, n]) => `${k}: ${n}`).join(", ");

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-CA", { dateStyle: "full", timeZone: "UTC" }).format(new Date(`${iso}T12:00:00Z`));

/** Human-readable rows, used for both the email and the webhook payload. */
export function requestRows(d: CleanRequest): [string, string][] {
  const time = timeOfDayOptions.find((t) => t.value === d.preferredTime)?.label ?? d.preferredTime;
  const rows: [string, string][] = [
    ["Services", d.services.map((s) => getService(s)?.name ?? s).join(", ")],
    ["Package", packages.find((p) => p.id === d.packageId)?.name ?? ""],
    ["Add-ons", d.addOns.map((a) => addOns.find((x) => x.id === a)?.name ?? a).join(", ")],
    ["Preferred date", d.preferredDate ? formatDate(d.preferredDate) : ""],
    ["Preferred time", d.preferredDate ? time : ""],
    ["Address", d.address],
    ["Postal code", d.postalCode],
    ["Carpeted rooms", d.rooms],
    ["Room sizes", d.carpetSize],
    ["Carpeted stairs", d.stairs],
    ["Landings", d.landings],
    ["Furniture", listCounts(d.furniture)],
    ["Seats in total", d.seats],
    ["Mattresses", listCounts(d.mattresses)],
    ["Area rugs", d.rugs],
    ["Pet stains or odours", d.petConcern],
    ["Pet details", d.petDetails],
    ["Notes", d.details],
  ];
  return rows.filter(([, v]) => v);
}

function table(rows: [string, string][]) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:9px 12px 9px 0;border-bottom:1px solid #D7DCE3;font-size:13px;color:#7A8494;width:130px;vertical-align:top;">${esc(k)}</td><td style="padding:9px 0;border-bottom:1px solid #D7DCE3;font-size:14px;color:#0B1424;font-weight:600;">${esc(v).replace(/\n/g, "<br>")}</td></tr>`
    )
    .join("")}</table>`;
}

function wrap(body: string) {
  return `<!doctype html><html lang="en-CA"><body style="margin:0;background:#F7F9FB;font-family:Arial,Helvetica,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:28px 12px;"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:580px;background:#ffffff;border:1px solid #D7DCE3;border-radius:14px;overflow:hidden;">
<tr><td style="padding:24px 28px 8px;"><img src="${business.siteUrl}/images/logo-full.png" alt="${business.name}" height="76" style="display:block;height:76px;width:auto;"></td></tr>
<tr><td style="padding:16px 28px 28px;color:#0B1424;font-size:15px;line-height:1.6;">${body}</td></tr>
<tr><td style="background:#0A1424;padding:20px 28px;color:#D7DCE3;font-size:12px;line-height:1.7;"><strong style="color:#ffffff;">${business.name}</strong><br>${business.address.full}<br>${business.phone} &nbsp;|&nbsp; ${business.email}</td></tr>
</table></td></tr></table></body></html>`;
}

const plain = (rows: [string, string][]) => rows.map(([k, v]) => `${k}: ${v}`).join("\n");

export async function sendEmails(d: CleanRequest, ref: string, photos: Photo[]): Promise<boolean> {
  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    connectionTimeout: 10_000,
    socketTimeout: 20_000,
  });
  const from = { name: business.name, address: process.env.SMTP_FROM || process.env.SMTP_USER! };
  const kind = d.type === "booking" ? "Appointment request" : "Quote request";
  const rows = requestRows(d);
  const contact: [string, string][] = [["Name", d.name], ["Phone", d.phone], ["Email", d.email]];
  const meta: [string, string][] = [["Reference", ref], ["Form", d.source], ["Ad / campaign", d.attribution]].filter(([, v]) => v) as [string, string][];

  // The lead itself decides success. The customer copy is a courtesy.
  try {
    await transporter.sendMail({
      from,
      to: process.env.LEAD_INBOX || business.email,
      replyTo: { name: d.name, address: d.email },
      subject: `${kind}: ${d.name}, ${d.postalCode} (${ref})`,
      html: wrap(
        `<h1 style="margin:0 0 14px;font-size:20px;">New ${kind.toLowerCase()}</h1>
<p style="margin:0 0 18px;"><a href="tel:+1${d.phone.replace(/\D/g, "")}" style="color:#1F5FAD;font-weight:700;">Call ${esc(d.phone)}</a></p>
${table([...contact, ...rows, ...meta])}${photos.length ? `<p style="margin:18px 0 0;">${photos.length} photo(s) attached.</p>` : ""}`
      ),
      text: `New ${kind.toLowerCase()}\n\n${plain([...contact, ...rows, ...meta])}`,
      attachments: photos,
    });
  } catch (error) {
    console.error(`[request ${ref}] lead email failed:`, error instanceof Error ? error.message : error);
    return false;
  }

  try {
    const first = d.name.split(" ")[0];
    const next =
      d.type === "booking"
        ? "This is a request, not a confirmed appointment. We will contact you to confirm the date, time and quote."
        : "We will review the details and contact you with your free quote, or a quick question if we need one.";
    await transporter.sendMail({
      from,
      to: d.email,
      replyTo: process.env.LEAD_INBOX || business.email,
      subject: `We received your request (${ref})`,
      html: wrap(
        `<h1 style="margin:0 0 14px;font-size:20px;">Thanks, ${esc(first)}. We have your request.</h1><p style="margin:0 0 18px;">${next}</p>${table(
          rows.filter(([k]) => ["Services", "Preferred date", "Preferred time"].includes(k))
        )}<p style="margin:18px 0 0;">Need to change something? Reply to this email or call <a href="${business.phoneHref}" style="color:#1F5FAD;font-weight:700;">${business.phone}</a>.</p>`
      ),
      text: `Thanks, ${first}. We have your request (${ref}).\n\n${next}\n\nQuestions? Reply to this email or call ${business.phone}.`,
    });
  } catch (error) {
    console.error(`[request ${ref}] confirmation email failed:`, error instanceof Error ? error.message : error);
  }
  return true;
}

export async function sendWebhook(d: CleanRequest, ref: string, photoCount: number): Promise<boolean> {
  try {
    const res = await fetch(process.env.LEAD_WEBHOOK_URL!, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.LEAD_WEBHOOK_SECRET ? { Authorization: `Bearer ${process.env.LEAD_WEBHOOK_SECRET}` } : {}),
      },
      body: JSON.stringify({
        reference: ref,
        status: "requested",
        receivedAt: new Date().toISOString(),
        photoCount,
        ...d,
        summary: plain(requestRows(d)),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return true;
  } catch (error) {
    console.error(`[request ${ref}] webhook failed:`, error instanceof Error ? error.message : error);
    return false;
  }
}
