import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import InShort from "@/components/InShort";
import Icon from "@/components/Icon";
import QuoteCard from "@/components/QuoteCard";
import { AreaPill, PostCard, ServiceCard } from "@/components/cards";
import { BeforeAfter, StepList } from "@/components/sections";
import { Breadcrumbs, CheckList, FinalCta, JsonLd, SectionHeading, TextLink } from "@/components/ui";
import { areas } from "@/content/areas";
import { posts as allPosts, postsForService } from "@/content/blog";
import { areaHref } from "@/content/local";
import { priceCategories } from "@/content/pricing";
import { MinimumNotice, PriceTable } from "@/components/pricing";
import { getService, services } from "@/content/services";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { business } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMetadata({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}`, image: s.image.src });
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const related = s.related.map(getService).filter((x) => x !== undefined);
  const own = postsForService(s.slug);
  const posts = [...own, ...allPosts.filter((p) => !own.includes(p))].slice(0, 3);
  const prices = priceCategories.filter((c) => c.services.includes(s.slug));

  return (
    <>
      <JsonLd data={serviceSchema(s)} />
      <JsonLd data={faqSchema(s.faqs)} />
      <Hero
        breadcrumbs={<Breadcrumbs crumbs={[{ name: "Services", path: "/services" }, { name: s.name, path: `/services/${s.slug}` }]} />}
        title={s.h1}
        text={s.intro}
        aside={<QuoteCard source={`service-${s.slug}`} service={s.slug} />}
      />

      <section className="section-y bg-white">
        <div className="container-max grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="mb-10">
              <InShort>
                {business.name} {s.does}. We are based in {business.city}, Ontario, and come to homes across the Greater Toronto Area, Niagara and Waterloo Region.
              </InShort>
            </div>
            <h2 className="h2 text-navy-900">What the Service Covers</h2>
            {s.about.map((t) => <p key={t} className="mt-5 text-[1.0625rem] leading-relaxed text-navy-900/75">{t}</p>)}
            <CheckList items={s.includes} className="mt-7" />
          </div>
          <div className="relative aspect-3/2 overflow-hidden rounded-2xl lg:aspect-4/5 xl:aspect-5/5">
            <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="section-y bg-off-white">
        <div className="container-max">
          <SectionHeading title="Problems We Can Help With" />
          <ul className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {s.problems.map((p) => (
              <li key={p.title} className="border-l-2 border-brand-blue pl-5">
                <h3 className="font-heading text-lg font-bold text-navy-900">{p.title}</h3>
                <p className="mt-1.5 leading-relaxed text-navy-900/75">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y bg-navy-900">
        <div className="container-max">
          <SectionHeading dark title="Our Process" />
          <StepList dark items={s.process} />
          <div className="mt-14 grid gap-8 border-t border-white/10 pt-12 md:grid-cols-3">
            {s.benefits.map((b) => (
              <div key={b.title}>
                <h3 className="flex items-center gap-2.5 font-heading text-lg font-bold text-white">
                  <Icon name="check" className="h-5 w-5 text-brand-blue-light" strokeWidth={2.6} />{b.title}
                </h3>
                <p className="mt-2 leading-relaxed text-brand-silver/80">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BeforeAfter service={s.slug} title={`${s.shortName}: Before and After`} />

      <section className="section-y bg-white">
        <div className="container-max grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="h2 text-navy-900">{s.name} Prices</h2>
            <div className="mt-6 flex flex-col gap-5">
              {prices.map((c) => <PriceTable key={c.id} category={c} />)}
            </div>
            <MinimumNotice className="mt-5" />
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/pricing#calculator" prefetch={false} className="btn btn-primary">Calculate Your Price</Link>
              <Link href={`/book-online?service=${s.slug}`} prefetch={false} className="btn btn-ghost-light">Book Online</Link>
            </div>
          </div>
          <div className="self-start rounded-2xl bg-navy-900 p-7 sm:p-9">
            <Icon name="info" className="h-7 w-7 text-brand-blue-light" />
            <h2 className="mt-4 font-heading text-xl font-bold text-white">Good to Know Before You Book</h2>
            <p className="mt-3 text-[1.0625rem] leading-relaxed text-brand-silver/85">{s.goodToKnow}</p>
          </div>
        </div>
      </section>

      <section className="section-y bg-off-white">
        <div className="container-max grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <h2 className="h2 text-navy-900">{s.name} Questions</h2>
          <Faq items={s.faqs} />
        </div>
      </section>

      <section className="section-y bg-white">
          <div className="container-max">
            <SectionHeading title="Related Advice" action={<TextLink href="/blog">All articles</TextLink>} />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{posts.map((p) => <PostCard key={p.slug} post={p} />)}</div>
          </div>
        </section>

      <section className="section-y bg-navy-950">
        <div className="container-max">
          <SectionHeading dark title="Often Booked Together" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{related.map((r) => <ServiceCard key={r.slug} service={r} />)}</div>
          <h2 className="mb-5 mt-16 font-heading text-xl font-bold text-white">{s.name} Near You</h2>
          <div className="flex flex-wrap gap-2.5">{areas.map((a) => <AreaPill key={a.slug} href={areaHref(a.slug, s.slug)} name={a.name} />)}</div>
        </div>
      </section>
      <FinalCta service={s.slug} title="Get a Quote That Fits Your Home" />
    </>
  );
}
