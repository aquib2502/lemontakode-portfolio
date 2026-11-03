import { Reveal } from "@/components/ui/Reveal";
import CtaLink from "@/components/ui/CtaLink";

/** Compact full-width yellow CTA band for inner pages (the homepage uses the full EnquirySection). */
export default function ClosingCta({ title = "Have a problem worth solving?", cta = "Let's talk about your idea", location = "closing", children }) {
  return (
    <section className="bg-lemon text-navy">
      <div className="container-page grid gap-10 py-20 md:py-28 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-7">
          <h2 className="text-[clamp(2.2rem,5.4vw,4.5rem)] font-semibold leading-[0.97] tracking-[-0.045em]">{title}</h2>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="max-w-md space-y-4 text-[1.05rem] text-navy/80">
            {children ?? (
              <p>
                Maybe it&apos;s a process that takes hours when it should take minutes. Maybe you&apos;re managing everything across different
                tools. Let&apos;s find a better way to do it.
              </p>
            )}
          </div>
          <CtaLink href="/contact" location={location} className="mt-8">{cta}</CtaLink>
        </Reveal>
      </div>
    </section>
  );
}
