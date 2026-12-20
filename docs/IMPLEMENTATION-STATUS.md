# Implementation status

Updated 19 December 2026. Live on www.ataberksoylu.com since 19 December (commit fbb462c, deployment dpl_BuJga1X1hKWguJYQetVCujEfSNYG); "new" marks what that release added to the one of 18 December.

## Done

- [x] 1 Repository analysis and baseline screenshots
- [x] 2 Technical SEO: metadata, canonicals, redirects, Open Graph images, segmented sitemaps, robots
- [x] 3 GEO and structured data: llms.txt, llms-full.txt, linked entities, breadcrumbs on every page type (new)
- [x] 4 Content model: typed files, draft and published states, `content:validate` (new)
- [x] 5 Fifteen tools in both languages, all rule-based in the browser; the unused model mode was removed on 19 December at the owner's request (table `tool_usage` stays, unused)
- [x] 6 AI video prompt generator
- [x] 7 Prompt library: 54 prompts
- [x] 8 AI directory: 32 tools, 7 comparisons (4 new)
- [x] 9 Articles: 41, with all 30 topics of the brief covered (29 new)
- [x] 10 Film pages: 20; service pages strengthened with cost factors and tools (new)
- [x] 11 Resources: 9 with real files (7 new); links page
- [x] 12 Topic links, no orphan pages, hreflang
- [x] 13 Events, consent-gated GA4 and Clarity, sign-up form, contextual calls to action
- [x] 14 Performance: media page LCP (new)
- [x] 15 Build, types, lint, 14 unit tests, 12 browser tests, SEO audit (new)

## Open

- [x] Published; the live audit of 422 pages found 0 errors, IndexNow accepted 422 addresses
- [x] Migrations 009 and 010 are applied in production
- [ ] Submit the sitemap in Search Console (owner)
- [ ] Home page lab performance below target: needs a decision on the hero scene
- [ ] GA4, Clarity, Bing and Vercel measurement: need the owner's ids
- [ ] Shorten 8 titles over 70 characters (existing and new pages)
- [ ] Heading order on list pages (H1 followed by H3)
- [ ] SEO checks in CI: there is no workflow in this repository

## Not tested

- Real e-mail delivery, sign-up confirmation and database writes: the local build ran without production credentials
- Real phones, Safari and Firefox: browser tests ran in Chromium
- Field Core Web Vitals, INP and search results

## Continue from here

Run `npm run build`, start it on a free port, then `BASE=http://localhost:PORT npm run seo:audit` and `npm run test:e2e`.

## Website templates (2026-12-19)

`/tr/web-sitesi-sablonlari` and `/en/website-templates`: 3 original one-file
templates in both languages, a gallery that runs each page on hover, and a page
per template where the visitor's name and colour are applied live and written
into the downloaded HTML. Sources in `templates/`, build in
`scripts/templates/`, how to add one in `docs/CONTENT-GUIDE.md`.
