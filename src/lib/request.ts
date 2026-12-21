import { decodeSelection, estimate, type Estimate } from "@/content/pricing";
import { checkDate } from "./booking";

/**
 * Shared by the browser form and the API route, so both apply the same rules.
 * Field names match the form input names.
 */
export type RequestType = "quote" | "booking";

export const LIMITS = {
  maxPhotos: 4,
  /** Total after in-browser compression. Keeps requests below common 4.5 MB host limits. */
  maxPhotoBytes: 3_800_000,
  details: 2000,
};

export const furnitureTypes = [
  { key: "sofa", label: "Sofas / couches" },
  { key: "sectional", label: "Sectionals" },
  { key: "loveseat", label: "Loveseats" },
  { key: "recliner", label: "Recliners" },
  { key: "armchair", label: "Armchairs" },
  { key: "diningChair", label: "Dining chairs" },
  { key: "ottoman", label: "Ottomans" },
  { key: "other", label: "Other pieces" },
] as const;

export const mattressSizes = ["Crib", "Twin", "Double", "Queen", "King"] as const;

export type FieldErrors = Record<string, string>;

export type CleanRequest = {
  type: RequestType;
  name: string;
  phone: string;
  email: string;
  postalCode: string;
  address: string;
  services: string[];
  rooms: string;
  carpetSize: string;
  stairs: string;
  landings: string;
  furniture: Record<string, number>;
  seats: string;
  mattresses: Record<string, number>;
  rugs: string;
  petConcern: string;
  petDetails: string;
  /** Price calculator selection, recalculated here from the published prices. Null without one. */
  estimate: Estimate | null;
  preferredDate: string;
  preferredTime: string;
  details: string;
  source: string;
  attribution: string;
};

const POSTAL = /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z] ?\d[ABCEGHJ-NPRSTV-Z]\d$/i;
const EMAIL = /^[^\s@<>(),;:"[\]\\]+@[^\s@<>(),;:"[\]\\]+\.[^\s@<>(),;:"[\]\\.]{2,}$/;

const oneLine = (v: FormDataEntryValue | null, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max) : "";
const multiLine = (v: FormDataEntryValue | null, max: number) =>
  typeof v === "string" ? v.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, " ").trim().slice(0, max) : "";

export function formatPhone(raw: string): string | null {
  let digits = raw.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) digits = digits.slice(1);
  if (!/^[2-9]\d{2}[2-9]\d{6}$/.test(digits)) return null;
  return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
}

function count(form: FormData, key: string, label: string, max: number, errors: FieldErrors): string {
  const raw = oneLine(form.get(key), 10);
  if (!raw) return "";
  if (!/^\d+$/.test(raw) || Number(raw) > max) {
    errors[key] = `Enter ${label} as a whole number from 0 to ${max}.`;
    return "";
  }
  return String(Number(raw));
}

export function parseRequest(form: FormData, validServices: string[]): { data: CleanRequest; errors: FieldErrors } {
  const errors: FieldErrors = {};
  const type: RequestType = form.get("type") === "booking" ? "booking" : "quote";
  const full = form.get("variant") === "full";

  const name = oneLine(form.get("name"), 80);
  if (name.length < 2) errors.name = "Enter your full name.";
  else if (/https?:|www\.|[<>]/i.test(name)) errors.name = "Enter your name without links or symbols.";

  const phone = formatPhone(oneLine(form.get("phone"), 30));
  if (!phone) errors.phone = "Enter a 10-digit phone number, such as 905-555-0123.";

  const email = oneLine(form.get("email"), 160);
  if (!EMAIL.test(email)) errors.email = "Enter a valid email address, such as name@example.com.";

  const postalRaw = oneLine(form.get("postalCode"), 10).toUpperCase();
  const compact = postalRaw.replace(/[\s-]/g, "");
  const postalCode = compact.length === 6 ? `${compact.slice(0, 3)} ${compact.slice(3)}` : postalRaw;
  if (!POSTAL.test(postalCode)) errors.postalCode = "Enter a Canadian postal code, such as L8P 1A1.";

  const est = estimate(decodeSelection(oneLine(form.get("items"), 2000)));
  const services = [...new Set([...form.getAll("services").map((s) => oneLine(s, 60)), ...est.services])].filter((s) => validServices.includes(s));
  if (services.length === 0 && !est.lines.length) errors.services = full ? "Choose at least one service." : "Choose a service.";

  const address = oneLine(form.get("address"), 160);
  if (type === "booking" && address.length < 5) errors.address = "Enter the street address and city where the cleaning will take place.";

  const has = (slug: string) => services.includes(slug);
  const hasFurniture = has("upholstery-cleaning") || has("sofa-couch-cleaning");

  const furniture: Record<string, number> = {};
  if (hasFurniture) {
    for (const f of furnitureTypes) {
      const n = count(form, `furniture_${f.key}`, "the quantity", 50, errors);
      if (Number(n) > 0) furniture[f.label] = Number(n);
    }
  }
  const mattresses: Record<string, number> = {};
  if (has("mattress-cleaning")) {
    for (const size of mattressSizes) {
      const n = count(form, `mattress_${size}`, "the quantity", 20, errors);
      if (Number(n) > 0) mattresses[size] = Number(n);
    }
  }

  const preferredDate = oneLine(form.get("preferredDate"), 10);
  if (preferredDate) {
    const problem = checkDate(preferredDate);
    if (problem) errors.preferredDate = problem;
  } else if (type === "booking") {
    errors.preferredDate = "Choose a preferred date.";
  }

  if (form.get("consent") !== "yes" && full) {
    errors.consent = "Please confirm that we may contact you about this request.";
  }

  return {
    errors,
    data: {
      type,
      name,
      phone: phone ?? "",
      email,
      postalCode,
      address,
      services,
      rooms: has("carpet-cleaning") ? count(form, "rooms", "the number of rooms", 40, errors) : "",
      carpetSize: has("carpet-cleaning") ? oneLine(form.get("carpetSize"), 80) : "",
      stairs: has("stair-cleaning") ? count(form, "stairs", "the number of stairs", 150, errors) : "",
      landings: has("stair-cleaning") ? count(form, "landings", "the number of landings", 20, errors) : "",
      furniture,
      seats: hasFurniture ? count(form, "seats", "the number of seats", 60, errors) : "",
      mattresses,
      rugs: has("area-rug-cleaning") ? multiLine(form.get("rugs"), 400) : "",
      petConcern: full ? oneLine(form.get("petConcern"), 40) : "",
      petDetails: full ? multiLine(form.get("petDetails"), 600) : "",
      estimate: est.lines.length ? est : null,
      preferredDate,
      preferredTime: oneLine(form.get("preferredTime"), 40),
      details: multiLine(form.get("details"), LIMITS.details),
      source: oneLine(form.get("source"), 80),
      attribution: oneLine(form.get("attribution"), 600),
    },
  };
}
