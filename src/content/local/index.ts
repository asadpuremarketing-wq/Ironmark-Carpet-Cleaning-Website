import { areas, type Area } from "@/content/areas";
import { services, type Service } from "@/content/services";
import { areaRugCleaning } from "./area-rug-cleaning";
import { carpetCleaning } from "./carpet-cleaning";
import { mattressCleaning } from "./mattress-cleaning";
import { petStainOdour } from "./pet-stain-odour-removal";
import { sofaCleaning } from "./sofa-couch-cleaning";
import { stairCleaning } from "./stair-cleaning";
import type { LocalEntries } from "./types";
import { upholsteryCleaning } from "./upholstery-cleaning";

/** `name` is the phrase people search for; it is used in the title and H1. */
const content: Record<string, { name: string; entries: LocalEntries }> = {
  "carpet-cleaning": { name: "Carpet Cleaning", entries: carpetCleaning },
  "upholstery-cleaning": { name: "Upholstery Cleaning", entries: upholsteryCleaning },
  "sofa-couch-cleaning": { name: "Couch & Sofa Cleaning", entries: sofaCleaning },
  "stair-cleaning": { name: "Stair Carpet Cleaning", entries: stairCleaning },
  "area-rug-cleaning": { name: "Area Rug Cleaning", entries: areaRugCleaning },
  "mattress-cleaning": { name: "Mattress Cleaning", entries: mattressCleaning },
  "pet-stain-odour-removal": { name: "Pet Stain & Odour Removal", entries: petStainOdour },
};

export const localPath = (area: string, service: string) => `/service-areas/${area}/${service}`;

function build(service: Service, area: Area) {
  const set = content[service.slug];
  const entry = set?.entries[area.slug];
  if (!set || !entry) return undefined;
  const [description, intro, sections, checklist, faqs] = entry;
  const base = `${set.name} ${area.name}, ON`;
  const long = `${base} | Ironmark Carpet Cleaning`;
  return {
    service,
    area,
    name: set.name,
    path: localPath(area.slug, service.slug),
    h1: `${set.name} in ${area.name}`,
    metaTitle: long.length <= 60 ? long : `${base} | Ironmark`,
    description,
    intro,
    sections: sections.map(([heading, ...paragraphs]) => ({ heading, paragraphs })),
    checklist,
    faqs: faqs.map(([q, a]) => ({ q, a })),
  };
}

export type LocalPage = NonNullable<ReturnType<typeof build>>;

/** Only combinations with written content exist, so a new service or city never creates thin pages. */
export const localPages: LocalPage[] = areas.flatMap((a) => services.flatMap((s) => build(s, a) ?? []));

const byPath = new Map(localPages.map((p) => [p.path, p]));
export const getLocalPage = (area: string, service: string) => byPath.get(localPath(area, service));

/** Link to the city-specific page when there is one, otherwise to the general service page. */
export const serviceHref = (area: string, service: string) => getLocalPage(area, service)?.path ?? `/services/${service}`;
export const areaHref = (area: string, service: string) => getLocalPage(area, service)?.path ?? `/service-areas/${area}`;
