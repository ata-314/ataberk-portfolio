# SEO release check · 18 December 2026

This snapshot covers the local production build on port 3379 before the next content batch. No blocking crawl failures were found.

| Check | Evidence |
| --- | --- |
| Sitemap index | All 10 XML files parsed. The 8 page maps listed 338 distinct URLs, comprising 12 general pages, 18 service pages, 66 project and film pages, 24 articles, 32 tool pages, 110 prompt pages, 70 AI directory pages and 6 resource pages. |
| Media maps | 42 video and 12 image page entries. The 40 distinct video and thumbnail paths and 41 image paths resolved to local public files. |
| Page responses | All 338 returned HTTP 200 with matching document language, one H1, unique titles and unique descriptions. No HTML robots noindex directive was found. |
| Canonicals | All 338 pointed to their own path on https://www.ataberksoylu.com. HTML language links matched sitemap links, with reciprocal Turkish, English and default targets. |
| Structured data | All 672 JSON-LD script bodies parsed as JSON. Every page contained at least one. Eligibility for search features requires separate schema validation. |
| Internal navigation | Every sitemap page had a link from another page. Other same-origin anchor paths were two working downloads, two working RSS feeds and the expected WhatsApp redirect. A deliberately unknown tool slug returned 404. |
| Legacy links | /tr/rehber and /en/guides returned 308 to /tr/medya and /en/media respectively. |
| Discovery | robots.txt returned 200 and referenced the canonical sitemap. Private stats, API, embed and search-index paths are disallowed. Both llms text files returned 200. |
| Baseline | H1 text matched all eight previous paths at the original 80-character capture limit. This comparison covers heading content only. |

## Follow-up

Twelve project pages lacked og:image in this snapshot. The affected slugs in both languages were modd-ai, web-development-agent, oneavex-ai-studio, modd-ai-web-experience, ecombox and spatial-3d-web. Add work to the static OG route types and use a generated image when the project has no cover. Existing localized default image endpoints both returned PNGs.

Production redirects, crawler access, search indexing and external destinations require separate checks after publication. This pass used server-rendered HTML, ignored fragment targets and did not follow off-site redirects.
