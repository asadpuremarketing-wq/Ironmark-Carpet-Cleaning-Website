import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import InShort from "@/components/InShort";
import Icon from "@/components/Icon";
import QuoteCard from "@/components/QuoteCard";
import { AreaPill } from "@/components/cards";
import { BeforeAfter } from "@/components/sections";
import { Breadcrumbs, FinalCta, JsonLd, SectionHeading } from "@/components/ui";
import { areas, getArea, placesIn } from "@/content/areas";
import { serviceHref } from "@/content/local";
import { getService, services } from "@/content/services";
import { areaServiceSchema, faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { business } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => areas.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArea((await params).slug);
  if (!a) return {};
  return pageMetadata({ title: a.metaTitle, description: a.metaDescription, path: `/service-areas/${a.slug}` });
}

export default async function AreaPage({ params }: Props) {
  const a = getArea((await params).slug);
  if (!a) notFound();
  const highlights = a.highlights.map((h) => ({ ...h, service: getService(h.service)! }));
  const others = services.filter((s) => !a.highlights.some((h) => h.service === s.slug));

  return (
    <>
      <JsonLd data={areaServiceSchema(a)} />
      <JsonLd data={faqSchema(a.faqs)} />
      <Hero
        breadcrumbs={<Breadcrumbs crumbs={[{ name: "Service Areas", path: "/service-areas" }, { name: a.name, path: `/service-areas/${a.slug}` }]} />}
        title={a.h1}
        text={a.intro}
        aside={<QuoteCard source={`area-${a.slug}`} title={`Free Quote in ${a.name}`} />}
      />

      <section className="section-y bg-white">
        <div className="container-max grid gap-12 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16">
          <div className="flex max-w-[68ch] flex-col gap-11">
            <InShort>
              {business.name} cleans carpets, stairs, area rugs, sofas, upholstery and mattresses, and treats pet stains and odours, at homes in {a.name}, Ontario. We cover {placesIn(a, 0, 4)}, and travel from our base in {business.address.locality}.
            </InShort>
            {a.sections.map((s) => (
              <div key={s.heading}>
                <h2 className="font-heading text-2xl font-extrabold text-navy-900 md:text-[1.75rem]">{s.heading}</h2>
                {s.paragraphs.map((p) => <p key={p} className="mt-4 text-[1.0625rem] leading-relaxed text-navy-900/75">{p}</p>)}
              </div>
            ))}
          </div>
          <aside className="self-start rounded-2xl border border-navy-900/10 bg-off-white p-6 lg:sticky lg:top-28">
            <h2 className="font-heading text-lg font-bold text-navy-900">Neighbourhoods include</h2>
            <ul className="mt-3 flex flex-col gap-2">
              {a.neighbourhoods.map((n) => (
                <li key={n} className="flex items-center gap-2 text-navy-900/75"><Icon name="pin" className="h-4 w-4 text-brand-blue" />{n}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-navy-900/65">Nearby and not listed? Ask us.</p>
          </aside>
        </div>
      </section>

      <section className="section-y bg-navy-900">
        <div className="container-max">
          <SectionHeading dark title={`Popular Starting Points in ${a.name}`} />
          <div className="grid gap-5 md:grid-cols-3">
            {highlights.map(({ service, reason }) => (
              <Link key={service.slug} href={serviceHref(a.slug, service.slug)} className="card-dark group flex flex-col p-6">
                <Icon name={service.icon} className="h-8 w-8 text-brand-blue-light" strokeWidth={1.4} />
                <h3 className="mt-4 font-heading text-lg font-bold text-white">{service.name}</h3>
                <p className="mt-2 leading-relaxed text-brand-silver/80">{reason}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-semibold text-brand-blue-light">Learn More <Icon name="arrow" className="h-4 w-4" strokeWidth={2.2} /></span>
              </Link>
            ))}
          </div>
          <p className="mt-8 leading-loose text-brand-silver/80">
            Also available in {a.name}:{" "}
            {others.map((s, i) => (
              <span key={s.slug}>
                <Link href={serviceHref(a.slug, s.slug)} prefetch={false} className="font-semibold text-brand-silver underline underline-offset-4 hover:text-white">{s.name}</Link>
                {i < others.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        </div>
      </section>

      <BeforeAfter area={a.slug} title={`Our Work in ${a.name}`} />

      <section className="section-y bg-off-white">
        <div className="container-max grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <h2 className="h2 text-navy-900">{a.name} Questions</h2>
          <Faq items={a.faqs} />
        </div>
      </section>

      <section className="bg-navy-950 py-14">
        <div className="container-max">
          <h2 className="mb-5 font-heading text-xl font-bold text-white">We also serve nearby</h2>
          <div className="flex flex-wrap gap-2.5">
            {a.nearby.map((n) => <AreaPill key={n} href={`/service-areas/${n}`} name={getArea(n)!.name} />)}
          </div>
        </div>
      </section>
      <FinalCta title={`Ready for Cleaner Carpets in ${a.name}?`} />
    </>
  );
}
