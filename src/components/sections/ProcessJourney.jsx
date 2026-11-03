"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PROCESS_STEPS } from "@/content/solutions";

const L = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };

// A distinct visual state for each stage. Abstract on purpose — they illustrate the stage, not a client project.
const VISUALS = [
  // Understand — scattered notes being gathered into a clear picture
  () => (
    <svg viewBox="0 0 320 200" className="h-full w-full" {...L}>
      <rect x="30" y="40" width="70" height="46" rx="3" transform="rotate(-6 65 63)" strokeOpacity=".5" />
      <rect x="120" y="28" width="70" height="46" rx="3" transform="rotate(4 155 51)" strokeOpacity=".5" />
      <rect x="60" y="112" width="70" height="46" rx="3" transform="rotate(5 95 135)" strokeOpacity=".5" />
      <path d="M200 100h36" strokeDasharray="3 6" />
      <circle cx="268" cy="100" r="34" /><circle cx="268" cy="100" r="8" fill="#ffc928" stroke="none" />
      <path d="M292 124l16 16" />
    </svg>
  ),
  // Design — wireframe
  () => (
    <svg viewBox="0 0 320 200" className="h-full w-full" {...L}>
      <rect x="40" y="24" width="240" height="152" rx="4" />
      <path d="M40 52h240M104 52v124" strokeOpacity=".5" />
      <rect x="120" y="68" width="148" height="30" rx="2" fill="#ffc928" stroke="none" fillOpacity=".9" />
      <path d="M120 116h148M120 132h110M120 148h80M56 72h36M56 90h36M56 108h36" strokeOpacity=".55" />
    </svg>
  ),
  // Build — blocks assembling
  () => (
    <svg viewBox="0 0 320 200" className="h-full w-full" {...L}>
      <rect x="40" y="130" width="70" height="46" rx="3" />
      <rect x="120" y="130" width="70" height="46" rx="3" />
      <rect x="200" y="130" width="70" height="46" rx="3" strokeOpacity=".45" strokeDasharray="4 6" />
      <rect x="80" y="76" width="70" height="46" rx="3" fill="#ffc928" stroke="none" />
      <rect x="160" y="76" width="70" height="46" rx="3" />
      <path d="M118 40l-18 18 18 18M172 40l18 18-18 18" />
    </svg>
  ),
  // Launch — path up to a flag
  () => (
    <svg viewBox="0 0 320 200" className="h-full w-full" {...L}>
      <path d="M30 170h260" strokeOpacity=".4" />
      <path d="M50 160c40 0 40-50 80-50s40-50 80-50" strokeDasharray="4 6" />
      <circle cx="50" cy="160" r="5" fill="currentColor" stroke="none" /><circle cx="130" cy="110" r="5" fill="currentColor" stroke="none" />
      <path d="M210 60V28" /><path d="M210 28h40l-8 12 8 12h-40" fill="#ffc928" stroke="none" />
      <path d="M262 150l8 8 16-18" />
    </svg>
  ),
  // Improve — loop
  () => (
    <svg viewBox="0 0 320 200" className="h-full w-full" {...L}>
      <path d="M90 70a70 52 0 0 1 140 0" /><path d="M222 56l8 14-16 3" />
      <path d="M230 130a70 52 0 0 1-140 0" /><path d="M98 144l-8-14 16-3" />
      <rect x="130" y="82" width="60" height="36" rx="3" fill="#ffc928" stroke="none" />
      <path d="M142 100h36" stroke="#081d3a" />
    </svg>
  ),
];

/** Five-stage process as an interactive timeline: animated progress line, changing visual state, keyboard accessible tabs. */
export default function ProcessJourney() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const tabs = useRef([]);
  const step = PROCESS_STEPS[i];
  const Visual = VISUALS[i];

  const onKey = (e) => {
    const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const n = (i + dir + PROCESS_STEPS.length) % PROCESS_STEPS.length;
    setI(n);
    tabs.current[n]?.focus();
  };

  return (
    <div>
      {/* timeline */}
      <div className="relative">
        <div aria-hidden className="absolute left-0 right-0 top-[1.15rem] h-px bg-white/20" />
        <motion.div
          aria-hidden
          className="absolute left-0 top-[1.15rem] h-[3px] origin-left bg-lemon"
          style={{ width: "100%" }}
          initial={false}
          animate={{ scaleX: i / (PROCESS_STEPS.length - 1) }}
          transition={{ duration: reduce ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] }}
        />
        <div role="tablist" aria-label="Our process" onKeyDown={onKey} className="relative flex justify-between">
          {PROCESS_STEPS.map((s, k) => {
            const on = k === i;
            const done = k < i;
            return (
              <button
                key={s.title}
                ref={(el) => (tabs.current[k] = el)}
                role="tab"
                id={`proc-tab-${k}`}
                aria-selected={on}
                aria-controls="proc-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setI(k)}
                className="group flex min-w-11 flex-col items-start text-left first:items-start last:items-end"
              >
                <span className={`grid h-[2.3rem] w-[2.3rem] place-items-center rounded-full border-2 font-mono text-[0.72rem] transition-all duration-500 ${on ? "scale-110 border-lemon bg-lemon text-navy" : done ? "border-lemon bg-navy text-lemon" : "border-white/30 bg-navy text-white/70 group-hover:border-white"}`}>
                  {done ? "✓" : String(k + 1).padStart(2, "0")}
                </span>
                <span className={`mt-4 hidden text-[1.05rem] font-medium transition-colors sm:block ${on ? "text-white" : "text-white/50 group-hover:text-white/80"}`}>{s.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* active stage */}
      <div id="proc-panel" role="tabpanel" aria-labelledby={`proc-tab-${i}`} className="mt-12 grid items-center gap-10 md:mt-16 lg:grid-cols-12 lg:gap-16">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={i}
            className="lg:col-span-6"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-mono text-[0.8rem] text-lemon">Stage {String(i + 1).padStart(2, "0")} of 05</p>
            <h3 className="mt-4 text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-none tracking-[-0.045em]">{step.title}</h3>
            <p className="mt-6 max-w-md text-[1.1rem] text-white/80">{step.body}</p>
            <p className="mt-5 max-w-md border-l-[3px] border-lemon pl-4 text-[0.95rem] text-white/60">{step.doing}</p>
            <div className="mt-8 flex gap-3">
              <button type="button" onClick={() => setI((v) => Math.max(0, v - 1))} disabled={i === 0} className="btn btn-ghost !border-white/30 !text-white disabled:opacity-30" aria-label="Previous stage">←</button>
              <button type="button" onClick={() => setI((v) => Math.min(PROCESS_STEPS.length - 1, v + 1))} disabled={i === PROCESS_STEPS.length - 1} className="btn btn-yellow" aria-label="Next stage">Next stage →</button>
            </div>
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`v${i}`}
            aria-hidden
            className="grid-paper-dark aspect-[8/5] rounded-[8px] border border-white/10 bg-white/[0.04] p-6 text-white lg:col-span-6"
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <Visual />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
