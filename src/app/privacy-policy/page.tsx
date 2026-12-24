import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { business } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy | Ironmark Carpet Cleaning",
  description: "What personal information Ironmark Carpet Cleaning collects through this website, why we collect it, who handles it, and how to contact us about it.",
  path: "/privacy-policy",
});

const mail = <a href={`mailto:${business.email}`} className="font-semibold text-brand-blue-dark underline">{business.email}</a>;

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy-policy"
      text="What we collect, why we collect it, and the choices you have."
      updated="December 24, 2026"
      sections={[
        { id: "collect", title: "Information we collect", body: (
          <>
            <p>When you request a quote or appointment, we collect what you enter in the form:</p>
            <ul>
              <li>Your name, phone number and email address.</li>
              <li>Your postal code and, for appointments, your service address.</li>
              <li>Details of the cleaning you need, your preferred date, and any notes.</li>
              <li>Photos you choose to attach. Location data is removed from photos in your browser before they are sent.</li>
            </ul>
            <p>If you arrived from an ad or tagged link, the campaign tags in that link are included with your request so we know which ads are working. They are kept in memory while you browse and are not stored on your device.</p>
            <p>We briefly use your IP address to limit spam. Our hosting provider may also keep standard server logs.</p>
          </>
        ) },
        { id: "use", title: "How we use it", body: (
          <ul>
            <li>To prepare quotes, arrange appointments and provide our services.</li>
            <li>To contact you by phone, text or email about your request.</li>
            <li>To keep business records and meet legal obligations.</li>
            <li>To protect the website from spam and misuse.</li>
          </ul>
        ) },
        { id: "share", title: "Who we share it with", body: (
          <>
            <p>We do not sell your personal information. We share it only with service providers that help us operate, such as website hosting, email delivery, scheduling or customer management tools and, where enabled, spam protection, or when the law requires it.</p>
            <p>Some providers may process information outside Canada, where it is subject to the laws of that country.</p>
          </>
        ) },
        { id: "cookies", title: "Cookies and analytics", body: (
          <>
            <p>The site works without analytics cookies. We use Google Tag Manager on every page to manage tools such as Google Analytics, Google Ads and the Meta Pixel. It runs with Google Consent Mode, which tells these tools not to use analytics or advertising cookies until you select Accept in the cookie notice. Before you choose, or if you decline, Google tools may send limited signals without cookies, such as that a page was viewed.</p>
            <p>Your choice is saved in your browser. When these tools are in use, you can change it at any time with the Cookie Settings link at the bottom of each page.</p>
          </>
        ) },
        { id: "keep", title: "How long we keep it", body: <p>We keep request and job information for as long as we need it to serve you, answer follow-up questions and meet tax and legal requirements, then delete it or make it anonymous.</p> },
        { id: "photos", title: "Job photos", body: <p>We only publish photos of a customer&apos;s home with their permission. Photos you send with a quote request are used to prepare your quote, not for marketing.</p> },
        { id: "rights", title: "Your choices", body: <p>You can ask to see, correct or delete the personal information we hold about you, or withdraw your consent to be contacted, subject to legal or contractual limits. Email {mail} and we will respond. If you are not satisfied, you can contact the Office of the Privacy Commissioner of Canada.</p> },
        { id: "contact", title: "Contact us", body: <p>{business.name}, {business.address.full}. Email {mail} or call <a href={business.phoneHref} className="font-semibold text-brand-blue-dark underline">{business.phoneIntl}</a>.</p> },
      ]}
    />
  );
}
