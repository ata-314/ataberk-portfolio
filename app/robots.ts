import type { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/url";

// AI crawlers in two named groups so each can be changed on its own: search
// and answer bots fetch pages to show and cite them; training bots/tokens
// decide whether content may train models. Both are allowed (the owner's
// standing choice); changing one group must not touch the other. Private
// stats and the API stay out for everyone.
const AI_SEARCH_BOTS = ["OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "PerplexityBot"];
const AI_TRAINING_BOTS = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended"];

export default function robots(): MetadataRoute.Robots {
  const disallow = ["/stats", "/api/"];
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
