"use client";

import { useEffect } from "react";
import Hero from "@/components/Hero";
import { business } from "@/lib/site";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <Hero trust={false} title="Something Went Wrong" text="This page did not load properly. Try again, or call us and we will help you directly.">
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="btn btn-primary">Try Again</button>
        <a href={business.phoneHref} className="btn btn-ghost-dark">Call {business.phone}</a>
      </div>
    </Hero>
  );
}
