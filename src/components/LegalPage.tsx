import type { ReactNode } from "react";
import Hero from "./Hero";
import { Breadcrumbs } from "./ui";

export type LegalSection = { id: string; title: string; body: ReactNode };

export default function LegalPage({ title, path, text, updated, sections }: { title: string; path: string; text: string; updated: string; sections: LegalSection[] }) {
  return (
    <>
      <Hero compact trust={false} breadcrumbs={<Breadcrumbs crumbs={[{ name: title, path }]} />} title={title} text={text} />
      <div className="container-max grid gap-10 py-12 md:py-16 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="On this page" className="self-start lg:sticky lg:top-28">
          <p className="mb-2 text-sm text-navy-900/65">Last updated {updated}</p>
          <ul>
            {sections.map((s) => (
              <li key={s.id}><a href={`#${s.id}`} className="inline-block py-1.5 text-[0.9375rem] font-semibold text-brand-blue-dark hover:underline">{s.title}</a></li>
            ))}
          </ul>
        </nav>
        <div className="max-w-[70ch] text-[1.0625rem] leading-relaxed text-navy-900/80">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="mb-10 scroll-mt-28 [&_li]:mt-2 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
              <h2 className="font-heading text-2xl font-extrabold text-navy-900">{s.title}</h2>
              {s.body}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
