import type { Metadata } from "next";
import { business } from "./site";

type Input = {
  title: string;
  description: string;
  path: string;
  image?: string;
  noindex?: boolean;
  article?: { publishedTime: string; modifiedTime?: string };
};

/** Builds complete, per-page metadata. `title` is the full <title>, used as written. */
export function pageMetadata({ title, description, path, image, noindex, article }: Input): Metadata {
  const images = [
    image ? { url: image } : { url: "/images/og-image.png", width: 1200, height: 630, alt: business.name },
  ];
  const shared = { siteName: business.name, title, description, url: path, locale: "en_CA", images };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: article ? { type: "article", ...shared, ...article } : { type: "website", ...shared },
    twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
