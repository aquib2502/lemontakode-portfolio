import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbLd, webPageLd } from "@/lib/seo";
import PageHero from "@/components/sections/PageHero";
import ClosingCta from "@/components/sections/ClosingCta";
import { Outcomes } from "@/components/sections/Audiences";
import CtaLink from "@/components/ui/CtaLink";
import ProjectFeature from "@/components/ui/ProjectFeature";
import { Reveal } from "@/components/ui/Reveal";
import { DashboardPanel, IllustrationCaption, PhonePanel, WorkflowPanel } from "@/components/visuals/Panels";
import { BUSINESS_OUTCOMES, PERSONAL_OUTCOMES } from "@/content/solutions";
import { getProject } from "@/content/projects";

export const metadata = pageMeta({
  title: "Software Solutions for Businesses & Individuals",
  description:
    "Custom systems and automation that remove repetitive data entry, scattered spreadsheets and manual follow-ups for businesses, plus personal digital tools for individuals. Built around how you actually work.",
  path: "/solutions",
  keywords: ["business automation solutions", "custom tools"],
});

const LD = [
  webPageLd({ type: "WebPage", name: "Software Solutions for Businesses & Individuals", description: "Custom systems and automation that remove repetitive data entry, scattered spreadsheets and manual follow-ups for businesses, plus personal digital tools for individuals. Built around how you actually work.", path: "/solutions" }),
  breadcrumbLd([["Home", "/"], ["Solutions", "/solutions"]]),
];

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

export default function SolutionsPage() {
  const example = getProject("tpf-admin-dashboard");
  return (
    <>
      {LD.map((d, i) => <JsonLd key={i} data={d} />)}
      <PageHero
        eyebrow="Solutions"
        lines={["Built around how", "you work and live."]}
        actions={
          <>
            <CtaLink href="#business" variant="ghost" arrow={false} location="solutions-jump-business">For businesses</CtaLink>
            <CtaLink href="#individuals" variant="ghost" arrow={false} location="solutions-jump-individuals">For individuals</CtaLink>
          </>
        }
      >
        <p>Two kinds of problem, one approach: start with what is getting in the way, then build the simplest thing that removes it.</p>
      </PageHero>

      {/* ───────── For businesses ───────── */}
      <section id="business" className="scroll-mt-16 md:scroll-mt-[4.5rem]" aria-labelledby="biz-title">
        <div className="on-dark relative isolate overflow-hidden bg-navy text-white">
          <div aria-hidden className="grid-paper-dark absolute inset-0 -z-10 opacity-50 [mask-image:linear-gradient(to_left,black,transparent_80%)]" />
          <div className="container-page grid items-center gap-14 py-14 md:py-20 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-6">
              <p className="eyebrow !text-lemon">01 · Solutions for businesses</p>
              <h2 id="biz-title" className="display-l mt-5 !text-[clamp(2rem,3.8vw,3.4rem)]">Less manual work. Better operations.</h2>
              <p className="mt-5 max-w-lg text-[1.02rem] text-white/75">
                We help startups, growing companies and established businesses spend less time managing processes and more time moving
                forward — with systems built around the way the business already works.
              </p>
              <Outcomes items={BUSINESS_OUTCOMES} dark />
              <CtaLink href="/contact?type=automate-processes" variant="yellow" location="solutions-business" className="mt-8">Discuss a business solution</CtaLink>
            </Reveal>
            <Reveal delay={0.15} className="lg:col-span-6">
              <div className="relative pb-14 pr-6 lg:pl-10">
                <DashboardPanel dark />
                <WorkflowPanel dark className="absolute -bottom-0 left-0 w-[86%] sm:left-4 sm:w-[62%]" />
              </div>
              <IllustrationCaption className="mt-4 text-white/45">Illustration · operations in one place</IllustrationCaption>
            </Reveal>
          </div>
        </div>

        <div className="bg-surface py-16 md:py-20">
          <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <p className="eyebrow mb-6">Sound familiar?</p>
              <ul className="divide-y divide-line-strong border-y border-line-strong">
                {PROBLEMS.map(([t, d]) => (
                  <li key={t} className="py-4">
                    <p className="font-medium">{t}</p>
                    <p className="text-[0.95rem] text-muted">{d}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="eyebrow mb-6">What it looks like when it works</p>
              <ol className="divide-y divide-line-strong border-y border-line-strong">
                {EXAMPLES.map(([t, d], i) => (
                  <li key={t} className="grid grid-cols-[2.5rem_1fr] gap-2 py-6">
                    <span className="font-mono text-[0.75rem] text-accent-deep">0{i + 1}</span>
                    <div>
                      <p className="display-m !text-[1.25rem]">{t}</p>
                      <p className="mt-1.5 text-[0.95rem] text-muted">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>

        {example && (
          <div className="py-16 md:py-20">
            <div className="container-page">
              <p className="eyebrow mb-8">In practice · a business system we have built</p>
              <ProjectFeature project={{ ...example, ratio: "16/10" }} index={0} />
            </div>
          </div>
        )}
      </section>

      {/* ───────── For individuals ───────── */}
      <section id="individuals" className="scroll-mt-16 md:scroll-mt-[4.5rem]" aria-labelledby="personal-title">
        <div className="relative isolate overflow-hidden bg-lemon text-navy">
          <svg aria-hidden className="absolute -left-10 top-10 -z-10 h-[120%] w-[55%] text-navy/[0.07]" viewBox="0 0 400 400" fill="none">
            <circle cx="200" cy="200" r="190" stroke="currentColor" strokeWidth="2" />
            <circle cx="200" cy="200" r="130" stroke="currentColor" strokeWidth="2" />
            <circle cx="200" cy="200" r="70" stroke="currentColor" strokeWidth="2" />
          </svg>
          <div className="container-page grid items-center gap-14 py-14 md:py-20 lg:grid-cols-12 lg:gap-12">
            <Reveal className="order-2 lg:order-1 lg:col-span-6">
              <div className="relative mx-auto flex max-w-lg items-end justify-center gap-4 sm:gap-6">
                <PhonePanel title="This week" items={["Renew insurance", "Book a service", "Send invoice", "Plan trip"]} checked={2} className="mb-10 -rotate-3" />
                <PhonePanel title="My records" items={["Receipts", "Warranties", "Documents", "Notes"]} checked={0} className="hidden rotate-2 sm:block" />
              </div>
              <IllustrationCaption className="mt-6 text-center text-navy/60">Illustration · tools built around one person</IllustrationCaption>
            </Reveal>
            <Reveal delay={0.1} className="order-1 lg:order-2 lg:col-span-6">
              <p className="eyebrow !text-navy">02 · Solutions for individuals</p>
              <h2 id="personal-title" className="display-l mt-5 !text-[clamp(2rem,3.8vw,3.4rem)]">Technology designed around your life.</h2>
              <p className="mt-5 max-w-lg text-[1.02rem] text-navy/80">
                Not every useful system is built for a large company. We create customised digital tools for people who want a simpler way
                to manage tasks, information and everyday activities — not the other way around.
              </p>
              <Outcomes items={PERSONAL_OUTCOMES} />
              <CtaLink href="/contact?type=personal-tool" location="solutions-individuals" className="mt-8">Discuss a personal tool</CtaLink>
            </Reveal>
          </div>
        </div>

        <div className="py-16 md:py-20">
          <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <p className="eyebrow mb-6">What it can look like</p>
              <ul className="divide-y divide-line-strong border-y border-line-strong">
                {IDEAS.map(([t, d]) => (
                  <li key={t} className="py-6">
                    <p className="display-m !text-[1.25rem]">{t}</p>
                    <p className="mt-1.5 text-[0.95rem] text-muted">{d}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="eyebrow mb-6">How it works — no technical knowledge needed</p>
              <ol className="divide-y divide-line-strong border-y border-line-strong">
                {STEPS.map(([t, d], i) => (
                  <li key={t} className="grid grid-cols-[2.5rem_1fr] gap-2 py-6">
                    <span className="font-mono text-[0.8rem] text-accent-deep">0{i + 1}</span>
                    <div>
                      <p className="display-m !text-[1.25rem]">{t}</p>
                      <p className="mt-1.5 text-[0.95rem] text-muted">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      <ClosingCta location="solutions-closing" cta="Start a conversation" title="Not sure which fits? Tell us what's slowing you down.">
        <p>Describe the problem in your own words. If we can help, we will say how. If we can&apos;t, we will say that too.</p>
      </ClosingCta>
    </>
  );
}
