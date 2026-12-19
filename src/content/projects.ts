/**
 * Real Ironmark jobs only: never stock or AI-generated images.
 *
 * 1. Get the customer's permission.
 * 2. Put both photos (same angle, same size) in /public/images/projects.
 * 3. Add an entry below. The homepage section, the Our Work gallery, the project
 *    page, matching service and city pages and the sitemap all update from it.
 */
export type Project = {
  slug: string;
  title: string;
  /** Service slug from content/services.ts */
  service: string;
  /** Area slug from content/areas.ts */
  area: string;
  neighbourhood?: string;
  /** ISO date */
  date: string;
  summary: string;
  /** Longer write-up for the individual project page. */
  details: string[];
  before: { src: string; alt: string };
  after: { src: string; alt: string };
};

export const projects: Project[] = [];
