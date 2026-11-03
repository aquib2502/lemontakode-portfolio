"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SERVICES } from "@/content/solutions";
import { DIAGRAMS } from "@/components/visuals/ServiceDiagrams";

function Panel({ service, index }) {
  const Diagram = DIAGRAMS[service.id];
  const { bg, fg, hl } = service.theme;
  const light = bg === "#f5f4ef" || bg === "#ffc928" || bg === "#65a83b";
  return (
    <div className="overflow-hidden rounded-[8px] border border-navy/10" style={{ background: bg, color: fg }}>
      <div className="relative aspect-[4/3] p-6 sm:p-10">
        <span className="absolute left-5 top-4 font-mono text-[0.7rem] tracking-wider opacity-70">{String(index + 1).padStart(2, "0")} / 08</span>
        <Diagram fg={fg} hl={hl} />
      </div>
      <div className={`border-t p-6 ${light ? "border-navy/15" : "border-white/15"}`}>
        <p className="text-[1.05rem] font-medium leading-snug">{service.plain}</p>
        <ul className="mt-5 space-y-2 text-[0.92rem] leading-snug">
          {service.examples.map((e) => (
            <li key={e} className="flex gap-3">
              <span aria-hidden className="mt-[0.6em] h-[2px] w-3 shrink-0" style={{ background: hl === "#ffffff" ? fg : hl }} />
              <span className="opacity-90">{e}</span>
            </li>
          ))}
        </ul>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technical scope">
          {service.tech.map((t) => (
            <li key={t} className={`rounded-full border px-3 py-1 font-mono text-[0.68rem] ${light ? "border-navy/25" : "border-white/30"}`}>{t}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Interactive services: hover/focus/click a row to bring its diagram forward. Sticky panel on desktop, inline on mobile. */
export default function ServicesShowcase() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const fade = reduce ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 }, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } };

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
      <ul className="border-t border-line-strong lg:col-span-6" role="list">
        {SERVICES.map((s, i) => {
          const on = active === i;
          return (
            <li key={s.id} className="border-b border-line-strong">
              <h3>
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={`svc-${s.id}`}
                  onClick={() => setActive(i)}
                  onMouseEnter={(e) => e.nativeEvent.pointerType !== "touch" && setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group flex w-full items-center gap-5 py-5 text-left md:gap-8 md:py-6"
                >
                  <span className={`font-mono text-[0.8rem] transition-colors ${on ? "text-blue-deep" : "text-muted"}`}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={`flex-1 text-[clamp(1.25rem,2.2vw,1.9rem)] font-semibold leading-tight tracking-[-0.03em] transition-all duration-300 ${on ? "translate-x-2 text-navy" : "text-navy/55 group-hover:text-navy"}`}>
                    {s.name}
                  </span>
                  <span aria-hidden className={`h-[3px] shrink-0 bg-lemon transition-all duration-500 ${on ? "w-10" : "w-0"}`} />
                </button>
              </h3>
              {/* inline panel — small screens only */}
              <div id={`svc-${s.id}`} role="region" aria-label={s.name} className="lg:hidden">
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div key="m" initial={reduce ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={reduce ? undefined : { height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
                      <div className="pb-8"><Panel service={s} index={i} /></div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="hidden lg:col-span-6 lg:block" aria-live="polite">
        <div className="sticky top-28">
          <AnimatePresence mode="wait">
            <motion.div key={SERVICES[active].id} {...fade}>
              <Panel service={SERVICES[active]} index={active} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
