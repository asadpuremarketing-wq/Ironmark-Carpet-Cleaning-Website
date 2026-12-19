import Image from "next/image";
import { business } from "@/lib/site";

/**
 * The supplied logo has a dark wordmark made for light backgrounds. On navy we
 * therefore show the untouched artwork on a white plate. When a light-on-dark
 * version is supplied, replace the contents of HeaderLogo and FooterLogo with it.
 */
export function HeaderLogo() {
  return (
    <span className="flex items-center gap-3">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white md:h-[3.25rem] md:w-[3.25rem]">
        <Image src="/images/logo-emblem.png" alt="" width={140} height={176} loading="eager" className="h-10 w-auto md:h-11" />
      </span>
      <span className="leading-none">
        <span className="block font-heading text-lg font-extrabold tracking-tight text-white">Ironmark</span>{" "}
        <span className="mt-1 block text-[0.8125rem] font-semibold text-brand-blue-lighter">Carpet Cleaning</span>
      </span>
    </span>
  );
}

export function FooterLogo() {
  return (
    <span className="inline-block rounded-2xl bg-white px-5 py-4">
      <Image src="/images/logo-full.png" alt={business.name} width={484} height={430} sizes="140px" className="h-28 w-auto" />
    </span>
  );
}
