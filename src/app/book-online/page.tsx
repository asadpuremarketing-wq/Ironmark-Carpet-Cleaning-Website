import type { Metadata } from "next";
import RequestPage from "@/components/RequestPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Book Carpet Cleaning Online in Hamilton | Ironmark Carpet Cleaning",
  description: "Request a carpet, upholstery, stair, rug or mattress cleaning appointment in Hamilton and surrounding areas. Pick a date and we will confirm the details.",
  path: "/book-online",
});

export default async function Page({ searchParams }: { searchParams: Promise<{ service?: string; package?: string }> }) {
  return (
    <RequestPage
      type="booking"
      path="/book-online"
      crumb="Book Online"
      title="Request Your Appointment"
      text="Tell us what to clean and when suits you. We will confirm the time and the quote with you before your booking is final."
      nextTitle="How online booking works"
      next={["You send your preferred date and what needs cleaning.", "We check availability and contact you with the quote.", "Once you agree, your appointment is confirmed."]}
      query={await searchParams}
    />
  );
}
