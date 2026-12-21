import { getService } from "@/content/services";
import { money, type Estimate } from "@/content/pricing";
import { timeOfDayOptions } from "./booking";
import type { CleanRequest } from "./request";
import { absoluteUrl, business } from "./site";

/** The two branded emails. Everything a visitor typed must pass through esc() before it reaches the HTML. */
export type EmailContent = { subject: string; html: string; text: string };
type Row = [label: string, value: string];

const c = { navy: "#0A1424", blue: "#2F7FD6", blueDark: "#1F5FAD", silver: "#D7DCE3", grey: "#5B6675", off: "#F7F9FB" };
const font = "font-family:Arial,Helvetica,sans-serif;";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const listCounts = (o: Record<string, number>) => Object.entries(o).map(([k, n]) => `${k}: ${n}`).join(", ");

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-CA", { dateStyle: "full", timeZone: "UTC" }).format(new Date(`${iso}T12:00:00Z`));

/** Human-readable job details, used by the lead email and the webhook. */
export function requestRows(d: CleanRequest): Row[] {
  const time = timeOfDayOptions.find((t) => t.value === d.preferredTime)?.label ?? d.preferredTime;
  const rows: Row[] = [
    ["Services", d.services.map((s) => getService(s)?.name ?? s).join(", ")],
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

export const plainRows = (rows: Row[]) => rows.map(([k, v]) => `${k}: ${v}`).join("\n");

/**
 * Rows safe to repeat to the customer. Free text is left out on purpose: anyone can enter someone
 * else's address, and the form must not become a way to send them a message of the visitor's choosing.
 */
const CUSTOMER_ROWS = new Set([
  "Services", "Preferred date", "Preferred time", "Postal code", "Carpeted rooms",
  "Carpeted stairs", "Landings", "Furniture", "Seats in total", "Mattresses",
]);

const heading = (t: string) =>
  `<h2 style="margin:28px 0 6px;${font}font-size:13px;line-height:1.4;letter-spacing:1px;text-transform:uppercase;color:${c.blueDark};">${t}</h2>`;

const table = (rows: Row[]) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows
    .map(
      ([k, v]) =>
        `<tr><td width="132" style="padding:10px 12px 10px 0;border-bottom:1px solid ${c.silver};${font}font-size:14px;line-height:1.5;color:${c.grey};vertical-align:top;">${esc(k)}</td><td style="padding:10px 0;border-bottom:1px solid ${c.silver};${font}font-size:15px;line-height:1.5;color:${c.navy};font-weight:bold;word-break:break-word;">${esc(v).replace(/\n/g, "<br>")}</td></tr>`
    )
    .join("")}</table>`;

const button = (href: string, label: string, primary = true) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" style="display:inline-block;margin:0 8px 10px 0;"><tr><td bgcolor="${primary ? c.blueDark : "#ffffff"}" style="border-radius:8px;border:1px solid ${c.blueDark};"><a href="${esc(href)}" style="display:inline-block;padding:13px 20px;${font}font-size:15px;font-weight:bold;color:${primary ? "#ffffff" : c.blueDark};text-decoration:none;">${esc(label)}</a></td></tr></table>`;

const link = (href: string, label: string) => `<a href="${esc(href)}" style="color:${c.blueDark};font-weight:bold;">${esc(label)}</a>`;

function layout(o: { preview: string; title: string; subtitle: string; body: string; footerNote: string }) {
  const footLink = (href: string, label: string) => `<a href="${href}" style="color:#ffffff;">${label}</a>`;
  return `<!doctype html>
<html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>${o.title}</title></head>
<body style="margin:0;padding:0;background:${c.off};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${o.preview}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${c.off}"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid ${c.silver};">
<tr><td height="5" bgcolor="${c.blue}" style="height:5px;line-height:5px;font-size:0;">&nbsp;</td></tr>
<tr><td align="center" bgcolor="#ffffff" style="padding:18px 24px 14px;"><a href="${business.siteUrl}"><img src="${absoluteUrl("/images/logo-email.png")}" alt="${business.name}" width="150" style="display:block;width:150px;height:auto;border:0;${font}font-size:20px;font-weight:bold;color:${c.navy};"></a></td></tr>
<tr><td bgcolor="${c.navy}" style="padding:26px 28px;"><h1 style="margin:0;${font}font-size:24px;line-height:1.3;color:#ffffff;">${o.title}</h1><p style="margin:8px 0 0;${font}font-size:15px;line-height:1.5;color:${c.silver};">${o.subtitle}</p></td></tr>
<tr><td style="padding:26px 28px 30px;${font}font-size:16px;line-height:1.6;color:${c.navy};">${o.body}</td></tr>
<tr><td bgcolor="${c.navy}" style="padding:22px 28px;${font}font-size:13px;line-height:1.8;color:${c.silver};"><strong style="color:#ffffff;font-size:14px;">${business.name}</strong><br>${business.tagline}<br>${footLink(business.phoneHref, business.phone)} &nbsp;|&nbsp; ${footLink(`mailto:${business.email}`, business.email)}<br>${footLink(business.siteUrl, business.siteUrl.replace("https://", ""))}<br>${business.address.full}<br><br>${o.footerNote}</td></tr>
</table></td></tr></table></body></html>`;
}

/** Calculator lines and total. Built only from the published price list, never from typed text. */
export function estimateRows(e: Estimate | null): Row[] {
  if (!e) return [];
  return [
    ...e.lines.map((l): Row => [l.id === "rooms" ? l.name : `${l.qty} × ${l.name}`, money(l.amount)]),
    ...(e.belowMinimum ? [["Minimum booking", `Selection ${money(e.subtotal)}, minimum applies`] as Row] : []),
    ["Estimated total", `${money(e.total)} before HST`],
  ];
}

const kindOf = (d: CleanRequest) => (d.type === "booking" ? "appointment request" : "quote request");

/** Sent to the business. Replying goes straight to the customer. */
export function leadEmail(d: CleanRequest, ref: string, photoCount: number): EmailContent {
  const kind = kindOf(d);
  const digits = d.phone.replace(/\D/g, "");
  const contact: Row[] = [["Name", d.name], ["Phone", d.phone], ["Email", d.email]];
  const job = requestRows(d);
  if (photoCount) job.push(["Photos", `${photoCount} attached`]);
  const origin = ([["Reference", ref], ["Sent from", d.source], ["Ad or campaign", d.attribution]] as Row[]).filter(([, v]) => v);
  const services = d.services.map((s) => getService(s)?.name ?? s).join(", ");
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([d.address, d.postalCode].filter(Boolean).join(", "))}`;

  return {
    subject: `New ${kind}: ${d.name}, ${d.postalCode} (${ref})`,
    html: layout({
      preview: esc(`${d.phone}. ${services}`),
      title: `New ${kind}`,
      subtitle: `${esc(d.name)}, ${esc(d.postalCode)}`,
      body: `${button(`tel:+1${digits}`, `Call ${d.phone}`)}${button(`sms:+1${digits}`, "Text", false)}${button(map, "Map", false)}
<p style="margin:6px 0 0;font-size:14px;color:${c.grey};">To email ${esc(d.name.split(" ")[0])}, just reply to this message.</p>
${d.type === "booking" ? `<p style="margin:18px 0 0;padding:12px 16px;background:${c.off};border-left:4px solid ${c.blue};">The customer knows this time is not confirmed until you contact them.</p>` : ""}
${heading("Customer")}${table(contact)}${d.estimate ? `${heading("Price calculator estimate")}${table(estimateRows(d.estimate))}` : ""}${heading("Job details")}${table(job)}${heading("Tracking")}${table(origin)}`,
      footerNote: "Sent by the request form on your website.",
    }),
    text: `New ${kind}\n\n${plainRows([...contact, ...estimateRows(d.estimate), ...job, ...origin])}`,
  };
}

/** Sent to the customer. Confirms receipt only, never an appointment or a price. */
export function customerEmail(d: CleanRequest, ref: string): EmailContent {
  const kind = kindOf(d);
  const word = d.name.split(" ")[0];
  // A "name" like offer.example would be turned into a link by the inbox.
  const first = /^[\p{L}\p{M}'’-]{1,30}$/u.test(word) ? word : "";
  const booking = d.type === "booking";
  const summary: Row[] = [["Reference", ref], ...requestRows(d).filter(([k]) => CUSTOMER_ROWS.has(k))];
  const intro = booking
    ? "We have your preferred date and time. Your appointment is not confirmed yet. We will contact you to confirm the time and your quote."
    : "We have your details and will contact you with your free quote. There is no obligation to book.";
  const steps = booking
    ? ["We check your details and our schedule.", "We contact you to confirm the time, the work and the quote.", "We come to your home and go over the job before we start."]
    : ["We review what you need cleaned.", "We contact you with your quote, or a quick question if we need one.", "If you are happy with it, we agree on a time that suits you."];
  const prepUrl = absoluteUrl("/blog/how-to-prepare-for-carpet-cleaning");
  const title = first ? `Thank you, ${first}` : "Thank you";

  return {
    subject: `We received your ${kind} (${ref})`,
    html: layout({
      preview: esc(intro),
      title: esc(title),
      subtitle: `We received your ${kind}.`,
      body: `<p style="margin:0;">${intro}</p>
${heading("What happens next")}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${steps
        .map((s, i) => `<tr><td width="40" style="padding:8px 0;vertical-align:top;"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td width="28" height="28" align="center" bgcolor="${c.blueDark}" style="border-radius:14px;${font}font-size:14px;font-weight:bold;color:#ffffff;">${i + 1}</td></tr></table></td><td style="padding:9px 0;${font}font-size:16px;line-height:1.5;color:${c.navy};">${s}</td></tr>`)
        .join("")}</table>
${d.estimate ? `${heading("Your estimate")}${table(estimateRows(d.estimate))}<p style="margin:10px 0 0;font-size:14px;color:${c.grey};">Based on our published prices for standard sizes, suitable fabrics and ordinary soiling. We confirm the price with you before your appointment.</p>` : ""}${heading("Your request")}${table(summary)}
<p style="margin:24px 0 16px;">Need to change something or add photos? Reply to this email, or call or text us.</p>
${button(business.phoneHref, `Call ${business.phone}`)}${button(business.smsHref, "Text us", false)}
<p style="margin:12px 0 0;">Getting ready? Read ${link(prepUrl, "how to prepare for your cleaning")}.</p>`,
      footerNote: `You received this email because this address was entered in a request form on our website. If that was not you, you can ignore it or reply to let us know.`,
    }),
    text: `${title}. We received your ${kind}.\n\n${intro}\n\nWhat happens next\n${steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}${d.estimate ? `\n\nYour estimate\n${plainRows(estimateRows(d.estimate))}\nWe confirm the price with you before your appointment.` : ""}\n\nYour request\n${plainRows(summary)}\n\nNeed to change something or add photos? Reply to this email, or call or text ${business.phone}.\nHow to prepare: ${prepUrl}\n\n${business.name}\n${business.address.full}\n${business.siteUrl}`,
  };
}
