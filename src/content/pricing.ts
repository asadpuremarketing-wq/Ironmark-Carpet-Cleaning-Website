/**
 * The approved price list. Every price on the site, in the calculator, in booking requests and in
 * emails comes from this file, so change a price here and it changes everywhere.
 *
 * All amounts are CAD, before HST. Do not add a price, discount or service the business has not approved.
 */

export const MINIMUM_VISIT = 129;

export type CalcItem = {
  id: string;
  name: string;
  /** Price per unit. For the tiered standard-room item this is the "additional room" price. */
  price: number;
  /** Shown after the price, e.g. "per affected area". */
  unit?: string;
  /** Service slug the item belongs to, so a booking request ticks the right services. */
  service?: string;
};

export type PriceRow = { label: string; prices: number[]; unit?: string };

export type PriceCategory = {
  id: string;
  title: string;
  /** Service pages that show this table. */
  services: string[];
  intro?: string;
  /** Column headings when a row has more than one price (mattresses). */
  columns?: string[];
  rows: PriceRow[];
  notes: string[];
  /** What the calculator offers for this category. */
  items: CalcItem[];
};

export type Package = {
  id: string;
  name: string;
  price: number;
  includes: string;
  /** What the package replaces, used to point out when a package costs less than the same items added up. */
  contents: Record<string, number>;
  services: string[];
};

/** Standard rooms, up to 150 sq. ft. each. Index = number of rooms. */
const ROOM_TIERS = [0, 69, 129, 179, 229, 279, 329];
const ADDITIONAL_ROOM = 50;

export function roomsPrice(rooms: number): number {
  if (rooms <= 0) return 0;
  const top = ROOM_TIERS.length - 1;
  return rooms <= top ? ROOM_TIERS[rooms] : ROOM_TIERS[top] + (rooms - top) * ADDITIONAL_ROOM;
}

const upholstery = (id: string, name: string, price: number, sofa = false): CalcItem => ({
  id,
  name,
  price,
  service: sofa ? "sofa-couch-cleaning" : "upholstery-cleaning",
});

const rows = (items: CalcItem[]): PriceRow[] => items.map((i) => ({ label: i.name, prices: [i.price], unit: i.unit }));

const stairItems: CalcItem[] = [
  { id: "hallway", name: "Hallway (up to 20 ft.)", price: 39, service: "carpet-cleaning" },
  { id: "staircase", name: "Staircase (up to 14 steps)", price: 79, service: "stair-cleaning" },
  { id: "extra-step", name: "Additional stair step", price: 6, service: "stair-cleaning" },
  { id: "landing", name: "Stair landing", price: 20, service: "stair-cleaning" },
];

const upholsteryItems: CalcItem[] = [
  upholstery("armchair", "Armchair", 69),
  upholstery("recliner", "Recliner", 79),
  upholstery("loveseat", "Loveseat (2-seater)", 109, true),
  upholstery("sofa-3", "Sofa (3-seater)", 139, true),
  upholstery("sofa-4", "Sofa (4-seater)", 169, true),
  upholstery("sofa-5", "Sofa (5-seater)", 199, true),
  upholstery("sectional-l", "L-shaped sectional (up to 5 seats)", 229, true),
  upholstery("sectional-l-large", "Large L-shaped sectional (6–7 seats)", 279, true),
  upholstery("sectional-u", "U-shaped sectional (up to 8 seats)", 349, true),
  upholstery("chaise", "Chaise lounge", 89),
  upholstery("ottoman", "Ottoman", 39),
  upholstery("dining-seat", "Dining chair (seat only)", 19),
  upholstery("dining-seat-back", "Dining chair (seat and back)", 29),
  upholstery("dining-full", "Fully upholstered dining chair", 39),
];

const mattressSizes: [size: string, one: number, both: number][] = [
  ["Twin", 79, 119],
  ["Double", 99, 149],
  ["Queen", 109, 169],
  ["King", 129, 199],
];

const rugItems: CalcItem[] = [
  ["rug-runner", "Runner (up to 2.5 × 8 ft.)", 39],
  ["rug-4x6", "Up to 4 × 6 ft.", 49],
  ["rug-5x8", "Up to 5 × 8 ft.", 69],
  ["rug-6x9", "Up to 6 × 9 ft.", 89],
  ["rug-8x10", "Up to 8 × 10 ft.", 109],
  ["rug-9x12", "Up to 9 × 12 ft.", 139],
  ["rug-10x14", "Up to 10 × 14 ft.", 179],
].map(([id, name, price]) => ({ id: id as string, name: name as string, price: price as number, service: "area-rug-cleaning" }));

const treatmentItems: CalcItem[] = [
  { id: "pet-enzyme", name: "Pet enzyme stain treatment", price: 39, unit: "per affected area", service: "pet-stain-odour-removal" },
  { id: "odour", name: "Odour treatment", price: 35, unit: "per room or item", service: "pet-stain-odour-removal" },
  { id: "heavy-stain", name: "Heavy stain treatment", price: 29, unit: "per affected area" },
  { id: "pet-hair", name: "Excessive pet hair removal", price: 29, unit: "per room or item", service: "pet-stain-odour-removal" },
  { id: "protection", name: "Carpet stain protection", price: 35, unit: "per room" },
];

export const priceCategories: PriceCategory[] = [
  {
    id: "carpet",
    title: "Carpet Cleaning",
    services: ["carpet-cleaning"],
    rows: [
      ...ROOM_TIERS.slice(1).map((p, i) => ({ label: i === 0 ? "1 standard room" : `${i + 1} rooms`, prices: [p] })),
      { label: "Additional room", prices: [ADDITIONAL_ROOM] },
      { label: "Oversized room (151–300 sq. ft.)", prices: [99] },
      { label: "Walk-in closet (up to 50 sq. ft.)", prices: [25] },
    ],
    notes: [
      "Standard rooms are up to 150 sq. ft.",
      "Basements and larger open areas over 300 sq. ft. need a quote.",
    ],
    items: [
      { id: "rooms", name: "Standard rooms (up to 150 sq. ft.)", price: ADDITIONAL_ROOM, service: "carpet-cleaning" },
      { id: "oversized-room", name: "Oversized room (151–300 sq. ft.)", price: 99, service: "carpet-cleaning" },
      { id: "closet", name: "Walk-in closet (up to 50 sq. ft.)", price: 25, service: "carpet-cleaning" },
    ],
  },
  {
    id: "stairs",
    title: "Staircase and Hallway Cleaning",
    services: ["stair-cleaning", "carpet-cleaning"],
    rows: rows(stairItems),
    notes: ["A staircase price covers up to 14 steps. Each step after that is an additional step."],
    items: stairItems,
  },
  {
    id: "upholstery",
    title: "Sofa and Upholstery Cleaning",
    services: ["sofa-couch-cleaning", "upholstery-cleaning"],
    rows: rows(upholsteryItems),
    notes: ["Prices apply to suitable fabrics. Delicate fabrics need a quote."],
    items: upholsteryItems,
  },
  {
    id: "mattress",
    title: "Mattress Cleaning",
    services: ["mattress-cleaning"],
    columns: ["One side", "Both sides"],
    rows: mattressSizes.map(([size, one, both]) => ({ label: size, prices: [one, both] })),
    notes: [],
    items: mattressSizes.flatMap(([size, one, both]) => [
      { id: `mattress-${size.toLowerCase()}-1`, name: `${size} mattress, one side`, price: one, service: "mattress-cleaning" },
      { id: `mattress-${size.toLowerCase()}-2`, name: `${size} mattress, both sides`, price: both, service: "mattress-cleaning" },
    ]),
  },
  {
    id: "rugs",
    title: "Area Rug Cleaning",
    services: ["area-rug-cleaning"],
    rows: rows(rugItems),
    notes: [
      "These prices apply to suitable synthetic rugs cleaned on-site.",
      "Wool, silk, Persian and delicate rugs need an individual assessment.",
    ],
    items: rugItems,
  },
  {
    id: "treatments",
    title: "Additional Treatments",
    services: ["pet-stain-odour-removal"],
    rows: rows(treatmentItems),
    notes: ["Basic pre-treatment, spot cleaning and necessary agitation are included in standard cleaning."],
    items: treatmentItems,
  },
];

export const packages: Package[] = [
  { id: "carpet-refresh", name: "Carpet Refresh", price: 129, includes: "2 standard rooms", contents: { rooms: 2 }, services: ["carpet-cleaning"] },
  { id: "whole-home", name: "Whole Home Carpet Package", price: 279, includes: "5 standard rooms", contents: { rooms: 5 }, services: ["carpet-cleaning"] },
  {
    id: "carpet-stairs",
    name: "Carpet and Stairs",
    price: 269,
    includes: "3 rooms, hallway and staircase",
    contents: { rooms: 3, hallway: 1, staircase: 1 },
    services: ["carpet-cleaning", "stair-cleaning"],
  },
  {
    id: "carpet-sofa",
    name: "Carpet and Sofa",
    price: 299,
    includes: "3 rooms and 3-seater sofa",
    contents: { rooms: 3, "sofa-3": 1 },
    services: ["carpet-cleaning", "sofa-couch-cleaning"],
  },
  {
    id: "living-room",
    name: "Living Room Refresh",
    price: 289,
    includes: "3-seater sofa, loveseat and armchair",
    contents: { "sofa-3": 1, loveseat: 1, armchair: 1 },
    services: ["sofa-couch-cleaning", "upholstery-cleaning"],
  },
  {
    id: "whole-home-plus",
    name: "Whole Home Plus",
    price: 329,
    includes: "5 rooms and staircase",
    contents: { rooms: 5, staircase: 1 },
    services: ["carpet-cleaning", "stair-cleaning"],
  },
];

export const pricingConditions = [
  `Minimum service visit: $${MINIMUM_VISIT}.`,
  "You can combine services to meet the minimum.",
  "Prices are before applicable HST.",
  "Prices apply to standard sizes, suitable fabrics and ordinary soiling.",
  "Commercial carpets, severe contamination, delicate fabrics and oversized areas need a custom quote.",
  "Complete stain removal cannot be guaranteed.",
];

export const commercialPricing = {
  title: "Commercial Carpet Cleaning",
  text: "Offices and other commercial carpets are priced individually. Tell us about the space and we will send a quote.",
};

/* ---------- Calculator and booking estimate ---------- */

const packageItems: CalcItem[] = packages.map((p) => ({ id: `pkg-${p.id}`, name: `${p.name} package (${p.includes})`, price: p.price }));
const allItems = new Map<string, CalcItem>([...priceCategories.flatMap((c) => c.items), ...packageItems].map((i) => [i.id, i]));

export const getItem = (id: string) => allItems.get(id);
export const MAX_QTY = 30;

export type Selection = Record<string, number>;
export type EstimateLine = { id: string; name: string; qty: number; amount: number };
export type Estimate = {
  lines: EstimateLine[];
  subtotal: number;
  /** The subtotal, or the minimum visit if the subtotal is below it. */
  total: number;
  belowMinimum: boolean;
  services: string[];
};

/** "rooms:3,hallway:1". Used in links to the booking form and in the submitted form. */
export const encodeSelection = (s: Selection) =>
  Object.entries(s)
    .filter(([, n]) => n > 0)
    .map(([id, n]) => `${id}:${n}`)
    .join(",");

/** Unknown items and bad quantities are dropped, so a tampered link can only produce real prices. */
export function decodeSelection(raw: string | null | undefined): Selection {
  const out: Selection = {};
  for (const part of (raw ?? "").slice(0, 2000).split(",")) {
    const [id, n] = part.split(":");
    const qty = Number(n);
    if (allItems.has(id) && Number.isInteger(qty) && qty > 0) out[id] = Math.min(qty, MAX_QTY);
  }
  return out;
}

export function estimate(s: Selection): Estimate {
  const lines: EstimateLine[] = [];
  const services = new Set<string>();
  for (const [id, qty] of Object.entries(s)) {
    const item = allItems.get(id);
    if (!item || qty <= 0) continue;
    if (id === "rooms") {
      lines.push({ id, name: qty === 1 ? "1 standard room" : `${qty} standard rooms`, qty, amount: roomsPrice(qty) });
    } else {
      lines.push({ id, name: item.name, qty, amount: item.price * qty });
    }
    if (item.service) services.add(item.service);
    if (id.startsWith("pkg-")) packages.find((p) => `pkg-${p.id}` === id)?.services.forEach((x) => services.add(x));
  }
  const subtotal = lines.reduce((n, l) => n + l.amount, 0);
  return {
    lines,
    subtotal,
    total: lines.length ? Math.max(subtotal, MINIMUM_VISIT) : 0,
    belowMinimum: lines.length > 0 && subtotal < MINIMUM_VISIT,
    services: [...services],
  };
}

/** The package with the biggest saving that the selected items fully contain, if any. */
export function packageSuggestion(s: Selection): { pkg: Package; next: Selection; saving: number } | null {
  let best: { pkg: Package; next: Selection; saving: number } | null = null;
  for (const pkg of packages) {
    if (!Object.entries(pkg.contents).every(([id, n]) => (s[id] ?? 0) >= n)) continue;
    const next: Selection = { ...s };
    for (const [id, n] of Object.entries(pkg.contents)) next[id] -= n;
    next[`pkg-${pkg.id}`] = (next[`pkg-${pkg.id}`] ?? 0) + 1;
    const saving = estimate(s).subtotal - estimate(next).subtotal;
    if (saving > 0 && (!best || saving > best.saving)) best = { pkg, next, saving };
  }
  return best;
}

export const money = (n: number) => `$${n.toLocaleString("en-CA")}`;
