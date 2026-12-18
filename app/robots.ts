import type { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/url";

// Crawlers in named groups so each can be changed on its own.
// - Search engines index pages (Googlebot, Bingbot fall under "*").
// - AI search and answer bots fetch pages to show and cite them.
// - AI training bots and tokens decide whether content may train models.
// All three are allowed: the owner's standing choice (2026-12-07). To stop
// training use without touching search, change only AI_TRAINING_BOTS to
// `disallow: "/"`.
// robots.txt is a crawling hint, not protection: /stats is behind a password
// and the API validates every request on its own.
const AI_SEARCH_BOTS = ["OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User"];
const AI_TRAINING_BOTS = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot"];

export default function robots(): MetadataRoute.Robots {
  // Private statistics, the API, embeddable tool frames and the search index
  // file are not pages to list.
  const disallow = ["/stats", "/api/", "/embed/", "/search-index/"];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      { userAgent: AI_SEARCH_BOTS, allow: "/", disallow },
      { userAgent: AI_TRAINING_BOTS, allow: "/", disallow },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
