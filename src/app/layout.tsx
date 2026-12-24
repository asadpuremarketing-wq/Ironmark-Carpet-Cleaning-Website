import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/Analytics";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { JsonLd } from "@/components/ui";
import { areas, areasByRegion } from "@/content/areas";
import { getLocalPage } from "@/content/local";
import { serviceLinks } from "@/content/services";
import { gtmHeadScript } from "@/lib/analytics";
import { localBusinessSchema, websiteSchema } from "@/lib/schema";
import { business } from "@/lib/site";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], weight: ["700", "800"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: { default: `${business.name} | ${business.tagline}`, template: `%s | ${business.name}` },
  applicationName: business.name,
  other: { "geo.region": "CA-ON", "geo.placename": "Hamilton" },
  formatDetection: { telephone: false },
  verification: { google: "p7W1FcRE86akD0WGTx_paSpTONincl1qY6DHvcN4sh8" },
};

export const viewport: Viewport = { themeColor: "#050A14" };

const navServices = serviceLinks.map((s) => ({
  href: `/services/${s.slug}`,
  label: s.name,
  slug: s.slug,
  cityMenu: areas.every((a) => getLocalPage(a.slug, s.slug)),
}));
const navRegions = areasByRegion.map((r) => ({
  name: r.name,
  areas: r.areas.map((a) => ({ href: `/service-areas/${a.slug}`, label: a.name })),
}));

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" data-scroll-behavior="smooth" className={`${manrope.variable} ${inter.variable} scroll-smooth antialiased`}>
      <head>
        {/* Google Tag Manager: the only install, shared by every page. Sets consent defaults, then loads gtm.js. */}
        <script id="gtm-head" dangerouslySetInnerHTML={{ __html: gtmHeadScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only z-[60] rounded-full bg-white px-5 py-3 font-bold text-navy-900 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to main content
        </a>
        <JsonLd data={localBusinessSchema()} />
        <JsonLd data={websiteSchema()} />
        <Header services={navServices} regions={navRegions} />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
