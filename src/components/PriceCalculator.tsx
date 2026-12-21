"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import {
  decodeSelection,
  encodeSelection,
  estimate,
  MAX_QTY,
  MINIMUM_VISIT,
  money,
  packages,
  packageSuggestion,
  priceCategories,
  roomsPrice,
  type CalcItem,
  type Selection,
} from "@/content/pricing";
import Icon from "./Icon";

const packageGroup = {
  id: "packages",
  title: "Cleaning Packages",
  items: packages.map((p) => ({ id: `pkg-${p.id}`, name: `${p.name}: ${p.includes}`, price: p.price }) as CalcItem),
};
const groups = [packageGroup, ...priceCategories];

/**
 * Adds up the published prices. It never applies a discount of its own; it only points out
 * when one of the published packages costs less than the same items added up separately.
 */
export default function PriceCalculator() {
  // The page is static, so the empty calculator renders first and a selection in the link fills it in.
  return (
    <Suspense fallback={<Calculator initial={{}} />}>
      <FromLink />
    </Suspense>
  );
}

/** Opened from "Change selection" on the booking page: /pricing?items=rooms:3,... */
function FromLink() {
  const items = useSearchParams().get("items") ?? "";
  return <Calculator key={items} initial={decodeSelection(items)} />;
}

function Calculator({ initial }: { initial: Selection }) {
  const [sel, setSel] = useState<Selection>(initial);

  const est = estimate(sel);
  const tip = packageSuggestion(sel);
  const count = (ids: string[]) => ids.reduce((n, id) => n + (sel[id] ?? 0), 0);

  function change(id: string, by: number) {
    setSel((s) => {
      const qty = Math.max(0, Math.min(MAX_QTY, (s[id] ?? 0) + by));
      const next = { ...s, [id]: qty };
      if (!qty) delete next[id];
      return next;
    });
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_23rem] lg:gap-12">
      <div className="flex flex-col gap-3">
        {groups.map((g) => {
          const selected = count(g.items.map((i) => i.id));
          return (
            <details key={g.id} open={g.id === "packages" || g.id === "carpet"} className="group rounded-2xl border border-navy-900/12 bg-white">
              <summary className="flex min-h-14 items-center justify-between gap-4 px-5 py-3 font-heading text-lg font-bold text-navy-900 marker:content-none [&::-webkit-details-marker]:hidden">
                <span>
                  {g.title}
                  {selected > 0 && <span className="ml-2.5 rounded-full bg-brand-blue-dark px-2.5 py-0.5 align-middle font-sans text-xs font-bold text-white">{selected} selected</span>}
                </span>
                <Icon name="chevron" className="h-5 w-5 shrink-0 text-brand-blue-dark transition group-open:rotate-180" strokeWidth={2.2} />
              </summary>
              <ul className="divide-y divide-navy-900/8 border-t border-navy-900/10">
                {g.items.map((item) => {
                  const qty = sel[item.id] ?? 0;
                  const rooms = item.id === "rooms";
                  return (
                    <li key={item.id} className="flex items-center justify-between gap-4 px-5 py-3">
                      <div className="min-w-0">
                        <p className="font-medium text-navy-900">{item.name}</p>
                        <p className="text-sm text-navy-900/65">
                          {rooms
                            ? qty > 0
                              ? `${qty} ${qty === 1 ? "room" : "rooms"}: ${money(roomsPrice(qty))}`
                              : `1 room ${money(roomsPrice(1))}, 2 rooms ${money(roomsPrice(2))}, 3 rooms ${money(roomsPrice(3))}`
                            : `${money(item.price)}${item.unit ? ` ${item.unit}` : ""}`}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center rounded-full border border-navy-900/20">
                        <button type="button" onClick={() => change(item.id, -1)} disabled={!qty} aria-label={`Remove one: ${item.name}`} className="flex h-11 w-11 items-center justify-center rounded-full text-xl font-bold text-navy-900 hover:bg-navy-900/6 disabled:opacity-30">
                          &minus;
                        </button>
                        <output aria-label={`Quantity: ${item.name}`} className="w-7 text-center font-bold text-navy-900">{qty}</output>
                        <button type="button" onClick={() => change(item.id, 1)} disabled={qty >= MAX_QTY} aria-label={`Add one: ${item.name}`} className="flex h-11 w-11 items-center justify-center rounded-full text-xl font-bold text-brand-blue-dark hover:bg-brand-blue/10 disabled:opacity-30">
                          +
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </details>
          );
        })}
      </div>

      <aside className="self-start rounded-2xl bg-navy-900 p-6 text-white lg:sticky lg:top-28" aria-labelledby="estimate-heading">
        <h3 id="estimate-heading" className="font-heading text-xl font-bold">Your Estimate</h3>
        {est.lines.length === 0 ? (
          <p className="mt-3 leading-relaxed text-brand-silver/80">Add rooms, furniture or a package to see your total.</p>
        ) : (
          <ul className="mt-4 flex flex-col gap-2.5 border-b border-white/15 pb-4 text-[0.9375rem]">
            {est.lines.map((l) => (
              <li key={l.id} className="flex justify-between gap-4">
                <span className="text-brand-silver/90">{l.id === "rooms" ? l.name : `${l.qty} × ${l.name}`}</span>
                <span className="font-semibold">{money(l.amount)}</span>
              </li>
            ))}
          </ul>
        )}

        <div aria-live="polite">
          {est.belowMinimum && (
            <p className="mt-4 rounded-lg bg-white/8 px-4 py-3 text-sm leading-relaxed text-brand-silver">
              Your selection comes to {money(est.subtotal)}. The minimum booking is {money(MINIMUM_VISIT)}, so add another service to make the most of the visit.
            </p>
          )}
          {tip && (
            <div className="mt-4 rounded-lg border border-brand-blue-light/50 bg-brand-blue/15 px-4 py-3 text-sm leading-relaxed">
              <p>
                The <strong>{tip.pkg.name}</strong> package ({tip.pkg.includes}) covers part of this for {money(tip.saving)} less.
              </p>
              <button type="button" onClick={() => setSel(tip.next)} className="mt-2 font-semibold text-brand-blue-lighter underline underline-offset-4">
                Use the package
              </button>
            </div>
          )}
          <p className="mt-5 flex items-end justify-between gap-4">
            <span className="text-brand-silver/85">
              Estimated total
              <span className="block text-xs">before HST</span>
            </span>
            <span className="font-heading text-4xl font-extrabold">{money(est.total)}</span>
          </p>
        </div>

        {est.lines.length > 0 ? (
          <Link
            href={`/book-online?items=${encodeSelection(sel)}`}
            prefetch={false}
            onClick={() => trackEvent("calculator_book", { total: est.total })}
            className="btn btn-primary mt-6 w-full"
          >
            Request This Booking
          </Link>
        ) : (
          <span className="btn btn-primary mt-6 w-full cursor-not-allowed opacity-50" aria-disabled="true">Request This Booking</span>
        )}
        {est.lines.length > 0 && (
          <button type="button" onClick={() => setSel({})} className="mt-3 w-full text-sm font-semibold text-brand-silver underline underline-offset-4 hover:text-white">
            Clear selection
          </button>
        )}
        <p className="mt-5 text-xs leading-relaxed text-brand-silver/70">
          An estimate for standard sizes, suitable fabrics and ordinary soiling. We confirm the price with you before your appointment. Complete stain removal cannot be guaranteed.
        </p>
      </aside>
    </div>
  );
}
