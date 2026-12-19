import type { Metadata } from "next";
import RequestPage from "@/components/RequestPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Free Carpet Cleaning Estimate, Hamilton | Ironmark Carpet Cleaning",
  description: "Get a free carpet, couch, stair, rug or mattress cleaning quote in Hamilton and surrounding areas. Add photos for a more accurate estimate.",
  path: "/free-estimate",
});

export default async function Page({ searchParams }: { searchParams: Promise<{ service?: string; package?: string }> }) {
  return (
    <RequestPage
      type="quote"
      path="/free-estimate"
      crumb="Free Estimate"
      title="Get a Free Estimate"
      text="Choose what you need cleaned and answer a few quick questions. More detail means a more accurate quote."
      nextTitle="What happens next"
      next={["We review your details and photos.", "We contact you with a quote, or a quick question first.", "You decide whether to book. There is no obligation."]}
      query={await searchParams}
    />
  );
}
