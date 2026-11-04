import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbLd, webPageLd } from "@/lib/seo";
import Image from "next/image";
import PageHero from "@/components/sections/PageHero";
import ClosingCta from "@/components/sections/ClosingCta";
import SectionHead from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = pageMeta({
  title: "About LemontaKode: Technology That Removes Complexity",
  description:
    "LemontaKode is a software company that builds custom software and intelligent digital systems to reduce repetitive work and simplify everyday tasks, for businesses and individuals everywhere.",
  path: "/about-us",
  keywords: ["about LemontaKode"],
});

const LD = [
  webPageLd({ type: "AboutPage", name: "About LemontaKode: Technology That Removes Complexity", description: "LemontaKode is a software company that builds custom software and intelligent digital systems to reduce repetitive work and simplify everyday tasks, for businesses and individuals everywhere.", path: "/about-us" }),
  breadcrumbLd([["Home", "/"], ["About", "/about-us"]]),
];

// TODO(owner): Team, company history, office locations and metrics are intentionally NOT included —
// add them here only once confirmed. Nothing below is invented.
const PRINCIPLES = [
  ["Start with the problem", "We ask what is slowing you down before we talk about what to build. The solution follows from the problem."],
  ["Explain it plainly", "You should never need a technical background to understand what we are proposing or why."],
  ["Build only what helps", "If a simple solution does the job, we recommend it. Not every problem needs AI, and not every tool needs to be big."],
  ["Stay after launch", "Needs change. We keep supporting and improving what we build as your work evolves."],
];

export default function AboutPage() {
  return (
    <>
      {LD.map((d, i) => <JsonLd key={i} data={d} />)}
      <PageHero
        eyebrow="About"
        lines={["Technology should remove", "complexity, not add to it."]}
      >
        <p>LemontaKode is a technology company that makes everyday work easier through software.</p>
      </PageHero>

      <section className="on-dark relative isolate overflow-hidden bg-navy text-white" aria-label="Our purpose">
        <div aria-hidden className="grid-paper-dark absolute inset-0 -z-10 opacity-50 [mask-image:radial-gradient(ellipse_at_80%_30%,black,transparent_70%)]" />
        <div className="container-page grid items-center gap-14 py-24 md:py-36 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <p className="eyebrow !text-lemon">Our purpose</p>
            <p className="mt-8 text-[clamp(2rem,5.2vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              We build technology that removes <span className="text-lemon">unnecessary work</span> and makes complicated things simpler.
            </p>
            <div className="mt-10 max-w-xl space-y-4 text-[1.08rem] text-white/75">
              <p>
                We build custom software and intelligent digital systems that reduce repetitive work, simplify complicated processes and make
                everyday tasks easier — for businesses and for individuals.
              </p>
              <p>That is the whole idea, and it is how we decide what to build, and what not to.</p>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-4">
            <div className="mx-auto w-48 rounded-[8px] bg-white p-6 sm:w-56 lg:ml-auto">
              <Image src="/logo-light-bg-transparent.png" alt="LemontaKode Tech logo" width={400} height={460} className="h-auto w-full" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          <SectionHead eyebrow="How we think" title="Four things we hold to." />
          <ol className="mt-14 grid border-t border-line-strong md:grid-cols-2">
            {PRINCIPLES.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={(i % 2) * 0.08} className="border-b border-line-strong py-10 md:pr-12 md:odd:border-r md:even:pl-12">
                <p className="font-mono text-[0.75rem] text-accent-deep">0{i + 1}</p>
                <h3 className="display-m mt-4 !text-[1.6rem]">{t}</h3>
                <p className="mt-3 max-w-sm text-muted">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <ClosingCta location="about-closing" cta="Start a conversation" />
    </>
  );
}
