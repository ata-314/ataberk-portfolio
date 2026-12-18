import Link from "next/link";
import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";
import { BASE_URL, PERSON_ID } from "@/lib/url";
import { site } from "@/content/site";
import { PROMPT_CATEGORIES, type PromptEntry } from "@/content/hub/types";
import { prompts, promptPath, promptAlternates } from "@/content/hub/prompts";
import { toolByKey, toolPath } from "@/content/hub/tools";
import { ctas, dateLabel, hubs, labels, promptCategories } from "@/content/hub/copy";
import { pairAlternates } from "@/lib/hub/sections";
import { pageMeta, ogPath } from "@/lib/hub/meta";
import { breadcrumbLd, collectionLd, webPageLd } from "@/lib/hub/schema";
import { Footer } from "@/components/sections/HomeSections";
import { ContactBlock } from "@/components/contact/ContactPage";
import { PageHero, SubSection } from "@/components/page/PageHero";
import { PageMotion } from "@/components/page/PageMotion";
import "@/components/tools/tools.css";
import { Explorer, type ExplorerItem } from "./Explorer";
import { CopyText, DownloadText, FavoriteButton, SharePage, ViewBeacon } from "./Actions";
import { Newsletter } from "./Newsletter";
import { HubMast, JsonLd, Related, homeCrumb } from "./parts";

// The prompt library (/tr/promptlar, /en/prompts) and one page per prompt.

const kindLabel = (p: PromptEntry, locale: Locale) => {
  const l = labels[locale];
  return p.kind === "video" ? l.kindVideo : p.kind === "image" ? l.kindImage : l.kindText;
};

// The opening of the prompt as its card's picture: the first sentence or two.
const preview = (text: string) => text.replace(/\s+/g, " ").trim().slice(0, 170);

export function promptsHubMetadata(locale: Locale): Metadata {
  const h = hubs.prompts[locale];
  return pageMeta({
    locale, title: h.title, description: h.description, path: promptPath(locale),
    alternates: pairAlternates(promptPath("tr"), promptPath("en")), image: ogPath(locale, "hub", "prompts"),
  });
}

export function PromptsHub({ locale }: { locale: Locale }) {
  const h = hubs.prompts[locale];
  const l = labels[locale];
  const items: ExplorerItem[] = prompts.map((p) => ({
    key: p.key,
    href: promptPath(locale, p),
    title: p.title[locale],
    description: p.description[locale],
    category: p.category,
    categoryLabel: promptCategories[p.category][locale],
    meta: p.models.join(" · "),
    facets: p.models,
    text: `${p.prompt.slice(0, 400)} ${p.topics.join(" ")}`,
    featured: p.featured,
    published: p.published,
    preview: preview(p.prompt),
    copy: p.prompt,
    kind: p.kind,
    image: p.media?.kind === "image" ? p.media.src : p.media?.poster,
  }));
  const models = [...new Set(prompts.flatMap((p) => p.models))].sort((a, b) => a.localeCompare(b));
  const used = PROMPT_CATEGORIES.filter((c) => prompts.some((p) => p.category === c));
  const path = promptPath(locale);
  const generator = toolByKey("video-prompt");
  return (
    <main id="content" className="sub-page relative z-10">
      <PageMotion />
      <HubMast
        crumbs={[homeCrumb(locale), { label: h.name }]}
        title={h.h1}
        lead={h.lead}
        counts={[
          { n: prompts.length, label: locale === "tr" ? "prompt" : "prompts" },
          { n: used.length, label: locale === "tr" ? "kategori" : "categories" },
          ...(generator ? [{ n: "→", label: generator.title[locale], href: toolPath(locale, generator) }] : []),
        ]}
      />
      <div className="hx-shell">
        <section aria-label={h.name}>
          <Explorer
            locale={locale}
            kind="prompts"
            variant="prompts"
            items={items}
            categories={PROMPT_CATEGORIES.map((c) => ({ id: c, label: promptCategories[c][locale] }))}
            facets={models}
            facetLabel={l.model}
          />
        </section>
        <Newsletter locale={locale} source="prompts-hub" />
        <Related
          locale={locale}
          self={{ topics: ["prompting", "ai-video", "ai-image", "cinematic"] }}
          specs={[
            { types: ["tool"], heading: l.relatedTools, limit: 3 },
            { types: ["article"], heading: l.relatedArticles, limit: 3 },
          ]}
        />
      </div>
      <Footer t={site[locale].footer} name={site[locale].name} locale={locale} />
      <JsonLd
        data={[
          ...collectionLd({ path, name: h.title, description: h.description, locale, items: prompts.map((p) => ({ name: p.title[locale], path: promptPath(locale, p) })) }),
          breadcrumbLd([{ name: l.home, path: `/${locale}` }, { name: h.name, path }]),
        ]}
      />
    </main>
  );
}

export function promptMetadata(locale: Locale, p: PromptEntry): Metadata {
  return pageMeta({
    locale, title: p.seoTitle[locale], description: p.description[locale], path: promptPath(locale, p),
    alternates: promptAlternates(p), image: ogPath(locale, "prompt", p.key), type: "article", published: p.published, updated: p.updated,
    keywords: [...p.models, promptCategories[p.category][locale]],
  });
}

// [BRACKETED] parts of the prompt are marked so the reader sees what to swap.
function Marked({ text }: { text: string }) {
  const parts = text.split(/(\[[A-Z][A-Z0-9 _/-]{1,40}\])/g);
  return <>{parts.map((part, i) => (/^\[[A-Z]/.test(part) ? <mark key={i}>{part}</mark> : part))}</>;
}

export function PromptPage({ locale, prompt: p }: { locale: Locale; prompt: PromptEntry }) {
  const l = labels[locale];
  const h = hubs.prompts[locale];
  const path = promptPath(locale, p);
  const url = `${BASE_URL}${path}`;
  const generator = toolByKey(p.kind === "image" ? "image-prompt" : "video-prompt");
  // The generator reads its fields from #s= (components/tools/kit.tsx).
  const preset = p.generator && generator && p.kind !== "text"
    ? `${toolPath(locale, generator)}#s=${Buffer.from(JSON.stringify(p.generator)).toString("base64url")}`
    : null;
  const same = prompts.filter((x) => x.category === p.category && x.key !== p.key).map((x) => x.key);
  const cta = ctas[p.kind === "text" ? (p.topics.includes("ai-agents") || p.topics.includes("automation") ? "agent" : "web") : "film"];

  return (
    <main id="content" className="sub-page relative z-10">
      <PageMotion />
      <ViewBeacon event="prompt_view" params={{ prompt: p.key, category: p.category }} recent={{ kind: "prompts", id: p.key }} />
      <article>
        <PageHero
          compact
          crumbs={[homeCrumb(locale), { label: h.name, href: promptPath(locale) }, { label: p.title[locale] }]}
          title={p.title[locale]}
          meta={
            <>
              {promptCategories[p.category][locale]} · {kindLabel(p, locale)} ·{" "}
              <Link href={`/${locale}/about`} rel="author" className="link-draw">Ataberk Soylu</Link> · {l.published}{" "}
              <time dateTime={p.published}>{dateLabel(p.published, locale)}</time>
              {p.updated !== p.published && (
                <>
                  {" "}· {l.updated} <time dateTime={p.updated}>{dateLabel(p.updated, locale)}</time>
                </>
              )}
            </>
          }
          lead={p.description[locale]}
          actions={
            <>
              <FavoriteButton kind="prompts" id={p.key} locale={locale} />
              <SharePage locale={locale} title={p.title[locale]} params={{ prompt: p.key }} />
            </>
          }
        />

        <div className="sub-body">
          <section className="px-block" aria-labelledby="prompt-title">
            <div className="px-block-head">
              <h2 id="prompt-title">{l.prompt}</h2>
              <span className="text-sm text-bone-dim">{p.models.join(" · ")}</span>
            </div>
            <pre id="prompt-text"><Marked text={p.prompt} /></pre>
            <div className="px-block-foot">
              <CopyText text={p.prompt} locale={locale} event="prompt_copy" params={{ prompt: p.key, where: "page" }} />
              <DownloadText text={`${p.prompt}\n\n— ${p.title[locale]}\n${url}\n`} filename={`${p.slug[locale]}.txt`} label={locale === "tr" ? "TXT indir" : "Download TXT"} params={{ prompt: p.key }} />
              {preset && (
                <Link href={preset} className="tk-btn" data-track="prompt_to_generator">
                  {l.editInGenerator} <span aria-hidden>→</span>
                </Link>
              )}
            </div>
          </section>

          {p.media && (
            <SubSection heading={l.output}>
              <figure className="px-media">
                {p.media.kind === "video" ? (
                  <video src={p.media.src} poster={p.media.poster} controls playsInline preload="none" />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.media.src} alt={p.title[locale]} loading="lazy" decoding="async" />
                )}
                <figcaption className="px-3 py-3 text-sm text-bone-dim">{p.media.credit[locale]}</figcaption>
              </figure>
            </SubSection>
          )}

          <SubSection heading={l.purpose}>
            <div className="hx-prose">
              <p>{p.purpose[locale]}</p>
            </div>
          </SubSection>

          <SubSection heading={l.explanation}>
            <div className="hx-prose">
              {p.explanation[locale].map((para) => (
                <p key={para.slice(0, 32)}>{para}</p>
              ))}
            </div>
          </SubSection>

          {p.variables.length > 0 && (
            <SubSection heading={l.variables}>
              <dl className="hx-facts">
                {p.variables.map((v) => (
                  <div key={v.name}>
                    <dt><code className="font-mono text-lime">[{v.name}]</code></dt>
                    <dd>{v.hint[locale]}</dd>
                  </div>
                ))}
              </dl>
            </SubSection>
          )}

          <SubSection heading={l.settings}>
            <dl className="hx-facts">
              <div>
                <dt>{l.models}</dt>
                <dd>{p.models.join(", ")}</dd>
              </div>
              {p.settings.map((s) => (
                <div key={s.label[locale]}>
                  <dt>{s.label[locale]}</dt>
                  <dd>{s.value[locale]}</dd>
                </div>
              ))}
            </dl>
          </SubSection>

          <SubSection heading={l.tips}>
            <ul className="hx-ul">
              {p.tips[locale].map((tip) => (
                <li key={tip.slice(0, 32)}>{tip}</li>
              ))}
            </ul>
          </SubSection>

          <Related
            locale={locale}
            self={{ type: "prompt", key: p.key, topics: p.topics }}
            specs={[
              { types: ["prompt"], heading: l.similar, limit: 3, prefer: same },
              { types: ["tool"], heading: l.relatedTools, limit: 3 },
              { types: ["article", "comparison"], heading: l.relatedArticles, limit: 3 },
              { types: ["service"], heading: l.relatedServices, limit: 2, rows: true },
            ]}
          />
        </div>
      </article>
      <ContactBlock locale={locale} heading={cta.line[locale]} serviceKey={cta.service} />
      <Footer t={site[locale].footer} name={site[locale].name} locale={locale} />
      <JsonLd
        data={[
          {
            "@type": "CreativeWork",
            "@id": `${url}#prompt`,
            name: p.title[locale],
            headline: p.title[locale],
            description: p.description[locale],
            text: p.prompt,
            genre: promptCategories[p.category][locale],
            keywords: [...p.models, promptCategories[p.category][locale]].join(", "),
            inLanguage: "en",
            url,
            datePublished: p.published,
            dateModified: p.updated,
            author: { "@id": PERSON_ID },
            creator: { "@id": PERSON_ID },
            isAccessibleForFree: true,
            ...(p.media ? { image: `${BASE_URL}${p.media.kind === "image" ? p.media.src : (p.media.poster ?? "")}` } : {}),
          },
          webPageLd({ path, name: p.seoTitle[locale], description: p.description[locale], locale, published: p.published, updated: p.updated, about: { "@id": `${url}#prompt` } }),
          breadcrumbLd([{ name: l.home, path: `/${locale}` }, { name: h.name, path: promptPath(locale) }, { name: p.title[locale], path }]),
        ]}
      />
    </main>
  );
}
