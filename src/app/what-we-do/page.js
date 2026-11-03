import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import ServicesShowcase from "@/components/sections/ServicesShowcase";
import ClosingCta from "@/components/sections/ClosingCta";
import ProcessJourney from "@/components/sections/ProcessJourney";
import SectionHead from "@/components/ui/SectionHead";
import CtaLink from "@/components/ui/CtaLink";
import { Reveal } from "@/components/ui/Reveal";
import { FAQ } from "@/content/solutions";
import Faq from "@/components/sections/Faq";

export const metadata = {
  title: "What We Do",
  description:
    "Business automation, custom software, AI where it helps, web and mobile apps, management systems and integrations — explained in plain language.",
  alternates: { canonical: "/what-we-do" },
};

export default function WhatWeDoPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        lines={["The right solution", "for the problem at hand."]}
        actions={<CtaLink href="/contact" location="what-we-do-hero">Discuss this solution</CtaLink>}
      >
        <p>We start with the problem, not the technology. Here is the kind of work we do, and what it means in practice.</p>
      </PageHero>

      <section className="pb-24 md:pb-32">
        <div className="container-page">
          <ServicesShowcase />
          <Reveal className="mt-20 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line md:grid-cols-2">
            <Link href="/business-solutions" className="group bg-canvas p-8 transition-colors hover:bg-surface md:p-10">
              <p className="eyebrow">For businesses</p>
              <p className="display-m mt-4">Business solutions</p>
              <p className="mt-3 text-muted">Automation and custom systems that reduce manual work.</p>
              <span className="link-u mt-6 inline-block font-medium">Read more →</span>
            </Link>
            <Link href="/personal-solutions" className="group bg-canvas p-8 transition-colors hover:bg-surface md:p-10">
              <p className="eyebrow">For individuals</p>
              <p className="display-m mt-4">Personal solutions</p>
              <p className="mt-3 text-muted">Custom tools built around your routine.</p>
              <span className="link-u mt-6 inline-block font-medium">Read more →</span>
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
