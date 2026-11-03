import EnquiryForm from "@/components/forms/EnquiryForm";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/content/site";

/** Full-width yellow enquiry moment with the real, working lead form. Used on the homepage. */
export default function EnquirySection() {
  return (
    <section id="start" className="relative isolate overflow-hidden bg-lemon text-navy" aria-labelledby="enquiry-title">
      <svg aria-hidden className="absolute -right-24 -top-24 -z-10 h-[34rem] w-[34rem] text-navy/[0.07]" viewBox="0 0 400 400" fill="none">
        <circle cx="200" cy="200" r="190" stroke="currentColor" strokeWidth="2" />
        <circle cx="200" cy="200" r="130" stroke="currentColor" strokeWidth="2" />
        <circle cx="200" cy="200" r="70" stroke="currentColor" strokeWidth="2" />
      </svg>
      <div className="container-page grid gap-14 py-14 md:py-16 lg:grid-cols-12 lg:items-start lg:gap-14">
        <Reveal className="lg:col-span-5 lg:pt-8">
          <p className="eyebrow !text-navy">Let&apos;s talk</p>
          <h2 id="enquiry-title" className="mt-5 text-[clamp(2.2rem,4.4vw,3.8rem)] font-semibold leading-[0.97] tracking-[-0.045em]">
            Have a problem worth solving?
          </h2>
          <p className="mt-6 max-w-md text-[1.02rem] text-navy/80">
            Maybe it&apos;s a process that takes hours when it should take minutes. Maybe you&apos;re managing everything across different tools.
            Or perhaps you have an idea that would make your life easier. Let&apos;s find a better way to do it.
          </p>
          <p className="mt-6 text-[0.95rem]">Prefer email? <a className="link-u font-medium" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
        </Reveal>
        <Reveal delay={0.15} className="lg:col-span-7">
          <EnquiryForm location="home" compact />
        </Reveal>
      </div>
    </section>
  );
}
