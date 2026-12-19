# SEO and performance before

Measured on the live site in December 2026 before the growth work, and again on 19 December 2026 from a local build of the old commit (`e7aeafa`) so that before and after come from the same machine.

## Crawl

| Check | Result |
| --- | --- |
| Sitemap | 1 file, 74 addresses |
| Canonical, hreflang | Present on the pages checked |
| Content-Security-Policy | Missing |
| Redirects | `http://` apex → `https://` apex → `www` → `/tr` |
| `/tr/rehber` | 308 to `/tr/medya` (kept) |
| Video | No page per film, no video sitemap |

## Lighthouse, mobile, live site

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| /tr | 47 | 100 | 100 | 92 | 10.3 s | 0 | 1,220 ms |
| /tr/hizmetler/web-tasarim | 100 | 100 | 100 | 100 | 1.3 s | not noted | not noted |
| /tr/medya | 94 | 100 | 100 | 100 | 3.0 s | not noted | not noted |
| /tr/rehber/konut-projesi-lansman-sitesi | 100 | 100 | 100 | 100 | 1.3 s | not noted | not noted |

## Lighthouse, mobile, old commit built locally

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| /tr | 45 | 100 | 100 | 100 | 13.0 s | 0 | 1,670 ms |
| /tr/hizmetler/web-tasarim | 100 | 100 | 100 | 100 | 1.4 s | 0 | 0 ms |
| /tr/medya | 75 | 100 | 100 | 100 | 8.8 s | 0 | 0 ms |
| /tr/iletisim | 100 | 100 | 100 | 100 | 1.2 s | 0 | 0 ms |

On the home page the simulated LCP and the observed one differ a lot: in the same run the largest paint was observed at 1.5 s. Lighthouse models a slow phone, and the home page downloads a 1.4 MB particle file for the hero scene. Field data decides; `/stats` (Performans) holds it for real visits.
