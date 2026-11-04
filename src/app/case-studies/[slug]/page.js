import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMeta, breadcrumbLd, webPageLd, ORG_ID } from "@/lib/seo";
import { notFound } from "next/navigation";
import ClosingCta from "@/components/sections/ClosingCta";
import CtaLink from "@/components/ui/CtaLink";
import ProjectStage from "@/components/ui/ProjectStage";
import { LineReveal, Reveal } from "@/components/ui/Reveal";
import { getProject, publishedProjects } from "@/content/projects";

export function generateStaticParams() {
  return publishedProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMeta({
    title: `${project.name}: ${project.category} ${project.kind} Case Study`,
    description: project.summary,
    path: `/case-studies/${project.slug}`,
    keywords: [project.name, `${project.category.toLowerCase()} software`, ...(project.capabilities || [])],
  });
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const related = (project.related || []).map(getProject).filter(Boolean);

  const path = `/case-studies/${project.slug}`;
  const ld = [
    {
      ...webPageLd({ type: "WebPage", name: `${project.name} case study`, description: project.summary, path }),
      mainEntity: {
        "@type": "CreativeWork",
        name: project.name,
        description: `${project.problem} ${project.built}`,
        creator: { "@id": ORG_ID },
        genre: `${project.category} ${project.kind}`,
        keywords: (project.capabilities || []).join(", "),
        ...(project.liveUrl ? { url: project.liveUrl } : {}),
      },
    },
    breadcrumbLd([["Home", "/"], ["Our Work", "/our-work"], [project.name, path]]),
  ];

  return (
    <>
      {ld.map((d, i) => <JsonLd key={i} data={d} />)}
      <article>
        <header className="pt-[calc(4.5rem+3rem)] pb-12 md:pt-[calc(4.5rem+5rem)] md:pb-16">
          <div className="container-page">
            <Reveal y={6} className="eyebrow mb-6">
              <Link href="/our-work" className="link-u">Our work</Link> / {project.category} · {project.kind}
            </Reveal>
            <LineReveal lines={[project.name]} className="display-xl max-w-5xl" />
            <Reveal delay={0.4} className="lead mt-8 !max-w-2xl"><p>{project.summary}</p></Reveal>
          </div>
        </header>

        <div className="container-page">
          <div className="group/project"><ProjectStage project={{ ...project, ratio: "16/9" }} number={String(publishedProjects().indexOf(project) + 1).padStart(2, "0")} cta={false} /></div>
        </div>

        <div className="container-page section-y !pb-8 grid gap-14 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <dl className="space-y-6 border-t border-line pt-6 text-[0.95rem] lg:sticky lg:top-32">
              <div><dt className="eyebrow mb-1">Category</dt><dd>{project.category}</dd></div>
              <div><dt className="eyebrow mb-1">Type</dt><dd>{project.kind}</dd></div>
              {project.liveUrl && (
                <div>
                  <dt className="eyebrow mb-1">Live site</dt>
                  <dd><a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="link-u">{project.liveUrl.replace("https://", "")} ↗</a></dd>
                </div>
              )}
            </dl>
          </aside>

          <div className="space-y-16 lg:col-span-8 lg:col-start-5">
            <Reveal>
              <h2 className="display-m">The problem</h2>
              <p className="mt-5 max-w-2xl text-[1.1rem] text-muted">{project.problem}</p>
            </Reveal>
            <Reveal>
              <h2 className="display-m">What we built</h2>
              <p className="mt-5 max-w-2xl text-[1.1rem] text-muted">{project.built}</p>
            </Reveal>
            <Reveal>
              <h2 className="display-m">What it can do</h2>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {project.capabilities.map((c) => (
                  <li key={c} className="flex items-center gap-4 py-4 text-[1.02rem]">
                    <span aria-hidden className="h-px w-5 bg-accent" />{c}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="flex flex-wrap gap-3">
              <CtaLink href="/contact" location="case-study">Build something similar</CtaLink>
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Visit Website ↗</a>
              )}
            </Reveal>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section-y border-t border-line">
          <div className="container-page">
            <p className="eyebrow mb-8">More work</p>
            <ul className="border-t border-line-strong">
              {related.map((p) => (
                <li key={p.slug} className="border-b border-line-strong">
                  <Link href={`/case-studies/${p.slug}`} className="group flex items-baseline justify-between gap-6 py-8">
                    <span className="display-m transition-transform duration-500 group-hover:translate-x-2">{p.name}</span>
                    <span className="text-muted">{p.category} →</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <ClosingCta location="case-study-closing" cta="Start a conversation" />
    </>
  );
}
