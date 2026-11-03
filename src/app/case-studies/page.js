import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import ClosingCta from "@/components/sections/ClosingCta";
import { Reveal } from "@/components/ui/Reveal";
import { publishedProjects } from "@/content/projects";

export const metadata = {
  title: "Case Studies",
  description: "The story behind selected LemontaKode projects: the problem, what we built and what it can do.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  const projects = publishedProjects();
  return (
    <>
      <PageHero eyebrow="Case studies" lines={["The story behind", "the work."]}>
        <p>A closer look at selected projects — what was getting in the way, and what we built to fix it.</p>
      </PageHero>
      <section className="pb-24 md:pb-36">
        <div className="container-page">
          <ol className="border-t border-line-strong">
            {projects.map((p, i) => (
              <Reveal as="li" key={p.slug} className="border-b border-line-strong">
                <Link href={`/case-studies/${p.slug}`} className="group grid items-baseline gap-3 py-8 md:grid-cols-[4rem_1.2fr_1.6fr_auto] md:gap-8 md:py-10">
                  <span className="font-mono text-[0.75rem] text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span className="display-m !text-[1.7rem] transition-transform duration-500 group-hover:translate-x-2">{p.name}</span>
                  <span className="text-muted">{p.summary}</span>
                  <span className="eyebrow hidden md:inline">{p.category}</span>
                </Link>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <ClosingCta location="case-studies-closing" cta="Build something similar" title="Have a problem like one of these?" />
    </>
  );
}
