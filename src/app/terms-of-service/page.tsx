import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { business } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service | Ironmark Carpet Cleaning",
  description: "The terms that apply to quotes, appointment requests, cleaning results and use of the Ironmark Carpet Cleaning website.",
  path: "/terms-of-service",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      path="/terms-of-service"
      text="Plain-language terms for using this website and requesting our services."
      updated="December 20, 2026"
      sections={[
        { id: "quotes", title: "Quotes", body: <p>Quotes are free and based on the information and photos you give us. If the scope or condition is different when we arrive, we will explain the difference and agree on any change with you before work begins.</p> },
        { id: "prices", title: "Prices", body: <p>Published prices are in Canadian dollars, before applicable HST, and apply to standard sizes, suitable fabrics and ordinary soiling. The minimum charge for a visit is $129. Commercial carpets, severe contamination, delicate fabrics and oversized areas are quoted individually. Estimates from the price calculator are confirmed with you before your appointment.</p> },
        { id: "booking", title: "Appointment requests", body: (
          <>
            <p>A booking submitted on this website is a request. It becomes an appointment only when we have confirmed the date, time and quote with you.</p>
            <p>If you need to change or cancel, please let us know as early as you can. Any cancellation terms that apply will be shared with you when the appointment is confirmed.</p>
          </>
        ) },
        { id: "access", title: "Access and preparation", body: (
          <ul>
            <li>An adult should be available to let us in and agree on the scope of work.</li>
            <li>Please clear small, fragile and valuable items from the work area, and keep children and pets away from equipment and damp surfaces.</li>
            <li>Tell us beforehand about loose carpet, water damage, electrical or water supply problems, parking limits and building rules.</li>
          </ul>
        ) },
        { id: "results", title: "Cleaning results", body: (
          <>
            <p>Results depend on the material, its age and condition, the cause of a stain, and earlier treatments. We do not guarantee that any stain or odour will be fully removed.</p>
            <p>Some conditions, such as fading, dye loss, wear, shrinkage from earlier cleaning or weak seams, may already exist and may become more visible once soil is removed. We may decline to clean an item that we believe is at risk.</p>
          </>
        ) },
        { id: "after", title: "After your appointment", body: <p>Damp carpet and nearby hard floors can be slippery. Please follow the drying and aftercare advice we give you. If something does not look right, contact us promptly so we can look into it.</p> },
        { id: "payment", title: "Payment", body: <p>Payment timing and accepted methods are confirmed with your quote. Applicable taxes are extra unless the quote says otherwise.</p> },
        { id: "website", title: "Using this website", body: (
          <>
            <p>Content on this site is general information, not advice for a specific item. Photos are illustrative unless they are identified as an Ironmark project.</p>
            <p>The Ironmark name, logo and site content may not be reused without permission. Please do not misuse the forms or try to disrupt the site.</p>
          </>
        ) },
        { id: "law", title: "Governing law", body: <p>These terms are governed by the laws of Ontario and the federal laws of Canada that apply there. Nothing in them limits rights you have under Ontario consumer protection law.</p> },
        { id: "contact", title: "Contact", body: <p>{business.name}, {business.address.full}. Questions about these terms? Email <a href={`mailto:${business.email}`} className="font-semibold text-brand-blue-dark underline">{business.email}</a> or call <a href={business.phoneHref} className="font-semibold text-brand-blue-dark underline">{business.phoneIntl}</a>.</p> },
      ]}
    />
  );
}
