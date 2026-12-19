import type { ReactNode } from "react";
import Icon from "./Icon";
import { trustItems } from "@/lib/site";

type Props = {
  breadcrumbs?: ReactNode;
  location?: string;
  title: string;
  text: string;
  children?: ReactNode;
  /** Right-hand column, normally the quote card. */
  aside?: ReactNode;
  trust?: boolean;
  compact?: boolean;
};

export default function Hero({ breadcrumbs, location, title, text, children, aside, trust = true, compact = false }: Props) {
  return (
    <section className="relative overflow-hidden bg-navy-950">
      <div className="hero-glow absolute inset-0" aria-hidden="true" />
      <div className="hero-grid absolute inset-0" aria-hidden="true" />
      <div
        className={`container-max relative ${compact ? "py-12 md:py-16" : "py-12 sm:py-16 lg:py-24"} ${
          aside ? "grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14" : ""
        }`}
      >
        <div className={aside ? "lg:pt-4" : "max-w-3xl"}>
          {breadcrumbs}
          {location && (
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-1.5 text-sm font-semibold text-brand-blue-lighter">
              <Icon name="pin" className="h-4 w-4" />
              {location}
            </p>
          )}
          <h1 className="h1 text-metallic">{title}</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-brand-silver/85 sm:text-lg">{text}</p>
          {children && <div className="mt-8">{children}</div>}
          {trust && (
            <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3">
              {trustItems.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm font-semibold text-brand-silver">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-brand-blue-light text-brand-blue-light">
                    <Icon name="check" className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
        {aside}
      </div>
      <div className="relative h-[3px] w-full bg-linear-to-r from-brand-blue-dark via-brand-blue-light to-brand-blue-dark" />
    </section>
  );
}
