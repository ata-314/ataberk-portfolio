// npm run content:validate. Checks every published entry of the typed content:
// unique keys and slugs, metadata lengths, both languages filled, dates,
// references between entries, download files on disk, official sources.
import { existsSync, readFileSync } from "node:fs";
import { tools } from "@/content/hub/tools";
import { prompts } from "@/content/hub/prompts";
import { aiTools, comparisons } from "@/content/hub/ai-tools";
import { templates } from "@/content/hub/templates";
import { resources } from "@/content/hub/resources";
import { guides } from "@/content/guides";
import { services } from "@/content/services";
import { work } from "@/content/work";
import { films } from "@/content/films";
import { filmNotes } from "@/content/film-notes";
import { TOPICS } from "@/content/hub/types";

const errors = [];
const warnings = [];
const bad = (where, what) => errors.push(`${where}: ${what}`);
const warn = (where, what) => warnings.push(`${where}: ${what}`);
const LOCALES = ["tr", "en"];
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const today = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
const titles = { tr: new Map(), en: new Map() };
const descriptions = { tr: new Map(), en: new Map() };

function unique(map, value, where, what) {
  if (map.has(value)) bad(where, `${what} repeats ${map.get(value)}`);
  map.set(value, where);
}

function walk(value, where, path = "") {
  if (typeof value === "string") {
    // The corner cell of a comparison table has nothing to say.
    if (!value.trim() && !/rows\[0\]\[0\]$/.test(path)) bad(where, `empty text at ${path}`);
    if (!/hint/.test(path) && /lorem ipsum|^(coming soon|yakında)\.?$/i.test(value)) bad(where, `placeholder at ${path}`);
  } else if (Array.isArray(value)) value.forEach((v, i) => walk(v, where, `${path}[${i}]`));
  else if (value && typeof value === "object") {
    if ("tr" in value && "en" in value && Array.isArray(value.tr) && value.tr.length !== value.en.length) warn(where, `${path} has ${value.tr.length} TR and ${value.en.length} EN items`);
    for (const [k, v] of Object.entries(value)) walk(v, where, path ? `${path}.${k}` : k);
  }
}

function group(name, list) {
  const keys = new Set();
  const slugs = { tr: new Set(), en: new Set() };
  for (const e of list) {
    const where = `${name}/${e.key}`;
    if (keys.has(e.key)) bad(where, "key repeats");
    keys.add(e.key);
    for (const l of LOCALES) {
      const slug = typeof e.slug === "string" ? e.slug : e.slug[l];
      if (!SLUG.test(slug)) bad(where, `slug "${slug}"`);
      if (slugs[l].has(slug)) bad(where, `slug "${slug}" repeats in ${l}`);
      slugs[l].add(slug);
      const d = e.description?.[l];
      if (!d) bad(where, `no ${l} description`);
      else {
        if (d.length > 165) bad(where, `${l} description ${d.length} characters`);
        unique(descriptions[l], d, where, `${l} description`);
      }
      if (e.seoTitle) {
        if (e.seoTitle[l].length > 60) bad(where, `${l} seoTitle ${e.seoTitle[l].length} characters`);
        unique(titles[l], e.seoTitle[l], where, `${l} title`);
      }
    }
    for (const t of e.topics) if (!TOPICS.includes(t)) bad(where, `unknown topic ${t}`);
    for (const d of ["published", "updated"]) if (!DATE.test(e[d]) || e[d] > today) bad(where, `${d} ${e[d]}`);
    if (e.updated < e.published) bad(where, "updated before published");
    walk(e, where);
  }
  return keys;
}

const toolKeys = group("tools", tools);
group("prompts", prompts);
const aiKeys = group("ai-tools", aiTools);
group("comparisons", comparisons);
group("resources", resources);
group("templates", templates);
for (const t of templates) {
  const source = `templates/${t.key}.html`;
  if (!existsSync(source)) { bad(`templates/${t.key}`, `${source} is missing`); continue; }
  const html = readFileSync(source, "utf8");
  if (!html.includes(`--accent: ${t.accent};`)) bad(`templates/${t.key}`, "accent differs from the source file");
  if (!html.includes(`data-brand>${t.brand}<`)) bad(`templates/${t.key}`, "brand differs from the source file");
  for (const l of LOCALES) for (const ext of ["html", "jpg"]) if (!existsSync(`public/templates/${t.key}/${l}.${ext}`)) bad(`templates/${t.key}`, `${l}.${ext} is not built (npm run templates)`);
}

for (const t of tools) for (const r of t.related ?? []) if (!toolKeys.has(r)) bad(`tools/${t.key}`, `related tool ${r} does not exist`);
for (const t of aiTools) {
  if (!t.sources?.length) bad(`ai-tools/${t.key}`, "no sources");
  for (const a of t.alternatives) if (!aiKeys.has(a)) warn(`ai-tools/${t.key}`, `alternative ${a} is not in the directory`);
}
for (const p of prompts) {
  const used = new Set((p.prompt.match(/\[[A-Z][A-Z0-9 ,'’/&-]{2,}\]/g) ?? []).map((x) => x.slice(1, -1)));
  const named = new Set((p.variables ?? []).map((v) => v.name.replace(/^\[|\]$/g, "")));
  for (const u of used) if (!named.has(u)) warn(`prompts/${p.key}`, `[${u}] is not explained`);
}
for (const r of resources) if (r.download && !existsSync(`public${r.download.file}`)) bad(`resources/${r.key}`, `${r.download.file} is missing`);

const workSlugs = new Set(work.tr.items.map((w) => w.slug));
const serviceKeys = new Set(services.tr.items.map((s) => s.key));
for (const l of LOCALES) {
  const seen = new Set();
  for (const g of guides[l].items) {
    const where = `guides.${l}/${g.key}`;
    if (seen.has(g.slug)) bad(where, "slug repeats");
    seen.add(g.slug);
    if (!SLUG.test(g.slug)) bad(where, `slug "${g.slug}"`);
    if (g.description.length > 170) warn(where, `description ${g.description.length} characters`);
    unique(titles[l], g.title, where, `${l} title`);
    unique(descriptions[l], g.description, where, `${l} description`);
    if (!serviceKeys.has(g.service)) bad(where, `service ${g.service}`);
    for (const w of g.work) if (!workSlugs.has(w)) bad(where, `work ${w}`);
    for (const t of g.tools ?? []) if (!toolKeys.has(t)) bad(where, `tool ${t}`);
    const h = g.sections.map((s) => s.h2);
    if (new Set(h).size !== h.length) bad(where, "a section heading repeats");
    for (const s of g.sections) for (const row of s.table?.rows ?? []) if (row.length !== s.table.rows[0].length) bad(where, `uneven table in "${s.h2}"`);
    for (const s of g.sections) for (const link of s.links ?? []) if (!link.href.startsWith("/") && !link.href.startsWith("https://")) bad(where, `link ${link.href}`);
    walk(g, where);
  }
  for (const s of services[l].items) {
    const where = `services.${l}/${s.key}`;
    unique(titles[l], s.title, where, `${l} title`);
    unique(descriptions[l], s.description, where, `${l} description`);
    for (const t of s.tools ?? []) if (!toolKeys.has(t)) bad(where, `tool ${t}`);
  }
}
for (const l of ["tr"]) {
  const other = new Set(guides.en.items.map((g) => g.key));
  for (const g of guides[l].items) if (!other.has(g.key)) bad(`guides/${g.key}`, "no English version");
  const en = new Set(services.en.items.map((s) => s.key));
  for (const s of services.tr.items) if (!en.has(s.key)) bad(`services/${s.key}`, "no English version");
}
for (const f of films("tr")) {
  if (!existsSync(`public${f.src}`) || !existsSync(`public${f.poster}`)) bad(`films/${f.slug}`, "file missing");
  if (!filmNotes[f.slug]) warn(`films/${f.slug}`, "no note");
}

console.log(`templates ${templates.length} · tools ${tools.length} · prompts ${prompts.length} · AI tools ${aiTools.length} · comparisons ${comparisons.length} · resources ${resources.length} · articles ${guides.tr.items.length} · services ${services.tr.items.length} · films ${films("tr").length}`);
if (warnings.length) console.log(`\n${warnings.length} warnings\n  ${warnings.join("\n  ")}`);
if (errors.length) {
  console.error(`\n${errors.length} errors\n  ${errors.join("\n  ")}`);
  process.exit(1);
}
console.log("content is valid");
