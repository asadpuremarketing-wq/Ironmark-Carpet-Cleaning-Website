import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import InShort from "@/components/InShort";
import QuoteCard from "@/components/QuoteCard";
import { AreaPill } from "@/components/cards";
import { BeforeAfter } from "@/components/sections";
import { Breadcrumbs, CheckList, FinalCta, JsonLd, TextLink } from "@/components/ui";
import { getArea, placesIn } from "@/content/areas";
import { postsForService } from "@/content/blog";
import { priceCategories } from "@/content/pricing";
import { MinimumNotice, PriceTable } from "@/components/pricing";
import { getLocalPage, localPages } from "@/content/local";
import { services } from "@/content/services";
import { faqSchema, localServiceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { business } from "@/lib/site";

type Props = { params: Promise<{ slug: string; service: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => localPages.map((p) => ({ slug: p.area.slug, service: p.service.slug }));

async function load(params: Props["params"]) {
  const { slug, service } = await params;
  return getLocalPage(slug, service);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await load(params);
  if (!p) return {};
  return pageMetadata({ title: p.metaTitle, description: p.description, path: p.path, image: p.service.image.src });
}

export default async function LocalServicePage({ params }: Props) {
  const p = await load(params);
  if (!p) notFound();
  const { area, service } = p;
  const otherServices = localPages.filter((x) => x.area === area && x.service !== service);
  const nearby = area.nearby.flatMap((n) => getLocalPage(n, service.slug) ?? []);
  const post = postsForService(service.slug)[0];
  const price = priceCategories.find((c) => c.services[0] === service.slug) ?? priceCategories.find((c) => c.services.includes(service.slug));

  return (
    <>
      <JsonLd data={localServiceSchema(p)} />
      <JsonLd data={faqSchema(p.faqs)} />
      <Hero
        breadcrumbs={
          <Breadcrumbs
            crumbs={[
              { name: "Service Areas", path: "/service-areas" },
              { name: area.name, path: `/service-areas/${area.slug}` },
              { name: service.shortName, path: p.path },
            ]}
          />
        }
        title={p.h1}
        text={p.intro}
        aside={<QuoteCard source={`local-${area.slug}-${service.slug}`} service={service.slug} />}
      />

      <section className="section-y bg-white">
        <div className="container-max grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[1.4fr_0.8fr] lg:gap-16">
          <div className="flex max-w-[68ch] flex-col gap-11">
            <InShort>
              {business.name} {service.does} in {area.name}, Ontario, including {placesIn(area, services.indexOf(service))}. We are a mobile company based in {business.city} and work at your home.
            </InShort>
            {p.sections.map((s) => (
              <div key={s.heading}>
                <h2 className="font-heading text-2xl font-extrabold text-navy-900 md:text-[1.75rem]">{s.heading}</h2>
                {s.paragraphs.map((t) => <p key={t} className="mt-4 text-[1.0625rem] leading-relaxed text-navy-900/75">{t}</p>)}
              </div>
            ))}
            {price && (
              <div>
                <h2 className="font-heading text-2xl font-extrabold text-navy-900 md:text-[1.75rem]">{service.name} Prices</h2>
                <div className="mt-5"><PriceTable category={price} limit={6} /></div>
                <MinimumNotice className="mt-4" />
              </div>
            )}
            <div className="flex flex-wrap gap-x-8 gap-y-2">
              <TextLink href="/pricing#calculator">Calculate your price</TextLink>
              <TextLink href={`/services/${service.slug}`}>How our {service.name.toLowerCase()} works</TextLink>
              {post && <TextLink href={`/blog/${post.slug}`}>{post.title}</TextLink>}
            </div>
          </div>
          <aside className="self-start overflow-hidden rounded-2xl border border-navy-900/10 bg-off-white lg:sticky lg:top-28">
            <div className="relative aspect-3/2">
              <Image src={service.image.src} alt={service.image.alt} fill sizes="(min-width: 1024px) 420px, 100vw" className="object-cover" />
            </div>
            <div className="p-6">
              <h2 className="font-heading text-lg font-bold text-navy-900">Mention in your request</h2>
              <CheckList items={p.checklist} className="mt-4" />
            </div>
          </aside>
        </div>
      </section>

      <BeforeAfter area={area.slug} service={service.slug} title={`${service.shortName} in ${area.name}: Before and After`} />

      <section className="section-y bg-off-white">
        <div className="container-max grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <h2 className="h2 text-navy-900">{service.name} Questions in {area.name}</h2>
          <Faq items={p.faqs} />
        </div>
      </section>

      <section className="bg-navy-950 py-14">
        <div className="container-max grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="mb-5 font-heading text-xl font-bold text-white">More services in {area.name}</h2>
            <div className="flex flex-wrap gap-2.5">{otherServices.map((x) => <AreaPill key={x.path} href={x.path} name={x.name} />)}</div>
          </div>
          <div>
            <h2 className="mb-5 font-heading text-xl font-bold text-white">{p.name} nearby</h2>
            <div className="flex flex-wrap gap-2.5">{nearby.map((x) => <AreaPill key={x.path} href={x.path} name={getArea(x.area.slug)!.name} />)}</div>
          </div>
        </div>
      </section>
      <FinalCta service={service.slug} title={`Request Your Free ${area.name} Quote`} />
    </>
  );
}
