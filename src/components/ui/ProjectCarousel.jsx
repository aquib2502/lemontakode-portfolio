"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import LazyVideo from "./LazyVideo";
import { VisitSite } from "./ProjectFeature";
import { track } from "@/lib/analytics";

const INTERVAL = 5000;

/** Position of a card relative to the focused one, wrapped so the row loops: -1 = left, 0 = centre, 1 = right. */
function offsetOf(i, active, n) {
  let d = i - active;
  if (d > n / 2) d -= n;
  if (d < -n / 2) d += n;
  return d;
}

function poseFor(d) {
  if (d === 0) return { x: "0%", scale: 1, rotateY: 0, opacity: 1, zIndex: 3 };
  if (Math.abs(d) === 1) return { x: `${d * 64}%`, scale: 0.8, rotateY: d * -26, opacity: 0.45, zIndex: 2 };
  return { x: `${Math.sign(d) * 90}%`, scale: 0.6, rotateY: Math.sign(d) * -32, opacity: 0, zIndex: 1 };
}

/**
 * Auto-advancing 3D coverflow of projects. The focused project sits flat in the centre, its neighbours tilt
 * away, and its details appear underneath. Pauses on hover/focus and when the tab is hidden; no autoplay for
 * reduced-motion users. Order follows the order of `projects`.
 */
export default function ProjectCarousel({ projects }) {
  const n = projects.length;
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);

  const go = useCallback((i) => setActive(((i % n) + n) % n), [n]);

  useEffect(() => {
    const onVis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (reduce || paused || hidden || n < 2) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % n), INTERVAL);
    return () => clearTimeout(t);
  }, [active, reduce, paused, hidden, n]);

  const current = projects[active];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected projects"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(active + 1);
        if (e.key === "ArrowLeft") go(active - 1);
      }}
    >
      {/* stage */}
      <div className="relative mx-auto h-[17.5rem] max-w-6xl overflow-hidden sm:h-[23rem] lg:h-[30rem]" style={{ perspective: "1600px" }}>
        {projects.map((p, i) => {
          const d = offsetOf(i, active, n);
          const isActive = d === 0;
          const host = p.liveUrl ? p.liveUrl.replace("https://", "").replace(/\/$/, "") : "screen recording";
          const card = (
            <div className="overflow-hidden rounded-[8px] border border-navy/15 bg-white shadow-[0_30px_70px_-30px_rgb(8_29_58/0.4)]">
              <div className="overflow-hidden">
                <div className="flex items-center gap-1.5 border-b border-navy/10 bg-[#f5f4ef] px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-navy/20" /><span className="h-2 w-2 rounded-full bg-navy/20" /><span className="h-2 w-2 rounded-full bg-navy/20" />
                  <span className="ml-3 flex-1 truncate rounded bg-white/80 px-2 py-0.5 font-mono text-[0.62rem] text-navy/60">{host}</span>
                </div>
                <div style={{ aspectRatio: "16/10" }} className="bg-surface">
                  <LazyVideo src={p.media.src} poster={p.media.poster} alt={p.media.alt} active={isActive} className="h-full w-full object-cover object-top" />
                </div>
              </div>
              <p className="border-t border-navy/10 bg-white px-4 py-3 text-[0.9rem] font-medium text-navy">{p.name}</p>
            </div>
          );
          return (
            <motion.div
              key={p.slug}
              initial={false}
              animate={poseFor(d)}
              transition={{ duration: reduce ? 0 : 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-0 top-0 mx-auto w-[78%] max-w-[36rem] sm:w-[62%]"
              style={{ transformStyle: "preserve-3d", pointerEvents: Math.abs(d) > 1 ? "none" : "auto" }}
              aria-hidden={!isActive}
            >
              {isActive ? (
                <Link
                  href={`/case-studies/${p.slug}`}
                  onClick={() => track("project_click", { project: p.slug, from: "carousel" })}
                  aria-label={p.name}
                  className="block"
                >
                  {card}
                </Link>
              ) : (
                <button type="button" onClick={() => go(i)} aria-label={`Show ${p.name}`} tabIndex={-1} className="block w-full cursor-pointer text-left">
                  {card}
                </button>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* details of the focused project */}
      <div className="mx-auto mt-8 max-w-2xl text-center md:mt-10" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.slug}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="eyebrow flex items-center justify-center gap-2"><span aria-hidden className="h-1.5 w-1.5 rounded-full bg-navy" />{current.category} · {current.kind}</p>
            <h3 className="display-m mt-3">{current.name}</h3>
            <p className="mx-auto mt-4 max-w-xl text-[1.05rem] text-muted">{current.summary}</p>
            <ul className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm text-muted">
              {current.capabilities.map((c) => (
                <li key={c} className="flex items-center gap-2"><span aria-hidden className="h-1 w-1 rounded-full bg-navy/40" />{c}</li>
              ))}
            </ul>
            <VisitSite project={current} from="carousel" className="mt-6" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* controls */}
      <div className="mt-8 flex items-center justify-center gap-4">
        <button type="button" onClick={() => go(active - 1)} aria-label="Previous project" className="grid h-10 w-10 place-items-center rounded-full border border-line-strong transition-colors hover:border-navy hover:bg-navy hover:text-white">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden><path d="M13 8H3M7 4L3 8l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <div className="flex items-center gap-2" role="group" aria-label="Choose project">
          {projects.map((p, i) => (
            <button key={p.slug} type="button" onClick={() => go(i)} aria-label={p.name} aria-current={i === active ? "true" : undefined} className="grid h-6 place-items-center px-0.5">
              <span className={`block h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-8 bg-navy" : "w-1.5 bg-navy/25"}`} />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => go(active + 1)} aria-label="Next project" className="grid h-10 w-10 place-items-center rounded-full border border-line-strong transition-colors hover:border-navy hover:bg-navy hover:text-white">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
    </div>
  );
}
