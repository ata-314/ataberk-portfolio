# Repository analysis before the growth work

State of the site at commit `e7aeafa` (December 2026), read before any code was written. Search and performance findings are in [SEO-AUDIT-BEFORE.md](SEO-AUDIT-BEFORE.md).

| Area | Found |
| --- | --- |
| Framework | Next.js 16.3.1 (App Router), React 19.2, TypeScript strict, Tailwind CSS 4 |
| Routing | `app/[locale]` with `tr` and `en`; each section has a localized address (`hizmetler` / `services`, `rehber` / `guides`, `medya` / `media`, `iletisim` / `contact`, `gizlilik` / `privacy`); `proxy.ts` sends `/` to a language |
| Rendering | Public pages are static; `/stats` and `/api/*` run on the server |
| Motion and 3D | GSAP, three.js scenes in `components/gl`, CSS transitions; reduced motion respected |
| Content | Typed files in `content/` (site, work, films, services, guides). No external CMS |
| Database | Neon Postgres, migrations 001 to 008: visits, events, messages, heatmap, A/B test |
| Mail | nodemailer over a Workspace mailbox: contact form, checklist, site review |
| Hosting | Vercel, one daily cron (`/api/cron/purge`) |
| Analytics | First-party statistics at `/stats`, on by default with an opt-out. No GA4, Clarity or Bing |
| Metadata | Title, description, canonical and hreflang per page; default Open Graph image per language |
| Structured data | Person, WebSite, Service, FAQPage, Article and work data; BreadcrumbList missing on several pages |
| Sitemap | One file, 74 addresses; robots.txt and llms.txt present |
| Headers | No Content-Security-Policy |

## Problems worth solving

- Few pages answer a search: no tools, prompts, directory, resources or film pages.
- Films were playable only on the home page, so no film had an address of its own.
- Twelve work pages had no Open Graph image of their own.
- No site search, no RSS, no automated test or SEO check.
- `http://` apex requests took several redirects to reach `/tr`.

## Unused dependencies

`lenis` and `@react-three/postprocessing` are listed in package.json but nothing imports them. They add nothing to the pages. They were left in place; removing them is the owner's call.

`public/models/ataberk_soylu_model.glb` (52 MB) is the source of `npm run bake:model`. No page loads it, but it is deployed with `public/`. It could move out of `public/`.

## Left alone on purpose

Home page scenes, hero, film slider, navigation motion, forms, `/stats`, the hero A/B test, cookie choice and the Google and IndexNow verification files.
