import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import Hero from "@/components/Hero";
import { Breadcrumbs, FinalCta, TextLink } from "@/components/ui";
import { getArea } from "@/content/areas";
import { projects } from "@/content/projects";
import { getService } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMetadata({ title: `${p.title} | Ironmark Carpet Cleaning`, description: p.summary, path: `/our-work/${p.slug}`, image: p.after.src });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const service = getService(p.service);
  const area = getArea(p.area);
  return (
    <>
      <Hero
        compact
        trust={false}
        breadcrumbs={<Breadcrumbs crumbs={[{ name: "Our Work", path: "/our-work" }, { name: p.title, path: `/our-work/${p.slug}` }]} />}
        location={[p.neighbourhood, area?.name].filter(Boolean).join(", ")}
        title={p.title}
        text={p.summary}
      />
      <section className="section-y bg-white">
        <div className="container-max grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <BeforeAfterSlider before={p.before} after={p.after} title={p.title} />
          <div>
            <h2 className="font-heading text-2xl font-extrabold text-navy-900">About this job</h2>
            {p.details.map((d) => <p key={d} className="mt-4 leading-relaxed text-navy-900/75">{d}</p>)}
            <div className="mt-6 flex flex-col items-start gap-1">
              {service && <TextLink href={`/services/${service.slug}`}>{service.name}</TextLink>}
              {area && <TextLink href={`/service-areas/${area.slug}`}>Cleaning in {area.name}</TextLink>}
            </div>
          </div>
        </div>
      </section>
      <FinalCta service={p.service} />
    </>
  );
}
