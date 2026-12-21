import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Hero from "@/components/Hero";
import Icon from "@/components/Icon";
import { PostCard } from "@/components/cards";
import { Breadcrumbs, FinalCta, JsonLd, RichText, SectionHeading } from "@/components/ui";
import { getPost, posts, type Block } from "@/content/blog";
import { getService } from "@/content/services";
import { articleSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { business } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return pageMetadata({
    title: p.metaTitle,
    description: p.description,
    path: `/blog/${p.slug}`,
    image: p.image.src,
    article: { publishedTime: p.published, modifiedTime: p.updated },
  });
}

const longDate = (iso: string) => new Intl.DateTimeFormat("en-CA", { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso));

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return <p className="mt-4"><RichText text={block.text} /></p>;
    case "note":
      return (
        <p className="mt-6 flex gap-3 rounded-xl bg-brand-blue/8 p-5 text-base">
          <Icon name="info" className="mt-0.5 h-5 w-5 text-brand-blue-dark" />
          <span><RichText text={block.text} /></span>
        </p>
      );
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List className={`mt-4 flex flex-col gap-2.5 pl-6 marker:font-bold marker:text-brand-blue-dark ${block.ordered ? "list-decimal" : "list-disc"}`}>
          {block.items.map((i) => <li key={i} className="pl-1"><RichText text={i} /></li>)}
        </List>
      );
    }
    case "table":
      return (
        <div className="mt-5 overflow-x-auto rounded-xl border border-navy-900/12" tabIndex={0} role="region" aria-label={block.head.join(", ")}>
          <table className="w-full min-w-[28rem] text-left text-base">
            <thead className="bg-navy-900 text-white">
              <tr>{block.head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-navy-900/10">
              {block.rows.map((r) => (
                <tr key={r[0]}>
                  {r.map((c, i) => (i === 0 ? <th key={i} scope="row" className="px-4 py-3 align-top font-semibold text-navy-900">{c}</th> : <td key={i} className="px-4 py-3 align-top">{c}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export default async function PostPage({ params }: Props) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const related = [...posts.filter((x) => x !== p && x.services.some((s) => p.services.includes(s))), ...posts.filter((x) => x !== p)]
    .filter((x, i, all) => all.indexOf(x) === i)
    .slice(0, 3);

  return (
    <>
      <JsonLd data={articleSchema(p)} />
      <article>
        <Hero compact trust={false} breadcrumbs={<Breadcrumbs crumbs={[{ name: "Blog", path: "/blog" }, { name: p.title, path: `/blog/${p.slug}` }]} />} title={p.title} text={p.description} />
        <div className="container-max grid grid-cols-[minmax(0,1fr)] gap-12 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-16">
          <div className="max-w-[70ch] text-[1.0625rem] leading-[1.75] text-navy-900/80">
            <p className="mb-6 text-sm text-navy-900/65">
              {p.category}. Written by <Link href="/about" className="font-semibold text-brand-blue-dark underline underline-offset-4">{business.name}</Link>. Published <time dateTime={p.published}>{longDate(p.published)}</time>
              {p.updated && <>, updated <time dateTime={p.updated}>{longDate(p.updated)}</time></>}
            </p>
            <div className="relative mb-8 aspect-16/9 overflow-hidden rounded-2xl">
              <Image src={p.image.src} alt={p.image.alt} fill loading="eager" sizes="(min-width: 1024px) 760px, 100vw" className="object-cover" />
            </div>
            <div className="border-l-4 border-brand-blue bg-off-white px-6 py-5">
              <h2 className="font-heading text-lg font-bold text-navy-900">The short answer</h2>
              <p className="mt-2">{p.answer}</p>
            </div>
            {p.sections.map((s) => (
              <section key={s.heading} className="mt-11">
                <h2 className="font-heading text-2xl font-extrabold leading-tight text-navy-900">{s.heading}</h2>
                {s.blocks.map((b, i) => <BlockView key={i} block={b} />)}
              </section>
            ))}
          </div>
          <aside className="self-start rounded-2xl bg-navy-900 p-6 lg:sticky lg:top-28">
            <h2 className="font-heading text-xl font-bold text-white">Have it done for you</h2>
            <p className="mt-2 leading-relaxed text-brand-silver/80">Send a few details or photos and get a free quote.</p>
            <Link href={`/free-estimate?service=${p.services[0]}`} prefetch={false} className="btn btn-sm btn-primary mt-5 w-full">Free Estimate</Link>
            <ul className="mt-6 border-t border-white/10 pt-4">
              {p.services.map((slug) => (
                <li key={slug}><Link href={`/services/${slug}`} className="inline-block py-1.5 font-semibold text-brand-blue-light hover:underline">{getService(slug)?.name}</Link></li>
              ))}
            </ul>
          </aside>
        </div>
      </article>
      <section className="section-y bg-off-white">
        <div className="container-max">
          <SectionHeading title="Keep Reading" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((r) => <PostCard key={r.slug} post={r} />)}</div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
