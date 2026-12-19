import { BreadcrumbLd } from "@/components/page/BreadcrumbLd";
import Link from "next/link";
import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";
import { BASE_URL, PERSON_ID } from "@/lib/url";
import { site } from "@/content/site";
import { work } from "@/content/work";
import { services, servicePath } from "@/content/services";
import { guides, guidePath, getGuide, guideAlternates, readingMinutes, sectionId, wordCount, type Guide } from "@/content/guides";
import { Footer } from "@/components/sections/HomeSections";
import { ContactBlock } from "@/components/contact/ContactPage";
import { PageHero, SubSection, Faq } from "@/components/page/PageHero";
import { PageMotion } from "@/components/page/PageMotion";
import Image from "next/image";
import { channelVideos } from "@/lib/channel-videos";
import { VideoStage, ShortsRail } from "./ChannelGallery";
import { MediaArchive, type MediaStory } from "./MediaArchive";
import { CodeRain } from "@/components/sections/CodeRain";
import "./media.css";
import { ReadingProgress } from "./ReadingProgress";
import "@/components/page/subpage.css";
import "./guides.css";
import { ldJson } from "@/lib/ld";
import { ogPath } from "@/lib/hub/meta";
import { guideTopics } from "@/lib/hub/graph";
import { labels as hubLabels } from "@/content/hub/copy";
import { Related } from "@/components/hub/parts";
import { CopyText, SharePage, ViewBeacon } from "@/components/hub/Actions";
import { ReadBeacon } from "@/components/hub/ReadBeacon";
import "@/components/tools/tools.css";

// The media hub (/tr/medya, /en/media) and one page per article: plain,
// server-rendered reading pages for people and answer engines alike, each with
// its contents, short answers (FAQPage) and the work it cites.

function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(data) }} />;
}

const date = (iso: string, locale: Locale) =>
  new Date(iso).toLocaleDateString(locale === "tr" ? "tr-TR" : "en-GB", { day: "numeric", month: "long", year: "numeric" });

export function guideHubMetadata(locale: Locale): Metadata {
  const h = guides[locale].hub;
  return {
    title: h.title,
    description: h.description,
    keywords: guides[locale].items.flatMap((g) => g.keywords.slice(0, 2)),
    alternates: { canonical: guidePath(locale), languages: { tr: guidePath("tr"), en: guidePath("en"), "x-default": guidePath("tr") } },
    openGraph: { title: h.title, description: h.description, url: guidePath(locale), type: "website", images: [`/${locale}/opengraph-image`] },
  };
}

export function guideMetadata(locale: Locale, slug: string): Metadata {
  const g = getGuide(locale, slug);
  if (!g) return {};
  return {
    title: { absolute: `${g.title} — Ataberk Soylu` },
    description: g.description,
    keywords: g.keywords,
    alternates: { canonical: guidePath(locale, slug), languages: guideAlternates(g.key) },
    openGraph: {
      title: g.title,
      description: g.description,
      url: guidePath(locale, slug),
      type: "article",
      publishedTime: g.published,
      modifiedTime: g.updated,
      authors: ["Ataberk Soylu"],
      tags: g.keywords,
      images: [{ url: ogPath(locale, "article", g.key), width: 1200, height: 630, alt: g.h1 }],
    },
    twitter: { card: "summary_large_image", title: g.title, description: g.description, images: [ogPath(locale, "article", g.key)] },
  };
}

function GuideCard({ locale, item, i }: { locale: Locale; item: Guide; i: number }) {
  const g = guides[locale];
  return (
    <li data-rise style={{ ["--rd" as string]: `${(i % 2) * 0.08}s` }}>
      <Link href={guidePath(locale, item.slug)} className="sub-card guide-card group">
        <span className="text-sm text-bone-dim">
          {readingMinutes(item)} {g.labels.minutes}
        </span>
        <h3 className="font-display mt-4 text-2xl font-semibold tracking-[-0.03em] text-balance md:text-3xl">{item.h1}</h3>
        <p>{item.description}</p>
        <ul className="sub-chips mt-6">
          {item.keywords.slice(0, 3).map((k) => (
            <li key={k}>{k}</li>
          ))}
        </ul>
        <span className="mt-8 inline-block text-sm text-lime transition-transform duration-500 group-hover:translate-x-1">
          {g.labels.read} →
        </span>
      </Link>
    </li>
  );
}

export async function GuideHub({ locale }: { locale: Locale }) {
  const g = guides[locale];
  const tr = locale === "tr";
  const topics: Record<string, string> = tr
    ? { "real-estate": "Gayrimenkul lansmanı", "web-design": "Web tasarımı", "web-dev": "Web geliştirme", "ai-art": "AI film üretimi", ai: "AI agent ve otomasyon" }
    : { "real-estate": "Property launches", "web-design": "Web design", "web-dev": "Web development", "ai-art": "AI film production", ai: "AI agents and automation" };
  // One cover per article, each from the work the article cites, none repeated.
  const covers: Record<string, string> = {
    "property-film-assets": "/reel/piyes-levent.jpg",
    "ai-commercial": "/reel/dbh-group.jpg",
    "real-estate-launch": "/work/ala-cekmekoy/d3.jpg",
    "construction-website": "/work/dbh-group/d1.jpg",
    "foreign-buyer-website": "/work/fidan-property/d1.jpg",
    "hiring-website": "/work/the-lock/d1.jpg",
    "website-timeline": "/work/ucay-360/d3.jpg",
    "website-cost": "/work/the-lock/d3.jpg",
    "corporate-website": "/work/dbh-group/d3.jpg",
    "interactive-website": "/work/ala-cekmekoy/d2.jpg",
    "custom-ai-agent": "/work/moddteam-login.jpg",
  };
  const topicOf = (key: string) => topics[key] ?? services[locale].items.find((service) => service.key === key)?.name ?? key;
  const articles = [...g.items].sort((a, b) => b.published.localeCompare(a.published));
  const stories: MediaStory[] = articles.map((item) => ({
    href: guidePath(locale, item.slug),
    title: item.h1,
    description: item.description,
    topic: topicOf(item.service),
    topicKey: item.service,
    minutes: `${readingMinutes(item)} ${g.labels.minutes}`,
    image: covers[item.key] ?? "/work/ala-cekmekoy.jpg",
  }));
  const featured = articles.find((item) => item.key === "property-film-assets") ?? articles[0];
  const videos = await channelVideos();
  const long = videos.filter((v) => !v.short);
  const shorts = videos.filter((v) => v.short);
  const topicCounts = [...new Set(articles.map((a) => a.service))].map((key) => ({ key, label: topicOf(key), count: articles.filter((a) => a.service === key).length }));
  // The masthead's wall: the channel's Shorts and the brand films' first
  // frames, all vertical, in three columns drifting in turn up and down.
  const films = ["piyes-levent", "elega-gunesli", "eska-edition", "en-bostanci", "ala-cekmekoy", "dbh-group", "ucay-360"];
  const tiles = shorts.slice(0, 14).flatMap((v, i) => {
    const out: { kind: "short" | "film"; src: string }[] = [{ kind: "short", src: `https://i.ytimg.com/vi/${v.id}/oardefault.jpg` }];
    if (i % 2 === 1 && films[(i - 1) / 2]) out.push({ kind: "film", src: `/reel/${films[(i - 1) / 2]}.jpg` });
    return out;
  });
  const wall = [0, 1, 2].map((c) => tiles.filter((_, i) => i % 3 === c));
  const anchors = { articles: tr ? "yazilar" : "articles", videos: tr ? "videolar" : "videos" };
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${BASE_URL}${guidePath(locale)}#blog`,
    name: g.hub.title,
    description: g.hub.description,
    url: `${BASE_URL}${guidePath(locale)}`,
    inLanguage: locale,
    author: { "@id": PERSON_ID },
    blogPost: g.items.map((item) => ({
      "@type": "BlogPosting",
      headline: item.title,
      url: `${BASE_URL}${guidePath(locale, item.slug)}`,
      datePublished: item.published,
      dateModified: item.updated,
      author: { "@id": PERSON_ID },
    })),
  };
  return (
    <main id="content" className="sub-page mx-page relative z-10">
      <header className="mx-mast">
        <CodeRain className="mx-rain" />
        <div className="mx-mast-inner">
          <div className="mx-mast-copy">
            <h1>{g.hub.h1}</h1>
            <p className="mx-lead">{g.hub.lead}</p>
            <nav className="mx-counts" aria-label={tr ? "Bölümler" : "Sections"}>
              <a href={`#${anchors.articles}`}><b>{articles.length}</b>{tr ? "yazı" : "articles"}</a>
              <a href={`#${anchors.videos}`}><b>{long.length}</b>{tr ? "video" : "videos"}</a>
              <a href="#shorts"><b>{shorts.length}</b>Shorts</a>
            </nav>
          </div>
          <div className="mx-wall" aria-hidden="true">
            {wall.map((column, c) => (
              <div key={c} className="mx-wall-col" style={{ "--dur": `${46 + c * 9}s` } as React.CSSProperties}>
                {[...column, ...column].map((item, i) => (
                  <div key={i} className="mx-wall-card" data-kind={item.kind}>
                    <Image src={item.src} alt="" fill sizes="11rem" loading={i < 2 ? "eager" : "lazy"} fetchPriority={i < 1 ? "high" : undefined} unoptimized={item.src.startsWith("https://")} />
                    {item.kind === "short" && <span className="mx-wall-play"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" /></svg></span>}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </header>

      <div className="mx-shell">
        {featured && (
          <section className="mx-lead-grid" aria-label={tr ? "Öne çıkan" : "Featured"}>
            <Link href={guidePath(locale, featured.slug)} className="mx-feature">
              <div className="mx-feature-film" aria-hidden="true">
                {["piyes-levent", "elega-gunesli", "eska-edition"].map((film) => (
                  <div key={film}><Image src={`/reel/${film}.jpg`} alt="" fill preload sizes="(max-width: 900px) 34vw, 20vw" /></div>
                ))}
              </div>
              <div className="mx-feature-copy">
                <p className="mx-meta">{tr ? "Yeni yazı" : "New article"}<span>·</span>{date(featured.published, locale)}<span>·</span>{readingMinutes(featured)} {g.labels.minutes}</p>
                <h2>{featured.h1}</h2>
                <p className="mx-feature-lead">{featured.lead}</p>
                <span className="mx-cta">{tr ? "Yazıyı oku" : "Read the article"} <span aria-hidden="true">↗</span></span>
              </div>
            </Link>
            <aside className="mx-topics" aria-labelledby="mx-topics-title">
              <h2 id="mx-topics-title">{tr ? "Konular" : "Topics"}</h2>
              <ul>
                {topicCounts.map((t) => (
                  <li key={t.key}>
                    <a href={`#${tr ? "konu-" : "topic-"}${t.key}`}><span>{t.label}</span><b>{t.count}</b></a>
                  </li>
                ))}
              </ul>
              <a className="mx-link" href={`#${anchors.videos}`}>{tr ? "Videolara geç" : "Jump to videos"} <span aria-hidden="true">↓</span></a>
            </aside>
          </section>
        )}
        <MediaArchive locale={locale} stories={stories} id={anchors.articles} />
        <VideoStage videos={long} locale={locale} />
        <ShortsRail videos={shorts} locale={locale} />
      </div>
      <Footer t={site[locale].footer} name={site[locale].name} locale={locale} />
      <BreadcrumbLd locale={locale} name={g.hub.h1} path={guidePath(locale)} />
      <JsonLd data={schema} />
    </main>
  );
}

export function GuideArticle({ locale, guide }: { locale: Locale; guide: Guide }) {
  const g = guides[locale];
  const url = `${BASE_URL}${guidePath(locale, guide.slug)}`;
  const service = services[locale].items.find((s) => s.key === guide.service);
  const minutes = readingMinutes(guide);
  // The three closest articles, not the whole list: same service first, then
  // those citing the same work, then the newest.
  const shared = (x: Guide) => x.work.filter((w) => guide.work.includes(w)).length;
  const others = g.items
    .filter((x) => x.slug !== guide.slug)
    .map((x) => ({ x, score: (x.service === guide.service ? 10 : 0) + shared(x) }))
    .sort((a, b) => b.score - a.score || b.x.updated.localeCompare(a.x.updated))
    .slice(0, 3)
    .map(({ x }) => x);
  const cited = guide.work
    .map((slug) => work[locale].items.find((w) => w.slug === slug))
    .filter((w): w is NonNullable<typeof w> => Boolean(w));

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: guide.title,
      description: guide.description,
      keywords: guide.keywords.join(", "),
      inLanguage: locale,
      datePublished: guide.published,
      dateModified: guide.updated,
      wordCount: wordCount(guide),
      timeRequired: `PT${minutes}M`,
      author: { "@id": PERSON_ID },
      publisher: { "@id": PERSON_ID },
      mainEntityOfPage: url,
      image: `${BASE_URL}${ogPath(locale, "article", guide.key)}`,
      articleSection: g.hub.h1,
      ...(service ? { about: { "@type": "Service", name: service.name, url: `${BASE_URL}${servicePath(locale, service.slug)}` } } : {}),
      mentions: cited.map((w) => ({ "@type": "CreativeWork", name: w.title, url: `${BASE_URL}/${locale}/work/${w.slug}` })),
      ...(guide.sources ? { citation: guide.sources.map((c) => ({ "@type": "CreativeWork", name: c.label, url: c.url })) } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: guide.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: services[locale].labels.home, item: `${BASE_URL}/${locale}` },
        { "@type": "ListItem", position: 2, name: g.hub.h1, item: `${BASE_URL}${guidePath(locale)}` },
        { "@type": "ListItem", position: 3, name: guide.h1, item: url },
      ],
    },
  ];

  return (
    <main id="content" className="sub-page relative z-10">
      <PageMotion />
      <ReadingProgress target="#guide-body" />
      <article>
        <PageHero
          compact
          crumbs={[
            { label: services[locale].labels.home, href: `/${locale}` },
            { label: g.hub.h1, href: guidePath(locale) },
            { label: guide.h1 },
          ]}
          title={guide.h1}
          meta={
            <>
              <Link href={`/${locale}/about`} rel="author" className="link-draw">Ataberk Soylu</Link> · {g.labels.published}{" "}
              <time dateTime={guide.published}>{date(guide.published, locale)}</time>
              {guide.updated !== guide.published && (
                <>
                  {" "}· {g.labels.updated} <time dateTime={guide.updated}>{date(guide.updated, locale)}</time>
                </>
              )}{" "}
              · {minutes} {g.labels.minutes}
            </>
          }
          lead={guide.lead}
          actions={<SharePage locale={locale} title={guide.h1} event="article_share" params={{ article: guide.key }} />}
        />
        <ViewBeacon event="article_view" params={{ article: guide.key }} />

        <div id="guide-body" className="guide-layout">
          <aside className="guide-aside">
            <nav aria-label={g.labels.toc} className="guide-toc">
              <p>{g.labels.toc}</p>
              <ol>
                {guide.sections.map((s) => (
                  <li key={s.h2}>
                    <a href={`#${sectionId(s.h2)}`}>{s.h2}</a>
                  </li>
                ))}
                <li>
                  <a href="#faq">{g.labels.faq}</a>
                </li>
              </ol>
            </nav>
          </aside>

          <div className="guide-body">
            {guide.sections.map((s) => (
              <section key={s.h2} id={sectionId(s.h2)}>
                <h2>{s.h2}</h2>
                {s.body.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
                {s.list && (
                  <ul>
                    {s.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                )}
                {s.steps && (
                  <ol className="guide-steps">
                    {s.steps.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ol>
                )}
                {s.code && (
                  <figure className="guide-code">
                    <pre tabIndex={0}><code>{s.code.text}</code></pre>
                    <CopyText text={s.code.text} locale={locale} className="tk-btn" event="article_copy" params={{ article: guide.key }} />
                  </figure>
                )}
                {s.video && (
                  <div className="guide-video">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${s.video.id}`}
                      title={s.video.title}
                      loading="lazy"
                      allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  </div>
                )}
                {s.table && (
                  <div className="guide-table">
                    <table>
                      <caption>{s.table.caption}</caption>
                      <thead>
                        <tr>
                          {s.table.rows[0].map((c) => (
                            <th key={c} scope="col">{c}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {s.table.rows.slice(1).map((row) => (
                          <tr key={row[0]}>
                            {row.map((c, i) => (i === 0 ? <th key={c} scope="row">{c}</th> : <td key={i}>{c}</td>))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {s.links && (
                  <p className="guide-links">
                    {s.links.map((l) => (
                      <Link key={l.href} href={l.href} className="link-draw">
                        {l.label} →
                      </Link>
                    ))}
                  </p>
                )}
              </section>
            ))}

            {guide.sources && (
              <section id="sources">
                <h2>{g.labels.sources}</h2>
                <ul>
                  {guide.sources.map((c) => (
                    <li key={c.url}>
                      <a href={c.url} target="_blank" rel="noopener" className="link-draw">{c.label}</a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section id="faq">
              <h2>{g.labels.faq}</h2>
              <Faq items={guide.faq} />
            </section>
            <ReadBeacon event="article_read" params={{ article: guide.key }} />

            <div className="guide-topics">
              <p className="text-sm text-bone-dim">{g.labels.topics}</p>
              <ul className="sub-chips mt-3">
                {guide.keywords.map((k) => (
                  <li key={k}>{k}</li>
                ))}
              </ul>
            </div>

            <div className="sub-card guide-author">
              <p className="text-sm text-bone-dim">{g.labels.author}</p>
              <Link href={`/${locale}/about`} className="font-display mt-2 block text-xl font-semibold tracking-[-0.02em] text-bone">
                Ataberk Soylu
              </Link>
              <p>{g.labels.authorBio}</p>
            </div>
          </div>
        </div>
      </article>

      <Related
        locale={locale}
        self={{ type: "article", key: guide.key, topics: guideTopics(guide) }}
        specs={[
          { types: ["tool"], heading: hubLabels[locale].relatedTools, limit: 3, prefer: guide.tools },
          ...(guideTopics(guide).some((x) => x === "web-design" || x === "web-dev") ? [{ types: ["template" as const], heading: locale === "tr" ? "Hazır site şablonları" : "Ready website templates", limit: 3 }] : []),
          { types: ["prompt"], heading: hubLabels[locale].relatedPrompts, limit: 3 },
        ]}
      />
      <div className="sub-body">
        {cited.length > 0 && (
          <section>
            <h2 className="sub-h2">{g.labels.related}</h2>
            <ul className="sub-work mt-10">
              {cited.map((w) => (
                <li key={w.slug} data-rise>
                  <Link href={`/${locale}/work/${w.slug}`} className="group" data-cursor="view">
                    {w.media && "image" in w.media && (
                      <div className="sub-work-frame">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={w.media.image} alt={w.title} loading="lazy" decoding="async" />
                      </div>
                    )}
                    <span className="sub-work-meta">
                      <span className="font-display text-xl font-semibold tracking-[-0.02em] text-bone">{w.title}</span>
                      <span className="text-sm text-bone-dim">{w.category} · {w.year}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        {service && (
          <SubSection heading={g.labels.service}>
            <ul className="sub-links">
              <li>
                <Link href={servicePath(locale, service.slug)}>
                  <span>{service.name}</span>
                  <span aria-hidden>→</span>
                </Link>
              </li>
            </ul>
          </SubSection>
        )}
        {others.length > 0 && (
          <section>
            <h2 className="sub-h2">{g.labels.more}</h2>
            <ul className="guide-grid mt-10">
              {others.map((item, i) => (
                <GuideCard key={item.slug} locale={locale} item={item} i={i} />
              ))}
            </ul>
          </section>
        )}
      </div>
      <ContactBlock locale={locale} heading={g.labels.cta} serviceKey={guide.service} />
      <Footer t={site[locale].footer} name={site[locale].name} locale={locale} />
      <JsonLd data={schema} />
    </main>
  );
}
