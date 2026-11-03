import PageHero from "@/components/sections/PageHero";
import ClosingCta from "@/components/sections/ClosingCta";
import SectionHead from "@/components/ui/SectionHead";
import CtaLink from "@/components/ui/CtaLink";
import { Reveal } from "@/components/ui/Reveal";
import { PERSONAL_OUTCOMES } from "@/content/solutions";

export const metadata = {
  title: "Personal Solutions",
  description:
    "Custom digital tools for individuals — a simpler way to manage tasks, records and everyday routines, built around how you actually live and work.",
  alternates: { canonical: "/personal-solutions" },
};

const IDEAS = [
  ["Personal task and record keeping", "A place for the things you track — built the way you think about them, not the way a generic app expects."],
  ["A tool for one specific need", "Something small and exact that off-the-shelf apps never quite do."],
  ["Simplifying a repeated routine", "If you do the same thing every week, it can probably be done for you."],
];

const STEPS = [
  ["Tell us the problem", "Describe what you do now and what gets in the way. Rough notes are fine."],
  ["We shape it with you", "We suggest the simplest thing that would solve it and agree what to build."],
  ["You get something that fits", "A tool made around your routine, and help getting comfortable with it."],
];

export default function PersonalSolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Personal solutions"
        lines={["Technology designed", "around your life."]}
        actions={<CtaLink href="/contact" location="personal-hero">Discuss this solution</CtaLink>}
      >
        <p>
          Not every useful system is built for a large company. We create customized digital tools for individuals who want a simpler
          way to manage tasks, information and everyday activities — not the other way around.
        </p>
      </PageHero>

      <section className="section-y border-t border-line bg-surface">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHead eyebrow="What it can look like" title="Small tools. Real relief." />
          </div>
          <div className="lg:col-span-7">
            <ul className="divide-y divide-line-strong border-y border-line-strong">
              {IDEAS.map(([t, d], i) => (
                <Reveal as="li" key={t} delay={i * 0.06} className="grid gap-2 py-8 md:grid-cols-[1fr_1.2fr] md:gap-8">
                  <p className="display-m !text-[1.35rem]">{t}</p>
                  <p className="text-muted">{d}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHead eyebrow="How it works" title="You do not need to be technical." />
            <Reveal className="mt-10">
              <ul className="space-y-3">
                {PERSONAL_OUTCOMES.map((o) => (
                  <li key={o} className="flex items-center gap-3"><span aria-hidden className="h-px w-4 bg-accent" />{o}</li>
                ))}
              </ul>
            </Reveal>
          </div>
          <ol className="lg:col-span-7">
            {STEPS.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 0.08} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line py-8 last:border-b">
                <span className="font-mono text-[0.8rem] text-accent-deep">0{i + 1}</span>
                <div>
                  <p className="display-m !text-[1.5rem]">{t}</p>
                  <p className="mt-2 max-w-md text-muted">{d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <ClosingCta location="personal-closing" cta="Discuss this solution" title="Have something that would make life easier?">
        <p>Describe the problem in your own words. If we can help, we will say how. If we can&apos;t, we will say that too.</p>
      </ClosingCta>
    </>
  );
}
