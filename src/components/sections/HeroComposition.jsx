"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { DashboardPanel, IllustrationCaption, PhonePanel, WorkflowPanel } from "@/components/visuals/Panels";

const EASE = [0.16, 1, 0.3, 1];

/** Layered interface composition with gentle scroll parallax. Concept illustration only. */
export default function HeroComposition() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yBack = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 40]);
  const yMid = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -50]);
  const yFront = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -110]);

  const enter = (delay, from = { y: 40 }) => (reduce ? {} : { initial: { opacity: 0, ...from }, animate: { opacity: 1, x: 0, y: 0 }, transition: { delay, duration: 1, ease: EASE } });

  return (
    <figure ref={ref} className="relative mx-auto w-full max-w-[40rem] lg:max-w-none" aria-label="Illustration: a dashboard, an automated workflow and a mobile app layered together.">
      {/* brand shapes */}
      <motion.div style={{ y: yBack }} aria-hidden className="absolute -right-4 -top-6 h-[78%] w-[62%] rounded-bl-[8rem] bg-lemon sm:-right-8" />
      <motion.svg style={{ y: yBack }} aria-hidden className="absolute -left-6 bottom-6 w-40 text-blue" viewBox="0 0 160 60" fill="none">
        <path d="M2 50h50l16-40h40l16 40h34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="2" cy="50" r="4" fill="currentColor" />
        <circle cx="158" cy="50" r="4" fill="currentColor" />
      </motion.svg>

      <div className="relative pb-24 pt-10 sm:pb-28 sm:pt-14">
        <motion.div style={{ y: yMid }} className="relative z-10 ml-auto w-[88%]">
          <motion.div {...enter(0.5)}>
            <div className="bob-slow"><DashboardPanel /></div>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: yFront }} className="absolute -left-2 bottom-0 z-20 w-[62%] sm:left-0 sm:w-[54%]">
          <motion.div {...enter(0.8, { y: 50, x: -20 })}>
            <div className="bob"><WorkflowPanel /></div>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: yFront }} className="absolute -right-1 bottom-6 z-20 hidden sm:block sm:right-2">
          <motion.div {...enter(1, { y: 60 })}>
            <PhonePanel title="Today" className="scale-[0.82] origin-bottom-right" />
          </motion.div>
        </motion.div>
      </div>
      <figcaption>
        <IllustrationCaption className="text-navy/55">Illustration · the kind of system we build</IllustrationCaption>
      </figcaption>
    </figure>
  );
}
