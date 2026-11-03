import { SITE } from "@/content/site";

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api"] }],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
