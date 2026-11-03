import { LineReveal, Reveal } from "@/components/ui/Reveal";

/** Inner-page hero. Reserves space for the fixed header, one h1, restrained entrance. */
export default function PageHero({ eyebrow, lines, children, actions }) {
  return (
    <section className="relative isolate overflow-hidden pt-[calc(4.5rem+3.5rem)] pb-16 md:pt-[calc(4.5rem+6rem)] md:pb-24">
      <div aria-hidden className="grid-paper absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
      <div aria-hidden className="absolute -right-24 -top-24 -z-10 h-[22rem] w-[22rem] rounded-full bg-lemon md:h-[32rem] md:w-[32rem]" />
      <svg aria-hidden className="absolute right-10 top-40 -z-10 hidden w-56 text-blue md:block" viewBox="0 0 160 60" fill="none"><path d="M2 50h50l16-40h40l16 40h34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><circle cx="2" cy="50" r="4" fill="currentColor" /><circle cx="158" cy="50" r="4" fill="currentColor" /></svg>
      <div className="container-page">
        {eyebrow && <Reveal y={8} className="mb-6 flex items-center gap-3"><span aria-hidden className="h-[3px] w-8 bg-navy" /><span className="eyebrow !text-navy">{eyebrow}</span></Reveal>}
        <LineReveal lines={lines} className="display-xl max-w-5xl" delay={0.05} />
        {children && (
          <Reveal delay={0.5} className="lead mt-8 !max-w-2xl">
            {children}
          </Reveal>
        )}
        {actions && (
          <Reveal delay={0.65} y={10} className="mt-10 flex flex-col gap-3 sm:flex-row">
            {actions}
          </Reveal>
        )}
      </div>
    </section>
  );
}
