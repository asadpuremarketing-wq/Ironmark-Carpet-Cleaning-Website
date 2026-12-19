import type { MetadataRoute } from "next";
import { areas } from "@/content/areas";
import { localPages } from "@/content/local";
import { posts } from "@/content/blog";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    "/services",
    ...services.map((s) => `/services/${s.slug}`),
    "/pricing",
    "/service-areas",
    ...areas.map((a) => `/service-areas/${a.slug}`),
    ...localPages.map((p) => p.path),
    ...(projects.length ? ["/our-work", ...projects.map((p) => `/our-work/${p.slug}`)] : []),
    "/blog",
    "/contact",
    "/free-estimate",
    "/book-online",
    "/privacy-policy",
    "/terms-of-service",
  ];
  return [
    ...paths.map((p) => ({ url: absoluteUrl(p) })),
    ...posts.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}`), lastModified: p.updated ?? p.published })),
  ];
}
