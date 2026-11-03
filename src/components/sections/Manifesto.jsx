"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const LINES = [
  ["Technology should", false],
  ["make complicated", false],
  ["things feel ", false],
];

const N = 9;
const W = 480;
const H = 200;

function pathFor(i, order) {
  // order: 0 = tangled, 1 = straight & organised
  const y0 = 18 + i * ((H - 36) / (N - 1));
  const amp = (1 - order) * (18 + (i % 3) * 14);
  const freq = 22 + (i % 4) * 9;
  let d = "";
  for (let x = 0; x <= W; x += 8) {
    const y = y0 + amp * Math.sin(x / freq + i * 1.7) + (1 - order) * 10 * Math.cos(x / (freq * 1.6) + i);
    d += `${x === 0 ? "M" : "L"}${x},${y.toFixed(1)} `;
  }
  return d;
}

function TransformLine({ i, progress, reduce }) {
  const d = useTransform(progress, (p) => pathFor(i, reduce ? 1 : p));
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={i % 3 === 0 ? "#ffc928" : "#ffffff"}
      strokeOpacity={i % 3 === 0 ? 1 : 0.35}
      strokeWidth={i % 3 === 0 ? 2.2 : 1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

/** Oversized manifesto + a scroll-driven transformation of tangled lines into an ordered system. */
export default function Manifesto() {
  const root = useRef(null);
  const visual = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: visual, offset: ["start 85%", "center 45%"] });

  // GSAP: scrubbed word-by-word emphasis on the headline (the one involved scroll sequence in this section)
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ctx;
    let off = false;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (off) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        gsap.fromTo(
          "[data-w]",
          { opacity: 0.18 },
          { opacity: 1, stagger: 0.12, ease: "none", scrollTrigger: { trigger: el, start: "top 70%", end: "top 15%", scrub: 0.5 } }
        );
      }, el);
    })();
    return () => {
      off = true;
      ctx && ctx.revert();
    };
  }, []);

  let wi = 0;
  const word = (w, extra = "") => (
    <span key={`${w}-${wi}`} data-w className={`inline-block ${extra}`}>
      {w}&nbsp;
    </span>
  );

  return (
    <section ref={root} className="on-dark relative isolate overflow-hidden bg-navy text-white" aria-labelledby="manifesto">
      <div aria-hidden className="grid-paper-dark absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_at_30%_20%,black,transparent_70%)]" />
      <div className="container-page section-y">
        <p className="eyebrow !text-lemon">Our belief</p>
        <h2 id="manifesto" className="mt-8 text-[clamp(2.6rem,8.4vw,8rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
          {LINES.map(([line]) => (
            <span key={line} className="block">
              {line.trim().split(" ").map((w) => word(w))}
            </span>
          ))}
          <span className="block">
            <span data-w className="inline-block text-lemon">simple.</span>
          </span>
        </h2>

        <div ref={visual} className="mt-20 grid items-end gap-12 lg:mt-28 lg:grid-cols-12 lg:gap-16">
          <div className="max-w-md space-y-5 text-[1.08rem] text-white/75 lg:col-span-5">
            <p className="text-[1.5rem] font-medium leading-snug text-white">Too much time goes into work that shouldn&apos;t be manual.</p>
            <p>
              Your business shouldn&apos;t depend on endless spreadsheets, repetitive data entry, scattered messages, or people manually
              tracking every little task. And your everyday life shouldn&apos;t be complicated by tools that don&apos;t work the way you need them to.
            </p>
            <p className="font-medium text-lemon">That&apos;s where we come in.</p>
          </div>

          <figure className="lg:col-span-7" aria-label="Illustration: tangled lines straightening into an organised set of lines as you scroll.">
            <div className="rounded-[8px] border border-white/10 bg-white/[0.03] p-5 sm:p-8">
              <div className="mb-4 flex justify-between font-mono text-[0.66rem] uppercase tracking-[0.08em] text-white/50">
                <span>Manual &amp; scattered</span>
                <span className="text-lemon">Organised &amp; automatic</span>
              </div>
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible" role="presentation">
                {Array.from({ length: N }, (_, i) => (
                  <TransformLine key={i} i={i} progress={scrollYProgress} reduce={reduce} />
                ))}
              </svg>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
