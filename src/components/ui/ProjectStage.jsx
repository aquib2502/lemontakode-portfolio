"use client";

import { motion, useReducedMotion } from "framer-motion";
import LazyVideo from "./LazyVideo";

/**
 * A project's visual stage: a brand-coloured backdrop, an oversized project number,
 * and the genuine screen recording inside a browser frame. Hover scales the recording and reveals the CTA pill.
 * Only real recordings are shown — nothing is mocked.
 */
export default function ProjectStage({ project, number, size = "lg", cta = true, className = "" }) {
  const reduce = useReducedMotion();
  const { media, theme = { bg: "#081d3a", fg: "#ffffff" } } = project;
  const host = project.liveUrl ? project.liveUrl.replace("https://", "") : "screen recording";
  return (
    <div
      className={`relative isolate overflow-hidden rounded-[8px] ${size === "lg" ? "p-5 pt-10 sm:p-10 sm:pt-14 lg:p-14 lg:pt-16" : "p-4 pt-8 sm:p-8 sm:pt-10"} ${className}`}
      style={{ background: theme.bg, color: theme.fg }}
    >
      <span aria-hidden className="pointer-events-none absolute -bottom-6 right-2 -z-10 select-none text-[clamp(7rem,18vw,15rem)] font-semibold leading-none tracking-[-0.06em] opacity-[0.16]">
        {number}
      </span>
      <span className="absolute left-5 top-4 font-mono text-[0.68rem] uppercase tracking-[0.08em] opacity-80 sm:left-10 lg:left-14">
        {project.category} · {project.kind}
      </span>

      <motion.div
        initial={reduce ? false : { clipPath: "inset(0 0 100% 0)", y: 30 }}
        whileInView={{ clipPath: "inset(0 0 0% 0)", y: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="overflow-hidden rounded-[6px] bg-white shadow-[0_40px_80px_-30px_rgb(8_29_58/0.6)]"
      >
        <div className="flex items-center gap-1.5 border-b border-navy/10 bg-[#f5f4ef] px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-navy/20" /><span className="h-2 w-2 rounded-full bg-navy/20" /><span className="h-2 w-2 rounded-full bg-navy/20" />
          <span className="ml-3 truncate font-mono text-[0.62rem] text-navy/55">{host}</span>
        </div>
        <div style={{ aspectRatio: project.ratio || "16/10" }} className="overflow-hidden bg-surface">
          <div className="h-full w-full transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover/project:scale-[1.04]">
            <LazyVideo src={media.src} poster={media.poster} alt={media.alt} className="h-full w-full object-cover object-top" />
          </div>
        </div>
      </motion.div>

      {cta && (
        <span aria-hidden className="absolute bottom-4 right-4 flex translate-y-3 items-center gap-2 rounded-full bg-white px-4 py-2 text-[0.8rem] font-medium text-navy opacity-0 shadow-lg transition-all duration-500 group-hover/project:translate-y-0 group-hover/project:opacity-100 group-focus-within/project:translate-y-0 group-focus-within/project:opacity-100 sm:bottom-6 sm:right-6">
          View case study
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M4 12L12 4M6 4h6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
      )}
    </div>
  );
}
