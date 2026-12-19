import Image from "next/image";
import Link from "next/link";
import { areasByRegion } from "@/content/areas";
import { equipmentPhotos } from "@/content/equipment";
import { activePromotions, formatPrice, packages } from "@/content/pricing";
import { projects } from "@/content/projects";
import { reviews } from "@/content/reviews";
import { todayInToronto } from "@/lib/booking";
import { business } from "@/lib/site";
import { PriceCard, ProjectCard } from "./cards";
import Icon from "./Icon";
import { CheckList, SectionHeading, TextLink } from "./ui";

/** Hidden until genuine reviews are added to content/reviews.ts. */
export function Reviews() {
  if (!reviews.length) return null;
  return (
    <section className="section-y bg-off-white">
      <div className="container-max">
        <SectionHeading
          title="What Our Customers Say"
          action={business.googleBusinessProfileUrl ? <TextLink href={business.googleBusinessProfileUrl}>Read our reviews on Google</TextLink> : undefined}
        />
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <li key={`${r.name}${r.date}`} className="card-light flex flex-col p-6">
              <p role="img" aria-label={`${r.rating} out of 5 stars`} className="text-lg tracking-widest text-brand-blue">{"★".repeat(r.rating)}<span className="text-brand-silver">{"★".repeat(5 - r.rating)}</span></p>
              <blockquote className="mt-3 flex-1 leading-relaxed text-navy-900/80">{r.text}</blockquote>
              <p className="mt-5 font-bold text-navy-900">{r.name}</p>
              <p className="text-sm text-navy-900/65">{[r.city, `${r.source} review`].filter(Boolean).join(", ")}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Promotions() {
  const active = activePromotions(todayInToronto());
  if (!active.length) return null;
  return (
    <div className="mb-10 grid gap-5 md:grid-cols-2">
      {active.map((p) => (
        <div key={p.id} className="rounded-2xl bg-navy-900 p-7 text-white">
          <h3 className="font-heading text-xl font-bold">{p.title}</h3>
          <p className="mt-2 leading-relaxed text-brand-silver/85">{p.description}</p>
          <p className="mt-3 text-sm text-brand-silver/75">{p.terms} Ends {new Intl.DateTimeFormat("en-CA", { dateStyle: "long", timeZone: "UTC" }).format(new Date(p.endsOn))}.</p>
          <Link href={`/book-online${p.packageIds[0] ? `?package=${p.packageIds[0]}` : ""}`} className="btn btn-sm btn-primary mt-5">Book This Offer</Link>
        </div>
      ))}
    </div>
  );
}

const anyPrice = packages.some((p) => formatPrice(p));

export function PricingSection({ heading = true }: { heading?: boolean }) {
  return (
    <section className="section-y bg-white">
      <div className="container-max">
        {heading && (
          <SectionHeading
            eyebrow="Pricing"
            title={anyPrice ? "Packages and Current Offers" : "Quoted to Your Home, Not a Template"}
            text="Pick what you need and get one clear quote. Combine carpets, stairs and furniture to have everything done in a single visit."
            action={<TextLink href="/pricing">How our pricing works</TextLink>}
          />
        )}
        <Promotions />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:[&>:last-child]:col-span-2">
          {packages.map((p) => <PriceCard key={p.id} pkg={p} />)}
        </div>
      </div>
    </section>
  );
}

/** Hidden until real project photos are added to content/projects.ts. */
export function BeforeAfter({ service, area, title = "Before and After" }: { service?: string; area?: string; title?: string }) {
  const list = projects.filter((p) => (!service || p.service === service) && (!area || p.area === area)).slice(0, 4);
  if (!list.length) return null;
  return (
    <section className="section-y bg-navy-900">
      <div className="container-max">
        <SectionHeading dark eyebrow="Our work" title={title} text="Real Ironmark jobs, photographed in customers' homes with their permission." action={<TextLink dark href="/our-work">See all projects</TextLink>} />
        <div className="grid gap-6 lg:grid-cols-2">{list.map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
      </div>
    </section>
  );
}

const steps = [
  { title: "Request a quote", text: "Tell us what needs cleaning, your postal code and anything you are worried about. Photos help." },
  { title: "Schedule your appointment", text: "Choose a preferred date. We confirm the time, the scope and the quote before it is final." },
  { title: "Assessment and cleaning", text: "We inspect the fibre and problem areas with you, then clean using an approach suited to the material." },
  { title: "Final inspection and aftercare", text: "We walk through the result together and explain drying, airflow and when to put things back." },
];

/** Numbered because the order matters: these happen one after another. */
export function StepList({ items, dark = false }: { items: { title: string; text: string }[]; dark?: boolean }) {
  return (
    <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((s, i) => (
        <li key={s.title} className={`border-t-2 pt-5 ${dark ? "border-brand-blue-light/50" : "border-brand-blue"}`}>
          <span className={`font-heading text-3xl font-extrabold ${dark ? "text-brand-blue-light" : "text-brand-blue-dark"}`}>{i + 1}</span>
          <h3 className={`mt-2 font-heading text-lg font-bold ${dark ? "text-white" : "text-navy-900"}`}>{s.title}</h3>
          <p className={`mt-2 leading-relaxed ${dark ? "text-brand-silver/80" : "text-navy-900/75"}`}>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function Process() {
  return (
    <section className="section-y bg-off-white">
      <div className="container-max">
        <SectionHeading title="How It Works" text="From first message to final walk-through, you always know what happens next." />
        <StepList items={steps} />
      </div>
    </section>
  );
}

const standard = [
  { icon: "tool", title: "Professional equipment", text: "We bring professional cleaning equipment and supplies to your door, so there is nothing for you to rent, lift or return." },
  { icon: "quote", title: "Transparent quotes", text: "You see the scope and the quote before work begins. If something changes on site, we talk about it first." },
  { icon: "calendar", title: "Convenient scheduling", text: "Request a date online at any hour, or call or text. We confirm a time that works for both of us." },
  { icon: "eye", title: "Attention to detail", text: "Edges, stair noses, seams and the spot under the armrest. The small areas are where a careful job shows." },
  { icon: "home", title: "Locally operated", text: "We are based in Hamilton and know the housing here, from lower-city staircases to new-build townhomes." },
  { icon: "user", title: "Customer-focused", text: "We tell you what is likely to improve and what is not, even when the honest answer means a smaller job." },
];

export function Standard() {
  return (
    <section className="section-y bg-white">
      <div className="container-max grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="h2 text-navy-900">The Ironmark Standard</h2>
          <p className="mt-4 text-lg leading-relaxed text-navy-900/70">
            Ironmark Carpet Cleaning is a separate, specialized business and the sister brand of{" "}
            <a href={business.sisterBrand.url} className="font-semibold text-brand-blue-dark underline underline-offset-4">{business.sisterBrand.name}</a>. The same name means the same expectations.
          </p>
          <div className="relative mt-8 hidden aspect-3/2 overflow-hidden rounded-2xl lg:block">
            <Image src="/images/clean-living-room.jpg" alt="Bright living room with clean light grey carpet" fill sizes="500px" className="object-cover" />
          </div>
        </div>
        <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
          {standard.map((s) => (
            <li key={s.title}>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-brand-blue-lighter"><Icon name={s.icon} className="h-[1.4rem] w-[1.4rem]" strokeWidth={1.6} /></span>
              <h3 className="mt-4 font-heading text-lg font-bold text-navy-900">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-navy-900/75">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Text-only until genuine equipment photos are added to content/equipment.ts. */
export function Equipment() {
  return (
    <section className="section-y bg-navy-900">
      <div className="container-max">
        <div className={equipmentPhotos.length ? "" : "grid gap-10 lg:grid-cols-2 lg:gap-16"}>
          <SectionHeading dark title="Professional Equipment, Brought to You" text="We are a mobile service. The equipment comes to your home, does its work, and leaves with us." />
          {!equipmentPhotos.length && (
            <CheckList
              dark
              className="self-center text-lg"
              items={[
                "Equipment and supplies arrive with us for every appointment",
                "Different tools for open rooms, narrow stairs and delicate furniture",
                "Products and moisture matched to the fibre, tested where needed",
                "Work areas discussed with you before anything is set up",
              ]}
            />
          )}
        </div>
        {equipmentPhotos.length > 0 && (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {equipmentPhotos.map((p) => (
              <li key={p.src}>
                <div className="relative aspect-4/3 overflow-hidden rounded-2xl"><Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 400px, 100vw" className="object-cover" /></div>
                <p className="mt-3 text-brand-silver">{p.caption}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export function AreaDirectory({ headingLevel: H = "h3" }: { headingLevel?: "h2" | "h3" }) {
  return (
    <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {areasByRegion.map((r) => (
        <div key={r.id}>
          <H className="border-b border-navy-900/12 pb-3 font-heading text-lg font-bold text-navy-900">{r.name}</H>
          <ul className="mt-2">
            {r.areas.map((a) => (
              <li key={a.slug}>
                <Link href={`/service-areas/${a.slug}`} prefetch={false} className="group flex min-h-11 items-center justify-between gap-2 font-semibold text-navy-900/80 hover:text-brand-blue-dark">
                  <span className="flex items-center gap-2"><Icon name="pin" className="h-4 w-4 text-brand-blue" />{a.name}</span>
                  <Icon name="arrow" className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" strokeWidth={2.4} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
