import { absoluteUrl, business } from "./site";
import { areas, type Area } from "@/content/areas";
import { services, type Service } from "@/content/services";
import type { Post } from "@/content/blog";
import type { LocalPage } from "@/content/local";
import { MINIMUM_VISIT, packages, priceCategories } from "@/content/pricing";

const BUSINESS_ID = `${business.siteUrl}/#business`;

const place = (a: Area) => ({ "@type": a.placeType, name: `${a.name}, Ontario, Canada` });

/**
 * Has a business address, but works at customers' homes, so areaServed is listed too.
 * Self-hosted reviews are intentionally not marked up as aggregateRating
 * (Google treats self-serving LocalBusiness ratings as ineligible).
 */
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": BUSINESS_ID,
    name: business.name,
    slogan: business.tagline,
    description:
      "Mobile carpet, upholstery, sofa, stair, area rug and mattress cleaning for homes in Hamilton, the Greater Toronto Area, Niagara, Waterloo Region and surrounding areas.",
    url: absoluteUrl("/"),
    telephone: business.phoneE164,
    email: business.email,
    logo: absoluteUrl("/images/logo-full.png"),
    image: absoluteUrl("/images/og-image.png"),
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.locality,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    },
    geo: { "@type": "GeoCoordinates", ...business.geo },
    hasMap: business.mapsUrl,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: business.phoneE164,
      email: business.email,
      areaServed: "CA-ON",
      availableLanguage: "English",
    },
    knowsAbout: services.map((s) => s.name),
    sameAs: [business.facebookUrl, business.instagramUrl, business.googleBusinessProfileUrl].filter(Boolean),
    areaServed: areas.map(place),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Carpet and upholstery cleaning services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, url: absoluteUrl(`/services/${s.slug}`) },
      })),
    },
  };
}

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${business.siteUrl}/#website`,
  url: absoluteUrl("/"),
  name: business.name,
  inLanguage: "en-CA",
  publisher: { "@id": BUSINESS_ID },
});

export const pageSchema = (type: "AboutPage" | "ContactPage", name: string, path: string) => ({
  "@context": "https://schema.org",
  "@type": type,
  name,
  url: absoluteUrl(path),
  inLanguage: "en-CA",
  isPartOf: { "@id": `${business.siteUrl}/#website` },
  mainEntity: { "@id": BUSINESS_ID },
});

export const serviceSchema = (s: Service) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.name,
  serviceType: s.name,
  description: s.metaDescription,
  url: absoluteUrl(`/services/${s.slug}`),
  image: absoluteUrl(s.image.src),
  provider: { "@id": BUSINESS_ID },
  areaServed: areas.map(place),
  ...priceRange(s.slug),
});

export const areaServiceSchema = (a: Area) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: `Carpet and upholstery cleaning in ${a.name}`,
  serviceType: "Carpet and upholstery cleaning",
  description: a.metaDescription,
  url: absoluteUrl(`/service-areas/${a.slug}`),
  provider: { "@id": BUSINESS_ID },
  areaServed: place(a),
});

export const localServiceSchema = (p: LocalPage) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: p.h1,
  serviceType: p.service.name,
  description: p.description,
  url: absoluteUrl(p.path),
  image: absoluteUrl(p.service.image.src),
  provider: { "@id": BUSINESS_ID },
  areaServed: place(p.area),
});

/** Lowest and highest published price for a service, for its Service markup. */
function priceRange(slug: string) {
  const prices = priceCategories.filter((c) => c.services.includes(slug)).flatMap((c) => c.rows.flatMap((r) => r.prices));
  if (!prices.length) return {};
  return {
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "CAD",
      lowPrice: Math.min(...prices),
      highPrice: Math.max(...prices),
      url: absoluteUrl("/pricing"),
    },
  };
}

const offer = (name: string, price: number, description?: string) => ({
  "@type": "Offer",
  name,
  ...(description ? { description } : {}),
  price,
  priceCurrency: "CAD",
  priceSpecification: { "@type": "UnitPriceSpecification", price, priceCurrency: "CAD", valueAddedTaxIncluded: false },
  itemOffered: { "@type": "Service", name },
});

/** The full published price list, for the pricing page. */
export const priceCatalogSchema = () => ({
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  name: "Ironmark Carpet Cleaning price list",
  description: `Prices in CAD, before HST. Minimum booking $${MINIMUM_VISIT}.`,
  url: absoluteUrl("/pricing"),
  provider: { "@id": BUSINESS_ID },
  itemListElement: [
    ...priceCategories.map((c) => ({
      "@type": "OfferCatalog",
      name: c.title,
      itemListElement: c.rows.flatMap((r) =>
        r.prices.map((p, i) => offer(c.columns ? `${c.title}: ${r.label}, ${c.columns[i].toLowerCase()}` : `${c.title}: ${r.label}`, p, r.unit))
      ),
    })),
    { "@type": "OfferCatalog", name: "Cleaning packages", itemListElement: packages.map((p) => offer(`${p.name} package`, p.price, p.includes)) },
  ],
});

export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export type Crumb = { name: string; path: string };

export const breadcrumbSchema = (crumbs: Crumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: absoluteUrl(c.path),
  })),
});

export const articleSchema = (p: Post) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: p.title,
  description: p.description,
  image: absoluteUrl(p.image.src),
  datePublished: p.published,
  dateModified: p.updated ?? p.published,
  inLanguage: "en-CA",
  mainEntityOfPage: absoluteUrl(`/blog/${p.slug}`),
  author: { "@type": "Organization", "@id": BUSINESS_ID, name: business.name, url: absoluteUrl("/about") },
  publisher: {
    "@type": "Organization",
    "@id": BUSINESS_ID,
    name: business.name,
    logo: { "@type": "ImageObject", url: absoluteUrl("/images/logo-full.png") },
  },
});

