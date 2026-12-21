# Ironmark Carpet Cleaning

Website for https://www.ironmarkcarpetcleaning.ca. Next.js (App Router), TypeScript and Tailwind CSS, using the Ironmark Exteriors design system.

```bash
npm install
cp .env.example .env.local   # then fill in lead delivery (see below)
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
npm run lint && npm run typecheck
```

## Before launch

1. **Lead delivery (required).** Without it, the forms tell visitors to call instead. They never pretend to succeed.
   - Email: in the Google account, turn on 2-Step Verification and create an App Password. Set `SMTP_USER` and `SMTP_PASS`.
   - Or a CRM/Zapier/Make endpoint: set `LEAD_WEBHOOK_URL`. Both can be used together. Photos are sent by email only; the webhook gets a photo count.
2. **Deploy** to a Node host such as Vercel, add the same variables there, and point the `www` domain at it. Redirect the bare domain to `www`, since canonical URLs use `www`.
3. **Send a test request** from the live site and check that the lead email and the customer copy arrive.
4. **Turnstile** (recommended before running ads): set both Turnstile keys.
5. **Analytics:** set IDs in `.env`. Use *either* GTM *or* the direct GA4/Ads/Meta IDs, not both. `NEXT_PUBLIC_*` values are read at build time, so redeploy after changing them.
6. **Search Console:** the verification tag is in `src/app/layout.tsx`; submit `/sitemap.xml`.
7. After publishing new pages, run `npm run indexnow` to notify Bing and other IndexNow search engines.
8. Have the Privacy Policy and Terms reviewed.

## Updating content

Everything editable is in `src/content`. Pages, navigation, schema, sitemap and `llms.txt` follow automatically.

| To change | Edit |
| --- | --- |
| Phone, address, social links, Google profile, hero trust points | `src/lib/site.ts` |
| Prices, packages, minimum booking, pricing conditions | `src/content/pricing.ts`. The pricing page, service pages, price calculator, booking form, emails, schema and llms.txt all read from it. |
| Services | `src/content/services.ts` |
| City pages | `src/content/areas.ts` (write genuinely local copy for each) |
| Service pages for each city (133) | `src/content/local/<service>.ts` (write each one for the place; never copy a page and swap the city name) |
| Customer reviews | `src/content/reviews.ts` (homepage section appears with the first one) |
| Before and after projects | `src/content/projects.ts`, photos in `public/images/projects` |
| Equipment photos | `src/content/equipment.ts`, photos in `public/images/equipment` |
| Blog articles | `src/content/blog.ts` |
| General FAQs | `src/content/faqs.ts` |

Commercial carpet cleaning and carpet protection are not published. Adding an entry to `services.ts` launches a service everywhere.

## Booking

Submissions are **appointment requests**. Rules are in `src/lib/booking.ts`: lead time, booking window, closed weekdays and blocked dates.

### Online scheduling

Once hours and job lengths are known, set `hours` and `slotsEnabled: true`, and return a duration per job from `estimateDuration()` in `src/lib/booking.ts`. The form then offers start times that fit the job plus travel buffers. Existing jobs are listed in `blockedIntervals`. To confirm bookings automatically, replace that list with a live calendar or database lookup in `/api/availability`, and re-check the slot in `/api/requests`.

## Tracking events

`phone_click`, `sms_click`, `email_click`, `form_start`, `service_select`, `form_submit_success`, `form_submit_error`, `quote_request`, `booking_request`. Nothing loads or fires until an ID is set and the visitor accepts cookies. Personal details are never sent. UTM tags, `gclid` and `fbclid` from the landing URL are added to each lead.

## Logo and images

`brand/logo-original.png` is the supplied logo, designed for light backgrounds. On navy it sits on a white plate, unmodified. If a light-on-dark version is made, swap it in `src/components/Logo.tsx`. `node scripts/brand-assets.mjs` regenerates the crops, favicons and social image.

Photos in `public/images/services` and `clean-living-room.jpg` are **AI-generated illustrations** (Canva), not Ironmark jobs. The footer says so. Replace them with real photos under the same file names when available.
