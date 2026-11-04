import { SITE } from "@/content/site";

// Search and AI crawlers are explicitly welcome so the site can be found and cited by
// Google, Bing, ChatGPT, Perplexity, Claude, Gemini and similar assistants.
const AI_AND_SEARCH_BOTS = [
  "Googlebot", "Bingbot", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Perplexity-User",
  "ClaudeBot", "Claude-User", "Claude-SearchBot", "anthropic-ai", "Google-Extended", "Applebot", "Applebot-Extended",
  "CCBot", "cohere-ai", "Meta-ExternalAgent", "Amazonbot", "DuckAssistBot", "YouBot",
];

export default function robots() {
  const disallow = ["/admin", "/api"];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      ...AI_AND_SEARCH_BOTS.map((userAgent) => ({ userAgent, allow: "/", disallow })),
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
