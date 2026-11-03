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
      <div className="container-page grid gap-14 py-24 md:py-32 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow !text-navy">Let&apos;s talk</p>
          <h2 id="enquiry-title" className="mt-6 text-[clamp(2.6rem,6.4vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
            Have a problem worth solving?
          </h2>
          <p className="mt-8 max-w-md text-[1.08rem] text-navy/80">
            Maybe it&apos;s a process that takes hours when it should take minutes. Maybe you&apos;re managing everything across different tools.
            Or perhaps you have an idea that would make your life easier. Let&apos;s find a better way to do it.
          </p>
          <ol className="mt-10 max-w-sm space-y-3 border-t border-navy/20 pt-6 text-[0.95rem]">
            <li><span className="mr-3 font-mono text-[0.75rem]">01</span>Send a short message — two quick steps.</li>
            <li><span className="mr-3 font-mono text-[0.75rem]">02</span>We read it and reply to talk it through.</li>
            <li><span className="mr-3 font-mono text-[0.75rem]">03</span>No obligation, no hard sell.</li>
          </ol>
          <p className="mt-8 text-[0.95rem]">Prefer email? <a className="link-u font-medium" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
        </Reveal>
        <Reveal delay={0.15} className="lg:col-span-7">
          <EnquiryForm location="home" />
        </Reveal>
      </div>
    </section>
  );
}
