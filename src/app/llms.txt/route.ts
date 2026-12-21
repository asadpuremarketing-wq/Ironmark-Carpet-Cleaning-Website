import { areas, areasByRegion } from "@/content/areas";
import { posts } from "@/content/blog";
import { generalFaqs } from "@/content/faqs";
import { localPages } from "@/content/local";
import { services } from "@/content/services";
import { MINIMUM_VISIT, money, packages, priceCategories, pricingConditions } from "@/content/pricing";
import { absoluteUrl, business } from "@/lib/site";

export const dynamic = "force-static";

/** Plain-text summary for AI assistants, generated from the same content as the site. */
export function GET() {
  const text = `# ${business.name}

> ${business.tagline}. A mobile, service-area business based in Hamilton, Ontario, Canada. Sister brand of ${business.sisterBrand.name}, operated as a separate, specialized business.

- Phone and text: ${business.phoneIntl}
- Email: ${business.email}
- Address: ${business.address.full} (cleaning is done at the customer's home)
- Free quotes: ${absoluteUrl("/free-estimate")}
- Online booking requests: ${absoluteUrl("/book-online")} (appointments are confirmed by the business afterwards)
- Customers: homeowners, tenants, landlords and property managers

## Services
${services.map((s) => `- [${s.name}](${absoluteUrl(`/services/${s.slug}`)}): ${s.summary}`).join("\n")}

## Prices (CAD, before HST)
Full list and calculator: ${absoluteUrl("/pricing")}. Minimum booking: ${money(MINIMUM_VISIT)}.

${priceCategories.map((c) => `### ${c.title}\n${c.rows.map((r) => `- ${r.label}: ${c.columns ? r.prices.map((p, i) => `${c.columns![i].toLowerCase()} ${money(p)}`).join(", ") : money(r.prices[0])}${r.unit ? ` ${r.unit}` : ""}`).join("\n")}${c.notes.length ? `\n${c.notes.join(" ")}` : ""}`).join("\n\n")}

### Cleaning packages
${packages.map((p) => `- ${p.name}: ${money(p.price)} (${p.includes})`).join("\n")}

### Commercial carpet cleaning
Custom quote.

### Conditions
${pricingConditions.map((c) => `- ${c}`).join("\n")}

## Service areas
${areasByRegion.map((r) => `- ${r.name}: ${r.areas.map((a) => a.name).join(", ")}`).join("\n")}

## Services by community
${areas.map((a) => `- [${a.name}](${absoluteUrl(`/service-areas/${a.slug}`)}): ${localPages.filter((p) => p.area === a).map((p) => `[${p.name}](${absoluteUrl(p.path)})`).join(", ")}`).join("\n")}

## Common questions
${generalFaqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Guides
${posts.map((p) => `- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}): ${p.description}`).join("\n")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
