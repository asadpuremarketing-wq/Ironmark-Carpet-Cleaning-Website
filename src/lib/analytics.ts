/**
 * Analytics configuration and event helper. Google Tag Manager is installed once
 * in the root layout <head>, with Consent Mode defaulting to denied: analytics and
 * ad storage are granted only after the visitor selects Accept. The direct GA4,
 * Ads and Meta tags are not used while GTM is set (configure those inside GTM).
 */
export const analyticsConfig = {
  // Public container ID (not a secret). Installed once, in the root layout <head>.
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || "GTM-PRPL9R5W",
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID || "",
  adsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "",
  adsLabels: {
    quote_request: process.env.NEXT_PUBLIC_GOOGLE_ADS_QUOTE_LABEL || "",
    booking_request: process.env.NEXT_PUBLIC_GOOGLE_ADS_BOOKING_LABEL || "",
    phone_click: process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL || "",
  } as Record<string, string>,
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
};

export const analyticsEnabled = Boolean(
  analyticsConfig.gtmId || analyticsConfig.ga4Id || analyticsConfig.adsId || analyticsConfig.metaPixelId
);

export type AnalyticsEvent =
  | "phone_click"
  | "sms_click"
  | "email_click"
  | "form_start"
  | "form_submit_success"
  | "form_submit_error"
  | "quote_request"
  | "booking_request"
  | "service_select"
  | "calculator_book";

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

const META_EVENTS: Partial<Record<AnalyticsEvent, string>> = {
  quote_request: "Lead",
  booking_request: "Schedule",
  phone_click: "Contact",
  sms_click: "Contact",
};

/** Never pass names, emails, phone numbers or addresses as params. */
export function trackEvent(event: AnalyticsEvent, params: Params = {}) {
  if (typeof window === "undefined" || !analyticsEnabled || readConsent() !== "granted") return;

  if (analyticsConfig.gtmId) {
    (window.dataLayer ??= []).push({ event, ...params });
    return; // GTM owns all downstream tags.
  }
  window.gtag?.("event", event, params);
  const label = analyticsConfig.adsLabels[event];
  if (analyticsConfig.adsId && label) {
    window.gtag?.("event", "conversion", { send_to: `${analyticsConfig.adsId}/${label}` });
  }
  const metaEvent = META_EVENTS[event];
  if (metaEvent) window.fbq?.("track", metaEvent, params);
}

const CONSENT_KEY = "ironmark-consent";
export const CONSENT_EVENT = "ironmark-consent-change";
export type Consent = "granted" | "denied" | null;

export function readConsent(): Consent {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function writeConsent(value: Consent) {
  try {
    if (value) localStorage.setItem(CONSENT_KEY, value);
    else localStorage.removeItem(CONSENT_KEY);
  } catch {
    /* storage unavailable: treat as no choice made */
  }
  if (value) window.gtag?.("consent", "update", consentState(value));
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

/** Google Consent Mode v2 signals for a visitor's choice. */
export function consentState(value: "granted" | "denied") {
  return { ad_storage: value, ad_user_data: value, ad_personalization: value, analytics_storage: value };
}

/**
 * Runs in <head> before GTM: everything starts denied, then a saved "Accept"
 * from an earlier visit is restored so returning visitors are not asked again.
 */
export const gtmHeadScript = [
  "window.dataLayer = window.dataLayer || [];",
  "function gtag(){dataLayer.push(arguments);}",
  `gtag('consent', 'default', ${JSON.stringify({ ...consentState("denied"), wait_for_update: 500 })});`,
  `try { if (localStorage.getItem(${JSON.stringify(CONSENT_KEY)}) === 'granted') gtag('consent', 'update', ${JSON.stringify(consentState("granted"))}); } catch (e) {}`,
  "gtag('js', new Date());",
  // Standard GTM loader: starts the container only after the consent defaults above.
  `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(analyticsConfig.gtmId)});`,
].join("\n");
