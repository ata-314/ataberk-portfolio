import Link from "next/link";
import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";
import { BASE_URL, PERSON_ID } from "@/lib/url";
import { site } from "@/content/site";
import { films, filmClock, filmLd, FILMS_SERVICE, type Film } from "@/content/films";
import { filmNotes, filmHub } from "@/content/film-notes";
import { services, servicePath } from "@/content/services";
import { getWorkItem } from "@/content/work";
import { ctas, labels } from "@/content/hub/copy";
import { stripCopy } from "@/content/strip";
import { sectionPath, pairAlternates } from "@/lib/hub/sections";
import { pageMeta, ogPath } from "@/lib/hub/meta";
import { breadcrumbLd, collectionLd, webPageLd } from "@/lib/hub/schema";
import { Footer } from "@/components/sections/HomeSections";
import { ContactBlock } from "@/components/contact/ContactPage";
import { PageHero, SubSection } from "@/components/page/PageHero";
import { PageMotion } from "@/components/page/PageMotion";
import { SharePage, ViewBeacon } from "./Actions";
import { HubMast, JsonLd, Related, homeCrumb } from "./parts";
import { FilmPlayer } from "./FilmPlayer";

// The AI brand films as pages of their own (/tr/filmler, /en/films): the list,
// and one watch page per film with its VideoObject data.

const path = (locale: Locale, slug?: string) => sectionPath("films", locale, slug);
const alternates = (slug?: string) => pairAlternates(path("tr", slug), path("en", slug));
const filmService = (locale: Locale) => services[locale].items.find((s) => s.key === FILMS_SERVICE);
const FALLBACK_TOPICS = ["ai-video", "real-estate", "cinematic"] as const;

const describe = (f: Film, locale: Locale) => filmNotes[f.slug]?.summary[locale] ?? f.description;
const kindOf = (f: Film, locale: Locale) => filmNotes[f.slug]?.kind[locale] ?? stripCopy[locale].kind;

export const getFilm = (locale: Locale, slug: string) => films(locale).find((f) => f.slug === slug);

export function filmsHubMetadata(locale: Locale): Metadata {
  const h = filmHub[locale];
  return pageMeta({ locale, title: h.title, description: h.description, path: path(locale), alternates: alternates(), image: ogPath(locale, "hub", "films") });
}

export function FilmsHub({ locale }: { locale: Locale }) {
  const h = filmHub[locale];
  const all = films(locale);
  const service = filmService(locale);
  const total = all.reduce((a, f) => a + f.seconds, 0);
  return (
    <main id="content" className="sub-page relative z-10">
      <PageMotion />
      <HubMast
        crumbs={[homeCrumb(locale), { label: h.name }]}
        title={h.h1}
        lead={h.lead}
        counts={[
          { n: all.length, label: locale === "tr" ? "film" : "films" },
          { n: filmClock(total), label: locale === "tr" ? "toplam süre" : "total running time" },
        ]}
      />
      <section className="fx-intro" data-rise>
        <p className="sub-body">{h.answer}</p>
        {service && (
          <p className="sub-body">
            {locale === "tr" ? "Nasıl üretildiği ve süreç: " : "How they are made, and the process: "}
            <Link href={servicePath(locale, service.slug)} className="link-draw text-bone">{service.name}</Link>
          </p>
        )}
      </section>
      <ul className="sub-films fx-grid">
        {all.map((f, i) => (
          <li key={f.slug} data-rise style={{ ["--rd" as string]: `${(i % 4) * 0.06}s` }}>
            <Link href={path(locale, f.slug)} className="fx-card">
              <div className="sub-film-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.poster} alt={filmNotes[f.slug]?.alts[0][locale] ?? `${f.title}: ${stripCopy[locale].kind}`} width={540} height={960} loading={i < 4 ? "eager" : "lazy"} decoding="async" />
                <span className="sub-film-play" aria-hidden>▶</span>
              </div>
              <p className="sub-film-meta">
                <span className="text-bone">{f.title}</span>
                <span className="text-bone-dim">{filmClock(f.seconds)}</span>
              </p>
              <p className="fx-kind">{kindOf(f, locale)}</p>
            </Link>
          </li>
        ))}
      </ul>
      <ContactBlock locale={locale} heading={ctas.film.line[locale]} serviceKey={ctas.film.service} />
      <Footer t={site[locale].footer} name={site[locale].name} locale={locale} />
      <JsonLd
        data={[
          ...collectionLd({ path: path(locale), name: h.title, description: h.description, locale, items: all.map((f) => ({ name: f.title, path: path(locale, f.slug) })) }),
          breadcrumbLd([{ name: labels[locale].home, path: `/${locale}` }, { name: h.name, path: path(locale) }]),
        ]}
      />
    </main>
  );
}

export function filmMetadata(locale: Locale, f: Film): Metadata {
  const kind = kindOf(f, locale);
  const title = `${f.title}: ${kind.toLocaleLowerCase(locale)}`;
  const text = describe(f, locale);
  return {
    ...pageMeta({
      locale, title, description: text.length > 160 ? `${text.slice(0, 157)}…` : text, path: path(locale, f.slug),
      alternates: alternates(f.slug), image: ogPath(locale, "film", f.slug),
    }),
  };
}

export function FilmPage({ locale, film: f }: { locale: Locale; film: Film }) {
  const h = filmHub[locale];
  const l = labels[locale];
  const note = filmNotes[f.slug];
  const all = films(locale);
  const at = all.findIndex((x) => x.slug === f.slug);
  const prev = all[(at - 1 + all.length) % all.length];
  const next = all[(at + 1) % all.length];
  const service = filmService(locale);
  const work = note?.work ? getWorkItem(locale, note.work) : getWorkItem(locale, f.slug);
  const url = `${BASE_URL}${path(locale, f.slug)}`;
  const date = new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${f.published}T12:00:00+03:00`));
  const facts: [string, string][] = [
    [locale === "tr" ? "Süre" : "Running time", filmClock(f.seconds)],
    [locale === "tr" ? "Format" : "Format", locale === "tr" ? "Dikey 9:16, 720×1280, sesli" : "Vertical 9:16, 720×1280, with sound"],
    [locale === "tr" ? "Üretim" : "Production", locale === "tr" ? "Yapay zekâ destekli, Ataberk Soylu" : "AI-assisted, by Ataberk Soylu"],
    [locale === "tr" ? "Sitede yayın" : "On this site since", date],
  ];
  return (
    <main id="content" className="sub-page relative z-10">
      <PageMotion />
      <ViewBeacon event="video_page_view" params={{ film: f.slug }} />
      <PageHero
        compact
        crumbs={[homeCrumb(locale), { label: h.name, href: path(locale) }, { label: f.title }]}
        title={f.title}
        meta={`${kindOf(f, locale)} · ${filmClock(f.seconds)}`}
        lead={describe(f, locale)}
        actions={<SharePage locale={locale} title={f.title} event="video_share" params={{ film: f.slug }} />}
      />
      <section className="fx-watch" data-rise>
        <FilmPlayer slug={f.slug} src={f.src} poster={f.poster} title={f.title} label={stripCopy[locale].play} alt={note?.alts[0][locale] ?? `${f.title}: ${stripCopy[locale].kind}`} />
        <div className="fx-side">
          <dl className="fx-facts">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          {work && (
            <p className="sub-body">
              {locale === "tr" ? "Projenin tamamı: " : "The whole project: "}
              <Link href={`/${locale}/work/${work.slug}`} className="link-draw text-bone">{work.title}</Link>
            </p>
          )}
          {service && (
            <p className="sub-body">
              {locale === "tr" ? "Bu tür filmler nasıl üretilir: " : "How films like this are made: "}
              <Link href={servicePath(locale, service.slug)} className="link-draw text-bone">{service.name}</Link>
            </p>
          )}
        </div>
      </section>
      <SubSection heading={locale === "tr" ? "Filmden kareler" : "Frames from the film"}>
        <ul className="fx-shots">
          {[1, 2, 3].map((n, i) => (
            <li key={n}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/strip/${f.slug}-${n}.jpg`} alt={note?.alts[i][locale] ?? `${f.title}, ${locale === "tr" ? "kare" : "frame"} ${n}`} width={540} height={960} loading="lazy" decoding="async" />
              {note && <p>{note.shots[i][locale]}</p>}
            </li>
          ))}
        </ul>
      </SubSection>
      <Related
        locale={locale}
        self={{ type: "film", key: f.slug, topics: note?.topics ?? [...FALLBACK_TOPICS] }}
        specs={[
          { types: ["tool", "prompt"], heading: locale === "tr" ? "Kendi filmin için araçlar ve promptlar" : "Tools and prompts for your own film", limit: 4 },
          { types: ["article"], heading: l.relatedArticles, limit: 3, rows: true },
        ]}
      />
      <nav className="fx-pager" aria-label={locale === "tr" ? "Diğer filmler" : "Other films"}>
        <Link href={path(locale, prev.slug)}><span aria-hidden>←</span> {prev.title}</Link>
        <Link href={path(locale)}>{locale === "tr" ? "Tüm filmler" : "All films"}</Link>
        <Link href={path(locale, next.slug)}>{next.title} <span aria-hidden>→</span></Link>
      </nav>
      <ContactBlock locale={locale} heading={ctas.film.line[locale]} serviceKey={ctas.film.service} />
      <Footer t={site[locale].footer} name={site[locale].name} locale={locale} />
      <JsonLd
        data={[
          { ...filmLd({ ...f, description: describe(f, locale) }, url, PERSON_ID), "@id": `${url}#video`, inLanguage: locale },
          webPageLd({ path: path(locale, f.slug), name: f.title, description: describe(f, locale), locale, published: f.published, updated: f.published, about: { "@id": `${url}#video` } }),
          breadcrumbLd([{ name: l.home, path: `/${locale}` }, { name: h.name, path: path(locale) }, { name: f.title, path: path(locale, f.slug) }]),
        ]}
      />
    </main>
  );
}
