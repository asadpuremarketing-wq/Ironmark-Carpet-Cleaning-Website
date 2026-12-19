import type { Metadata } from "next";
import Hero from "@/components/Hero";
import { PostCard } from "@/components/cards";
import { Breadcrumbs, FinalCta } from "@/components/ui";
import { posts } from "@/content/blog";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Carpet & Upholstery Care Advice | Ironmark Carpet Cleaning Blog",
  description: "Practical guides on carpet cleaning costs, drying times, pet stains, rug care and upholstery, written for homes in Hamilton and Southern Ontario.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <Hero
        compact
        trust={false}
        breadcrumbs={<Breadcrumbs crumbs={[{ name: "Blog", path: "/blog" }]} />}
        title="Carpet and Upholstery Care Advice"
        text="Short, practical guides to help you look after what you have and know when it is time to call someone."
      />
      <section className="section-y bg-off-white">
        <div className="container-max grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => <PostCard key={p.slug} post={p} heading="h2" />)}
        </div>
      </section>
      <FinalCta />
    </>
  );
}
