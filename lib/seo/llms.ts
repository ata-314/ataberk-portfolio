import { contactPath } from "@/content/contact";
import { guides, guidePath } from "@/content/guides";
import { BASE_URL, PROFILES } from "@/lib/url";
import { site } from "@/content/site";
import { work } from "@/content/work";
import { services, servicePath } from "@/content/services";
import { tools, toolPath } from "@/content/hub/tools";
import { prompts, promptPath } from "@/content/hub/prompts";
import { aiTools, aiToolPath, aiToolByKey, comparisons, comparisonPath } from "@/content/hub/ai-tools";
import { templates, templatePath } from "@/content/hub/templates";
import { resources, resourcePath } from "@/content/hub/resources";
import { promptCategories, aiCategories, hubs } from "@/content/hub/copy";

// /llms.txt and /llms-full.txt (llmstxt.org): plain summaries for AI answer
// engines, generated from the same public content as the pages so they never
// drift from them. An experiment: no engine promises to read these files.
// Nothing private goes in: only what the public pages already say.

const u = (path: string) => `${BASE_URL}${path}`;

function head() {
  return [
    "# Ataberk Soylu",
    "",
    `> ${services.en.hub.who}`,
    "",
    services.tr.hub.who,
    "",
    "Names: Ataberk Soylu; the ATABERX mark on the home page and the free tools (ATABERX Tools, ATABERX Prompt Library); @theataberx on Instagram (explained on the About page). Founder of the studio Oneavex; builder of ModdTeam.",
    "Roles: Creative Technologist, Multi Designer, AI Creator (AI video production), Web Designer and Developer, AI Agent Developer.",
    "Contact: ataberk@ataberksoylu.com · Location: İstanbul, Türkiye (works remotely) · Languages: Turkish, English",
    `Project enquiries (pricing is quoted per scope): ${u(contactPath("en"))} · ${u(contactPath("tr"))}`,
    `Profiles: ${PROFILES.map((p) => `[${p.name}](${p.url})`).join(" · ")}`,
    "",
  ];
}

export function llmsTxt() {
  const lines = [
    ...head(),
    "## Free tools (ATABERX Tools)",
    "",
    ...tools.map((t) => `- [${t.title.en}](${u(toolPath("en", t))}): ${t.description.en}`),
    `- Türkçe: ${u(toolPath("tr"))}`,
    "",
    "## Free website templates",
    "",
    `- [${hubs.templates.en.name}](${u(templatePath("en"))}): ${hubs.templates.en.description}`,
    ...templates.map((t) => `- [${t.title.en}](${u(templatePath("en", t))}): ${t.description.en}`),
    `- Türkçe: ${u(templatePath("tr"))}`,
    "",
    ...(prompts.length
      ? ["## Prompt library", "", `- [${hubs.prompts.en.name}](${u(promptPath("en"))}): ${prompts.length} annotated prompts. ${hubs.prompts.en.description}`, `- [${hubs.prompts.tr.name}](${u(promptPath("tr"))}) (TR)`, ""]
      : []),
    ...(aiTools.length
      ? [
          "## AI tools directory",
          "",
          `- [${hubs.aiTools.en.name}](${u(aiToolPath("en"))}): ${aiTools.length} tools checked against official sources. ${hubs.aiTools.en.description}`,
          ...comparisons.map((c) => `- [${c.title.en}](${u(comparisonPath("en", c))}): ${c.description.en}`),
          "",
        ]
      : []),
    ...(resources.length ? ["## Resources", "", ...resources.map((r) => `- [${r.title.en}](${u(resourcePath("en", r))}): ${r.description.en}`), ""] : []),
    "## Services (EN)",
    "",
    ...services.en.items.map((s) => `- [${s.name}](${u(servicePath("en", s.slug))}): ${s.description}`),
    "",
    "## Hizmetler (TR)",
    "",
    ...services.tr.items.map((s) => `- [${s.name}](${u(servicePath("tr", s.slug))}): ${s.description}`),
    "",
    "## Guides",
    "",
    ...guides.en.items.map((g) => `- [${g.title}](${u(guidePath("en", g.slug))}): ${g.description}`),
    ...guides.tr.items.map((g) => `- [${g.title}](${u(guidePath("tr", g.slug))}) (TR): ${g.description}`),
    "",
    "## Work",
    "",
    ...work.en.items.map((w) => `- [${w.title}](${u(`/en/work/${w.slug}`)}): ${w.category}, ${w.year}. ${w.idea}`),
    "",
    "## About",
    "",
    `- [About (TR)](${u("/tr/about")}): ${site.tr.about.bio[0]}`,
    `- [About (EN)](${u("/en/about")}): ${site.en.about.bio[0]}`,
    "",
    "## More",
    "",
    `- [Full text for LLMs](${u("/llms-full.txt")}): the guides, prompts and directory entries in full.`,
    `- [Sitemap](${u("/sitemap.xml")})`,
    "",
  ];
  return lines.join("\n");
}

export function llmsFullTxt() {
  const lines = [...head()];
  lines.push("# Guides", "");
  for (const g of guides.en.items) {
    lines.push(`## ${g.h1}`, "", `URL: ${u(guidePath("en", g.slug))}`, `Author: Ataberk Soylu · Published: ${g.published} · Updated: ${g.updated}`, "", g.lead, "");
    for (const s of g.sections) {
      lines.push(`### ${s.h2}`, "", ...s.body.flatMap((p) => [p, ""]));
      if (s.steps) lines.push(...s.steps.map((x, i) => `${i + 1}. ${x}`), "");
      if (s.list) lines.push(...s.list.map((x) => `- ${x}`), "");
      if (s.table) lines.push(s.table.caption, ...s.table.rows.map((r) => `| ${r.join(" | ")} |`), "");
    }
    lines.push("### Short answers", "", ...g.faq.flatMap((f) => [`Q: ${f.q}`, `A: ${f.a}`, ""]));
    if (g.sources) lines.push("Sources:", ...g.sources.map((s) => `- ${s.label}: ${s.url}`), "");
  }
  if (prompts.length) {
    lines.push("# Prompt library", "");
    for (const p of prompts) {
      lines.push(`## ${p.title.en}`, "", `URL: ${u(promptPath("en", p))}`, `Category: ${promptCategories[p.category].en} · Models: ${p.models.join(", ")} · Updated: ${p.updated}`, "", p.purpose.en, "", "```", p.prompt, "```", "", ...p.tips.en.map((t) => `- ${t}`), "");
    }
  }
  if (aiTools.length) {
    lines.push("# AI tools directory", "", "Facts below come from each maker's official pages on the date shown. Prices are not copied; follow the pricing link.", "");
    for (const t of aiTools) {
      lines.push(
        `## ${t.name}`, "", `URL: ${u(aiToolPath("en", t))} · Official site: ${t.url} · Pricing: ${t.pricingUrl}`,
        `Maker: ${t.maker} · Category: ${aiCategories[t.category].en} · Platforms: ${t.platforms.join(", ")} · Last checked: ${t.checked}`, "", t.summary.en, "",
        "Features:", ...t.features.en.map((x) => `- ${x}`), "", "Limits:", ...t.limits.en.map((x) => `- ${x}`), "",
        `Alternatives: ${t.alternatives.map((k) => aiToolByKey(k)?.name).filter(Boolean).join(", ") || "—"}`, "",
      );
    }
    for (const c of comparisons) lines.push(`## ${c.title.en}`, "", `URL: ${u(comparisonPath("en", c))} · Last checked: ${c.checked}`, "", c.answer.en, "", ...c.rows.en.map((r) => `| ${r.label} | ${r.a} | ${r.b} |`), "");
  }
  lines.push("# Free tools", "");
  for (const t of tools) lines.push(`## ${t.title.en}`, "", `URL: ${u(toolPath("en", t))}`, "", t.lead.en, "", t.engineNote.en, "", ...t.faq.en.flatMap((f) => [`Q: ${f.q}`, `A: ${f.a}`, ""]));
  lines.push("# Free website templates", "");
  for (const t of templates) lines.push(`## ${t.title.en}`, "", `URL: ${u(templatePath("en", t))} · Updated: ${t.updated}`, "", t.lead.en, "", ...t.highlights.en.map((h) => `- ${h.name}: ${h.desc}`), "", "Prompt that rebuilds it:", "", "```", t.prompt, "```", "", ...t.faq.en.flatMap((f) => [`Q: ${f.q}`, `A: ${f.a}`, ""]));
  lines.push("# Services", "");
  for (const s of services.en.items) lines.push(`## ${s.name}`, "", `URL: ${u(servicePath("en", s.slug))}`, "", s.lead, "", ...s.offers.map((o) => `- ${o.name}: ${o.desc}`), "", ...s.faq.flatMap((f) => [`Q: ${f.q}`, `A: ${f.a}`, ""]));
  lines.push("# Work", "");
  for (const w of work.en.items) lines.push(`## ${w.title}`, "", `URL: ${u(`/en/work/${w.slug}`)} · ${w.category} · ${w.year} · Role: ${w.role}`, "", w.idea, "", ...w.sections.flatMap((s) => [`### ${s.title}`, "", ...s.body, ""]));
  return lines.join("\n");
}
