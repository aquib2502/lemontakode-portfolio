import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { DashboardPanel, IllustrationCaption, PhonePanel, WorkflowPanel } from "@/components/visuals/Panels";
import { BUSINESS_OUTCOMES, PERSONAL_OUTCOMES } from "@/content/solutions";

function Outcomes({ items, dark }) {
  return (
    <ul className={`mt-8 max-w-md divide-y border-y ${dark ? "divide-white/15 border-white/15" : "divide-navy/15 border-navy/15"}`}>
      {items.map((o) => (
        <li key={o} className="flex items-center gap-3 py-3 text-[0.98rem]">
          <span aria-hidden className={`h-[3px] w-4 ${dark ? "bg-lemon" : "bg-navy"}`} />
          {o}
        </li>
      ))}
    </ul>
  );
}

export function BusinessBand() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-navy text-white" aria-labelledby="biz-title">
      <div aria-hidden className="grid-paper-dark absolute inset-0 -z-10 opacity-50 [mask-image:linear-gradient(to_left,black,transparent_80%)]" />
      <div className="container-page grid items-center gap-14 py-24 md:py-32 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow !text-lemon">01 · For businesses</p>
          <h2 id="biz-title" className="display-l mt-6">Spend less time managing work. More time growing.</h2>
          <p className="mt-6 max-w-md text-[1.05rem] text-white/75">
            From automating repetitive tasks to bringing day-to-day operations into one place, we build systems around the way your business works —
            for startups, growing companies and established businesses.
          </p>
          <Outcomes items={BUSINESS_OUTCOMES} dark />
          <Link href="/business-solutions" className="link-u mt-8 inline-block font-medium text-lemon">Business solutions →</Link>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-7">
          <div className="relative pb-14 pr-6 lg:pl-10">
            <DashboardPanel dark />
            <WorkflowPanel dark className="absolute -bottom-0 left-0 w-[86%] sm:left-4 sm:w-[62%]" />
          </div>
          <IllustrationCaption className="mt-4 text-white/45">Illustration · operations in one place</IllustrationCaption>
        </Reveal>
      </div>
    </section>
  );
}

export function PersonalBand() {
  return (
    <section className="relative isolate overflow-hidden bg-lemon text-navy" aria-labelledby="personal-title">
      <svg aria-hidden className="absolute -left-10 top-10 -z-10 h-[120%] w-[55%] text-navy/[0.07]" viewBox="0 0 400 400" fill="none">
        <circle cx="200" cy="200" r="190" stroke="currentColor" strokeWidth="2" />
        <circle cx="200" cy="200" r="130" stroke="currentColor" strokeWidth="2" />
        <circle cx="200" cy="200" r="70" stroke="currentColor" strokeWidth="2" />
      </svg>
      <div className="container-page grid items-center gap-14 py-24 md:py-32 lg:grid-cols-12 lg:gap-12">
        <Reveal className="order-2 lg:order-1 lg:col-span-6">
          <div className="relative mx-auto flex max-w-lg items-end justify-center gap-4 sm:gap-6">
            <PhonePanel title="This week" items={["Renew insurance", "Book a service", "Send invoice", "Plan trip"]} checked={2} className="mb-10 -rotate-3" />
            <PhonePanel title="My records" items={["Receipts", "Warranties", "Documents", "Notes"]} checked={0} className="hidden rotate-2 sm:block" />
          </div>
          <IllustrationCaption className="mt-6 text-center text-navy/60">Illustration · tools built around one person</IllustrationCaption>
        </Reveal>

        <Reveal delay={0.1} className="order-1 lg:order-2 lg:col-span-6 lg:pl-8">
          <p className="eyebrow !text-navy">02 · For individuals</p>
          <h2 id="personal-title" className="display-l mt-6">Technology built around your everyday needs.</h2>
          <p className="mt-6 max-w-md text-[1.05rem] text-navy/80">
            Not every useful system is built for a large company. We create customized digital tools for individuals who want a simpler way to
            manage tasks, information and everyday activities.
          </p>
          <Outcomes items={PERSONAL_OUTCOMES} />
          <Link href="/personal-solutions" className="link-u mt-8 inline-block font-medium">Personal solutions →</Link>
        </Reveal>
      </div>
    </section>
  );
}
