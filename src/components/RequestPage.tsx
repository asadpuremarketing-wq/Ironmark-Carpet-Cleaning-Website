import Hero from "./Hero";
import Icon from "./Icon";
import RequestForm from "./RequestForm";
import { Breadcrumbs } from "./ui";
import { decodeSelection, encodeSelection, estimate } from "@/content/pricing";
import { getService, serviceLinks } from "@/content/services";
import { dateWindow } from "@/lib/booking";
import type { RequestType } from "@/lib/request";
import { business } from "@/lib/site";

type Props = {
  type: RequestType;
  path: string;
  crumb: string;
  title: string;
  text: string;
  nextTitle: string;
  next: string[];
  query: { service?: string | string[]; items?: string | string[] };
};

const first = (v?: string | string[]) => (Array.isArray(v) ? v[0] : v) ?? "";

/** Shared shell for the quote and booking pages. Accepts ?service=slug and ?items=rooms:3,... from the price calculator. */
export default function RequestPage({ type, path, crumb, title, text, nextTitle, next, query }: Props) {
  const selection = decodeSelection(first(query.items));
  const items = encodeSelection(selection);
  const service = getService(first(query.service));
  const fromItems = estimate(selection).services;
  const initial = fromItems.length ? fromItems : service ? [service.slug] : [];
  const { min, max } = dateWindow();
  return (
    <>
      <Hero compact trust={false} breadcrumbs={<Breadcrumbs crumbs={[{ name: crumb, path }]} />} title={title} text={text} />
      <section className="bg-white py-10 md:py-16">
        <div className="container-max grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-16">
          <RequestForm
            key={items || initial.join()}
            services={serviceLinks}
            type={type}
            source={path.slice(1)}
            initialServices={initial}
            items={items}
            dateMin={min}
            dateMax={max}
          />
          <aside className="flex flex-col gap-5 self-start lg:sticky lg:top-28">
            <div className="rounded-2xl bg-navy-900 p-6">
              <h2 className="font-heading text-lg font-bold text-white">{nextTitle}</h2>
              <ol className="mt-4 flex flex-col gap-4">
                {next.map((n, i) => (
                  <li key={n} className="flex gap-3 leading-relaxed text-brand-silver/85">
                    <span className="font-heading text-lg font-extrabold leading-relaxed text-brand-blue-light">{i + 1}</span>{n}
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-2xl border border-navy-900/12 p-6">
              <h2 className="font-heading text-lg font-bold text-navy-900">Rather talk it through?</h2>
              <div className="mt-4 flex flex-col gap-2.5">
                <a href={business.phoneHref} className="btn btn-sm btn-ghost-light"><Icon name="phone" className="h-4 w-4" />Call {business.phone}</a>
                <a href={business.smsHref} className="btn btn-sm btn-ghost-light"><Icon name="message" className="h-4 w-4" />Text us photos</a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
