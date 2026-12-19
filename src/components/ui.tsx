import Link from "next/link";
import type { ReactNode } from "react";
import Icon from "./Icon";
import type { Crumb } from "@/lib/schema";
import { breadcrumbSchema } from "@/lib/schema";
import { business } from "@/lib/site";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  dark = false,
  align = "left",
  action,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  dark?: boolean;
  align?: "left" | "center";
  action?: ReactNode;
}) {
  return (
    <div className={`mb-10 flex flex-col gap-5 md:mb-12 ${align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}>
      <div className="max-w-2xl">
        {eyebrow && <p className={`eyebrow mb-3 ${dark ? "text-brand-blue-light" : "text-brand-blue-dark"}`}>{eyebrow}</p>}
        <h2 className={`h2 ${dark ? "text-white" : "text-navy-900"}`}>{title}</h2>
        {text && <p className={`mt-4 text-base leading-relaxed md:text-lg ${dark ? "text-brand-silver/80" : "text-navy-900/70"}`}>{text}</p>}
      </div>
      {action}
    </div>
  );
}

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <JsonLd data={breadcrumbSchema(all)} />
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-brand-silver/75">
        {all.map((c, i) => (
          <li key={c.path} className="flex items-center gap-2">
            {i > 0 && <Icon name="arrow" className="h-3 w-3 text-brand-grey" />}
            {i === all.length - 1 ? (
              <span aria-current="page" className="text-white">{c.name}</span>
            ) : (
              <Link href={c.path} className="py-1 hover:text-white hover:underline">{c.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function CheckList({ items, dark = false, className = "" }: { items: string[]; dark?: boolean; className?: string }) {
  return (
    <ul className={`grid gap-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className={`flex gap-3 ${dark ? "text-brand-silver" : "text-navy-900/80"}`}>
          <Icon name="check" strokeWidth={2.4} className={`mt-0.5 h-5 w-5 ${dark ? "text-brand-blue-light" : "text-brand-blue"}`} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function TextLink({ href, children, dark = false }: { href: string; children: ReactNode; dark?: boolean }) {
  return (
    <Link href={href} className={`inline-flex items-center gap-1.5 py-1 font-semibold hover:underline ${dark ? "text-brand-blue-light" : "text-brand-blue-dark"}`}>
      {children}
      <Icon name="arrow" className="h-4 w-4" strokeWidth={2.2} />
    </Link>
  );
}

export function CtaButtons({ service, dark = true, className = "" }: { service?: string; dark?: boolean; className?: string }) {
  const q = service ? `?service=${service}` : "";
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`}>
      <Link href={`/free-estimate${q}`} prefetch={false} className="btn btn-primary">Get a Free Estimate</Link>
      <Link href={`/book-online${q}`} prefetch={false} className={`btn ${dark ? "btn-ghost-dark" : "btn-ghost-light"}`}>Book Online</Link>
      <a href={business.phoneHref} className={`btn ${dark ? "btn-ghost-dark" : "btn-ghost-light"}`}>
        <Icon name="phone" className="h-4 w-4" />
        Call {business.phone}
      </a>
    </div>
  );
}

export function FinalCta({ title = "Ready to Refresh Your Home?", text, service }: { title?: string; text?: string; service?: string }) {
  return (
    <section className="relative overflow-hidden bg-navy-900">
      <div className="hero-glow absolute inset-0" aria-hidden="true" />
      <div className="container-max relative flex flex-col gap-8 py-16 md:py-20 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h2 className="h2 text-white">{title}</h2>
          <p className="mt-4 text-lg text-brand-silver/80">
            {text ?? "Tell us what needs cleaning and where you are. The quote is free, and there is no obligation to book."}
          </p>
        </div>
        <CtaButtons service={service} className="lg:justify-end" />
      </div>
    </section>
  );
}

/** Renders [text](/path) inside article copy. */
export function RichText({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    return m ? (
      <Link key={i} href={m[2]} className="font-semibold text-brand-blue-dark underline underline-offset-4 hover:text-brand-blue">{m[1]}</Link>
    ) : (
      part
    );
  });
}
