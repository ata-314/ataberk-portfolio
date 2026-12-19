# Content strategy

## Who it is for

| Reader | Question | Where they land | Next step |
| --- | --- | --- | --- |
| Creators | How do I make this with AI? | Articles (traffic), prompts, tools | Generator, then films, then the film service |
| Business owners, developers, agencies | What does it take, what moves the price? | Articles (client), cost tools, services | Work pages, then contact |
| Designers and product people | How does a professional do it? | Articles (expert), resources, comparisons | About, work, contact |

## One page per intent

Before writing, look for a page that already answers the question. If there is one, improve it. The fifteen sector services in the brief map onto the eight service pages and their articles, so no new service page was added; near-copies would compete with each other.

| Intent | Page that owns it |
| --- | --- |
| Price of an AI commercial | `ai-commercial-price` article and the film cost tool |
| How an AI commercial is made | `ai-commercial` article |
| Website price | `website-cost` article and the website cost tool |
| Price of the interactive layer | `interactive-website-cost` article |
| What an AI agent is | `custom-ai-agent` article |
| Hiring someone to build one | `ai-agent-engagement` article |

## Rules for text

1. Third-party facts come from the official page, which is listed under sources. If it cannot be read, the fact is left out.
2. No price of the owner, no invented result, client, rating or timeline.
3. Claims about own work only as `content/work.ts`, `content/films.ts` and `content/film-notes.ts` state them.
4. Turkish and English are written separately, not translated word for word.
5. `status: "draft"` until every fact is checked. Drafts are never built, linked or put in a sitemap.
6. Published addresses do not change. If one must, add a redirect in `next.config.ts`.

## How pages connect

Every entry carries `topics`. `lib/hub/graph.ts` picks related tools, prompts, articles, films, work and services from shared topics, so an article about video leads to the generator, then prompts, films, the service and the contact form. `npm run seo:check-links` reports any page without an incoming link.

## Upkeep

| When | What |
| --- | --- |
| Monthly | Recheck the AI directory, comparisons and `video-models.ts` against the official pages, then update the checked date |
| Monthly | In Search Console, take queries ranked 8 to 20 and improve the page that already ranks |
| Every quarter | Reread articles with product names; change `updated` only after a real edit |
| With each social post | Add a resource entry if there is a real file or text to give, and link to it with UTM tags |

How to add each content type: [CONTENT-GUIDE.md](CONTENT-GUIDE.md).
