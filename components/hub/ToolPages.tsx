import Link from "next/link";
import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";
import { BASE_URL } from "@/lib/url";
import { site } from "@/content/site";
import type { ToolEntry } from "@/content/hub/types";
import { TOOL_CATEGORIES } from "@/content/hub/types";
import { tools, toolPath, toolAlternates, toolByKey } from "@/content/hub/tools";
import { prompts, promptPath } from "@/content/hub/prompts";
import { ctas, hubs, labels, toolCategories, promptCategories } from "@/content/hub/copy";
import { pairAlternates } from "@/lib/hub/sections";
import { pageMeta, ogPath } from "@/lib/hub/meta";
import { breadcrumbLd, collectionLd, faqLd, webAppLd, webPageLd } from "@/lib/hub/schema";
import { Footer } from "@/components/sections/HomeSections";
import { ContactBlock } from "@/components/contact/ContactPage";
import { SubSection, Faq } from "@/components/page/PageHero";
import { PageMotion } from "@/components/page/PageMotion";
import { toolComponents } from "@/components/tools/registry";
import { Explorer, type ExplorerItem } from "./Explorer";
import { CopyText, FavoriteButton, SharePage } from "./Actions";
import { Newsletter } from "./Newsletter";
import { Crumbs, HubMast, JsonLd, Related, homeCrumb } from "./parts";

// The tools hub (/tr/araclar, /en/tools) and one page per tool.

export function toolsHubMetadata(locale: Locale): Metadata {
  const h = hubs.tools[locale];
  return pageMeta({
    locale, title: h.title, description: h.description, path: toolPath(locale),
    alternates: pairAlternates(toolPath("tr"), toolPath("en")), image: ogPath(locale, "hub", "tools"),
  });
}

export function ToolsHub({ locale }: { locale: Locale }) {
  const h = hubs.tools[locale];
  const l = labels[locale];
  const ordered = [...tools].sort((a, b) => (a.featured ?? 999) - (b.featured ?? 999));
  const items: ExplorerItem[] = ordered.map((t, i) => ({
    key: t.key,
    href: toolPath(locale, t),
    title: t.title[locale],
    description: t.description[locale],
    category: t.category,
    categoryLabel: toolCategories[t.category][locale],
    text: t.topics.join(" "),
    featured: t.featured,
    published: t.published,
    size: i === 0 ? "lg" : undefined,
  }));
  const path = toolPath(locale);
  return (
    <main id="content" className="sub-page relative z-10">
      <PageMotion />
      <HubMast
        crumbs={[homeCrumb(locale), { label: h.name }]}
        title={h.h1}
        lead={h.lead}
        counts={[
          { n: tools.length, label: locale === "tr" ? "ücretsiz araç" : "free tools" },
          { n: prompts.length, label: locale === "tr" ? "prompt" : "prompts", href: promptPath(locale) },
        ]}
      />
      <div className="hx-shell">
        <section aria-label={h.name}>
          <Explorer locale={locale} kind="tools" variant="cards" items={items} categories={TOOL_CATEGORIES.map((c) => ({ id: c, label: toolCategories[c][locale] }))} showRecent />
        </section>
        <Newsletter locale={locale} source="tools-hub" />
        <Related
          locale={locale}
          self={{ topics: ["ai-video", "prompting", "social-media", "web-design"] }}
          specs={[
            { types: ["article"], heading: l.relatedArticles, limit: 3 },
            { types: ["service"], heading: l.relatedServices, limit: 4, rows: true },
          ]}
        />
      </div>
      <Footer t={site[locale].footer} name={site[locale].name} locale={locale} />
      <JsonLd
        data={[
          ...collectionLd({ path, name: h.title, description: h.description, locale, items: ordered.map((t) => ({ name: t.title[locale], path: toolPath(locale, t) })) }),
          breadcrumbLd([{ name: l.home, path: `/${locale}` }, { name: h.name, path }]),
        ]}
      />
    </main>
  );
}

export function toolMetadata(locale: Locale, tool: ToolEntry): Metadata {
  return pageMeta({
    locale, title: tool.seoTitle[locale], description: tool.description[locale], path: toolPath(locale, tool),
    alternates: toolAlternates(tool), image: ogPath(locale, "tool", tool.key), updated: tool.updated, published: tool.published,
  });
}

export function ToolPage({ locale, tool }: { locale: Locale; tool: ToolEntry }) {
  const l = labels[locale];
  const h = hubs.tools[locale];
  const Tool = toolComponents[tool.key];
  const path = toolPath(locale, tool);
  const url = `${BASE_URL}${path}`;
  const cta = ctas[tool.cta];
  const siblings = tool.related.map(toolByKey).filter((t): t is ToolEntry => Boolean(t));
  const promptLinks = tool.promptCategories.map((c) => ({ id: c, label: promptCategories[c][locale], n: prompts.filter((p) => p.category === c).length })).filter((c) => c.n > 0);
  const embed = `<iframe src="${BASE_URL}/embed/${locale}/${tool.slug[locale]}" title="${tool.title[locale]}" width="100%" height="720" style="border:0;border-radius:16px" loading="lazy"></iframe>\n<p><a href="${url}">${tool.title[locale]}</a> · Ataberk Soylu</p>`;

  return (
    <main id="content" className="sub-page relative z-10">
      <PageMotion />
      <header className="tx-hero">
        <Crumbs items={[homeCrumb(locale), { label: h.name, href: toolPath(locale) }, { label: tool.title[locale] }]} className="sub-crumbs" />
        <div className="tx-hero-row">
          <div>
            <h1>{tool.title[locale]}</h1>
            <p className="tx-lead">{tool.lead[locale]}</p>
          </div>
          <div className="tx-meta">
            <span>{toolCategories[tool.category][locale]} · {l.noSignup}</span>
            <FavoriteButton kind="tools" id={tool.key} locale={locale} />
            <SharePage locale={locale} title={tool.title[locale]} event="prompt_share" params={{ tool: tool.key, where: "page" }} />
          </div>
        </div>
      </header>

      <div className="tx-stage">{Tool ? <Tool locale={locale} /> : null}</div>

      <div className="sub-body">
        <SubSection heading={l.howTo}>
          <ol className="sub-steps">
            {tool.steps[locale].map((s) => (
              <li key={s} data-rise>{s}</li>
            ))}
          </ol>
        </SubSection>

        <SubSection heading={l.useCases}>
          <ul className="sub-cards">
            {tool.useCases[locale].map((u, i) => (
              <li key={u.name} className="sub-card" data-rise style={{ ["--rd" as string]: `${(i % 2) * 0.08}s` }}>
                <span className="sub-card-dot" aria-hidden />
                <h3>{u.name}</h3>
                <p>{u.desc}</p>
              </li>
            ))}
          </ul>
        </SubSection>

        <SubSection heading={l.howItWorks}>
          <div className="hx-prose">
            <p>{tool.engineNote[locale]}</p>
          </div>
          {tool.sources && tool.sources.length > 0 && (
            <ul className="hx-ul mt-6" data-tone="dim">
              {tool.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener" className="link-draw">{s.label}</a>
                </li>
              ))}
            </ul>
          )}
        </SubSection>

        <SubSection heading={l.faq} id="faq">
          <Faq items={tool.faq[locale]} />
        </SubSection>

        {(siblings.length > 0 || promptLinks.length > 0) && (
          <SubSection heading={l.relatedTools}>
            <ul className="sub-links">
              {siblings.map((t) => (
                <li key={t.key}>
                  <Link href={toolPath(locale, t)}>
                    <span>{t.title[locale]}</span>
                    <span aria-hidden>→</span>
                  </Link>
                </li>
              ))}
            </ul>
            {promptLinks.length > 0 && (
              <>
                <h3 className="font-display mt-10 text-xl font-semibold tracking-[-0.02em]">{l.relatedPrompts}</h3>
                <ul className="sub-chips mt-4">
                  {promptLinks.map((c) => (
                    <li key={c.id}>
                      <Link href={`${promptPath(locale)}#c=${c.id}`}>{c.label} · {c.n}</Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </SubSection>
        )}

        <Related
          locale={locale}
          self={{ type: "tool", key: tool.key, topics: tool.topics }}
          specs={[
            { types: ["prompt"], heading: l.relatedPrompts, limit: 3 },
            { types: ["article"], heading: l.relatedArticles, limit: 3 },
            { types: ["service"], heading: l.relatedServices, limit: 3, rows: true },
          ]}
        />

        <SubSection heading={tool.embeddable ? l.embed : l.cite}>
          <div className="hx-code">
            <p className="text-bone-dim">{tool.embeddable ? l.embedHint : l.citeHint}</p>
            <code>{tool.embeddable ? embed : url}</code>
            <div>
              <CopyText text={tool.embeddable ? embed : url} locale={locale} className="tk-btn" event="prompt_share" params={{ tool: tool.key, where: tool.embeddable ? "embed" : "cite" }} />
            </div>
          </div>
        </SubSection>
      </div>

      <ContactBlock locale={locale} heading={cta.line[locale]} serviceKey={cta.service} />
      <Footer t={site[locale].footer} name={site[locale].name} locale={locale} />
      <JsonLd
        data={[
          webAppLd({ path, name: tool.title[locale], description: tool.description[locale], locale, category: tool.applicationCategory, published: tool.published, updated: tool.updated }),
          webPageLd({ path, name: tool.seoTitle[locale], description: tool.description[locale], locale, published: tool.published, updated: tool.updated, about: { "@id": `${url}#app` } }),
          faqLd(tool.faq[locale]),
          breadcrumbLd([{ name: l.home, path: `/${locale}` }, { name: h.name, path: toolPath(locale) }, { name: tool.title[locale], path }]),
        ]}
      />
    </main>
  );
}

// The tool alone, for an iframe on someone else's page. Not indexed; it links
// back to the full page.
export function ToolEmbed({ locale, tool }: { locale: Locale; tool: ToolEntry }) {
  const Tool = toolComponents[tool.key];
  return (
    <main className="sub-page relative z-10 min-h-svh p-3">
      <h1 className="sr-only">{tool.title[locale]}</h1>
      {Tool ? <Tool locale={locale} /> : null}
      <p className="mt-4 text-center text-sm text-bone-dim">
        <a href={`${BASE_URL}${toolPath(locale, tool)}`} target="_blank" rel="noopener" className="link-draw text-bone">
          {tool.title[locale]}
        </a>{" "}
        · Ataberk Soylu
      </p>
    </main>
  );
}
