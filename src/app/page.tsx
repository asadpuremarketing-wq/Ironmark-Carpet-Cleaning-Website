import type { Metadata } from "next";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import QuoteCard from "@/components/QuoteCard";
import { PostCard, ServiceCard } from "@/components/cards";
import { AreaDirectory, BeforeAfter, Equipment, PricingSection, Process, Reviews, Standard } from "@/components/sections";
import { FinalCta, JsonLd, SectionHeading, TextLink } from "@/components/ui";
import { posts } from "@/content/blog";
import { generalFaqs } from "@/content/faqs";
import { services } from "@/content/services";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Carpet & Upholstery Cleaning Hamilton, ON | Ironmark Carpet Cleaning",
  description:
    "Professional carpet, couch, upholstery, stair, rug and mattress cleaning in Hamilton, Stoney Creek, Burlington and surrounding areas. Get a free quote today.",
  path: "/",
});

/** Dated promotions appear here, so refresh hourly. */
export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(generalFaqs)} />
      <Hero
        location="Hamilton, ON and Surrounding Areas"
        title="Professional Carpet and Upholstery Cleaning"
        text="Refresh your carpets, furniture and living spaces with professional cleaning services delivered directly to your home."
        aside={<QuoteCard source="home-hero" />}
      />
      <Reviews />
      <section className="section-y bg-navy-950">
        <div className="container-max">
          <SectionHeading dark eyebrow="What we clean" title="Our Services" text="Seven specialized services for the soft surfaces in your home. Book one, or have several done in the same visit." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
            {services.map((s, i) => (
              <div key={s.slug} className={`grid ${i < 4 ? "lg:col-span-3" : "lg:col-span-4"} ${i === 6 ? "sm:max-lg:col-span-2" : ""}`}>
                <ServiceCard service={s} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <PricingSection />
      <Standard />
      <BeforeAfter />
      <Process />
      <Equipment />
      <section className="section-y bg-white">
        <div className="container-max">
          <SectionHeading
            eyebrow="Where we work"
            title="Serving Hamilton, the GTA, Niagara and Waterloo Region"
            text="We are a mobile business based in Hamilton. Choose your community for local details, or enter your postal code in the quote form."
            action={<TextLink href="/service-areas">View all service areas</TextLink>}
          />
          <AreaDirectory />
        </div>
      </section>
      <section className="section-y bg-off-white">
        <div className="container-max grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <h2 className="h2 text-navy-900">Frequently Asked Questions</h2>
            <p className="mt-4 leading-relaxed text-navy-900/70">Pricing, drying, preparation and scheduling, answered plainly. If yours is missing, call or text us.</p>
            <div className="mt-4"><TextLink href="/contact">Ask a question</TextLink></div>
          </div>
          <Faq items={generalFaqs} />
        </div>
      </section>
      <section className="section-y bg-white">
        <div className="container-max">
          <SectionHeading title="Carpet Care Advice" action={<TextLink href="/blog">All articles</TextLink>} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{posts.slice(0, 3).map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
