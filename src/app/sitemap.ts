import type { MetadataRoute } from "next";
import { areas } from "@/content/areas";
import { posts } from "@/content/blog";
import { localPages } from "@/content/local";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { absoluteUrl } from "@/lib/site";

const entry = (path: string, image?: string, lastModified?: string) => ({
  url: absoluteUrl(path),
  ...(lastModified ? { lastModified } : {}),
  ...(image ? { images: [absoluteUrl(image)] } : {}),
});

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    entry("/"),
    entry("/about"),
    entry("/services"),
    ...services.map((s) => entry(`/services/${s.slug}`, s.image.src)),
    entry("/pricing"),
    entry("/service-areas"),
    ...areas.map((a) => entry(`/service-areas/${a.slug}`)),
    ...localPages.map((p) => entry(p.path, p.service.image.src)),
    ...(projects.length ? [entry("/our-work"), ...projects.map((p) => entry(`/our-work/${p.slug}`, p.after.src, p.date))] : []),
    entry("/blog"),
    ...posts.map((p) => entry(`/blog/${p.slug}`, p.image.src, p.updated ?? p.published)),
    entry("/contact"),
    entry("/free-estimate"),
    entry("/book-online"),
    entry("/privacy-policy"),
    entry("/terms-of-service"),
  ];
}
