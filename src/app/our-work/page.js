import PageHero from "@/components/sections/PageHero";
import WorkGrid from "@/components/sections/WorkGrid";
import ClosingCta from "@/components/sections/ClosingCta";
import { publishedProjects, PROJECT_FILTERS } from "@/content/projects";

export const metadata = {
  title: "Our Work",
  description: "Real problems, thoughtfully built solutions. Browse the systems LemontaKode has built across healthcare, logistics and operations.",
  alternates: { canonical: "/our-work" },
};

export default function OurWorkPage() {
  const projects = publishedProjects();
  const present = new Set(projects.map((p) => p.category));
  const filters = PROJECT_FILTERS.filter((f) => f === "All" || present.has(f));
  return (
    <>
      <PageHero eyebrow="Our work" lines={["Real problems.", "Thoughtfully built."]}>
        <p>Each project started with something that was harder than it should have been. Open one to see the problem and what we built.</p>
      </PageHero>
      <section className="pb-24 md:pb-36">
        <div className="container-page">
          <WorkGrid projects={projects} filters={filters} />
        </div>
      </section>
      <ClosingCta location="work-closing" cta="Build something similar" title="Have a problem like one of these?" />
    </>
  );
}
