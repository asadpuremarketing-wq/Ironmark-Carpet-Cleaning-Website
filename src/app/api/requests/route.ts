import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { addOns } from "@/content/pricing";
import { services } from "@/content/services";
import { emailConfigured, sendEmails, sendWebhook, webhookConfigured, type Photo } from "@/lib/email";
import { LIMITS, parseRequest } from "@/lib/request";
import { business } from "@/lib/site";
import { clientIp, rateLimited, sameOrigin, turnstileRequired, verifyTurnstile } from "@/lib/spam";

export const runtime = "nodejs";
export const maxDuration = 45;

const fail = (status: number, error: string, extra: object = {}) => NextResponse.json({ ok: false, error, ...extra }, { status });
const callUs = `Please call or text ${business.phone} and we will take it from there.`;

/** Trust the file's bytes, not its name or declared type. */
function sniffImage(b: Buffer): { type: string; ext: string } | null {
  if (b.length < 12) return null;
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { type: "image/jpeg", ext: "jpg" };
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return { type: "image/png", ext: "png" };
  if (b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP") return { type: "image/webp", ext: "webp" };
  return null;
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail(403, "This request could not be accepted.");
  if (Number(request.headers.get("content-length") ?? 0) > LIMITS.maxPhotoBytes + 400_000) {
    return fail(413, "Those photos are too large. Remove one or choose smaller images.", { fields: { photos: "Photos are too large in total." } });
  }
  const ip = clientIp(request);
  if (rateLimited(ip)) return fail(429, `Too many requests from this connection. Try again in a few minutes. ${callUs}`);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail(400, "We could not read that form. Please try again.");
  }

  // Hidden field only bots fill in. Answer normally so they learn nothing.
  if (form.get("hp_ref")) {
    console.warn("[requests] dropped as spam");
    return NextResponse.json({ ok: true, reference: "IM-RECEIVED" });
  }
  // Faster than a person can type. Say so, in case it ever catches a real customer.
  const elapsed = Number(form.get("elapsed"));
  if (!Number.isFinite(elapsed) || elapsed < 1500) return fail(400, "That was very quick. Please press the button once more.");

  const { data, errors } = parseRequest(
    form,
    services.map((s) => s.slug),
    addOns.filter((a) => a.published).map((a) => a.id)
  );

  const photos: Photo[] = [];
  const files = form.getAll("photos").filter((f): f is File => typeof f !== "string" && f.size > 0);
  if (files.length > LIMITS.maxPhotos) errors.photos = `Attach up to ${LIMITS.maxPhotos} photos.`;
  else if (files.reduce((n, f) => n + f.size, 0) > LIMITS.maxPhotoBytes) errors.photos = "Photos are too large in total.";
  else {
    for (const [i, file] of files.entries()) {
      const content = Buffer.from(await file.arrayBuffer());
      const kind = sniffImage(content);
      if (!kind) {
        errors.photos = "Photos must be JPG, PNG or WebP images.";
        break;
      }
      photos.push({ filename: `photo-${i + 1}.${kind.ext}`, content, contentType: kind.type });
    }
  }

  if (Object.keys(errors).length) return fail(422, "Please check the highlighted fields.", { fields: errors });

  if (turnstileRequired() && !(await verifyTurnstile(String(form.get("cf-turnstile-response") ?? ""), ip))) {
    return fail(403, `The security check did not complete. Please try again. If it keeps happening, call or text ${business.phone}.`);
  }

  if (!emailConfigured() && !webhookConfigured()) {
    console.error("[requests] No delivery method configured. Set SMTP_USER and SMTP_PASS, or LEAD_WEBHOOK_URL.");
    return fail(503, `Online requests are not available right now. ${callUs}`);
  }

  const reference = `IM-${randomBytes(3).toString("hex").toUpperCase()}`;
  const results = await Promise.all([
    emailConfigured() ? sendEmails(data, reference, photos) : false,
    webhookConfigured() ? sendWebhook(data, reference, photos.length) : false,
  ]);

  if (!results.some(Boolean)) return fail(502, `We could not deliver your request just now. ${callUs}`);
  return NextResponse.json({ ok: true, reference });
}
