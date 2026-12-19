/**
 * Campaign tags from the landing URL, held in memory for this visit only (no
 * cookies or storage) so a lead keeps its source after moving between pages.
 */
const KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"];
let captured = "";

export function captureAttribution() {
  if (captured) return;
  const params = new URLSearchParams(window.location.search);
  captured = KEYS.filter((k) => params.get(k))
    .map((k) => `${k}=${params.get(k)!.slice(0, 120)}`)
    .join(" ");
}

export const getAttribution = () => captured;
