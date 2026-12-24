import type { Metadata } from "next";
import Image from "next/image";
import Hero from "@/components/Hero";
import { Process } from "@/components/sections";
import { Breadcrumbs, CheckList, CtaButtons, FinalCta, JsonLd, SectionHeading, TextLink } from "@/components/ui";
import { pageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { business } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About Ironmark Carpet Cleaning | Hamilton, Ontario",
  description:
    "Ironmark Carpet Cleaning is a Hamilton-based mobile carpet and upholstery cleaning business, and the sister brand of Ironmark Exteriors. Here is how we work.",
  path: "/about",
});

const facts = [
  ["Business", "Ironmark Carpet Cleaning"],
  ["What we do", "Mobile carpet, upholstery, sofa, stair, area rug and mattress cleaning, and pet stain and odour treatment"],
  ["Address", business.address.full],
  ["We serve", "Hamilton, Burlington, Oakville, Mississauga, Niagara, Haldimand, Waterloo Region, Guelph and Brantford"],
  ["Who we help", "Homeowners, tenants, landlords and property managers"],
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={pageSchema("AboutPage", "About Ironmark Carpet Cleaning", "/about")} />
      <Hero
        compact
        breadcrumbs={<Breadcrumbs crumbs={[{ name: "About", path: "/about" }]} />}
        title="Careful Cleaning, Straight Answers"
        text="Ironmark Carpet Cleaning looks after the soft surfaces in your home: carpets, stairs, sofas, rugs and mattresses."
      >
        <CtaButtons />
      </Hero>
      <section className="section-y bg-white">
        <div className="container-max grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="h2 text-navy-900">A Specialist Business With a Familiar Name</h2>
            <div className="mt-5 flex flex-col gap-4 text-[1.0625rem] leading-relaxed text-navy-900/75">
              <p>
                We are the sister brand of <a href={business.sisterBrand.url} className="font-semibold text-brand-blue-dark underline underline-offset-4">{business.sisterBrand.name}</a>, which looks after the outside of homes. Ironmark Carpet Cleaning runs separately and does one thing: professional carpet and upholstery cleaning.
              </p>
              <p>
                Soft surfaces reward care and punish shortcuts. Too much water, the wrong product or a skipped test can do more harm than the stain did. So we inspect first, explain what we see, and choose the approach to suit the material.
              </p>
              <p>We are a mobile business based in Hamilton. Everything happens at your home, at a time we have agreed on together.</p>
            </div>
          </div>
          <div className="relative aspect-4/3 overflow-hidden rounded-2xl">
            <Image src="/images/services/upholstery-cleaning.jpg" alt="Fabric armchair being cleaned with a handheld upholstery tool" fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
          </div>
        </div>
      </section>
      <section className="section-y bg-navy-900">
        <div className="container-max grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="h2 text-white">What You Can Expect</h2>
            <CheckList
              dark
              className="mt-7 text-lg"
              items={[
                "A clear scope and quote before work begins",
                "An inspection with you, including the spots you are worried about",
                "Honest advice on what may not come out",
                "Respect for your home, your schedule and your pets",
                "Practical aftercare guidance before we leave",
              ]}
            />
          </div>
          <div>
            <h2 className="h2 text-white">What We Will Not Do</h2>
            <CheckList
              dark
              className="mt-7 text-lg"
              items={[
                "Guarantee that every stain or odour will disappear",
                "Wet-clean a fabric or rug we believe is at risk",
                "Change the price on the day without talking to you first",
                "Present stock photos as our own work",
              ]}
            />
          </div>
        </div>
      </section>
      <Process />
      <section className="section-y bg-white">
        <div className="container-max">
          <SectionHeading title="At a Glance" action={<TextLink href="/service-areas">See all service areas</TextLink>} />
          <dl className="divide-y divide-navy-900/10 border-y border-navy-900/10">
            {facts.map(([k, v]) => (
              <div key={k} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]">
                <dt className="font-bold text-navy-900">{k}</dt>
                <dd className="text-navy-900/75">{v}</dd>
              </div>
            ))}
            <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]">
              <dt className="font-bold text-navy-900">Contact</dt>
              <dd className="text-navy-900/75">
                <a href={business.phoneHref} className="font-semibold text-brand-blue-dark hover:underline">{business.phoneIntl}</a>
                <span className="mx-2">or</span>
                <a href={`mailto:${business.email}`} className="font-semibold text-brand-blue-dark [overflow-wrap:anywhere] hover:underline">{business.email}</a>
              </dd>
            </div>
          </dl>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
