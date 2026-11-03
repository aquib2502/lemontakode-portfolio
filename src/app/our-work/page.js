import PageHero from "@/components/sections/PageHero";
import ProjectCarousel from "@/components/ui/ProjectCarousel";
import ClosingCta from "@/components/sections/ClosingCta";
import { publishedProjects } from "@/content/projects";

export const metadata = {
  title: "Our Work",
  description: "Real problems, thoughtfully built solutions. Browse the systems LemontaKode has built across healthcare, logistics and operations.",
  alternates: { canonical: "/our-work" },
};

export default function OurWorkPage() {
  const projects = publishedProjects();
  return (
    <>
      <PageHero eyebrow="Our work" lines={["Real problems.", "Thoughtfully built."]}>
        <p>Each project started with something that was harder than it should have been. Open one to see the problem and what we built.</p>
      </PageHero>
      <section className="pb-24 md:pb-36">
        <div className="container-page">
          <ProjectCarousel projects={projects} />
        </div>
      </section>
      <ClosingCta location="work-closing" cta="Build something similar" title="Have a problem like one of these?" />
    </>
  );
}
