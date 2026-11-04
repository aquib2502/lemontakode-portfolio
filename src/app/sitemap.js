import { SITE } from "@/content/site";
import { publishedProjects } from "@/content/projects";

// Update the date when a page's content meaningfully changes (a fresh `new Date()` on every build misleads crawlers).
const LAST_UPDATED = new Date("2026-11-04");

const PAGES = [
  ["", 1, "weekly"],
  ["/what-we-do", 0.9, "monthly"],
  ["/solutions", 0.9, "monthly"],
  ["/our-work", 0.8, "monthly"],
  ["/about-us", 0.7, "yearly"],
  ["/contact", 0.8, "yearly"],
  ["/privacy", 0.3, "yearly"],
];

export default function sitemap() {
  return [
    ...PAGES.map(([p, priority, changeFrequency]) => ({ url: `${SITE.url}${p}`, lastModified: LAST_UPDATED, changeFrequency, priority })),
    ...publishedProjects().map((p) => ({ url: `${SITE.url}/case-studies/${p.slug}`, lastModified: LAST_UPDATED, changeFrequency: "yearly", priority: 0.6 })),
  ];
}
