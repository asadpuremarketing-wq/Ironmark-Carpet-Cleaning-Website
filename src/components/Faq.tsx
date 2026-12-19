import type { Faq as FaqItem } from "@/content/services";
import Icon from "./Icon";

/** Native <details>: keyboard accessible, works without JavaScript, fully indexable. */
export default function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((f, i) => (
        <details key={f.q} open={i === 0} className="group rounded-2xl border border-navy-900/12 bg-white transition-colors open:border-brand-blue/40">
          <summary className="flex list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 [&::-webkit-details-marker]:hidden sm:px-6 sm:py-5">
            <h3 className="text-base font-bold text-navy-900 sm:text-[1.0625rem]">{f.q}</h3>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-900/5 text-brand-blue-dark transition group-open:rotate-180 group-open:bg-brand-blue-dark group-open:text-white">
              <Icon name="chevron" className="h-4 w-4" strokeWidth={2.2} />
            </span>
          </summary>
          <p className="max-w-[68ch] px-5 pb-5 leading-relaxed text-navy-900/75 sm:px-6">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
