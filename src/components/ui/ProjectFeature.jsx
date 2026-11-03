"use client";

import Link from "next/link";
import { Reveal } from "./Reveal";
import ProjectStage from "./ProjectStage";
import { track } from "@/lib/analytics";

/** Compact "Visit Website" button. Renders nothing for projects without a public site. */
export function VisitSite({ project, from, className = "" }) {
  if (!project.liveUrl) return null;
  return (
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("project_click", { project: project.slug, from })}
      className={`btn ${className}`}
    >
      Visit Website
      <svg className="btn-arrow" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden><path d="M4 12L12 4M6 4h6v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </a>
  );
}

/**
 * One compact editorial project entry: recording on one side, summary + Visit Website on the other.
 * `index` alternates the image side so consecutive projects never look the same.
 * The full write-up lives on the project's own page, reached by clicking the recording.
 */
export default function ProjectFeature({ project, index }) {
  const flip = index % 2 === 1;
  return (
    <article className="group/project grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <Link
        href={`/case-studies/${project.slug}`}
        onClick={() => track("project_click", { project: project.slug, from: "feature" })}
        className={`block lg:col-span-7 ${flip ? "lg:order-2" : ""}`}
        aria-label={project.name}
      >
        <ProjectStage project={project} number={String(index + 1).padStart(2, "0")} size="sm" cta={false} />
      </Link>

      <Reveal className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <p className="font-mono text-[0.8rem] text-blue-deep">{String(index + 1).padStart(2, "0")} — {project.category}</p>
        <h3 className="display-m mt-3">{project.name}</h3>
        <p className="mt-4 max-w-md text-[1.05rem] text-muted">{project.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
          {project.capabilities.map((c) => (
            <li key={c} className="flex items-center gap-2">
              <span aria-hidden className="h-1 w-1 rounded-full bg-accent" />
              {c}
            </li>
          ))}
        </ul>
        <VisitSite project={project} from="feature" className="mt-7" />
      </Reveal>
    </article>
  );
}
