import type { Metadata } from "next";
import Link from "next/link";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import Icon from "@/components/Icon";
import PriceCalculator from "@/components/PriceCalculator";
import { MinimumNotice, PackageCard, PriceTable } from "@/components/pricing";
import { Breadcrumbs, CheckList, FinalCta, JsonLd, SectionHeading } from "@/components/ui";
import { commercialPricing, MINIMUM_VISIT, money, packages, priceCategories, pricingConditions } from "@/content/pricing";
import { faqSchema, priceCatalogSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { business } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Carpet Cleaning Prices in Hamilton | Ironmark Carpet Cleaning",
  description: `Fixed prices for carpet, stair, sofa, upholstery, mattress and area rug cleaning in Hamilton and area. Rooms from $69, ${money(MINIMUM_VISIT)} minimum. Calculate your total.`,
  path: "/pricing",
});

const faqs = [
  { q: "How much does carpet cleaning cost?", a: `One standard room is $69, two rooms are $129 and three rooms are $179. Each room after six is $50. Standard rooms are up to 150 sq. ft. The minimum booking is ${money(MINIMUM_VISIT)}, before HST.` },
  { q: "What is the minimum booking?", a: `Every visit has a ${money(MINIMUM_VISIT)} minimum. You can combine services to reach it, for example a staircase with a hallway and an armchair.` },
  { q: "Are your prices before tax?", a: "Yes. All prices are in Canadian dollars, before applicable HST." },
  { q: "Is spot treatment extra?", a: "Basic pre-treatment, spot cleaning and necessary agitation are included in standard cleaning. Pet enzyme treatment, odour treatment, heavy stain treatment, excessive pet hair removal and carpet stain protection are listed under Additional Treatments." },
  { q: "When do I need a custom quote?", a: "Commercial carpets, severe contamination, delicate fabrics, wool, silk and Persian rugs, and basements or open areas over 300 sq. ft. are quoted individually." },
  { q: "Is the calculator total final?", a: "It is an estimate based on the prices on this page. We confirm the price with you before your appointment. If the job turns out to be different, for example larger rooms or delicate fabric, we agree on any change with you before starting." },
  { q: "Can you guarantee a stain will come out?", a: "No. Complete stain removal cannot be guaranteed. Results depend on what caused the stain, how long it has been there, the fibre, and what has already been used on it." },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={priceCatalogSchema()} />
      <Hero
        compact
        breadcrumbs={<Breadcrumbs crumbs={[{ name: "Pricing", path: "/pricing" }]} />}
        title="Carpet and Upholstery Cleaning Prices"
        text={`Fixed prices for standard homes, in CAD before HST. The minimum booking is ${money(MINIMUM_VISIT)}, and you can combine services to reach it.`}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href="#calculator" className="btn btn-primary">Calculate Your Price</a>
          <Link href="/book-online" prefetch={false} className="btn btn-ghost-dark">Book Online</Link>
          <a href={business.phoneHref} className="btn btn-ghost-dark"><Icon name="phone" className="h-4 w-4" />Call {business.phone}</a>
        </div>
      </Hero>

      <section className="section-y bg-white">
        <div className="container-max">
          <MinimumNotice className="mb-12" />
          <SectionHeading title="Price List" text="Standard rooms are up to 150 sq. ft. Prices apply to standard sizes, suitable fabrics and ordinary soiling." />
          <div className="grid items-start gap-6 lg:grid-cols-2">
            {priceCategories.map((c) => (
              <div key={c.id} id={c.id} className="scroll-mt-28">
                <PriceTable category={c} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="packages" className="section-y scroll-mt-20 bg-off-white">
        <div className="container-max">
          <SectionHeading title="Cleaning Packages" text="Common combinations at a set price." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((p, i) => <PackageCard key={p.id} pkg={p} featured={i === 2} />)}
          </div>
          <div id="commercial" className="mt-10 flex scroll-mt-28 flex-col gap-5 rounded-2xl bg-navy-900 p-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-heading text-xl font-bold text-white">{commercialPricing.title}</h3>
              <p className="mt-2 max-w-2xl leading-relaxed text-brand-silver/85">{commercialPricing.text}</p>
            </div>
            <Link href="/contact" prefetch={false} className="btn btn-primary shrink-0">Request a Quote</Link>
          </div>
        </div>
      </section>

      <section id="calculator" className="section-y scroll-mt-20 bg-white">
        <div className="container-max">
          <SectionHeading title="Price Calculator" text="Choose what you need cleaned to see your estimated total, then send it to us as a booking request." />
          <PriceCalculator />
        </div>
      </section>

      <section className="section-y bg-navy-900">
        <div className="container-max grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <h2 className="h2 text-white">Pricing Conditions</h2>
          <CheckList dark items={pricingConditions} />
        </div>
      </section>

      <section className="section-y bg-off-white">
        <div className="container-max grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <h2 className="h2 text-navy-900">Pricing Questions</h2>
          <Faq items={faqs} />
        </div>
      </section>
      <FinalCta title="Ready to Book Your Cleaning?" />
    </>
  );
}
