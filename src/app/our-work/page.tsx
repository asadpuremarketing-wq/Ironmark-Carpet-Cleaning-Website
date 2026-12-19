import type { Metadata } from "next";
import Hero from "@/components/Hero";
import { ProjectCard } from "@/components/cards";
import { Breadcrumbs, CheckList, CtaButtons, FinalCta, TextLink } from "@/components/ui";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";
import { business } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Our Work: Before and After | Ironmark Carpet Cleaning",
  description: "Before and after photos from real Ironmark Carpet Cleaning jobs, and how to judge carpet and upholstery cleaning results for yourself.",
  path: "/our-work",
  // Not indexed until there is real work to show.
  noindex: projects.length === 0,
});

export default function OurWorkPage() {
  return (
    <>
      <Hero
        compact
        trust={false}
        breadcrumbs={<Breadcrumbs crumbs={[{ name: "Our Work", path: "/our-work" }]} />}
        title="Real Homes, Real Results"
        text={
          projects.length
            ? "Drag the slider on any photo to compare. Every image here is an Ironmark job, shown with the customer's permission."
            : "This gallery is reserved for photos of our own jobs, so it will fill up as customers agree to share theirs. We will not pad it with stock images."
        }
      >
        <CtaButtons />
      </Hero>
      {projects.length > 0 && (
        <section className="section-y bg-navy-900">
          <h2 className="sr-only">Projects</h2>
          <div className="container-max grid gap-6 lg:grid-cols-2">{projects.map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
        </section>
      )}
      <section className="section-y bg-white">
        <div className="container-max grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="h2 text-navy-900">How to Judge a Before and After</h2>
            <p className="mt-4 leading-relaxed text-navy-900/75">Good lighting can make any carpet look clean. When you compare companies, look for these.</p>
            <CheckList
              className="mt-6"
              items={[
                "The same angle, distance and lighting in both photos",
                "A fixed landmark, such as a doorway or table leg, in each shot",
                "Close-ups of problem areas, not only wide views of the room",
                "A note on what did not come out",
                "Photos taken after the surface has dried",
              ]}
            />
          </div>
          <div>
            <h2 className="h2 text-navy-900">See What We Think of Yours</h2>
            <p className="mt-4 leading-relaxed text-navy-900/75">
              The most useful photo is of your own carpet or sofa. Take one wide shot and one close-up in daylight, then attach them to a quote request or text them to{" "}
              <a href={business.smsHref} className="whitespace-nowrap font-semibold text-brand-blue-dark hover:underline">{business.phone}</a>. We will tell you what we expect to improve, and what we don&apos;t.
            </p>
            <div className="mt-5"><TextLink href="/free-estimate">Send photos for a free quote</TextLink></div>
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
