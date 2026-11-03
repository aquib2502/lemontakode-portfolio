import { SITE } from "@/content/site";
import { publishedProjects } from "@/content/projects";

const PAGES = ["", "/what-we-do", "/business-solutions", "/personal-solutions", "/our-work", "/case-studies", "/about-us", "/contact", "/privacy"];

export default function sitemap() {
  const now = new Date();
  return [
    ...PAGES.map((p) => ({ url: `${SITE.url}${p}`, lastModified: now, priority: p === "" ? 1 : 0.7 })),
    ...publishedProjects().map((p) => ({ url: `${SITE.url}/case-studies/${p.slug}`, lastModified: now, priority: 0.6 })),
  ];
}
