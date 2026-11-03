import PageHero from "@/components/sections/PageHero";
import ClosingCta from "@/components/sections/ClosingCta";
import SectionHead from "@/components/ui/SectionHead";
import CtaLink from "@/components/ui/CtaLink";
import ProjectFeature from "@/components/ui/ProjectFeature";
import { Reveal } from "@/components/ui/Reveal";
import { BUSINESS_OUTCOMES } from "@/content/solutions";
import { getProject } from "@/content/projects";

export const metadata = {
  title: "Business Solutions",
  description:
    "Custom systems and automation that reduce manual work, bring scattered operations together and give you a clearer view of your business.",
  alternates: { canonical: "/business-solutions" },
};

const PROBLEMS = [
  ["Repetitive data entry", "The same details typed into several places, again and again."],
  ["Scattered information", "Spreadsheets, messages and separate tools that never quite agree."],
  ["Manual tracking", "Customers, orders, staff and stock followed by hand."],
  ["Memory-dependent processes", "Work that only happens if someone remembers to do it."],
  ["No clear picture", "It is hard to see what is happening across the business."],
];

const EXAMPLES = [
  ["Orders and customers in one place", "Instead of a spreadsheet per team, everyone works from the same live records."],
  ["Work that moves itself along", "When one step finishes, the next person is notified and the record updates."],
  ["A clear view of the day", "A simple overview of what is done, what is waiting and what needs attention."],
];

export default function BusinessSolutionsPage() {
  const example = getProject("flow-india");
  return (
    <>
      <PageHero
        eyebrow="Business solutions"
        lines={["Less manual work.", "Better operations."]}
        actions={<CtaLink href="/contact" location="business-hero">Discuss this solution</CtaLink>}
      >
        <p>
          We help businesses spend less time managing processes and more time moving forward. We build systems around the way your
          business already works — for startups, growing companies and established businesses.
        </p>
      </PageHero>

      <section className="section-y border-t border-line bg-surface">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHead eyebrow="Sound familiar?" title="Problems we hear about most." />
          </div>
          <Reveal className="lg:col-span-7">
            <ul className="divide-y divide-line-strong border-y border-line-strong">
              {PROBLEMS.map(([t, d]) => (
                <li key={t} className="grid gap-1 py-6 md:grid-cols-[14rem_1fr] md:gap-8">
                  <p className="font-medium">{t}</p>
                  <p className="text-muted">{d}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          <SectionHead eyebrow="What changes" title="What it looks like when it works." />
          <div className="mt-14 grid gap-px overflow-hidden border-y border-line md:grid-cols-3">
            {EXAMPLES.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.08} className="border-b border-line py-8 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0">
                <p className="font-mono text-[0.75rem] text-accent-deep">0{i + 1}</p>
                <p className="display-m mt-4 !text-[1.35rem]">{t}</p>
                <p className="mt-3 text-muted">{d}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14">
            <p className="eyebrow mb-4">What you can expect</p>
            <ul className="grid gap-x-12 gap-y-3 text-[1.05rem] sm:grid-cols-2">
              {BUSINESS_OUTCOMES.map((o) => (
                <li key={o} className="flex items-center gap-3"><span aria-hidden className="h-px w-4 bg-accent" />{o}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {example && (
        <section className="section-y border-t border-line">
          <div className="container-page">
            <SectionHead eyebrow="In practice" title="A business system we have built." />
            <div className="mt-16"><ProjectFeature project={example} index={0} /></div>
          </div>
        </section>
      )}

      <ClosingCta location="business-closing" cta="Discuss this solution" title="Tell us what's slowing your business down." />
    </>
  );
}
