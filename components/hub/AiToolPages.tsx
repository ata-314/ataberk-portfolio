import Link from "next/link";
import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";
import { BASE_URL, PERSON_ID } from "@/lib/url";
import { site } from "@/content/site";
import { AI_CATEGORIES, type AiToolEntry, type ComparisonEntry } from "@/content/hub/types";
import { aiTools, aiToolPath, aiToolAlternates, aiToolByKey, comparisons, comparisonPath, comparisonAlternates, comparisonsOf } from "@/content/hub/ai-tools";
import { aiCategories, ctas, dateLabel, hubs, labels } from "@/content/hub/copy";
import { pairAlternates } from "@/lib/hub/sections";
import { pageMeta, ogPath } from "@/lib/hub/meta";
import { breadcrumbLd, collectionLd, faqLd, webPageLd } from "@/lib/hub/schema";
import { Footer } from "@/components/sections/HomeSections";
import { ContactBlock } from "@/components/contact/ContactPage";
import { PageHero, SubSection, Faq } from "@/components/page/PageHero";
import { PageMotion } from "@/components/page/PageMotion";
import { Explorer, type ExplorerItem } from "./Explorer";
import { FavoriteButton, SharePage, TrackLink, ViewBeacon } from "./Actions";
import { HubMast, JsonLd, Related, homeCrumb } from "./parts";

// The AI tools directory (/tr/yapay-zeka-araclari, /en/ai-tools), one page per
// tool and the hand-written comparisons under it.

const SCHEMA_CATEGORY: Record<string, string> = {
  video: "MultimediaApplication", image: "MultimediaApplication", audio: "MultimediaApplication", music: "MultimediaApplication",
  "3d": "DesignApplication", design: "DesignApplication", coding: "DeveloperApplication", agents: "DeveloperApplication",
  automation: "BusinessApplication", writing: "BusinessApplication", research: "BusinessApplication", productivity: "BusinessApplication",
  presentation: "BusinessApplication", marketing: "BusinessApplication",
};

export function aiToolsHubMetadata(locale: Locale): Metadata {
  const h = hubs.aiTools[locale];
  return pageMeta({
    locale, title: h.title, description: h.description, path: aiToolPath(locale),
    alternates: pairAlternates(aiToolPath("tr"), aiToolPath("en")), image: ogPath(locale, "hub", "ai-tools"),
  });
}

function ComparisonLinks({ locale, items }: { locale: Locale; items: ComparisonEntry[] }) {
  return (
    <ul className="sub-links">
      {items.map((c) => (
        <li key={c.key}>
          <Link href={comparisonPath(locale, c)}>
            <span>{c.title[locale]}</span>
            <span aria-hidden>→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function AiToolsHub({ locale }: { locale: Locale }) {
  const h = hubs.aiTools[locale];
  const l = labels[locale];
  const items: ExplorerItem[] = aiTools.map((t) => ({
    key: t.key,
    href: aiToolPath(locale, t),
    title: t.name,
    description: t.summary[locale],
    category: t.category,
    categoryLabel: aiCategories[t.category][locale],
    meta: t.maker,
    text: `${t.maker} ${(t.also ?? []).map((c) => aiCategories[c][locale]).join(" ")} ${t.platforms.join(" ")} ${t.topics.join(" ")}`,
    published: t.published,
  }));
  const path = aiToolPath(locale);
  const latest = aiTools.map((t) => t.checked).sort().pop();
  return (
    <main id="content" className="sub-page relative z-10">
      <PageMotion />
      <HubMast
        crumbs={[homeCrumb(locale), { label: h.name }]}
        title={h.h1}
        lead={h.lead}
        counts={[
          { n: aiTools.length, label: locale === "tr" ? "araç" : "tools" },
          ...(comparisons.length ? [{ n: comparisons.length, label: hubs.compare[locale].name.toLocaleLowerCase(locale), href: comparisonPath(locale) }] : []),
        ]}
      >
        {latest && <p className="mt-6 text-sm text-bone-dim">{l.checked}: <time dateTime={latest}>{dateLabel(latest, locale)}</time></p>}
      </HubMast>
      <div className="hx-shell">
        <section aria-label={h.name}>
          <Explorer locale={locale} kind="ai-tools" variant="rows" items={items} categories={AI_CATEGORIES.map((c) => ({ id: c, label: aiCategories[c][locale] }))} />
        </section>
        {comparisons.length > 0 && (
          <SubSection heading={l.comparisons} id="comparisons">
            <ComparisonLinks locale={locale} items={comparisons} />
          </SubSection>
        )}
        <Related
          locale={locale}
          self={{ topics: ["ai-video", "ai-image", "ai-agents", "automation", "claude-code"] }}
          specs={[
            { types: ["article"], heading: l.relatedArticles, limit: 3 },
            { types: ["tool"], heading: l.relatedTools, limit: 3 },
          ]}
        />
      </div>
      <Footer t={site[locale].footer} name={site[locale].name} locale={locale} />
      <JsonLd
        data={[
          ...collectionLd({ path, name: h.title, description: h.description, locale, items: aiTools.map((t) => ({ name: t.name, path: aiToolPath(locale, t) })) }),
          breadcrumbLd([{ name: l.home, path: `/${locale}` }, { name: h.name, path }]),
        ]}
      />
    </main>
  );
}

export function aiToolMetadata(locale: Locale, t: AiToolEntry): Metadata {
  const title = locale === "tr" ? `${t.name} Nedir? Özellikleri, Ücretsiz Planı, Alternatifleri` : `${t.name}: Features, Free Plan and Alternatives`;
  return pageMeta({
    locale, title: title.length <= 60 ? title : locale === "tr" ? `${t.name} Nedir? Özellikleri ve Alternatifleri` : `${t.name}: Features and Alternatives`,
    description: t.description[locale], path: aiToolPath(locale, t), alternates: aiToolAlternates(t),
    image: ogPath(locale, "ai-tool", t.key), type: "article", published: t.published, updated: t.updated,
  });
}

function Sources({ locale, sources, checked }: { locale: Locale; sources: { label: string; url: string }[]; checked: string }) {
  const l = labels[locale];
  return (
    <SubSection heading={l.sources} id="sources">
      <p className="text-bone-dim">
        {l.checked}: <time dateTime={checked}>{dateLabel(checked, locale)}</time>
      </p>
      <ul className="hx-ul mt-5" data-tone="dim">
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener nofollow" className="link-draw">{s.label}</a>
          </li>
        ))}
      </ul>
    </SubSection>
  );
}

export function AiToolPage({ locale, tool: t }: { locale: Locale; tool: AiToolEntry }) {
  const l = labels[locale];
  const h = hubs.aiTools[locale];
  const path = aiToolPath(locale, t);
  const url = `${BASE_URL}${path}`;
  const alternatives = t.alternatives.map(aiToolByKey).filter((x): x is AiToolEntry => Boolean(x));
  const versus = comparisonsOf(t.key);
  const cta = ctas[t.category === "video" || t.category === "image" ? "film" : t.category === "agents" || t.category === "automation" || t.category === "coding" ? "agent" : "general"];
  return (
    <main id="content" className="sub-page relative z-10">
      <PageMotion />
      <ViewBeacon event="ai_tool_view" params={{ tool: t.key, category: t.category }} />
      <article>
        <PageHero
          compact
          crumbs={[homeCrumb(locale), { label: h.name, href: aiToolPath(locale) }, { label: t.name }]}
          title={t.name}
          meta={
            <>
              {aiCategories[t.category][locale]} · {l.maker}: {t.maker} · {l.checked}{" "}
              <time dateTime={t.checked}>{dateLabel(t.checked, locale)}</time>
            </>
          }
          lead={t.summary[locale]}
          actions={
            <>
              <TrackLink href={t.url} event="outbound_click" params={{ tool: t.key, to: "official" }} className="hero-cta" external>
                {l.official} <span aria-hidden>↗</span>
              </TrackLink>
              <FavoriteButton kind="ai-tools" id={t.key} locale={locale} />
              <SharePage locale={locale} title={t.name} params={{ tool: t.key }} />
            </>
          }
        />
        <div className="sub-body">
          <SubSection heading={l.features}>
            <ul className="hx-ul">
              {t.features[locale].map((f) => (
                <li key={f.slice(0, 32)}>{f}</li>
              ))}
            </ul>
          </SubSection>

          <SubSection heading={l.useCases}>
            <ul className="hx-ul" data-tone="dim">
              {t.useCases[locale].map((u) => (
                <li key={u.slice(0, 32)}>{u}</li>
              ))}
            </ul>
          </SubSection>

          <SubSection heading={locale === "tr" ? "Künye" : "Fact sheet"}>
            <dl className="hx-facts">
              <div>
                <dt>{l.maker}</dt>
                <dd>{t.maker}</dd>
              </div>
              <div>
                <dt>{l.platforms}</dt>
                <dd>{t.platforms.join(", ")}</dd>
              </div>
              <div>
                <dt>{l.freePlan}</dt>
                <dd>{l.free[t.free]}. {t.freeNote[locale]}</dd>
              </div>
              <div>
                <dt>{l.pricing}</dt>
                <dd>
                  <TrackLink href={t.pricingUrl} event="outbound_click" params={{ tool: t.key, to: "pricing" }} className="link-draw" external>
                    {new URL(t.pricingUrl).host.replace(/^www\./, "")} ↗
                  </TrackLink>
                </dd>
              </div>
              <div>
                <dt>{l.category}</dt>
                <dd>{[t.category, ...(t.also ?? [])].map((c) => aiCategories[c][locale]).join(", ")}</dd>
              </div>
            </dl>
          </SubSection>

          <SubSection heading={`${l.pros} / ${l.limits}`}>
            <div className="cx-sides">
              <div className="sub-card">
                <h3>{l.pros}</h3>
                <ul className="hx-ul mt-5">
                  {t.pros[locale].map((x) => (
                    <li key={x.slice(0, 32)}>{x}</li>
                  ))}
                </ul>
              </div>
              <div className="sub-card">
                <h3>{l.limits}</h3>
                <ul className="hx-ul mt-5" data-tone="dim">
                  {t.limits[locale].map((x) => (
                    <li key={x.slice(0, 32)}>{x}</li>
                  ))}
                </ul>
              </div>
            </div>
          </SubSection>

          <SubSection heading={l.firstSteps}>
            <ol className="sub-steps">
              {t.guide[locale].map((s) => (
                <li key={s.slice(0, 32)}>{s}</li>
              ))}
            </ol>
          </SubSection>

          {(alternatives.length > 0 || versus.length > 0) && (
            <SubSection heading={l.alternatives}>
              {alternatives.length > 0 && (
                <ul className="sub-links">
                  {alternatives.map((a) => (
                    <li key={a.key}>
                      <Link href={aiToolPath(locale, a)}>
                        <span>{a.name}</span>
                        <span aria-hidden>→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {versus.length > 0 && (
                <>
                  <h3 className="font-display mt-10 text-xl font-semibold tracking-[-0.02em]">{l.comparisons}</h3>
                  <div className="mt-2">
                    <ComparisonLinks locale={locale} items={versus} />
                  </div>
                </>
              )}
            </SubSection>
          )}

          <Sources locale={locale} sources={t.sources} checked={t.checked} />

          <Related
            locale={locale}
            self={{ type: "ai-tool", key: t.key, topics: t.topics }}
            specs={[
              { types: ["prompt"], heading: l.relatedPrompts, limit: 3 },
              { types: ["article"], heading: l.relatedArticles, limit: 3 },
              { types: ["tool"], heading: l.relatedTools, limit: 3 },
            ]}
          />
        </div>
      </article>
      <ContactBlock locale={locale} heading={cta.line[locale]} serviceKey={cta.service} />
      <Footer t={site[locale].footer} name={site[locale].name} locale={locale} />
      <JsonLd
        data={[
          {
            "@type": "SoftwareApplication",
            "@id": `${url}#software`,
            name: t.name,
            url: t.url,
            description: t.summary[locale],
            applicationCategory: SCHEMA_CATEGORY[t.category],
            operatingSystem: t.platforms.join(", "),
            publisher: { "@type": "Organization", name: t.maker },
          },
          {
            ...webPageLd({ path, name: t.name, description: t.description[locale], locale, published: t.published, updated: t.updated, about: { "@id": `${url}#software` } }),
            lastReviewed: t.checked,
            reviewedBy: { "@id": PERSON_ID },
            citation: t.sources.map((s) => ({ "@type": "CreativeWork", name: s.label, url: s.url })),
          },
          breadcrumbLd([{ name: l.home, path: `/${locale}` }, { name: h.name, path: aiToolPath(locale) }, { name: t.name, path }]),
        ]}
      />
    </main>
  );
}

// ── Comparisons ───────────────────────────────────────────────────────────

export function comparisonsHubMetadata(locale: Locale): Metadata {
  const h = hubs.compare[locale];
  return pageMeta({
    locale, title: h.title, description: h.description, path: comparisonPath(locale),
    alternates: pairAlternates(comparisonPath("tr"), comparisonPath("en")), image: ogPath(locale, "hub", "compare"),
  });
}

export function ComparisonsHub({ locale }: { locale: Locale }) {
  const h = hubs.compare[locale];
  const l = labels[locale];
  const path = comparisonPath(locale);
  return (
    <main id="content" className="sub-page relative z-10">
      <PageMotion />
      <HubMast crumbs={[homeCrumb(locale), { label: hubs.aiTools[locale].name, href: aiToolPath(locale) }, { label: h.name }]} title={h.h1} lead={h.lead} />
      <div className="hx-shell">
        <ul className="dx-list" style={{ marginTop: 0 }}>
          {comparisons.map((c) => (
            <li key={c.key}>
              <Link href={comparisonPath(locale, c)} className="dx-row">
                <h3>{c.title[locale]}</h3>
                <p>{c.description[locale]}</p>
                <span>{l.checked}: {dateLabel(c.checked, locale)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <Footer t={site[locale].footer} name={site[locale].name} locale={locale} />
      <JsonLd
        data={[
          ...collectionLd({ path, name: h.title, description: h.description, locale, items: comparisons.map((c) => ({ name: c.title[locale], path: comparisonPath(locale, c) })) }),
          breadcrumbLd([{ name: l.home, path: `/${locale}` }, { name: hubs.aiTools[locale].name, path: aiToolPath(locale) }, { name: h.name, path }]),
        ]}
      />
    </main>
  );
}

export function comparisonMetadata(locale: Locale, c: ComparisonEntry): Metadata {
  return pageMeta({
    locale, title: c.seoTitle[locale], description: c.description[locale], path: comparisonPath(locale, c), alternates: comparisonAlternates(c),
    image: ogPath(locale, "comparison", c.key), type: "article", published: c.published, updated: c.updated,
  });
}

export function ComparisonPage({ locale, comparison: c }: { locale: Locale; comparison: ComparisonEntry }) {
  const l = labels[locale];
  const a = aiToolByKey(c.a)!;
  const b = aiToolByKey(c.b)!;
  const path = comparisonPath(locale, c);
  const url = `${BASE_URL}${path}`;
  return (
    <main id="content" className="sub-page relative z-10">
      <PageMotion />
      <ViewBeacon event="comparison_view" params={{ comparison: c.key }} />
      <article>
        <PageHero
          compact
          crumbs={[homeCrumb(locale), { label: hubs.aiTools[locale].name, href: aiToolPath(locale) }, { label: hubs.compare[locale].name, href: comparisonPath(locale) }, { label: c.title[locale] }]}
          title={c.title[locale]}
          meta={
            <>
              <Link href={`/${locale}/about`} rel="author" className="link-draw">Ataberk Soylu</Link> · {l.published}{" "}
              <time dateTime={c.published}>{dateLabel(c.published, locale)}</time> · {l.checked}{" "}
              <time dateTime={c.checked}>{dateLabel(c.checked, locale)}</time>
            </>
          }
          lead={c.description[locale]}
          actions={<SharePage locale={locale} title={c.title[locale]} params={{ comparison: c.key }} />}
        />
        <div className="sub-body">
          <SubSection heading={l.answer}>
            <p className="hx-answer">{c.answer[locale]}</p>
          </SubSection>

          <section aria-labelledby="cx-table-title">
            <h2 id="cx-table-title" className="hx-h2">{l.table}</h2>
            <div className="cx-table mt-8">
              <table>
                <thead>
                  <tr>
                    <th scope="col"><span className="sr-only">{l.category}</span></th>
                    <th scope="col">{a.name}</th>
                    <th scope="col">{b.name}</th>
                  </tr>
                </thead>
                <tbody>
                  {c.rows[locale].map((r) => (
                    <tr key={r.label}>
                      <th scope="row">{r.label}</th>
                      <td>{r.a}</td>
                      <td>{r.b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="cx-sides">
            {[{ tool: a, list: c.chooseA[locale] }, { tool: b, list: c.chooseB[locale] }].map(({ tool, list }) => (
              <section key={tool.key} className="sub-card">
                <h2 className="font-display text-xl font-semibold tracking-[-0.02em]">{l.chooseIf(tool.name)}</h2>
                <ul className="hx-ul mt-5">
                  {list.map((x) => (
                    <li key={x.slice(0, 32)}>{x}</li>
                  ))}
                </ul>
                <Link href={aiToolPath(locale, tool)} className="link-draw mt-6 inline-block text-lime">
                  {tool.name} →
                </Link>
              </section>
            ))}
          </div>

          <SubSection heading={l.faq} id="faq">
            <Faq items={c.faq[locale]} />
          </SubSection>

          <Sources locale={locale} sources={c.sources} checked={c.checked} />

          <Related
            locale={locale}
            self={{ type: "comparison", key: c.key, topics: c.topics }}
            specs={[
              { types: ["comparison"], heading: l.comparisons, limit: 3, rows: true },
              { types: ["article"], heading: l.relatedArticles, limit: 3 },
              { types: ["tool", "prompt"], heading: l.relatedTools, limit: 3 },
            ]}
          />
        </div>
      </article>
      <ContactBlock locale={locale} heading={ctas.general.line[locale]} />
      <Footer t={site[locale].footer} name={site[locale].name} locale={locale} />
      <JsonLd
        data={[
          {
            "@type": "Article",
            "@id": `${url}#article`,
            headline: c.title[locale],
            description: c.description[locale],
            inLanguage: locale,
            datePublished: c.published,
            dateModified: c.updated,
            author: { "@id": PERSON_ID },
            publisher: { "@id": PERSON_ID },
            mainEntityOfPage: url,
            image: `${BASE_URL}${ogPath(locale, "comparison", c.key)}`,
            about: [a, b].map((t) => ({ "@type": "SoftwareApplication", name: t.name, url: t.url })),
            citation: c.sources.map((s) => ({ "@type": "CreativeWork", name: s.label, url: s.url })),
          },
          faqLd(c.faq[locale]),
          breadcrumbLd([
            { name: l.home, path: `/${locale}` }, { name: hubs.aiTools[locale].name, path: aiToolPath(locale) },
            { name: hubs.compare[locale].name, path: comparisonPath(locale) }, { name: c.title[locale], path },
          ]),
        ]}
      />
    </main>
  );
}
