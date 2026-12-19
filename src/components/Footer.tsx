import Link from "next/link";
import type { ReactNode } from "react";
import { areas } from "@/content/areas";
import { services } from "@/content/services";
import { analyticsEnabled } from "@/lib/analytics";
import { business } from "@/lib/site";
import { CookieSettingsButton } from "./Analytics";
import { FooterLogo } from "./Logo";

const footerAreas = ["hamilton", "stoney-creek", "burlington", "ancaster", "dundas", "grimsby", "oakville", "mississauga", "st-catharines", "brantford"];

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-4 font-heading text-base font-bold text-white">{title}</h2>
      <ul className="flex flex-col gap-1 text-[0.9375rem]">{children}</ul>
    </div>
  );
}

function Item({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <Link href={href} prefetch={false} className="inline-block py-1 transition hover:text-white hover:underline">{children}</Link>
    </li>
  );
}

const social = "flex h-11 w-11 items-center justify-center rounded-full bg-white/8 transition hover:bg-brand-blue-dark hover:text-white";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950 text-brand-silver">
      <div className="container-max grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.2fr_0.8fr_1.3fr]">
        <div>
          <FooterLogo />
          <p className="mt-5 max-w-xs text-[0.9375rem] leading-relaxed text-brand-silver/80">
            Mobile carpet and upholstery cleaning for homes in Hamilton and surrounding areas. Sister brand of{" "}
            <a href={business.sisterBrand.url} className="underline underline-offset-4 hover:text-white">{business.sisterBrand.name}</a>.
          </p>
          <div className="mt-5 flex gap-3">
            <a href={business.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Facebook (opens in a new tab)" className={social}>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M14 9h2.5V6H14c-2.2 0-4 1.8-4 4v2H8v3h2v6h3v-6h2.5l.5-3h-3v-2c0-.55.45-1 1-1z" />
              </svg>
            </a>
            <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram (opens in a new tab)" className={social}>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" />
              </svg>
            </a>
          </div>
        </div>

        <Column title="Services">
          {services.map((s) => (
            <Item key={s.slug} href={`/services/${s.slug}`}>{s.name}</Item>
          ))}
          <Item href="/pricing">Pricing &amp; Packages</Item>
        </Column>

        <Column title="Service Areas">
          {footerAreas.map((slug) => (
            <Item key={slug} href={`/service-areas/${slug}`}>{areas.find((a) => a.slug === slug)?.name}</Item>
          ))}
          <Item href="/service-areas">All service areas</Item>
        </Column>

        <Column title="Contact">
          <li><a href={business.phoneHref} className="inline-block py-1 font-bold text-white hover:underline">{business.phoneIntl}</a></li>
          <li><a href={`mailto:${business.email}`} className="inline-block py-1 [overflow-wrap:anywhere] hover:text-white hover:underline">{business.email}</a></li>
          <li>
            <address className="py-1 not-italic leading-relaxed">
              {business.address.street}
              <br />
              {business.address.locality}, {business.address.region} {business.address.postalCode}
            </address>
          </li>
          <li className="mt-4 flex flex-col items-start gap-3">
            <Link href="/free-estimate" prefetch={false} className="btn btn-sm btn-primary">Free Estimate</Link>
            <Link href="/book-online" prefetch={false} className="btn btn-sm btn-outline">Book Online</Link>
          </li>
        </Column>
      </div>

      <div className="border-t border-white/10">
        <div className="container-max flex flex-col gap-4 py-7 text-sm text-brand-silver/75 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xl">
            <p>&copy; {new Date().getFullYear()} {business.name}. All rights reserved.</p>
            <p className="mt-1">Photos on this site are illustrative unless they are identified as an Ironmark project.</p>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/about" className="hover:text-white hover:underline">About</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-white hover:underline">Privacy Policy</Link></li>
            <li><Link href="/terms-of-service" className="hover:text-white hover:underline">Terms of Service</Link></li>
            {analyticsEnabled && <li><CookieSettingsButton /></li>}
          </ul>
        </div>
      </div>
    </footer>
  );
}
