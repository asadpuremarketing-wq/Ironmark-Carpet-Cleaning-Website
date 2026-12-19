"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { analyticsConfig as cfg, analyticsEnabled, CONSENT_EVENT, readConsent, trackEvent, writeConsent, type Consent } from "@/lib/analytics";
import { captureAttribution } from "@/lib/attribution";

const subscribe = (cb: () => void) => {
  window.addEventListener(CONSENT_EVENT, cb);
  return () => window.removeEventListener(CONSENT_EVENT, cb);
};
const useConsent = () => useSyncExternalStore<Consent | "server">(subscribe, readConsent, () => "server");

/** Click tracking, consent banner and tag loading. Renders nothing until an ID is configured. */
export default function Analytics() {
  const consent = useConsent();
  const pathname = usePathname();
  const lastPath = useRef(pathname);

  useEffect(() => {
    captureAttribution();
    if (!analyticsEnabled) return;
    const onClick = (e: MouseEvent) => {
      const href = (e.target as Element | null)?.closest?.("a")?.getAttribute("href") ?? "";
      const page = window.location.pathname;
      if (href.startsWith("tel:")) trackEvent("phone_click", { page });
      else if (href.startsWith("sms:")) trackEvent("sms_click", { page });
      else if (href.startsWith("mailto:")) trackEvent("email_click", { page });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  // GA4 records client-side navigations itself (enhanced measurement); the pixel does not.
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    if (consent === "granted" && !cfg.gtmId) window.fbq?.("track", "PageView");
  }, [pathname, consent]);

  if (!analyticsEnabled || consent === "server" || consent === "denied") return null;

  if (consent === null) {
    return (
      <section
        aria-label="Cookie choices"
        className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 rounded-2xl border border-white/15 bg-navy-900 p-5 text-brand-silver shadow-2xl shadow-black/50 md:inset-x-auto md:bottom-6 md:left-6 md:max-w-md"
      >
        <p className="text-sm leading-relaxed">
          With your permission, we use cookies to measure visits and see which ads lead to bookings. The site works the same either way.{" "}
          <Link href="/privacy-policy#cookies" className="underline underline-offset-2 hover:text-white">Learn more</Link>
        </p>
        <div className="mt-4 flex gap-3">
          <button type="button" onClick={() => writeConsent("granted")} className="btn btn-sm btn-ghost-dark flex-1">Accept</button>
          <button type="button" onClick={() => writeConsent("denied")} className="btn btn-sm btn-ghost-dark flex-1">Decline</button>
        </div>
      </section>
    );
  }

  const gtagId = cfg.ga4Id || cfg.adsId;
  const gtagConfigs = [cfg.ga4Id, cfg.adsId].filter(Boolean).map((id) => `gtag('config',${JSON.stringify(id)});`).join("");

  if (cfg.gtmId) {
    return (
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(cfg.gtmId)});`}
      </Script>
    );
  }

  return (
    <>
      {gtagId && (
        <>
          <Script id="gtag-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};gtag('js',new Date());${gtagConfigs}`}
          </Script>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gtagId)}`} strategy="afterInteractive" />
        </>
      )}
      {cfg.metaPixelId && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',${JSON.stringify(cfg.metaPixelId)});fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      className="hover:text-white hover:underline"
      onClick={() => {
        const reload = readConsent() === "granted";
        writeConsent(null);
        if (reload) window.location.reload(); // unload tags that are already running
      }}
    >
      Cookie Settings
    </button>
  );
}
