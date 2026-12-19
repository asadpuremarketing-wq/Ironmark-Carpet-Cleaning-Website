import type { Metadata } from "next";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import { PricingSection } from "@/components/sections";
import { Breadcrumbs, CtaButtons, FinalCta, JsonLd, SectionHeading, TextLink } from "@/components/ui";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Carpet & Upholstery Cleaning Prices and Packages | Ironmark",
  description:
    "How Ironmark quotes carpet, stair, sofa, upholstery, rug and mattress cleaning in Hamilton and area, what affects the price, and how to get a free quote.",
  path: "/pricing",
});

/** Seasonal promotions switch on and off by date, so refresh this page hourly. */
export const revalidate = 3600;

const factors = [
  { title: "How much there is", text: "Rooms, steps, seats, mattresses and rug dimensions are the starting point for every quote." },
  { title: "What it is made of", text: "Wool, viscose, velvet and other delicate materials need more time, testing and care than everyday synthetics." },
  { title: "What condition it is in", text: "Heavy traffic lanes, set stains and pet accidents take extra preparation and treatment." },
  { title: "How easy it is to reach", text: "Parking, elevators, flights of stairs and large furniture all affect how long the visit takes." },
];

const faqs = [
  { q: "Why don't you list prices?", a: "We would rather quote your actual job than advertise a low number that changes at the door. Send us the details and, ideally, a few photos, and we will reply with a quote that sets out what is included." },
  { q: "Is the quote really free?", a: "Yes. Quotes are free and there is no obligation to book." },
  { q: "Do you need to visit before quoting?", a: "Usually not. Room counts, step counts, sizes and photos are enough for most homes. We may suggest a visit for unusual fabrics, large jobs or serious pet damage." },
  { q: "Could the price change on the day?", a: "The quote is based on what you tell us. If we arrive and find something different, such as extra rooms or damage that was not mentioned, we explain it and agree on any change with you before starting." },
  { q: "Is it cheaper to combine services?", a: "Combining services makes better use of one visit, since the travel and set-up happen only once. Select everything you are considering and ask us to itemize it, so you can decide what to keep." },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <Hero
        compact
        breadcrumbs={<Breadcrumbs crumbs={[{ name: "Pricing", path: "/pricing" }]} />}
        title="Clear Quotes, Built Around Your Home"
        text="Choose a package to start from. We confirm the scope and the price with you before any work begins."
      >
        <CtaButtons />
      </Hero>
      <h2 className="sr-only">Packages</h2>
      <PricingSection heading={false} />
      <section className="section-y bg-navy-900">
        <div className="container-max">
          <SectionHeading dark title="What Goes Into a Quote" action={<TextLink dark href="/blog/carpet-cleaning-cost-hamilton">Read our guide to carpet cleaning costs</TextLink>} />
          <div className="grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {factors.map((f) => (
              <div key={f.title} className="border-t border-white/15 pt-5">
                <h3 className="font-heading text-lg font-bold text-white">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-brand-silver/80">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-y bg-off-white">
        <div className="container-max grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <h2 className="h2 text-navy-900">Pricing Questions</h2>
          <Faq items={faqs} />
        </div>
      </section>
      <FinalCta title="Want a Number You Can Plan Around?" />
    </>
  );
}
