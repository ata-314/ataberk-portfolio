# SEO and performance after

Local production build, 19 December 2026. Compare with [SEO-AUDIT-BEFORE.md](SEO-AUDIT-BEFORE.md). Nothing here describes search rankings: those need Search Console data after publishing.

## Crawl (`npm run seo:audit`)

422 pages in 10 sitemaps. 0 errors in sitemap, meta, hreflang, schema, links and images. Every page has at least one incoming link.

| Sitemap | Addresses |
| --- | --- |
| pages | 12 |
| services | 18 |
| projects (work and films) | 66 |
| blog | 82 |
| tools | 32 |
| prompts | 110 |
| ai-tools (directory and comparisons) | 82 |
| resources | 20 |
| videos, images | media maps of the same pages |

Open warnings: 8 titles longer than 70 characters, which search engines may cut, and 136 images without width and height attributes. The images flagged on the home page sit in the film slider; measured CLS there is 0.002.

## Lighthouse, mobile, local build

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| /tr | 73 (was 45) | 100 | 100 | 100 | 14.3 s (was 13.0) | 0.002 | 100 ms (was 1,670) |
| /tr/hizmetler/web-tasarim | 100 (was 100) | 100 | 100 | 100 | 1.5 s (was 1.4) | 0 | 10 ms |
| /tr/medya | 99 (was 75) | 100 | 100 | 100 | 2.0 s (was 8.8) | 0 | 10 ms |
| /tr/iletisim | 100 (was 100) | 100 | 100 | 100 | 1.4 s (was 1.2) | 0 | 0 ms |
| /tr/araclar | 99 | 98 | 100 | 100 | 1.7 s | 0 | 30 ms |
| /tr/araclar/ai-video-prompt-olusturucu | 99 | 100 | 100 | 100 | 1.7 s | 0 | 10 ms |
| /tr/promptlar | 99 | 98 | 100 | 100 | 1.7 s | 0 | 10 ms |
| /tr/yapay-zeka-araclari | 100 | 98 | 100 | 100 | 1.4 s | 0 | 10 ms |
| /tr/filmler | 100 | 100 | 100 | 100 | 1.4 s | 0 | 10 ms |
| One article | 100 | 100 | 100 | 100 | 1.5 s | 0 | 10 ms |

Single runs on one machine. The home page misses its targets (performance 90, LCP 2.5 s) in the lab. No change was made to its scenes, so its lower TBT should be read as variation between runs until repeated. Its largest paint was observed at 0.9 s in one run; the 14 s is Lighthouse's slow-phone model, which includes the hero's 1.4 MB particle file. INP cannot be measured in the lab.

The 98 for accessibility comes from list pages whose first heading after H1 is an H3.

## Design check

Screenshots of eight existing pages at 375, 768 and 1440 px were compared by eye with the baseline for 375 and 1440 px, and by layout for all three. H1 texts are the same, nothing overflows, and there are no console errors. Visible differences: the navigation links, the search button, a short discovery section on the home page, and added sections lower on service, work and media pages.
