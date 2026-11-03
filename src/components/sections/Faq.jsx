import SectionHead from "@/components/ui/SectionHead";

/** Native <details> keeps this accessible and works without JS. */
export default function Faq({ items }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
  return (
    <section className="section-y border-t border-line bg-surface" aria-labelledby="faq-title">
      <div className="container-page grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHead eyebrow="Questions" title={<span id="faq-title">Practical questions, plainly answered.</span>} />
        </div>
        <div className="lg:col-span-8">
          <div className="border-t border-line-strong">
            {items.map((item) => (
              <details key={item.q} className="group border-b border-line-strong">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[1.1rem] font-medium marker:hidden [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line-strong transition-transform duration-300 group-open:rotate-45 group-open:border-accent group-open:bg-accent">+</span>
                </summary>
                <p className="max-w-2xl pb-7 text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
