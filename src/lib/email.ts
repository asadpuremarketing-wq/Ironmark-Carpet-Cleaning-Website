import "server-only";
import nodemailer from "nodemailer";
import { business } from "./site";
import { customerEmail, leadEmail, plainRows, requestRows } from "./email-templates";
import type { CleanRequest } from "./request";

export type Photo = { filename: string; content: Buffer; contentType: string };

export const emailConfigured = () => Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
export const webhookConfigured = () => Boolean(process.env.LEAD_WEBHOOK_URL);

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

  // The lead itself decides success. The customer copy is a courtesy.
  try {
    await transporter.sendMail({
      from,
      to: process.env.LEAD_INBOX || business.email,
      replyTo: { name: d.name, address: d.email },
      ...leadEmail(d, ref, photos.length),
      attachments: photos,
    });
  } catch (error) {
    console.error(`[request ${ref}] lead email failed:`, error instanceof Error ? error.message : error);
    return false;
  }

  try {
    await transporter.sendMail({
      from,
      to: d.email,
      replyTo: process.env.LEAD_INBOX || business.email,
      // Marks it as an automatic reply, so out-of-office responders do not answer it.
      headers: { "Auto-Submitted": "auto-replied" },
      ...customerEmail(d, ref),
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
        summary: plainRows(requestRows(d)),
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
