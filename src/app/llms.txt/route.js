import { SITE } from "@/content/site";
import { SERVICES, FAQ } from "@/content/solutions";
import { publishedProjects } from "@/content/projects";

export const dynamic = "force-static";

// llms.txt: a plain-text summary for AI assistants (ChatGPT, Claude, Perplexity, Gemini, …).
export function GET() {
  const u = (p) => `${SITE.url}${p}`;
  const body = `# ${SITE.name}

> ${SITE.description} LemontaKode works with clients worldwide (including the USA, UK, South Africa, India, the Middle East, Canada and Australia); all work is delivered remotely in English from our base in Kashipur, Uttarakhand, India.

## What LemontaKode does
${SERVICES.map((s) => `- **${s.name}**: ${s.plain}`).join("\n")}

## Who it is for
- Businesses that want to automate repetitive work, connect their tools or run on one organised system.
- Individuals who want a custom digital tool built around their routine.

## Key pages
- [Services](${u("/what-we-do")}): everything we build, in plain language
- [Solutions](${u("/solutions")}): solutions for businesses and for individuals
- [Our work](${u("/our-work")}): case studies
- [About](${u("/about-us")}): who we are and how we work
- [Contact](${u("/contact")}): send an enquiry

## Case studies
${publishedProjects().map((p) => `- [${p.name}](${u(`/case-studies/${p.slug}`)}): ${p.summary}`).join("\n")}

## Frequently asked questions
${FAQ.map((f) => `**${f.q}** ${f.a}`).join("\n\n")}

## Contact
Email: ${SITE.email}
Phone / WhatsApp: ${SITE.phone}
Based in: ${SITE.address.locality}, ${SITE.address.region}, ${SITE.address.countryName}
Website: ${SITE.url}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
