import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import { ServiceCard } from "@/components/cards";
import { Breadcrumbs, CtaButtons, FinalCta, SectionHeading } from "@/components/ui";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Carpet, Upholstery & Rug Cleaning Services | Ironmark Carpet Cleaning",
  description:
    "All seven Ironmark cleaning services: carpets, upholstery, sofas and sectionals, stairs, area rugs, mattresses, and pet stain and odour treatment.",
  path: "/services",
});

const chooser = [
  { want: "One or more carpeted rooms", pick: "Carpet Cleaning", slug: "carpet-cleaning" },
  { want: "A couch, sectional, loveseat or recliner", pick: "Sofa, Couch & Sectional Cleaning", slug: "sofa-couch-cleaning" },
  { want: "Dining chairs, armchairs or a headboard", pick: "Upholstery Cleaning", slug: "upholstery-cleaning" },
  { want: "Steps, landings or a stair runner", pick: "Carpeted Stair Cleaning", slug: "stair-cleaning" },
  { want: "A loose rug over a hard floor", pick: "Area Rug Cleaning", slug: "area-rug-cleaning" },
  { want: "A smell or stain from a pet", pick: "Pet Stain & Odour Removal", slug: "pet-stain-odour-removal" },
];

export default function ServicesPage() {
  return (
    <>
      <Hero
        compact
        breadcrumbs={<Breadcrumbs crumbs={[{ name: "Services", path: "/services" }]} />}
        title="Cleaning Services for Carpets, Furniture and More"
        text="Everything we do happens in your home, starts with an inspection, and is quoted before work begins."
      >
        <CtaButtons />
      </Hero>
      <section className="section-y bg-navy-900">
        <div className="container-max grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => <ServiceCard key={s.slug} service={s} heading="h2" />)}
        </div>
      </section>
      <section className="section-y bg-white">
        <div className="container-max">
          <SectionHeading title="Not Sure Which One You Need?" text="Match what you have to the right service. If it is a mix, choose several in one request and we will quote them together." />
          <ul className="divide-y divide-navy-900/10 border-y border-navy-900/10">
            {chooser.map((c) => (
              <li key={c.slug} className="grid gap-1 py-4 sm:grid-cols-2 sm:items-center sm:gap-6">
                <span className="text-navy-900/75">{c.want}</span>
                <Link href={`/services/${c.slug}`} className="py-1 font-semibold text-brand-blue-dark hover:underline">{c.pick}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
