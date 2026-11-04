import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbLd, webPageLd } from "@/lib/seo";
import Link from "next/link";
import Hero from "@/components/sections/Hero";
import Manifesto from "@/components/sections/Manifesto";
import ServicesShowcase from "@/components/sections/ServicesShowcase";
import { BusinessBand, PersonalBand } from "@/components/sections/Audiences";
import EnquirySection from "@/components/sections/EnquirySection";
import SectionHead from "@/components/ui/SectionHead";
import ProjectCarousel from "@/components/ui/ProjectCarousel";
import { Reveal } from "@/components/ui/Reveal";
import { featuredProjects } from "@/content/projects";

export const metadata = pageMeta({
  absoluteTitle: true,
  title: "LemontaKode — Custom Software, Automation & AI Solutions for Businesses Worldwide",
  description:
    "LemontaKode builds custom software, business process automation, AI-powered solutions, web and mobile apps and CRM/ERP systems that cut manual work — for businesses and individuals in the USA, UK, South Africa, India and worldwide.",
  path: "/",
  keywords: ["software company for small business", "automate repetitive work"],
});

export default function HomePage() {
  const projects = featuredProjects();
  return (
    <>
      <JsonLd data={webPageLd({ type: "WebPage", name: "LemontaKode — Custom software, automation & AI", description: "Custom software, automation and AI solutions that make work simpler.", path: "/" })} />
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
              <Link href="/what-we-do" className="link-u mt-5 inline-block font-medium">Explore our services →</Link>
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
          <div className="mt-14 md:mt-20">
            <ProjectCarousel projects={projects} />
          </div>
          <Reveal className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
            <p className="max-w-md text-muted">Have a similar problem? We would like to hear about it.</p>
            <div className="flex flex-wrap gap-x-8 gap-y-3 font-medium">
              <Link href="/our-work" className="link-u">All our work →</Link>
              <Link href="/contact" className="link-u">Build something similar →</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
