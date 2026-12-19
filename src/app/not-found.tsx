import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";

export const metadata: Metadata = { title: "Page Not Found", robots: { index: false } };

export default function NotFound() {
  return (
    <Hero trust={false} title="We Couldn't Find That Page" text="The link may be old, or the address may have a typo. These should get you back on track.">
      <div className="flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">Go to the Homepage</Link>
        <Link href="/services" className="btn btn-ghost-dark">View Services</Link>
        <Link href="/contact" className="btn btn-ghost-dark">Contact Us</Link>
      </div>
    </Hero>
  );
}
