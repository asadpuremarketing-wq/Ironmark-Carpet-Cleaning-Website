import { serviceLinks } from "@/content/services";
import { business } from "@/lib/site";
import RequestForm from "./RequestForm";

export default function QuoteCard({ source, service, title = "Get Your Free Quote" }: { source: string; service?: string; title?: string }) {
  return (
    <div id="quote" className="relative w-full max-w-lg justify-self-center rounded-2xl bg-white p-6 shadow-2xl shadow-black/50 sm:p-7 lg:justify-self-end">
      <h2 className="font-heading text-2xl font-extrabold text-navy-900">{title}</h2>
      <p className="mb-5 mt-1 text-[0.9375rem] text-navy-900/70">
        Free, with no obligation. Prefer to talk?{" "}
        <a href={business.phoneHref} className="whitespace-nowrap font-semibold text-brand-blue-dark hover:underline">{business.phone}</a>
      </p>
      <RequestForm services={serviceLinks} variant="compact" source={source} initialServices={service ? [service] : []} />
    </div>
  );
}
