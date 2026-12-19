import Image from "next/image";
import Link from "next/link";
import { getArea } from "@/content/areas";
import type { Post } from "@/content/blog";
import { formatPrice, type Package } from "@/content/pricing";
import type { Project } from "@/content/projects";
import { getService, type Service } from "@/content/services";
import BeforeAfterSlider from "./BeforeAfterSlider";
import Icon from "./Icon";
import { CheckList } from "./ui";

export function ServiceCard({ service, heading: H = "h3" }: { service: Service; heading?: "h2" | "h3" }) {
  return (
    <Link href={`/services/${service.slug}`} prefetch={false} className="card-dark group flex flex-col overflow-hidden">
      <div className="relative aspect-16/9 overflow-hidden">
        <Image src={service.image.src} alt="" fill sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
        <div className="absolute inset-0 bg-linear-to-t from-navy-950/70 to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-5 pt-0">
        <span className="relative -mt-6 mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-navy-700 text-brand-blue-lighter transition group-hover:bg-brand-blue-dark group-hover:text-white">
          <Icon name={service.icon} className="h-6 w-6" strokeWidth={1.5} />
        </span>
        <H className="font-heading text-lg font-bold text-white">{service.name}</H>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-brand-silver/80">{service.summary}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.9375rem] font-semibold text-brand-blue-light">
          Learn More
          <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" strokeWidth={2.2} />
        </span>
      </div>
    </Link>
  );
}

export function PriceCard({ pkg }: { pkg: Package }) {
  const price = formatPrice(pkg);
  return (
    <div className={`flex flex-col rounded-2xl border p-6 ${pkg.featured ? "border-brand-blue/50 bg-brand-blue/6" : "border-navy-900/12 bg-white"}`}>
      <h3 className="font-heading text-lg font-bold text-navy-900">{pkg.name}</h3>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-navy-900/75">{pkg.description}</p>
      {price && <p className="mt-4 font-heading text-2xl font-extrabold text-brand-blue-dark">{price}</p>}
      <p className="mb-3 mt-5 text-sm font-semibold text-navy-900">{pkg.featured ? "How it works" : "Quoted by"}</p>
      <CheckList items={pkg.quotedBy} className="mb-6 text-[0.9375rem]" />
      <Link
        href={`/free-estimate?package=${pkg.id}`}
        prefetch={false}
        aria-label={`Request a Quote: ${pkg.name}`}
        className={`btn btn-sm mt-auto self-start ${pkg.featured ? "btn-primary" : "btn-ghost-light"}`}
      >
        Request a Quote
      </Link>
    </div>
  );
}

export function PostCard({ post, heading: H = "h3" }: { post: Post; heading?: "h2" | "h3" }) {
  return (
    <Link href={`/blog/${post.slug}`} prefetch={false} className="card-light group flex flex-col overflow-hidden">
      <div className="relative aspect-16/9 overflow-hidden">
        <Image src={post.image.src} alt="" fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm font-semibold text-brand-blue-dark">{post.category}</p>
        <H className="mt-2 font-heading text-lg font-bold leading-snug text-navy-900 group-hover:text-brand-blue-dark">{post.title}</H>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-navy-900/75">{post.description}</p>
      </div>
    </Link>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const service = getService(project.service);
  const area = getArea(project.area);
  const place = [project.neighbourhood, area?.name].filter(Boolean).join(", ");
  return (
    <article className="card-dark p-3">
      <BeforeAfterSlider before={project.before} after={project.after} title={project.title} />
      <div className="p-4">
        <p className="text-sm font-semibold text-brand-blue-light">{[service?.name, place].filter(Boolean).join(" in ")}</p>
        <h3 className="mt-1 font-heading text-lg font-bold text-white">
          <Link href={`/our-work/${project.slug}`} className="hover:underline">{project.title}</Link>
        </h3>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-brand-silver/80">{project.summary}</p>
      </div>
    </article>
  );
}

export function AreaPill({ href, name }: { href: string; name: string }) {
  return (
    <Link
      href={href}
      prefetch={false}
      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 text-[0.9375rem] font-semibold text-brand-silver transition hover:border-brand-blue-light hover:text-white"
    >
      <Icon name="pin" className="h-4 w-4 text-brand-blue-light" />
      {name}
    </Link>
  );
}
