"use client";

import Image from "next/image";
import { useState } from "react";

type Photo = { src: string; alt: string };

/** Comparison slider built on a native range input: drag, touch and arrow keys all work. */
export default function BeforeAfterSlider({ before, after, title }: { before: Photo; after: Photo; title: string }) {
  const [pos, setPos] = useState(50);
  const sizes = "(min-width: 1024px) 600px, 100vw";
  return (
    <div className="relative aspect-4/3 select-none overflow-hidden rounded-xl has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-brand-blue-light">
      <Image src={after.src} alt={after.alt} fill sizes={sizes} className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before.src} alt={before.alt} fill sizes={sizes} className="object-cover" />
      </div>
      <span className="absolute left-3 top-3 rounded-full bg-navy-950/85 px-3 py-1 text-xs font-bold text-white">Before</span>
      <span className="absolute right-3 top-3 rounded-full bg-brand-blue-dark px-3 py-1 text-xs font-bold text-white">After</span>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white" style={{ left: `${pos}%` }} aria-hidden="true">
        <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-navy-900 shadow-lg">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5" /></svg>
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Compare before and after: ${title}`}
        aria-valuetext={`${pos}% before, ${100 - pos}% after`}
        className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </div>
  );
}
