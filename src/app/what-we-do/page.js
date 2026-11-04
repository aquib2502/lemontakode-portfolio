import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbLd, webPageLd } from "@/lib/seo";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import ServicesShowcase from "@/components/sections/ServicesShowcase";
import ClosingCta from "@/components/sections/ClosingCta";
import ProcessJourney from "@/components/sections/ProcessJourney";
import SectionHead from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { FAQ } from "@/content/solutions";
import Faq from "@/components/sections/Faq";

export const metadata = pageMeta({
  title: "Custom Software, Automation, AI, Web & Mobile App Development Services",
  description:
    "Business process automation, custom software development, CRM & ERP systems, AI-powered solutions, web and mobile apps and system integrations — explained in plain language. Remote delivery for clients worldwide.",
  path: "/what-we-do",
  keywords: ["software development services", "automation services"],
});

const LD = [
  webPageLd({ type: "CollectionPage", name: "Custom Software, Automation, AI, Web & Mobile App Development Services", description: "Business process automation, custom software development, CRM & ERP systems, AI-powered solutions, web and mobile apps and system integrations — explained in plain language. Remote delivery for clients worldwide.", path: "/what-we-do" }),
  breadcrumbLd([["Home", "/"], ["Services", "/what-we-do"]]),
];

export default function WhatWeDoPage() {
  return (
    <>
      {LD.map((d, i) => <JsonLd key={i} data={d} />)}
      <PageHero
        eyebrow="Services"
        lines={["The right solution", "for the problem at hand."]}
      >
        <p>We start with the problem, not the technology. Here is the kind of work we do, and what it means in practice.</p>
      </PageHero>

      <section className="pb-24 md:pb-32">
        <div className="container-page">
          <ServicesShowcase />
          <Reveal className="mt-20 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line md:grid-cols-2">
            <Link href="/solutions#business" className="group bg-canvas p-8 transition-colors hover:bg-surface md:p-10">
              <p className="eyebrow">For businesses</p>
              <p className="display-m mt-4">Solutions for businesses</p>
              <p className="mt-3 text-muted">Automation and custom systems that reduce manual work.</p>
              <span className="link-u mt-6 inline-block font-medium">See the solutions →</span>
            </Link>
            <Link href="/solutions#individuals" className="group bg-canvas p-8 transition-colors hover:bg-surface md:p-10">
              <p className="eyebrow">For individuals</p>
              <p className="display-m mt-4">Solutions for individuals</p>
              <p className="mt-3 text-muted">Custom tools built around your routine.</p>
              <span className="link-u mt-6 inline-block font-medium">See the solutions →</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="on-dark bg-navy text-white section-y">
        <div className="container-page">
          <SectionHead onDark eyebrow="How we work" title="From understanding the problem to making it easier." />
          <div className="mt-16 md:mt-20">
            <ProcessJourney />
          </div>
        </div>
      </section>

      <Faq items={FAQ} />
      <ClosingCta location="what-we-do-closing" />
    </>
  );
}
