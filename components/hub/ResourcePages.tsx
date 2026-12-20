import { BreadcrumbLd } from "@/components/page/BreadcrumbLd";
import Link from "next/link";
import type { Metadata } from "next";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import type { Locale } from "@/lib/i18n";
import { BASE_URL, PERSON_ID, PROFILES } from "@/lib/url";
import { site } from "@/content/site";
import { RESOURCE_KINDS, type ResourceEntry } from "@/content/hub/types";
import { resources, resourcePath, resourceAlternates } from "@/content/hub/resources";
import { templates, templatePath } from "@/content/hub/templates";
import { tools, toolPath } from "@/content/hub/tools";
import { prompts, promptPath } from "@/content/hub/prompts";
import { aiTools, aiToolPath } from "@/content/hub/ai-tools";
import { guides, guidePath } from "@/content/guides";
import { contactPage, contactPath } from "@/content/contact";
import { servicePath } from "@/content/services";
import { ctas, dateLabel, hubs, labels, resourceKinds } from "@/content/hub/copy";
import { pairAlternates, sectionPath } from "@/lib/hub/sections";
import { pageMeta, ogPath } from "@/lib/hub/meta";
import { breadcrumbLd, collectionLd, faqLd, webPageLd } from "@/lib/hub/schema";
import { Footer } from "@/components/sections/HomeSections";
import { ContactBlock } from "@/components/contact/ContactPage";
import { PageHero, SubSection, Faq } from "@/components/page/PageHero";
import { PageMotion } from "@/components/page/PageMotion";
import { WhatsAppButton } from "@/components/contact/WhatsAppButton";
import "@/components/tools/tools.css";
import { Explorer, type ExplorerItem } from "./Explorer";
import { CopyText, SharePage, TrackLink, ViewBeacon } from "./Actions";
import { Fragment, Suspense } from "react";
import { Newsletter, SubscriptionNotice } from "./Newsletter";
import { HubMast, JsonLd, Related, homeCrumb } from "./parts";
import "./links.css";

// The resource hub (/tr/kaynaklar, /en/resources), one page per resource, and
// the link-in-bio page (/tr/links, /en/links).

// A download button exists only when the file does.
function fileOf(r: ResourceEntry) {
  if (!r.download) return null;
  const path = join(process.cwd(), "public", r.download.file);
  if (!existsSync(path)) return null;
  const bytes = statSync(path).size;
  const size = bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  return { ...r.download, size };
}

// What the download holds, shown on its page. A CSV becomes a table (our files
// have no quoted cells); everything else is shown as the text it is.
function FilePreview({ resource: r, locale }: { resource: ResourceEntry; locale: Locale }) {
  const file = fileOf(r);
  if (!file) return null;
  const text = readFileSync(join(process.cwd(), "public", file.file), "utf8").replace(/^\uFEFF/, "").trimEnd();
  const label = locale === "tr" ? `${file.name} dosyasının içeriği` : `Contents of ${file.name}`;
  const rows = file.format === "CSV" ? text.split(/\r?\n/).map((line) => line.split(",")) : null;
  return (
    <SubSection heading={locale === "tr" ? "Dosyanın içi" : "Inside the file"} id="file">
      <div className="px-block">
        <div className="px-block-head">
          <h3 className="text-sm text-bone-dim">{file.name}</h3>
          <CopyText text={text} locale={locale} className="tk-btn" event="resource_copy" params={{ resource: r.key }} />
        </div>
        {rows ? (
          <div className="rs-file" tabIndex={0} role="region" aria-label={label}>
            <table>
              <thead><tr>{rows[0].map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
              <tbody>{rows.slice(1).map((row, i) => <tr key={i}>{row.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
        ) : (
          <pre className="rs-file" tabIndex={0} role="region" aria-label={label}>{text}</pre>
        )}
      </div>
    </SubSection>
  );
}

export function resourcesHubMetadata(locale: Locale): Metadata {
  const h = hubs.resources[locale];
  return pageMeta({
    locale, title: h.title, description: h.description, path: resourcePath(locale),
    alternates: pairAlternates(resourcePath("tr"), resourcePath("en")), image: ogPath(locale, "hub", "resources"),
  });
}

export function ResourcesHub({ locale }: { locale: Locale }) {
  const h = hubs.resources[locale];
  const l = labels[locale];
  const tr = locale === "tr";
  // Files of one kind sit together, in the order of the filter pills.
  const items: ExplorerItem[] = resources.map((r) => {
    const file = fileOf(r);
    return {
      key: r.key,
      href: resourcePath(locale, r),
      title: r.title[locale],
      description: r.description[locale],
      category: r.kind,
      categoryLabel: resourceKinds[r.kind][locale],
      meta: file ? `${file.format} · ${file.size}` : undefined,
      text: r.topics.join(" "),
      published: r.published,
      featured: RESOURCE_KINDS.indexOf(r.kind),
      file: file ? { href: file.file, name: file.name, format: file.format } : undefined,
    };
  });
  const path = resourcePath(locale);
  // The other libraries, as the hub's shelves.
  const shelves = [
    { n: templates.length, name: hubs.templates[locale].name, desc: hubs.templates[locale].lead, href: templatePath(locale) },
    { n: prompts.length, name: hubs.prompts[locale].name, desc: hubs.prompts[locale].lead, href: promptPath(locale) },
    { n: tools.length, name: hubs.tools[locale].name, desc: hubs.tools[locale].lead, href: toolPath(locale) },
    { n: aiTools.length, name: hubs.aiTools[locale].name, desc: hubs.aiTools[locale].lead, href: aiToolPath(locale) },
    { n: guides[locale].items.length, name: tr ? "Rehberler" : "Guides", desc: guides[locale].hub.lead, href: guidePath(locale) },
  ].filter((s) => s.n > 0);
  return (
    <main id="content" className="sub-page relative z-10">
      <PageMotion />
      <HubMast crumbs={[homeCrumb(locale), { label: h.name }]} title={h.h1} lead={h.lead} />
      <div className="hx-shell">
        <Suspense fallback={null}><SubscriptionNotice locale={locale} /></Suspense>
        {resources.length > 0 && (
          <section aria-labelledby="files">
            <h2 id="files" className="hx-h2">{tr ? "Dosyalar ve şablonlar" : "Files and templates"}</h2>
            <div className="mt-8">
              <Explorer locale={locale} kind="resources" variant="cards" items={items} categories={RESOURCE_KINDS.map((k) => ({ id: k, label: resourceKinds[k][locale] }))} />
            </div>
          </section>
        )}
        <section aria-labelledby="shelves">
          <h2 id="shelves" className="hx-h2">{tr ? "Diğer kütüphaneler" : "More libraries"}</h2>
          <ul className="dx-list">
            {shelves.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="dx-row">
                  <h3>{s.name}</h3>
                  <p>{s.desc}</p>
                  <span>{s.n} {tr ? "içerik" : "items"} →</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <Newsletter locale={locale} source="resources-hub" />
        <Related locale={locale} self={{ topics: ["prompting", "ai-agents", "claude-code", "ai-video"] }} specs={[{ types: ["article"], heading: l.relatedArticles, limit: 3 }]} />
      </div>
      <Footer t={site[locale].footer} name={site[locale].name} locale={locale} />
      <JsonLd
        data={[
          ...collectionLd({ path, name: h.title, description: h.description, locale, items: [...shelves.map((s) => ({ name: s.name, path: s.href })), ...resources.map((r) => ({ name: r.title[locale], path: resourcePath(locale, r) }))] }),
          breadcrumbLd([{ name: l.home, path: `/${locale}` }, { name: h.name, path }]),
        ]}
      />
    </main>
  );
}

export function resourceMetadata(locale: Locale, r: ResourceEntry): Metadata {
  return pageMeta({
    locale, title: r.seoTitle[locale], description: r.description[locale], path: resourcePath(locale, r), alternates: resourceAlternates(r),
    image: ogPath(locale, "resource", r.key), type: "article", published: r.published, updated: r.updated,
  });
}

export function ResourcePage({ locale, resource: r }: { locale: Locale; resource: ResourceEntry }) {
  const l = labels[locale];
  const h = hubs.resources[locale];
  const path = resourcePath(locale, r);
  const url = `${BASE_URL}${path}`;
  const file = fileOf(r);
  const cta = ctas[r.cta];
  return (
    <main id="content" className="sub-page relative z-10">
      <PageMotion />
      <ViewBeacon event="resource_view" params={{ resource: r.key, kind: r.kind }} />
      <article>
        <PageHero
          compact
          crumbs={[homeCrumb(locale), { label: h.name, href: resourcePath(locale) }, { label: r.title[locale] }]}
          title={r.title[locale]}
          meta={
            <>
              {resourceKinds[r.kind][locale]} · <Link href={`/${locale}/about`} rel="author" className="link-draw">Ataberk Soylu</Link> · {l.updated}{" "}
              <time dateTime={r.updated}>{dateLabel(r.updated, locale)}</time>
            </>
          }
          lead={r.lead[locale]}
          actions={
            <>
              {file && (
                <TrackLink href={file.file} download={file.name} event="resource_download" params={{ resource: r.key, format: file.format }} className="hero-cta">
                  {l.download} · {file.format} · {file.size}
                </TrackLink>
              )}
              {r.external && (
                <TrackLink href={r.external.url} event="outbound_click" params={{ resource: r.key }} className={file ? "wa-btn" : "hero-cta"} external>
                  {r.external.label[locale]} <span aria-hidden>↗</span>
                </TrackLink>
              )}
              <SharePage locale={locale} title={r.title[locale]} event="prompt_share" params={{ resource: r.key }} />
            </>
          }
        />
        <div className="sub-body">
          {r.body[locale].map((s, i) => (
            <Fragment key={s.h2}>
              <SubSection heading={s.h2}>
                <div className="hx-prose">
                  {s.body.map((p) => (
                    <p key={p.slice(0, 32)}>{p}</p>
                  ))}
                </div>
                {s.list && (
                  <ul className="hx-ul mt-6">
                    {s.list.map((li) => (
                      <li key={li.slice(0, 32)}>{li}</li>
                    ))}
                  </ul>
                )}
                {s.code && (
                  <div className="px-block mt-6">
                    <div className="px-block-head">
                      <h3 className="font-mono text-sm text-bone-dim">{s.code.lang}</h3>
                      <CopyText text={s.code.text} locale={locale} className="tk-btn" event="prompt_copy" params={{ resource: r.key }} />
                    </div>
                    <pre style={{ marginBottom: "1rem" }}>{s.code.text}</pre>
                  </div>
                )}
              </SubSection>
              {i === 0 && <FilePreview resource={r} locale={locale} />}
            </Fragment>
          ))}
          {r.faq && r.faq[locale].length > 0 && (
            <SubSection heading={l.faq} id="faq">
              <Faq items={r.faq[locale]} />
            </SubSection>
          )}
          <Related
            locale={locale}
            self={{ type: "resource", key: r.key, topics: r.topics }}
            specs={[
              { types: ["resource"], heading: l.relatedResources, limit: 3 },
              { types: ["tool", "prompt"], heading: locale === "tr" ? "İlgili araç ve promptlar" : "Related tools and prompts", limit: 3 },
              { types: ["article"], heading: l.relatedArticles, limit: 3 },
            ]}
          />
          <Newsletter locale={locale} source={`resource-${r.key}`} />
        </div>
      </article>
      <ContactBlock locale={locale} heading={cta.line[locale]} serviceKey={cta.service} />
      <Footer t={site[locale].footer} name={site[locale].name} locale={locale} />
      <JsonLd
        data={[
          {
            "@type": r.kind === "code" || r.kind === "claude-skill" ? "SoftwareSourceCode" : "CreativeWork",
            "@id": `${url}#resource`,
            name: r.title[locale],
            description: r.description[locale],
            url,
            inLanguage: locale,
            datePublished: r.published,
            dateModified: r.updated,
            author: { "@id": PERSON_ID },
            isAccessibleForFree: true,
            ...(file ? { encoding: { "@type": "MediaObject", contentUrl: `${BASE_URL}${file.file}`, encodingFormat: file.format } } : {}),
          },
          webPageLd({ path, name: r.seoTitle[locale], description: r.description[locale], locale, published: r.published, updated: r.updated, about: { "@id": `${url}#resource` } }),
          ...(r.faq && r.faq[locale].length ? [faqLd(r.faq[locale])] : []),
          breadcrumbLd([{ name: l.home, path: `/${locale}` }, { name: h.name, path: resourcePath(locale) }, { name: r.title[locale], path }]),
        ]}
      />
    </main>
  );
}

// ── Link in bio ───────────────────────────────────────────────────────────

export function linksMetadata(locale: Locale): Metadata {
  const h = hubs.links[locale];
  return pageMeta({
    locale, title: h.title, description: h.description, path: sectionPath("links", locale),
    alternates: pairAlternates(sectionPath("links", "tr"), sectionPath("links", "en")), image: ogPath(locale, "hub", "links"),
  });
}

export function LinksPage({ locale }: { locale: Locale }) {
  const h = hubs.links[locale];
  const tr = locale === "tr";
  const generator = tools.find((t) => t.key === "video-prompt") ?? tools[0];
  const latest = [...resources].sort((a, b) => b.published.localeCompare(a.published)).slice(0, 3);
  const main = [
    ...(generator ? [{ href: toolPath(locale, generator), title: generator.title[locale], note: tr ? "Ücretsiz araç" : "Free tool", accent: true }] : []),
    { href: templatePath(locale), title: tr ? "Ücretsiz site şablonları" : "Free website templates", note: tr ? "Canlı dene, HTML olarak indir" : "Try them live, download the HTML" },
    { href: promptPath(locale), title: hubs.prompts[locale].name, note: tr ? `${prompts.length} hazır prompt` : `${prompts.length} ready prompts` },
    { href: toolPath(locale), title: tr ? "Tüm ücretsiz araçlar" : "All free tools", note: tr ? `${tools.length} araç, üyelik yok` : `${tools.length} tools, no sign-up` },
    { href: resourcePath(locale), title: hubs.resources[locale].name, note: tr ? "Dosyalar, şablonlar, Claude Skill'leri" : "Files, templates, Claude Skills" },
    { href: aiToolPath(locale), title: hubs.aiTools[locale].name, note: tr ? "Doğrulanmış araç rehberi" : "A checked directory" },
    { href: `/${locale}#work`, title: tr ? "İşler" : "Work", note: tr ? "Web siteleri ve yapay zekâ filmleri" : "Websites and AI films" },
    { href: servicePath(locale), title: tr ? "Hizmetler" : "Services", note: tr ? "Birlikte ne yapabiliriz" : "What we can build together" },
    { href: guidePath(locale), title: tr ? "Medya" : "Media", note: tr ? "Yazılar ve videolar" : "Articles and videos" },
  ];
  return (
    <main id="content" className="lk-page relative z-10">
      <BreadcrumbLd locale={locale} name={hubs.links[locale].name} path={sectionPath("links", locale)} />
      <div className="lk-wrap">
        <header className="lk-head">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo.png" alt="" width={72} height={72} className="lk-mark" />
          <h1>{h.h1}</h1>
          <p className="lk-handle">ATABERX · @theataberx</p>
          <p className="lk-lead">{h.lead}</p>
        </header>

        <nav aria-label={h.name}>
          <ul className="lk-list">
            {main.map((m) => (
              <li key={m.href}>
                <Link href={m.href} className="lk-link" data-accent={m.accent || undefined} data-track="links_click">
                  <span>
                    <b>{m.title}</b>
                    <small>{m.note}</small>
                  </span>
                  <span aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {latest.length > 0 && (
          <section aria-labelledby="lk-new">
            <h2 id="lk-new" className="lk-h2">{tr ? "Yeni kaynaklar" : "New resources"}</h2>
            <ul className="lk-list">
              {latest.map((r) => (
                <li key={r.key}>
                  <Link href={resourcePath(locale, r)} className="lk-link" data-track="links_click">
                    <span>
                      <b>{r.title[locale]}</b>
                      <small>{resourceKinds[r.kind][locale]}</small>
                    </span>
                    <span aria-hidden>→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="lk-cta">
          <Link href={contactPath(locale)} data-track="cta_contact" className="hero-cta">
            {contactPage[locale].cta} <span aria-hidden>↗</span>
          </Link>
          <WhatsAppButton locale={locale} />
        </div>

        <ul className="lk-social">
          {PROFILES.map((p) => (
            <li key={p.name}>
              <a href={p.url} target="_blank" rel="me noopener noreferrer" className="link-draw" data-track="social_click">{p.name}</a>
            </li>
          ))}
        </ul>
        <p className="lk-foot">
          <Link href={`/${locale}`} className="link-draw">ataberksoylu.com</Link>
        </p>
      </div>
      <JsonLd
        data={[
          { ...webPageLd({ path: sectionPath("links", locale), name: h.title, description: h.description, locale, type: "ProfilePage" }), mainEntity: { "@id": PERSON_ID } },
        ]}
      />
    </main>
  );
}
