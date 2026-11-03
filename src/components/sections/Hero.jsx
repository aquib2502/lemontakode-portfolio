import { LineReveal, Reveal } from "@/components/ui/Reveal";
import CtaLink from "@/components/ui/CtaLink";
import HeroComposition from "./HeroComposition";

export default function Hero() {
  return (
    // Fixed header is 4.5rem; the hero reserves it, then centres its content in the remaining viewport.
    <section className="relative isolate overflow-hidden bg-canvas">
      <div aria-hidden className="grid-paper absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className="container-page grid min-h-[100svh] items-center gap-12 pt-[calc(4.5rem+2.5rem)] pb-16 lg:grid-cols-12 lg:gap-8 lg:pb-20">
        <div className="relative z-10 lg:col-span-7">
          <Reveal y={10} delay={0.1} className="mb-7 flex items-center gap-3">
            <span aria-hidden className="h-[3px] w-8 bg-lemon" />
            <span className="eyebrow !text-navy">Custom software · Business &amp; personal</span>
          </Reveal>
          <LineReveal
            lines={[<span key="a">Making business <span className="text-blue-deep">easier.</span></span>, <span key="b">Making everyday <span className="mark-accent">life simpler.</span></span>]}
            className="text-[clamp(2.3rem,4.7vw,4.3rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-navy"
            delay={0.15}
          />
          <Reveal delay={0.8} y={16} className="mt-8 max-w-lg text-[1.1rem] leading-relaxed text-muted">
            <p>
              We build custom software, intelligent systems and digital solutions that reduce manual work, simplify complicated processes
              and make everyday life easier.
            </p>
          </Reveal>
          <Reveal delay={1} y={12} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <CtaLink href="/contact" location="hero">Show us what&apos;s slowing you down</CtaLink>
            <CtaLink href="/our-work" variant="ghost" arrow={false} location="hero">Explore our work</CtaLink>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <HeroComposition />
        </div>
      </div>
    </section>
  );
}
