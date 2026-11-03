import Link from "next/link";
import Hero from "@/components/sections/Hero";
import Manifesto from "@/components/sections/Manifesto";
import ServicesShowcase from "@/components/sections/ServicesShowcase";
import { BusinessBand, PersonalBand } from "@/components/sections/Audiences";
import ProcessJourney from "@/components/sections/ProcessJourney";
import EnquirySection from "@/components/sections/EnquirySection";
import SectionHead from "@/components/ui/SectionHead";
import ProjectFeature from "@/components/ui/ProjectFeature";
import { Reveal } from "@/components/ui/Reveal";
import { featuredProjects } from "@/content/projects";

export const metadata = {
  title: { absolute: "LemontaKode — Making business easier. Making everyday life simpler." },
  description:
    "Custom software, intelligent systems and digital solutions that reduce manual work and make everyday life easier — for businesses and individuals.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const projects = featuredProjects();
  return (
    <>
      <Hero />
      <Manifesto />

      <section className="section-y" aria-labelledby="build-title">
        <div className="container-page">
          <div className="mb-14 grid gap-8 lg:mb-20 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionHead eyebrow="What we build" title={<span id="build-title">The right solution for the problem at hand.</span>} />
            </div>
            <Reveal delay={0.1} className="lg:col-span-5">
              <p className="max-w-md text-[1.05rem] text-muted">Eight areas of work, each explained by what it does for you first — and what is under the hood second.</p>
              <Link href="/what-we-do" className="link-u mt-5 inline-block font-medium">See everything we do →</Link>
            </Reveal>
          </div>
          <ServicesShowcase />
        </div>
      </section>

      <BusinessBand />
      <PersonalBand />

      <section className="section-y bg-white" aria-labelledby="work-title">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <SectionHead eyebrow="Selected work" title={<span id="work-title">Real problems. Thoughtfully built solutions.</span>} />
            </div>
            <Reveal delay={0.1} className="lg:col-span-4">
              <p className="max-w-sm text-muted">Every project below is shown through a genuine recording of the work — never a mock-up.</p>
            </Reveal>
          </div>
          <div className="mt-20 space-y-28 md:mt-28 md:space-y-44">
            {projects.map((p, i) => (
              <ProjectFeature key={p.slug} project={p} index={i} />
            ))}
          </div>
          <Reveal className="mt-28 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
            <p className="max-w-md text-muted">Have a similar problem? We would like to hear about it.</p>
            <div className="flex flex-wrap gap-x-8 gap-y-3 font-medium">
              <Link href="/our-work" className="link-u">All our work →</Link>
              <Link href="/contact" className="link-u">Build something similar →</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="on-dark relative isolate overflow-hidden bg-navy text-white section-y" aria-labelledby="process-title">
        <div aria-hidden className="grid-paper-dark absolute inset-0 -z-10 opacity-40 [mask-image:linear-gradient(to_bottom,transparent,black_30%,transparent)]" />
        <div className="container-page">
          <SectionHead onDark eyebrow="How we work" title={<span id="process-title">From understanding the problem to making it easier.</span>} />
          <div className="mt-16 md:mt-20">
            <ProcessJourney />
          </div>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
