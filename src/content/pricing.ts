/**
 * Pricing, packages and promotions.
 *
 * `price: null` shows "Request a quote". Set a number (CAD, before tax) only
 * once the business has approved it. `priceType` controls the wording:
 * "from" => "From $X", "fixed" => "$X".
 */
export type Package = {
  id: string;
  name: string;
  /** Service slugs pre-selected in the quote and booking forms. */
  services: string[];
  description: string;
  quotedBy: string[];
  price: number | null;
  priceType: "from" | "fixed";
  /** Used for appointment slots once online scheduling is switched on. */
  durationMinutes: number | null;
  featured?: boolean;
};

export type AddOn = { id: string; name: string; description: string; price: number | null; published: boolean };

export type Promotion = {
  id: string;
  title: string;
  description: string;
  /** Inclusive ISO dates, Toronto time. Shown only between these dates. */
  startsOn: string;
  endsOn: string;
  packageIds: string[];
  terms: string;
};

export const packages: Package[] = [
  {
    id: "carpet",
    name: "Carpet Cleaning",
    services: ["carpet-cleaning"],
    description: "Bedrooms, living rooms, hallways and finished basements.",
    quotedBy: ["Number and size of rooms", "Carpet type and condition", "Stains or pet concerns"],
    price: null,
    priceType: "from",
    durationMinutes: null,
  },
  {
    id: "upholstery",
    name: "Upholstery Cleaning",
    services: ["upholstery-cleaning"],
    description: "Dining chairs, armchairs, headboards and other fabric pieces.",
    quotedBy: ["Type and number of pieces", "Fabric and care code", "Condition of the fabric"],
    price: null,
    priceType: "from",
    durationMinutes: null,
  },
  {
    id: "sofa",
    name: "Sofa & Sectional Cleaning",
    services: ["sofa-couch-cleaning"],
    description: "Sofas, sectionals, loveseats, recliners and ottomans.",
    quotedBy: ["Number of seats", "Loose or fixed cushions", "Fabric and care code"],
    price: null,
    priceType: "from",
    durationMinutes: null,
  },
  {
    id: "stairs",
    name: "Carpeted Stairs",
    services: ["stair-cleaning"],
    description: "Full staircases, steps and landings.",
    quotedBy: ["Number of steps", "Landings and turns", "Traffic wear and stains"],
    price: null,
    priceType: "from",
    durationMinutes: null,
  },
  {
    id: "mattress",
    name: "Mattress Cleaning",
    services: ["mattress-cleaning"],
    description: "Crib to king, one or both sides where suitable.",
    quotedBy: ["Mattress size", "Number of mattresses", "Stains or odours"],
    price: null,
    priceType: "from",
    durationMinutes: null,
  },
  {
    id: "rugs",
    name: "Area Rug Cleaning",
    services: ["area-rug-cleaning"],
    description: "Suitable residential rugs, checked for fibre and dye first.",
    quotedBy: ["Rug dimensions", "Fibre and construction", "Condition and fringe"],
    price: null,
    priceType: "from",
    durationMinutes: null,
  },
  {
    id: "combined",
    name: "Combined Home Package",
    services: ["carpet-cleaning", "stair-cleaning", "sofa-couch-cleaning"],
    description: "Carpets, stairs and furniture quoted together and cleaned in one visit.",
    quotedBy: ["Everything on your list", "One visit, one written quote", "Add or remove items freely"],
    price: null,
    priceType: "from",
    durationMinutes: null,
    featured: true,
  },
];

/** Optional extras. Publish only once approved; published add-ons appear in the booking form. */
export const addOns: AddOn[] = [];

export const promotions: Promotion[] = [];

export function activePromotions(today: string): Promotion[] {
  return promotions.filter((p) => p.startsOn <= today && today <= p.endsOn);
}

export function formatPrice(p: Pick<Package, "price" | "priceType">): string | null {
  if (p.price === null) return null;
  const amount = new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits: Number.isInteger(p.price) ? 0 : 2,
  }).format(p.price);
  return p.priceType === "from" ? `From ${amount}` : amount;
}
