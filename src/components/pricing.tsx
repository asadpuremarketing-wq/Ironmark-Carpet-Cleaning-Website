import Link from "next/link";
import { MINIMUM_VISIT, money, type Package, type PriceCategory } from "@/content/pricing";
import Icon from "./Icon";

/** One price category as a table. Headings and notes come from content/pricing.ts. */
export function PriceTable({ category, heading: H = "h3", limit }: { category: PriceCategory; heading?: "h2" | "h3"; limit?: number }) {
  const cols = category.columns ?? ["Price"];
  const shown = limit ? category.rows.slice(0, limit) : category.rows;
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-navy-900/12 bg-white">
      <H className="bg-navy-900 px-5 py-4 font-heading text-lg font-bold text-white">{category.title}</H>
      <table className="w-full text-left text-[0.9375rem]">
        <thead className="sr-only sm:not-sr-only">
          <tr className="border-b border-navy-900/10 text-sm text-navy-900/65">
            <th scope="col" className="px-5 py-2.5 font-semibold">Service</th>
            {cols.map((c) => <th key={c} scope="col" className="px-5 py-2.5 text-right font-semibold">{c}</th>)}
          </tr>
        </thead>
        <tbody className="divide-y divide-navy-900/8">
          {shown.map((r) => (
            <tr key={r.label}>
              <th scope="row" className="px-5 py-3 font-medium text-navy-900">{r.label}</th>
              {r.prices.map((p, i) => (
                <td key={i} className="whitespace-nowrap px-5 py-3 text-right align-top">
                  <span className="font-heading font-extrabold text-brand-blue-dark">{money(p)}</span>
                  {r.unit && <span className="block text-xs text-navy-900/60">{r.unit}</span>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {(category.notes.length > 0 || (limit && limit < category.rows.length)) && (
        <div className="mt-auto border-t border-navy-900/10 bg-off-white px-5 py-3.5 text-sm leading-relaxed text-navy-900/70">
          {category.notes.map((n) => <p key={n}>{n}</p>)}
          {limit && limit < category.rows.length && (
            <Link href={`/pricing#${category.id}`} className="font-semibold text-brand-blue-dark underline underline-offset-4">See all {category.title.toLowerCase()} prices</Link>
          )}
        </div>
      )}
    </div>
  );
}

export function PackageCard({ pkg, featured = false }: { pkg: Package; featured?: boolean }) {
  return (
    <div className={`flex flex-col rounded-2xl border p-6 ${featured ? "border-brand-blue/50 bg-brand-blue/6" : "border-navy-900/12 bg-white"}`}>
      <h3 className="font-heading text-lg font-bold text-navy-900">{pkg.name}</h3>
      <p className="mt-1 text-[0.9375rem] text-navy-900/75">{pkg.includes}</p>
      <p className="mt-4 font-heading text-3xl font-extrabold text-brand-blue-dark">{money(pkg.price)}</p>
      <Link
        href={`/book-online?items=pkg-${pkg.id}:1`}
        prefetch={false}
        aria-label={`Book the ${pkg.name} package`}
        className={`btn btn-sm mt-6 self-start ${featured ? "btn-primary" : "btn-ghost-light"}`}
      >
        Book This Package
      </Link>
    </div>
  );
}

export function MinimumNotice({ className = "" }: { className?: string }) {
  return (
    <p className={`flex items-start gap-3 rounded-xl border border-brand-blue/30 bg-brand-blue/8 px-5 py-4 text-[0.9375rem] leading-relaxed text-navy-900 ${className}`}>
      <Icon name="info" className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue-dark" />
      <span>
        <strong>{money(MINIMUM_VISIT)} minimum booking.</strong> Combine services to reach it. Prices are in CAD, before HST, for standard sizes and ordinary soiling.
      </span>
    </p>
  );
}
