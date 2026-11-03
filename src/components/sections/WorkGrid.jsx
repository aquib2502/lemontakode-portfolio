"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import ProjectStage from "@/components/ui/ProjectStage";
import { track } from "@/lib/analytics";

// Varied proportions so the grid never reads as identical cards.
const SPANS = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];

export default function WorkGrid({ projects, filters }) {
  const [active, setActive] = useState("All");
  const reduce = useReducedMotion();
  const shown = useMemo(() => (active === "All" ? projects : projects.filter((p) => p.category === active)), [active, projects]);

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="relative flex flex-wrap gap-x-1 gap-y-2 border-b border-line">
        <LayoutGroup>
          {filters.map((f) => {
            const on = active === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setActive(f);
                  track("portfolio_filter", { filter: f });
                }}
                className={`relative min-h-11 px-4 py-3 text-[0.95rem] transition-colors ${on ? "text-ink" : "text-muted hover:text-ink"}`}
              >
                {f}
                {on && <motion.span layoutId="filter-underline" className="absolute inset-x-4 -bottom-px h-[2px] bg-accent" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
              </button>
            );
          })}
        </LayoutGroup>
        <p className="ml-auto self-center pr-1 font-mono text-[0.72rem] text-muted" aria-live="polite">
          {shown.length} {shown.length === 1 ? "project" : "projects"}
        </p>
      </div>

      {shown.length === 0 ? (
        <p className="py-20 text-muted">Nothing here yet — we add new work as it is confirmed.</p>
      ) : (
        <motion.ul layout={!reduce} className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-12 md:gap-y-24">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <motion.li
                key={p.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className={`group/project ${SPANS[i % SPANS.length]} ${i % 2 === 1 ? "md:mt-24" : ""}`}
              >
                <Link
                  href={`/case-studies/${p.slug}`}
                  onClick={() => track("project_click", { project: p.slug, from: "grid" })}
                  className="block"
                  aria-label={`${p.name} — ${p.category}. Read the case study`}
                >
                  <ProjectStage project={p} number={String(projects.indexOf(p) + 1).padStart(2, "0")} size="sm" />
                  <div className="mt-6 flex items-start justify-between gap-6">
                    <div>
                      <p className="eyebrow">{p.category} · {p.kind}</p>
                      <h3 className="display-m mt-3 !text-[1.7rem]">{p.name}</h3>
                      <p className="mt-3 max-w-md text-muted">{p.summary}</p>
                    </div>
                    <span
                      aria-hidden
                      className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line-strong transition-all duration-300 group-hover/project:border-accent group-hover/project:bg-accent group-focus-within/project:bg-accent"
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 12L12 4M6 4h6v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </span>
                  </div>
                </Link>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  );
}
