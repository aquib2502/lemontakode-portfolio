import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbLd, webPageLd } from "@/lib/seo";
import PageHero from "@/components/sections/PageHero";
import ProjectCarousel from "@/components/ui/ProjectCarousel";
import ClosingCta from "@/components/sections/ClosingCta";
import { publishedProjects } from "@/content/projects";

export const metadata = pageMeta({
  title: "Our Work: Software Case Studies in Healthcare, Logistics & Operations",
  description:
    "Real software projects built by LemontaKode: a medical aid platform, an admin dashboard, an international shipping service and a multi-hub inventory system.",
  path: "/our-work",
  keywords: ["software case studies", "portfolio"],
});

const LD = [
  webPageLd({ type: "CollectionPage", name: "Our Work: Software Case Studies in Healthcare, Logistics & Operations", description: "Real software projects built by LemontaKode: a medical aid platform, an admin dashboard, an international shipping service and a multi-hub inventory system.", path: "/our-work" }),
  breadcrumbLd([["Home", "/"], ["Our Work", "/our-work"]]),
];

export default function OurWorkPage() {
  const projects = publishedProjects();
  return (
    <>
      {LD.map((d, i) => <JsonLd key={i} data={d} />)}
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
