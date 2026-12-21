/**
 * Analytics configuration and event helper. Nothing loads unless an ID is set
 * in the environment AND the visitor has accepted analytics cookies.
 */
export const analyticsConfig = {
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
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
  window.dispatchEvent(new Event(CONSENT_EVENT));
}
