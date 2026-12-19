import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import Icon from "@/components/Icon";
import QuoteCard from "@/components/QuoteCard";
import { AreaDirectory } from "@/components/sections";
import { Breadcrumbs, JsonLd, SectionHeading } from "@/components/ui";
import { pageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { business } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact Ironmark Carpet Cleaning | Hamilton, Ontario",
  description: "Call or text 365-476-9699, email us, or send a quick quote request. Ironmark Carpet Cleaning, 144 Pottruff Rd N, Hamilton, ON L8H 2M3.",
  path: "/contact",
});

const methods = [
  { icon: "phone", label: "Call", value: business.phoneIntl, href: business.phoneHref },
  { icon: "message", label: "Text, with photos if you have them", value: business.phoneIntl, href: business.smsHref },
  { icon: "mail", label: "Email", value: business.email, href: `mailto:${business.email}` },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={pageSchema("ContactPage", "Contact Ironmark Carpet Cleaning", "/contact")} />
      <Hero
        trust={false}
        breadcrumbs={<Breadcrumbs crumbs={[{ name: "Contact", path: "/contact" }]} />}
        title="Talk to Ironmark"
        text="Ask a question, describe a stain or get a quote. Use whichever way is easiest for you."
        aside={<QuoteCard source="contact" title="Send a Quick Request" />}
      >
        <ul className="flex flex-col gap-3">
          {methods.map((m) => (
            <li key={m.label}>
              <a href={m.href} className="card-dark flex max-w-lg items-center gap-4 p-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-700 text-brand-blue-lighter"><Icon name={m.icon} className="h-6 w-6" /></span>
                <span className="min-w-0">
                  <span className="block text-sm text-brand-silver/75">{m.label}</span>
                  <span className="block font-bold text-white [overflow-wrap:anywhere]">{m.value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-lg leading-relaxed text-brand-silver/80">
          Our address is <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-white underline underline-offset-4">{business.address.full}<span className="sr-only"> (opens Google Maps in a new tab)</span></a>. We are a mobile service and clean at your home, so please call before stopping by. Ready to pick a date?{" "}
          <Link href="/book-online" className="font-semibold text-brand-blue-light underline underline-offset-4">Book online</Link>.
        </p>
      </Hero>
      <section className="section-y bg-white">
        <div className="container-max">
          <SectionHeading title="Areas We Serve" />
          <AreaDirectory />
        </div>
      </section>
    </>
  );
}
