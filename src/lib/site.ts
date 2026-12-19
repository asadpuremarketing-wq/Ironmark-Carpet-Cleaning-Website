/** Confirmed business facts. Every page, schema block and email reads from here. */
export const business = {
  name: "Ironmark Carpet Cleaning",
  tagline: "Professional Carpet and Upholstery Cleaning",
  siteUrl: "https://www.ironmarkcarpetcleaning.ca",
  phone: "365-476-9699",
  phoneIntl: "+1 365-476-9699",
  phoneE164: "+13654769699",
  phoneHref: "tel:+13654769699",
  smsHref: "sms:+13654769699",
  email: "ironmarkcarpetcleaning@gmail.com",
  city: "Hamilton",
  province: "Ontario",
  /** Business address, supplied by the owner. Work itself is done at the customer's home. */
  address: {
    street: "144 Pottruff Rd N",
    locality: "Hamilton",
    region: "ON",
    postalCode: "L8H 2M3",
    country: "CA",
    full: "144 Pottruff Rd N, Hamilton, ON L8H 2M3",
  },
  geo: { latitude: 43.2342, longitude: -79.7774 },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=144+Pottruff+Rd+N%2C+Hamilton%2C+ON+L8H+2M3",
  instagramUrl: "https://www.instagram.com/ironmarkcarpetcleaning",
  facebookUrl: "https://www.facebook.com/ironmarkcarpetcleaning",
  /** Add the Google Business Profile URL once it is live; links and schema appear automatically. */
  googleBusinessProfileUrl: null as string | null,
  sisterBrand: { name: "Ironmark Exteriors", url: "https://www.ironmarkexteriors.ca" },
} as const;

/** Only claims the business has confirmed. Do not add insurance, ratings or years without proof. */
export const trustItems = ["Free Quotes", "We Come to You", "Hamilton-Based"];

export const absoluteUrl = (path: string) =>
  path === "/" ? `${business.siteUrl}/` : `${business.siteUrl}${path}`;
