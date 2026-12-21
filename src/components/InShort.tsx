import type { ReactNode } from "react";
import { business } from "@/lib/site";

/**
 * Plain summary near the top of a page: who does what, where, and how to ask for a quote.
 * Readers can skim it, and search engines and AI assistants can quote it on its own.
 */
export default function InShort({ children }: { children: ReactNode }) {
  return (
    <div className="border-l-4 border-brand-blue bg-off-white px-6 py-5">
      <h2 className="font-heading text-lg font-bold text-navy-900">In short</h2>
      <p className="mt-2 text-[1.0625rem] leading-relaxed text-navy-900/80">
        {children} Quotes are free. Call or text{" "}
        <a href={business.phoneHref} className="whitespace-nowrap font-semibold text-brand-blue-dark underline underline-offset-4">{business.phone}</a>.
      </p>
    </div>
  );
}
