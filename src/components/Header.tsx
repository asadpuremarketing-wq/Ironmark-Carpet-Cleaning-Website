"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { business } from "@/lib/site";
import Icon from "./Icon";
import { HeaderLogo } from "./Logo";

type Item = { href: string; label: string };
/** `cityMenu` is true when the service has a page for every city. */
type ServiceItem = Item & { slug: string; cityMenu: boolean };
type Region = { name: string; areas: Item[] };
type Props = { services: ServiceItem[]; regions: Region[] };

const linkClass = "whitespace-nowrap rounded px-1 py-2 text-sm font-semibold transition hover:text-white";

export default function Header({ services, regions }: Props) {
  const pathname = usePathname();
  const [mobile, setMobile] = useState(false);
  const [openPath, setOpenPath] = useState(pathname);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close the mobile menu whenever the route changes.
  if (openPath !== pathname) {
    setOpenPath(pathname);
    setMobile(false);
  }

  useEffect(() => {
    if (!mobile) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobile(false);
        toggleRef.current?.focus();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobile]);

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
  const top = (href: string, label: string) => (
    <Link href={href} aria-current={pathname === href ? "page" : undefined} className={`${linkClass} ${active(href) ? "text-white" : "text-brand-silver"}`}>
      {label}
    </Link>
  );

  return (
    // backdrop-filter would trap the fixed-height mobile panel, so the bar is simply opaque.
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-950">
      <div className="mx-auto flex h-[4.5rem] max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-6 md:h-20">
        <Link href="/" className="shrink-0 rounded-xl">
          <HeaderLogo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-3 xl:flex">
          {top("/", "Home")}
          {top("/about", "About")}
          <Dropdown key={`s${pathname}`} href="/services" label="Services" active={active("/services")}>
            <ServicesMenu services={services} regions={regions} />
          </Dropdown>
          {top("/pricing", "Pricing")}
          <Dropdown key={`a${pathname}`} href="/service-areas" label="Service Areas" active={active("/service-areas")}>
            <div className="w-[46rem] p-6">
              <div className="grid grid-cols-4 gap-5">
                {regions.map((r) => (
                  <div key={r.name}>
                    <p className="px-2 pb-2 text-sm font-bold text-white">{r.name}</p>
                    {r.areas.map((a) => (
                      <Link key={a.href} href={a.href} prefetch={false} className="block rounded-md px-2 py-1.5 text-sm text-brand-silver hover:bg-navy-700 hover:text-white">
                        {a.label}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
              <Link href="/service-areas" className="mt-4 inline-flex items-center gap-1.5 px-2 text-sm font-semibold text-brand-blue-light hover:underline">
                View all service areas <Icon name="arrow" className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Dropdown>
          {top("/our-work", "Our Work")}
          {top("/blog", "Blog")}
          {top("/contact", "Contact")}
        </nav>

        <div className="flex items-center gap-3">
          <a href={business.phoneHref} className="hidden items-center gap-2 whitespace-nowrap rounded text-sm font-bold text-white hover:text-brand-blue-lighter md:flex">
            <Icon name="phone" className="h-[1.1rem] w-[1.1rem] text-brand-blue-light" />
            {business.phone}
          </a>
          <Link href="/book-online" prefetch={false} className="btn btn-sm btn-outline hidden whitespace-nowrap md:inline-flex">Book Online</Link>
          <Link href="/free-estimate" prefetch={false} className="btn btn-sm btn-primary hidden whitespace-nowrap sm:inline-flex">Free Estimate</Link>
          <button
            ref={toggleRef}
            type="button"
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            aria-controls="mobile-menu"
            onClick={() => setMobile((v) => !v)}
            className="-mr-2 flex h-12 w-12 flex-col items-center justify-center gap-1.5 rounded-lg xl:hidden"
          >
            <span className={`h-0.5 w-6 bg-white transition ${mobile ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-6 bg-white transition ${mobile ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-6 bg-white transition ${mobile ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      {mobile && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-t border-white/10 bg-navy-950 md:h-[calc(100dvh-5rem)] xl:hidden"
        >
          <div className="mx-auto flex max-w-2xl flex-col px-5 pb-12 pt-3">
            <MobileLink href="/" label="Home" />
            <MobileLink href="/about" label="About" />
            <MobileGroup label="Services">
              <MobileSub href="/services" label="All services" />
              {services.map((s) =>
                s.cityMenu ? <MobileService key={s.href} service={s} regions={regions} /> : <MobileSub key={s.href} href={s.href} label={s.label} />
              )}
            </MobileGroup>
            <MobileLink href="/pricing" label="Pricing" />
            <MobileGroup label="Service Areas">
              <MobileSub href="/service-areas" label="All service areas" />
              {regions.map((r) => (
                <div key={r.name} className="pt-3">
                  <p className="px-4 pb-1 text-sm font-bold text-white">{r.name}</p>
                  <div className="grid grid-cols-2">
                    {r.areas.map((a) => (
                      <MobileSub key={a.href} {...a} />
                    ))}
                  </div>
                </div>
              ))}
            </MobileGroup>
            <MobileLink href="/our-work" label="Our Work" />
            <MobileLink href="/blog" label="Blog" />
            <MobileLink href="/contact" label="Contact" />
            <a href={business.phoneHref} className="mt-6 flex min-h-12 items-center justify-center gap-2 font-bold text-white">
              <Icon name="phone" className="h-5 w-5 text-brand-blue-light" />
              Call {business.phone}
            </a>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <Link href="/free-estimate" className="btn btn-primary">Free Estimate</Link>
              <Link href="/book-online" className="btn btn-outline">Book Online</Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

function Dropdown({ href, label, active, children }: { href: string; label: string; active: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          ref.current?.querySelector("button")?.focus();
        }
      }}
    >
      <span className="flex items-center">
        <Link href={href} className={`${linkClass} ${active ? "text-white" : "text-brand-silver"}`}>{label}</Link>
        <button
          type="button"
          aria-expanded={open}
          aria-label={`${label} menu`}
          onClick={() => setOpen((v) => !v)}
          className="flex h-8 w-6 items-center justify-center rounded text-brand-silver hover:text-white"
        >
          <Icon name="chevron" className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} strokeWidth={2.4} />
        </button>
      </span>
      <div className={`absolute left-1/2 top-full -translate-x-1/2 pt-4 transition duration-150 ${open ? "visible opacity-100" : "invisible opacity-0"}`}>
        <div className="overflow-hidden rounded-xl border border-white/12 bg-navy-900 shadow-2xl shadow-black/60">{children}</div>
      </div>
    </div>
  );
}

/** Services on the left, the highlighted service's city pages on the right. */
function ServicesMenu({ services, regions }: Props) {
  const [current, setCurrent] = useState(services[0].slug);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const cancel = () => clearTimeout(timer.current);
  // A short delay lets the pointer cut across other rows on its way to the cities.
  const highlight = (slug: string) => {
    cancel();
    timer.current = setTimeout(() => setCurrent(slug), 120);
  };
  useEffect(() => cancel, []);

  return (
    <div className="relative min-h-[29rem] w-[43rem]">
      <ul className="w-[18.5rem] py-2" onMouseLeave={cancel}>
        {services.map((s) => {
          const on = s.slug === current;
          return (
            <li key={s.slug}>
              <div className={`flex items-center ${on ? "bg-navy-700" : ""}`} onMouseEnter={() => highlight(s.slug)}>
                <Link href={s.href} prefetch={false} className={`flex-1 py-3 pl-5 text-sm font-medium hover:text-white ${on ? "text-white" : "text-brand-silver"}`}>{s.label}</Link>
                {s.cityMenu && (
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-label={`${s.label} by city`}
                    onClick={() => {
                      cancel();
                      setCurrent(s.slug);
                    }}
                    className="mr-2 flex h-9 w-9 items-center justify-center rounded text-brand-silver hover:text-white"
                  >
                    <Icon name="chevron" className="h-3.5 w-3.5 -rotate-90" strokeWidth={2.4} />
                  </button>
                )}
              </div>
              {on && s.cityMenu && (
                <div onMouseEnter={cancel} className="absolute inset-y-0 left-[18.5rem] right-0 border-l border-white/12 bg-navy-950/50 p-5">
                  <p className="px-2 text-sm font-semibold text-brand-blue-light">{s.label} in</p>
                  <div className="mt-3 columns-2 gap-4">
                    {regions.map((r) => (
                      <div key={r.name} className="mb-4 break-inside-avoid">
                        <p className="px-2 pb-1 text-sm font-bold text-white">{r.name}</p>
                        {r.areas.map((a) => (
                          <Link key={a.href} href={`${a.href}/${s.slug}`} prefetch={false} className="block rounded-md px-2 py-1 text-sm text-brand-silver hover:bg-navy-700 hover:text-white">
                            {a.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </li>
          );
        })}
        <li>
          <Link href="/services" prefetch={false} className="block px-5 py-3 text-sm font-semibold text-brand-blue-light hover:text-white">All services</Link>
        </li>
      </ul>
    </div>
  );
}

function MobileService({ service: s, regions }: { service: ServiceItem; regions: Region[] }) {
  return (
    <details className="group/city">
      <summary className="flex list-none items-center justify-between rounded-lg px-4 py-3 text-[0.9375rem] text-brand-silver group-open/city:bg-navy-800 group-open/city:text-white [&::-webkit-details-marker]:hidden">
        {s.label}
        <Icon name="chevron" className="h-3.5 w-3.5 shrink-0 transition-transform group-open/city:rotate-180" strokeWidth={2.2} />
      </summary>
      <div className="mb-3 ml-4 border-l border-white/12 pl-1 pt-1">
        <Link href={s.href} prefetch={false} className="block px-4 py-3 text-[0.9375rem] font-semibold text-brand-blue-light">About this service</Link>
        {regions.map((r) => (
          <div key={r.name} className="pt-2">
            <p className="px-4 pb-1 text-sm font-bold text-white">{r.name}</p>
            <div className="grid grid-cols-2">
              {r.areas.map((a) => (
                <MobileSub key={a.href} href={`${a.href}/${s.slug}`} label={a.label} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </details>
  );
}

function MobileLink({ href, label }: Item) {
  return <Link href={href} className="border-b border-white/8 px-2 py-4 text-base font-semibold text-white">{label}</Link>;
}

function MobileSub({ href, label }: Item) {
  return <Link href={href} prefetch={false} className="block rounded-lg px-4 py-3 text-[0.9375rem] text-brand-silver hover:bg-navy-800 hover:text-white">{label}</Link>;
}

function MobileGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className="group border-b border-white/8">
      <summary className="flex list-none items-center justify-between px-2 py-4 text-base font-semibold text-white [&::-webkit-details-marker]:hidden">
        {label}
        <Icon name="chevron" className="h-4 w-4 transition-transform group-open:rotate-180" strokeWidth={2.2} />
      </summary>
      <div className="pb-4">{children}</div>
    </details>
  );
}
