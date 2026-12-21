"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";
import { getAttribution } from "@/lib/attribution";
import { bookingConfig, checkDate, timeOfDayOptions } from "@/lib/booking";
import { furnitureTypes, LIMITS, mattressSizes, parseRequest, type FieldErrors, type RequestType } from "@/lib/request";
import { decodeSelection, estimate, MINIMUM_VISIT, money } from "@/content/pricing";
import { business } from "@/lib/site";
import Icon from "./Icon";

type Props = {
  services: { slug: string; name: string; shortName: string }[];
  type?: RequestType;
  /** "compact" is the hero quote card; "full" adds conditional questions. */
  variant?: "compact" | "full";
  source: string;
  initialServices?: string[];
  /** Price calculator selection, e.g. "rooms:3,hallway:1". */
  items?: string;
  dateMin?: string;
  dateMax?: string;
};

const TURNSTILE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

declare global {
  interface Window {
    turnstile?: { reset: () => void };
  }
}

/** Shrinks phone photos in the browser so uploads are quick and fit host limits. */
async function compress(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.8));
  if (!blob) throw new Error("compress");
  return new File([blob], "photo.jpg", { type: "image/jpeg" });
}

export default function RequestForm({
  services,
  type = "quote",
  variant = "full",
  source,
  initialServices = [],
  items = "",
  dateMin,
  dateMax,
}: Props) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const startedAt = useRef(0);
  const started = useRef(false);

  const [selected, setSelected] = useState<string[]>(initialServices);
  const [pet, setPet] = useState(initialServices.includes("pet-stain-odour-removal") ? "Yes" : "No");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [problem, setProblem] = useState("");
  const [reference, setReference] = useState("");
  const [photos, setPhotos] = useState<File[]>([]);
  const [photoBusy, setPhotoBusy] = useState(false);
  const [date, setDate] = useState("");
  const [slots, setSlots] = useState<string[] | null>(null);

  const full = variant === "full";
  const calculated = estimate(decodeSelection(items));
  const est = calculated.lines.length ? calculated : null;
  const booking = type === "booking";
  const has = (slug: string) => selected.includes(slug);
  const furniture = has("upholstery-cleaning") || has("sofa-couch-cleaning");

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "done") doneRef.current?.focus();
  }, [status]);

  // Exact start times, only once the business has switched scheduling on.
  const selectedKey = selected.join(",");
  useEffect(() => {
    if (!bookingConfig.slotsEnabled || !date || checkDate(date)) return;
    const ctrl = new AbortController();
    fetch(`/api/availability?date=${date}&services=${selectedKey}`, { signal: ctrl.signal })
      .then((r) => r.json())
      .then((r) => setSlots(r.slots ?? []))
      .catch(() => {});
    return () => ctrl.abort();
  }, [date, selectedKey]);

  const id = (name: string) => `${uid}-${name}`;
  const aria = (name: string, hint = false) => ({
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": [errors[name] && id(`${name}-error`), hint && id(`${name}-hint`)].filter(Boolean).join(" ") || undefined,
  });

  const clearError = (name: string) =>
    setErrors((e) => {
      if (!e[name]) return e;
      const next = { ...e };
      delete next[name];
      return next;
    });

  function onFirstInput() {
    if (started.current) return;
    started.current = true;
    trackEvent("form_start", { form: source, form_type: type });
  }

  function toggle(slug: string, on: boolean) {
    setSelected((s) => (on ? [...s, slug] : s.filter((x) => x !== slug)));
    if (slug === "pet-stain-odour-removal" && on) setPet("Yes");
    clearError("services");
    if (on) trackEvent("service_select", { service: slug, form: source });
  }

  function showErrors(next: FieldErrors) {
    setErrors(next);
    setProblem("");
    requestAnimationFrame(() => {
      const first = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
      first?.focus();
    });
  }

  async function addPhotos(files: FileList | null) {
    if (!files?.length) return;
    setPhotoBusy(true);
    clearError("photos");
    const room = LIMITS.maxPhotos - photos.length;
    const next: File[] = [];
    let failed = files.length > room ? `You can attach up to ${LIMITS.maxPhotos} photos.` : "";
    for (const f of Array.from(files).slice(0, room)) {
      try {
        next.push(await compress(f));
      } catch {
        failed = `We could not read ${f.name}. Use a JPG, PNG or WebP image.`;
      }
    }
    const all = [...photos, ...next];
    if (all.reduce((n, f) => n + f.size, 0) > LIMITS.maxPhotoBytes) failed = "Those photos are too large together. Try fewer.";
    else setPhotos(all);
    if (failed) setErrors((e) => ({ ...e, photos: failed }));
    setPhotoBusy(false);
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending" || photoBusy) return;
    const data = new FormData(e.currentTarget);
    const { errors: found } = parseRequest(data, services.map((s) => s.slug));
    if (Object.keys(found).length) return showErrors(found);

    photos.forEach((p) => data.append("photos", p));
    data.set("elapsed", String(Date.now() - startedAt.current));
    data.set("attribution", getAttribution());
    setErrors({});
    setProblem("");
    setStatus("sending");

    let message = `Something interrupted the connection. Please try again, or call or text ${business.phone}.`;
    try {
      const res = await fetch("/api/requests", { method: "POST", body: data });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setReference(json.reference);
        setStatus("done");
        trackEvent("form_submit_success", { form: source, form_type: type });
        trackEvent(booking ? "booking_request" : "quote_request", { form: source, services: selectedKey });
        return;
      }
      if (json.fields) showErrors(json.fields);
      if (json.error) message = json.error;
    } catch {
      /* network failure: use the default message */
    }
    trackEvent("form_submit_error", { form: source, form_type: type });
    setProblem(message);
    setStatus("idle");
    window.turnstile?.reset();
  }

  if (status === "done") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="rounded-xl bg-off-white p-6 outline-none">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-blue-dark text-white">
          <Icon name="check" className="h-6 w-6" strokeWidth={2.4} />
        </span>
        <h3 className="mt-4 font-heading text-xl font-bold text-navy-900">
          {booking ? "Your appointment request is in" : "Your quote request is in"}
        </h3>
        <p className="mt-2 leading-relaxed text-navy-900/75">
          {booking
            ? "We will contact you to confirm the date, time and quote. Your appointment is not booked until you hear from us."
            : "We will review the details and contact you with your free quote, or a quick question if we need one."}
        </p>
        <p className="mt-3 text-sm text-navy-900/70">
          Reference: <strong className="text-navy-900">{reference}</strong>
        </p>
        <a href={business.phoneHref} className="btn btn-sm btn-ghost-light mt-5">
          <Icon name="phone" className="h-4 w-4" />
          Call {business.phone}
        </a>
      </div>
    );
  }

  const error = (name: string) =>
    errors[name] ? (
      <p id={id(`${name}-error`)} className="mt-1.5 flex gap-1.5 text-sm font-semibold text-brand-blue-dark">
        <Icon name="info" className="mt-0.5 h-4 w-4" strokeWidth={2} />
        {errors[name]}
      </p>
    ) : null;

  const label = (name: string, text: string, optional = false) => (
    <label htmlFor={id(name)} className="mb-1.5 block text-sm font-semibold text-navy-900">
      {text}
      {optional && <span className="font-normal text-navy-900/65"> (optional)</span>}
    </label>
  );

  const number = (name: string, text: string, hint?: string) => (
    <div>
      {label(name, text, true)}
      <input id={id(name)} name={name} type="number" inputMode="numeric" min={0} className="field" {...aria(name, !!hint)} onChange={() => clearError(name)} />
      {hint && <p id={id(`${name}-hint`)} className="mt-1.5 text-sm text-navy-900/65">{hint}</p>}
      {error(name)}
    </div>
  );

  const contact = (
    <>
      <div>
        {label("name", "Full name")}
        <input id={id("name")} name="name" autoComplete="name" required className="field" {...aria("name")} onChange={() => clearError("name")} />
        {error("name")}
      </div>
      <div className={full ? "" : "grid gap-4 sm:grid-cols-2"}>
        <div>
          {label("phone", "Phone number")}
          <input id={id("phone")} name="phone" type="tel" autoComplete="tel" required className="field" {...aria("phone")} onChange={() => clearError("phone")} />
          {error("phone")}
        </div>
        {!full && postal()}
      </div>
      <div>
        {label("email", "Email address")}
        <input id={id("email")} name="email" type="email" autoComplete="email" required className="field" {...aria("email")} onChange={() => clearError("email")} />
        {error("email")}
      </div>
    </>
  );

  function postal() {
    return (
      <div>
        {label("postalCode", "Postal code")}
        <input id={id("postalCode")} name="postalCode" autoComplete="postal-code" required maxLength={7} className="field uppercase" {...aria("postalCode")} onChange={() => clearError("postalCode")} />
        {error("postalCode")}
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} onInput={onFirstInput} noValidate className={full ? "flex flex-col gap-10" : "flex flex-col gap-4"}>
      <input type="hidden" name="type" value={type} />
      <input type="hidden" name="variant" value={variant} />
      <input type="hidden" name="source" value={source} />
      {est && <input type="hidden" name="items" value={items} />}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <input type="text" name="hp_ref" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      {!full && (
        <>
          {contact}
          <div>
            {label("services", "Service required")}
            <select
              id={id("services")}
              name="services"
              required
              defaultValue={initialServices[0] ?? ""}
              className="field"
              {...aria("services")}
              onChange={(e) => {
                setSelected(e.target.value ? [e.target.value] : []);
                clearError("services");
                trackEvent("service_select", { service: e.target.value, form: source });
              }}
            >
              <option value="">Select a service</option>
              {services.map((s) => (
                <option key={s.slug} value={s.slug}>{s.name}</option>
              ))}
            </select>
            {error("services")}
          </div>
          <div>
            {label("details", "Additional details", true)}
            <textarea id={id("details")} name="details" rows={3} maxLength={LIMITS.details} className="field resize-y" placeholder="Rooms, stairs, furniture or stains" />
          </div>
        </>
      )}

      {full && (
        <>
          <Group title="What needs cleaning?">
            {est && (
              <div className="rounded-xl border border-brand-blue/30 bg-brand-blue/6 p-5">
                <h3 className="font-heading text-lg font-bold text-navy-900">Your estimate</h3>
                <ul className="mt-3 flex flex-col gap-2 border-b border-navy-900/10 pb-3 text-[0.9375rem]">
                  {est.lines.map((l) => (
                    <li key={l.id} className="flex justify-between gap-4">
                      <span className="text-navy-900/80">{l.id === "rooms" ? l.name : `${l.qty} × ${l.name}`}</span>
                      <span className="font-semibold text-navy-900">{money(l.amount)}</span>
                    </li>
                  ))}
                </ul>
                {est.belowMinimum && <p className="mt-3 text-sm text-navy-900/75">Your selection comes to {money(est.subtotal)}. The minimum booking is {money(MINIMUM_VISIT)}.</p>}
                <p className="mt-3 flex items-end justify-between gap-4">
                  <span className="text-sm text-navy-900/75">Estimated total, before HST</span>
                  <span className="font-heading text-2xl font-extrabold text-brand-blue-dark">{money(est.total)}</span>
                </p>
                <Link href={`/pricing?items=${items}#calculator`} className="mt-3 inline-block text-sm font-semibold text-brand-blue-dark underline underline-offset-4">Change selection</Link>
                {selected.map((s) => <input key={s} type="hidden" name="services" value={s} />)}
              </div>
            )}
            {!est && (
              <p className="text-sm text-navy-900/70">
                Know what you need? Use our <Link href="/pricing#calculator" className="font-semibold text-brand-blue-dark underline underline-offset-4">price calculator</Link> to see your total first.
              </p>
            )}
            {!est && (<>
            <fieldset aria-describedby={errors.services ? id("services-error") : undefined}>
              <legend className="mb-3 text-sm font-semibold text-navy-900">Choose every service you want quoted</legend>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {services.map((s) => (
                  <label key={s.slug} className="flex min-h-12 items-center gap-3 rounded-lg border border-navy-900/20 bg-white px-4 py-3 text-[0.9375rem] font-medium text-navy-900 transition hover:border-brand-blue has-checked:border-brand-blue has-checked:bg-brand-blue/8">
                    <input
                      type="checkbox"
                      name="services"
                      value={s.slug}
                      checked={has(s.slug)}
                      onChange={(e) => toggle(s.slug, e.target.checked)}
                      aria-invalid={errors.services ? true : undefined}
                      className="h-5 w-5 shrink-0 accent-brand-blue-dark"
                    />
                    {s.name}
                  </label>
                ))}
              </div>
              {error("services")}
            </fieldset>

            {has("carpet-cleaning") && (
              <Detail title="Carpets">
                <div className="grid gap-4 sm:grid-cols-2">
                  {number("rooms", "Number of carpeted rooms")}
                  <div>
                    {label("carpetSize", "Approximate sizes", true)}
                    <input id={id("carpetSize")} name="carpetSize" maxLength={80} className="field" placeholder="Two 10 x 12 ft, one large" />
                  </div>
                </div>
              </Detail>
            )}

            {has("stair-cleaning") && (
              <Detail title="Stairs">
                <div className="grid gap-4 sm:grid-cols-2">
                  {number("stairs", "Number of carpeted stairs", "Count each step on every flight.")}
                  {number("landings", "Number of landings")}
                </div>
              </Detail>
            )}

            {furniture && (
              <Detail title="Furniture">
                <fieldset>
                  <legend className="mb-3 text-sm font-semibold text-navy-900">How many of each? <span className="font-normal text-navy-900/65">(optional)</span></legend>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {furnitureTypes.map((f) => (
                      <div key={f.key}>
                        <label htmlFor={id(f.key)} className="mb-1 block text-sm text-navy-900/80">{f.label}</label>
                        <input id={id(f.key)} name={`furniture_${f.key}`} type="number" inputMode="numeric" min={0} className="field" {...aria(`furniture_${f.key}`)} onChange={() => clearError(`furniture_${f.key}`)} />
                        {error(`furniture_${f.key}`)}
                      </div>
                    ))}
                  </div>
                </fieldset>
                {number("seats", "Total seats on sofas and sectionals", "Count the corner and any chaise.")}
              </Detail>
            )}

            {has("area-rug-cleaning") && (
              <Detail title="Area rugs">
                {label("rugs", "Size and material of each rug", true)}
                <textarea id={id("rugs")} name="rugs" rows={2} maxLength={400} className="field" placeholder="8 x 10 ft wool, 5 x 7 ft not sure" />
              </Detail>
            )}

            {has("mattress-cleaning") && (
              <Detail title="Mattresses">
                <fieldset>
                  <legend className="mb-3 text-sm font-semibold text-navy-900">How many of each size? <span className="font-normal text-navy-900/65">(optional)</span></legend>
                  <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
                    {mattressSizes.map((m) => (
                      <div key={m}>
                        <label htmlFor={id(m)} className="mb-1 block text-sm text-navy-900/80">{m}</label>
                        <input id={id(m)} name={`mattress_${m}`} type="number" inputMode="numeric" min={0} className="field" {...aria(`mattress_${m}`)} onChange={() => clearError(`mattress_${m}`)} />
                        {error(`mattress_${m}`)}
                      </div>
                    ))}
                  </div>
                </fieldset>
              </Detail>
            )}

            </>)}

            {selected.length > 0 && (
              <fieldset>
                <legend className="mb-3 text-sm font-semibold text-navy-900">Any pet stains or odours?</legend>
                <div className="flex flex-wrap gap-2.5">
                  {["No", "Yes", "Not sure"].map((v) => (
                    <label key={v} className="flex min-h-11 items-center gap-2.5 rounded-lg border border-navy-900/20 bg-white px-4 text-[0.9375rem] font-medium has-checked:border-brand-blue has-checked:bg-brand-blue/8">
                      <input type="radio" name="petConcern" value={v} checked={pet === v} onChange={() => setPet(v)} className="h-4 w-4 accent-brand-blue-dark" />
                      {v}
                    </label>
                  ))}
                </div>
                {pet !== "No" && (
                  <div className="mt-4">
                    {label("petDetails", "Where, how many spots, and roughly how old?", true)}
                    <textarea id={id("petDetails")} name="petDetails" rows={2} maxLength={600} className="field" />
                  </div>
                )}
              </fieldset>
            )}

          </Group>

          <Group title={booking ? "Where and when?" : "Where is it, and when suits you?"}>
            <div className="grid gap-4 sm:grid-cols-[1fr_10rem]">
              <div>
                {label("address", "Service address", !booking)}
                <input id={id("address")} name="address" autoComplete="street-address" required={booking} className="field" placeholder="Street, unit and city" {...aria("address")} onChange={() => clearError("address")} />
                {error("address")}
              </div>
              {postal()}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                {label("preferredDate", "Preferred date", !booking)}
                <input
                  id={id("preferredDate")}
                  name="preferredDate"
                  type="date"
                  min={dateMin}
                  max={dateMax}
                  required={booking}
                  className="field min-h-12"
                  {...aria("preferredDate", true)}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setSlots(null);
                    clearError("preferredDate");
                  }}
                />
                <p id={id("preferredDate-hint")} className="mt-1.5 text-sm text-navy-900/65">We will confirm whether this date is open.</p>
                {error("preferredDate")}
              </div>
              <div>
                {label("preferredTime", "Preferred time")}
                <select id={id("preferredTime")} name="preferredTime" className="field min-h-12">
                  {timeOfDayOptions.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                  {slots?.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
          </Group>

          <Group title="How can we reach you?">
            <div className="grid gap-4 sm:grid-cols-2 [&>div:first-child]:sm:col-span-2">{contact}</div>
          </Group>

          <Group title="Anything else we should see or know?">
            <div>
              <span className="mb-1.5 block text-sm font-semibold text-navy-900" id={id("photos-label")}>
                Photos <span className="font-normal text-navy-900/65">(optional, up to {LIMITS.maxPhotos})</span>
              </span>
              <label className={`flex min-h-14 items-center justify-center gap-2.5 rounded-lg border-2 border-dashed border-navy-900/25 bg-off-white px-4 py-4 text-sm font-semibold text-brand-blue-dark transition focus-within:border-brand-blue hover:border-brand-blue ${photos.length >= LIMITS.maxPhotos ? "pointer-events-none opacity-60" : ""}`}>
                <Icon name="camera" />
                {photoBusy ? "Preparing photos..." : "Add photos of stains, furniture or tags"}
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="sr-only"
                  aria-labelledby={id("photos-label")}
                  disabled={photoBusy || photos.length >= LIMITS.maxPhotos}
                  {...aria("photos")}
                  onChange={(e) => {
                    void addPhotos(e.target.files);
                    e.target.value = "";
                  }}
                />
              </label>
              {photos.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {photos.map((p, i) => (
                    <li key={i} className="flex items-center gap-2 rounded-full bg-navy-900/6 py-1 pl-4 pr-1 text-sm">
                      Photo {i + 1} ({Math.max(1, Math.round(p.size / 1024))} KB)
                      <button type="button" aria-label={`Remove photo ${i + 1}`} onClick={() => setPhotos(photos.filter((_, x) => x !== i))} className="h-8 w-8 rounded-full text-lg leading-none hover:bg-navy-900/10">&times;</button>
                    </li>
                  ))}
                </ul>
              )}
              {error("photos")}
            </div>
            <div>
              {label("details", "Additional instructions", true)}
              <textarea id={id("details")} name="details" rows={4} maxLength={LIMITS.details} className="field resize-y" placeholder="Parking, elevator, fabric type, products already used" />
            </div>
            <div>
              <label className="flex items-start gap-3 text-[0.9375rem] leading-relaxed text-navy-900/80">
                <input type="checkbox" name="consent" value="yes" className="mt-0.5 h-5 w-5 shrink-0 accent-brand-blue-dark" {...aria("consent")} onChange={() => clearError("consent")} />
                <span>
                  {business.name} may contact me by phone, text or email about this request. See the{" "}
                  <Link href="/privacy-policy" className="font-semibold text-brand-blue-dark underline underline-offset-2">Privacy Policy</Link>.
                </span>
              </label>
              {error("consent")}
            </div>
          </Group>
        </>
      )}

      {TURNSTILE_KEY && (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
          <div className="cf-turnstile" data-sitekey={TURNSTILE_KEY} data-appearance="interaction-only" />
        </>
      )}

      <div>
        <div role="alert">
          {problem && (
            <p className="mb-4 flex gap-2.5 rounded-lg border border-brand-blue/40 bg-brand-blue/10 px-4 py-3 text-sm font-medium leading-relaxed text-navy-900">
              <Icon name="info" className="mt-0.5 h-5 w-5 text-brand-blue-dark" />
              {problem}
            </p>
          )}
        </div>
        <button type="submit" disabled={status === "sending" || photoBusy} className={`btn btn-primary w-full ${full ? "sm:w-auto sm:min-w-64" : ""}`}>
          {status === "sending" ? "Sending..." : photoBusy ? "Preparing photos..." : booking ? "Request My Appointment" : "Get My Free Quote"}
        </button>
        {!full && (
          <p className="mt-3 text-center text-xs leading-relaxed text-navy-900/70">
            By submitting, you agree that we may contact you about this request. See our{" "}
            <Link href="/privacy-policy" className="underline underline-offset-2">Privacy Policy</Link>.
          </p>
        )}
      </div>
    </form>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-5">
      <h2 className="border-b border-navy-900/10 pb-3 font-heading text-xl font-bold text-navy-900">{title}</h2>
      {children}
    </section>
  );
}

function Detail({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-navy-900/10 bg-off-white p-4 sm:p-5">
      <h3 className="font-heading text-base font-bold text-navy-900">{title}</h3>
      {children}
    </div>
  );
}
