"use client";

import Link from "next/link";
import { Reveal } from "./Reveal";
import ProjectStage from "./ProjectStage";
import { track } from "@/lib/analytics";

/**
 * One large, editorial project entry. `index` drives the layout so
 * consecutive projects never look the same (image side + proportions alternate).
 */
export default function ProjectFeature({ project, index }) {
  const flip = index % 2 === 1;
  const wide = index % 2 === 0;
  return (
    <article className="group/project grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <Link
        href={`/case-studies/${project.slug}`}
        onClick={() => track("project_click", { project: project.slug, from: "feature" })}
        className={`block ${wide ? "lg:col-span-7" : "lg:col-span-6"} ${flip ? "lg:order-2 lg:col-start-7" : ""}`}
        aria-label={`${project.name} — read the case study`}
      >
        <ProjectStage project={project} number={String(index + 1).padStart(2, "0")} />
      </Link>

      <Reveal className={`${wide ? "lg:col-span-5" : "lg:col-span-5 lg:col-start-1"} ${flip ? "lg:order-1" : ""}`}>
        <p className="font-mono text-[0.8rem] text-blue-deep">{String(index + 1).padStart(2, "0")} — {project.category}</p>
        <h3 className="display-m mt-4">{project.name}</h3>
        <p className="mt-5 max-w-md text-[1.05rem] text-muted">{project.summary}</p>

        <dl className="mt-8 space-y-5 border-t border-line pt-6 text-[0.95rem]">
          <div className="grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-6">
            <dt className="eyebrow pt-1">The problem</dt>
            <dd className="text-ink-soft">{project.problem}</dd>
          </div>
          <div className="grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-6">
            <dt className="eyebrow pt-1">What we built</dt>
            <dd className="text-ink-soft">{project.built}</dd>
          </div>
        </dl>

        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
          {project.capabilities.map((c) => (
            <li key={c} className="flex items-center gap-2">
              <span aria-hidden className="h-1 w-1 rounded-full bg-accent" />
              {c}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-[0.95rem] font-medium">
          <Link href={`/case-studies/${project.slug}`} className="link-u" onClick={() => track("project_click", { project: project.slug, from: "link" })}>
            Read the case study →
          </Link>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="link-u text-muted hover:text-ink">
              Visit live site ↗
            </a>
          )}
        </div>
      </Reveal>
    </article>
  );
}
