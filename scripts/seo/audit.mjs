// Crawls a running build of the site and checks what search engines read.
//   npm run build && npm start    then    npm run seo:audit
// One check at a time: npm run seo:check-links | meta | schema | sitemap | hreflang | images
// Another address: BASE=https://www.ataberksoylu.com npm run seo:audit
// Reads only: GET requests to pages, no events and no form posts are sent.
import { writeFileSync, mkdirSync } from "node:fs";

const BASE = (process.env.BASE ?? "http://localhost:3000").replace(/\/$/, "");
const SITE = "https://www.ataberksoylu.com";
const ALL = ["sitemap", "meta", "hreflang", "schema", "links", "images"];
const asked = process.argv.slice(2).filter((a) => ALL.includes(a));
const run = new Set(asked.length ? asked : ALL);
const found = [];
const problem = (check, level, path, text) => found.push({ check, level, path, text });

const decode = (s = "") => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'");
const attr = (tag, name) => decode(tag.match(new RegExp(`\\s${name}="([^"]*)"`, "i"))?.[1]);
const has = (tag, name) => new RegExp(`\\s${name}(=|\\s|/|>)`, "i").test(tag);
const local = (url) => (url.startsWith(SITE) ? url.slice(SITE.length) || "/" : url);
const get = (path, init) => fetch(BASE + path, { redirect: "manual", headers: { "user-agent": "seo-audit (local check)" }, ...init });

async function pool(items, size, fn) {
  const queue = [...items];
  await Promise.all(Array.from({ length: size }, async () => { while (queue.length) await fn(queue.shift()); }));
}

// ── Sitemaps ──
const index = await get("/sitemap.xml");
if (index.status !== 200) { console.error(`${BASE}/sitemap.xml answered ${index.status}. Is the site running?`); process.exit(1); }
const maps = [...(await index.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => local(decode(m[1])));
const listed = new Map(); // path → sitemap name
const listedAlternates = new Map();
for (const map of maps) {
  const res = await get(map);
  const xml = await res.text();
  if (res.status !== 200 || !xml.includes("<urlset")) problem("sitemap", "error", map, `answered ${res.status}`);
  if (!/application\/xml|text\/xml/.test(res.headers.get("content-type") ?? "")) problem("sitemap", "error", map, "not served as XML");
  const urls = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
  if (!urls.length) problem("sitemap", "error", map, "empty");
  for (const u of urls) {
    const loc = decode(u.match(/<loc>([^<]+)<\/loc>/)?.[1]);
    if (!loc.startsWith(SITE)) problem("sitemap", "error", map, `foreign address ${loc}`);
    if (!/-(videos|images)\.xml$/.test(map)) {
      if (listed.has(local(loc))) problem("sitemap", "error", map, `${local(loc)} is also in ${listed.get(local(loc))}`);
      listed.set(local(loc), map);
      listedAlternates.set(local(loc), [...u.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => `${m[1]} ${decode(m[2])}`).sort());
    }
    const day = u.match(/<lastmod>([^<]+)/)?.[1];
    if (day && new Date(day) > new Date(Date.now() + 864e5)) problem("sitemap", "error", map, `${local(loc)} has a future date`);
  }
}
const robots = await (await get("/robots.txt")).text();
if (!robots.includes(`${SITE}/sitemap.xml`)) problem("sitemap", "error", "/robots.txt", "does not name the sitemap");

// ── Pages ──
const pages = new Map();
const extra = new Set();
async function read(path) {
  const res = await get(path);
  const html = res.status === 200 ? await res.text() : "";
  const head = html.slice(0, html.indexOf("</head>") + 7);
  const tags = (name, from = html) => from.match(new RegExp(`<${name}\\b[^>]*>`, "gi")) ?? [];
  const metas = tags("meta", head);
  const meta = (key, value) => attr(metas.find((m) => attr(m, key) === value) ?? "", "content");
  const links = tags("link", head);
  pages.set(path, {
    status: res.status, html, meta, lang: attr(tags("html")[0] ?? "", "lang"),
    title: decode(head.match(/<title[^>]*>([^<]*)/)?.[1]),
    description: meta("name", "description"),
    canonical: attr(links.find((l) => attr(l, "rel") === "canonical") ?? "", "href"),
    alternates: links.filter((l) => attr(l, "rel") === "alternate" && has(l, "hreflang")).map((l) => [attr(l, "hreflang"), attr(l, "href")]),
    h1: (html.match(/<h1\b/gi) ?? []).length,
    ld: [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]),
    images: tags("img"),
    anchors: tags("a").map((a) => attr(a, "href")).filter(Boolean),
    ids: new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => decode(m[1]))),
  });
}
await pool([...listed.keys()], 12, read);

for (const [path, p] of pages) if (p.status !== 200) problem("sitemap", "error", path, `listed in a sitemap but answered ${p.status}`);
const ok = [...pages].filter(([, p]) => p.status === 200);

if (run.has("meta")) {
  const seen = { title: new Map(), description: new Map() };
  for (const [path, p] of ok) {
    for (const key of ["title", "description"]) {
      if (!p[key]) { problem("meta", "error", path, `no ${key}`); continue; }
      if (seen[key].has(p[key])) problem("meta", "error", path, `${key} repeats ${seen[key].get(p[key])}`);
      seen[key].set(p[key], path);
    }
    if (p.title?.length > 70) problem("meta", "warning", path, `title ${p.title.length} characters`);
    if (p.description && (p.description.length > 175 || p.description.length < 50)) problem("meta", "warning", path, `description ${p.description.length} characters`);
    if (p.h1 !== 1) problem("meta", "error", path, `${p.h1} h1 headings`);
    if (p.canonical !== SITE + path) problem("meta", "error", path, `canonical is ${p.canonical || "missing"}`);
    if (/noindex/.test(p.meta("name", "robots"))) problem("meta", "error", path, "noindex in the sitemap");
    for (const key of ["og:title", "og:description", "og:image", "og:url"]) if (!p.meta("property", key)) problem("meta", "error", path, `no ${key}`);
    if (!p.meta("name", "twitter:card")) problem("meta", "warning", path, "no twitter:card");
  }
}

if (run.has("hreflang")) for (const [path, p] of ok) {
  const langs = Object.fromEntries(p.alternates);
  const want = path.startsWith("/en") ? "en" : "tr";
  if (p.lang !== want) problem("hreflang", "error", path, `html lang is ${p.lang}`);
  for (const key of ["tr", "en", "x-default"]) if (!langs[key]) problem("hreflang", "error", path, `no ${key}`);
  if (langs[want] !== SITE + path) problem("hreflang", "error", path, `does not name itself (${langs[want]})`);
  if (langs["x-default"] !== langs.tr) problem("hreflang", "warning", path, "x-default is not the Turkish page");
  const other = pages.get(local(langs[want === "tr" ? "en" : "tr"] ?? ""));
  if (!other) problem("hreflang", "error", path, "its translation is not in the sitemap");
  else if (Object.fromEntries(other.alternates)[want] !== SITE + path) problem("hreflang", "error", path, "its translation does not point back");
  const inMap = listedAlternates.get(path) ?? [];
  const inPage = p.alternates.map(([k, v]) => `${k} ${v}`).sort();
  if (inMap.length && inMap.join() !== inPage.join()) problem("hreflang", "error", path, "sitemap and page disagree");
}

if (run.has("schema")) {
  const need = { Article: ["headline", "datePublished", "author"], BlogPosting: ["headline", "datePublished", "author"], VideoObject: ["name", "thumbnailUrl", "uploadDate"], FAQPage: ["mainEntity"], BreadcrumbList: ["itemListElement"], WebApplication: ["name", "offers"], SoftwareApplication: ["name"], Person: ["name"], Service: ["name", "provider"], HowTo: ["name", "step"] };
  for (const [path, p] of ok) {
    const nodes = [];
    for (const text of p.ld) {
      try {
        const collect = (v) => {
          if (Array.isArray(v)) v.forEach(collect);
          else if (v && typeof v === "object") { if (v["@type"]) nodes.push(v); Object.values(v).forEach(collect); }
        };
        const data = JSON.parse(text);
        for (const top of Array.isArray(data) ? data : [data]) if (!top["@context"]) problem("schema", "error", path, "a block has no @context");
        collect(data);
      } catch (e) { problem("schema", "error", path, `does not parse: ${e.message}`); }
    }
    if (!nodes.some((n) => [n["@type"]].flat().includes("Person"))) problem("schema", "error", path, "no Person");
    if (path.split("/").filter(Boolean).length > 1 && !nodes.some((n) => n["@type"] === "BreadcrumbList")) problem("schema", "warning", path, "no BreadcrumbList");
    const ids = new Set();
    for (const n of nodes) {
      const type = [n["@type"]].flat()[0];
      const reference = Object.keys(n).every((k) => ["@type", "@id", "name", "url", "description"].includes(k));
      if (!reference) for (const key of need[type] ?? []) if (n[key] === undefined || n[key] === "") problem("schema", "error", path, `${type} has no ${key}`);
      if (n["@id"] && !reference) { if (ids.has(n["@id"])) problem("schema", "warning", path, `@id ${n["@id"]} is defined twice`); ids.add(n["@id"]); }
      if (n.aggregateRating || n.review) problem("schema", "error", path, "rating or review markup: the site has no real ones");
    }
  }
}

if (run.has("links")) {
  const inbound = new Map([...listed.keys()].map((k) => [k, 0]));
  const targets = new Map(); // path → a page that links to it
  const fragments = [];
  for (const [path, p] of ok) for (const href of new Set(p.anchors)) {
    const url = href.startsWith(SITE) ? local(href) : href;
    if (url.startsWith("#")) { if (url.length > 1 && !p.ids.has(decodeURIComponent(url.slice(1))) && !/^#(s=|c=|konu-|topic-)/.test(url)) problem("links", "warning", path, `nothing has the id ${url}`); continue; }
    if (!url.startsWith("/") || url.startsWith("//")) continue;
    const [clean, hash] = url.split("#");
    const target = clean.split("?")[0];
    if (hash && !/^(s|c)=/.test(hash)) fragments.push([path, target, hash]);
    if (target !== path && inbound.has(target)) inbound.set(target, inbound.get(target) + 1);
    if (!targets.has(target)) targets.set(target, path);
  }
  for (const [path, n] of inbound) if (n === 0 && !/^\/(tr|en)$/.test(path)) problem("links", "error", path, "no page links here");
  await pool([...targets].filter(([t]) => !pages.has(t) && !t.startsWith("/api/")), 12, async ([target, from]) => {
    const res = await get(target);
    await res.body?.cancel();
    if (res.status >= 400) problem("links", "error", from, `links to ${target}, which answered ${res.status}`);
    else if (res.status >= 300) problem("links", "warning", from, `links to ${target}, which redirects to ${res.headers.get("location")}`);
    else extra.add(target);
  });
  for (const [from, target, hash] of fragments) { const p = pages.get(target); if (p?.status === 200 && !p.ids.has(decodeURIComponent(hash))) problem("links", "warning", from, `${target}#${hash}: no such id`); }
  const lost = await get("/tr/bu-sayfa-yok-404");
  if (lost.status !== 404) problem("links", "error", "/tr/bu-sayfa-yok-404", `unknown address answered ${lost.status}`);
}

if (run.has("images")) {
  const files = new Map();
  for (const [path, p] of ok) {
    for (const img of p.images) {
      if (!has(img, "alt")) problem("images", "error", path, `no alt: ${attr(img, "src")?.slice(0, 80)}`);
      if (!has(img, "width") && !has(img, "style") && !/data-nimg/.test(img)) problem("images", "warning", path, `no size: ${attr(img, "src")?.slice(0, 80)}`);
      const src = attr(img, "src");
      if (src?.startsWith("/")) files.set(src, path);
    }
    const og = p.meta("property", "og:image");
    if (og?.startsWith(SITE)) files.set(local(og), path);
  }
  await pool([...files], 8, async ([src, from]) => {
    const res = await get(src);
    await res.body?.cancel();
    if (res.status !== 200 || !(res.headers.get("content-type") ?? "").startsWith("image/")) problem("images", "error", from, `${src} answered ${res.status}`);
  });
  console.log(`images: ${files.size} files fetched`);
}

// ── Report ──
const errors = found.filter((f) => f.level === "error");
console.log(`${BASE}: ${maps.length} sitemaps, ${listed.size} pages, ${extra.size} other linked addresses`);
for (const check of [...run]) {
  const mine = found.filter((f) => f.check === check);
  console.log(`\n${check}: ${mine.filter((f) => f.level === "error").length} errors, ${mine.filter((f) => f.level === "warning").length} warnings`);
  for (const f of mine.slice(0, 40)) console.log(`  ${f.level === "error" ? "✗" : "·"} ${f.path}  ${f.text}`);
  if (mine.length > 40) console.log(`  … ${mine.length - 40} more`);
}
mkdirSync(".scratch", { recursive: true });
writeFileSync(".scratch/seo-audit.json", JSON.stringify({ base: BASE, at: new Date().toISOString(), pages: listed.size, found }, null, 1));
process.exit(errors.length ? 1 : 0);
