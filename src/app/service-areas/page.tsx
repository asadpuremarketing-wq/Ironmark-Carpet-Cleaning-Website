import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Link from "next/link";
import { AreaDirectory } from "@/components/sections";
import { Breadcrumbs, CtaButtons, FinalCta, SectionHeading } from "@/components/ui";
import { localPages } from "@/content/local";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Service Areas: Hamilton, Halton, Niagara & Waterloo | Ironmark",
  description:
    "Ironmark Carpet Cleaning serves Hamilton, Stoney Creek, Burlington, Oakville, Mississauga, Niagara, Waterloo Region, Guelph and Brantford. Find your community here.",
  path: "/service-areas",
});

export default function ServiceAreasPage() {
  return (
    <>
      <Hero
        compact
        breadcrumbs={<Breadcrumbs crumbs={[{ name: "Service Areas", path: "/service-areas" }]} />}
        title="Where We Clean"
        text="We are based in Hamilton and travel to homes across Halton, Peel, Niagara, Waterloo Region and nearby communities."
      >
        <CtaButtons />
      </Hero>
      <section className="section-y bg-white">
        <div className="container-max"><AreaDirectory headingLevel="h2" /></div>
      </section>
      <section className="section-y border-t border-navy-900/10 bg-white">
        <div className="container-max">
          <SectionHeading title="Find a Service in Your City" text="Each page covers what that service involves locally, what to tell us, and common questions." />
          <div className="divide-y divide-navy-900/10 border-y border-navy-900/10">
            {services.map((s) => (
              <div key={s.slug} className="grid gap-x-10 gap-y-2 py-6 lg:grid-cols-[16rem_1fr]">
                <h3 className="font-heading text-lg font-bold text-navy-900">{s.name}</h3>
                <ul className="flex flex-wrap gap-x-5">
                  {localPages.filter((p) => p.service === s).map((p) => (
                    <li key={p.path}>
                      <Link href={p.path} prefetch={false} className="inline-block py-2 font-semibold text-brand-blue-dark hover:underline">
                        {p.area.name}<span className="sr-only"> {p.name.toLowerCase()}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-y bg-off-white">
        <div className="container-max grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="font-heading text-2xl font-extrabold text-navy-900">How travel works</h2>
            <p className="mt-3 leading-relaxed text-navy-900/75">
              All of our equipment travels with us, so the cleaning is done entirely at your home. For addresses further from Hamilton, it usually makes sense to combine a few items in one visit, such as carpets, stairs and a sofa. We confirm availability for your address when we send the quote.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-2xl font-extrabold text-navy-900">Don&apos;t see your community?</h2>
            <p className="mt-3 leading-relaxed text-navy-900/75">
              Send your postal code anyway. We consider nearby towns that are not listed here, and will tell you quickly if you are too far for us to serve well.
            </p>
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
