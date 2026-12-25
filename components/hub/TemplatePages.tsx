import Link from "next/link";
import type { Metadata } from "next";
import { locales, type Locale } from "@/lib/i18n";
import { BASE_URL, PERSON_ID } from "@/lib/url";
import { site } from "@/content/site";
import { contactPath } from "@/content/contact";
import { TEMPLATE_CATEGORIES, type TemplateEntry } from "@/content/hub/types";
import { templates, templateAlternates, templateCategories, templateLive, templatePath, templatePoster, templateTones, templatesFaq } from "@/content/hub/templates";
import { ctas, dateLabel, hubs, labels } from "@/content/hub/copy";
import { pairAlternates } from "@/lib/hub/sections";
import { pageMeta, ogPath } from "@/lib/hub/meta";
import { breadcrumbLd, collectionLd, faqLd, webPageLd } from "@/lib/hub/schema";
import { Footer } from "@/components/sections/HomeSections";
import { ContactBlock } from "@/components/contact/ContactPage";
import { Faq, SubSection } from "@/components/page/PageHero";
import { PageMotion } from "@/components/page/PageMotion";
import "@/components/hub/kit.css";
import { CopyText, SharePage, ViewBeacon } from "./Actions";
import { Newsletter } from "./Newsletter";
import { TemplateGallery } from "./TemplateGallery";
import { TemplateStudio } from "./TemplateStudio";
import { Crumbs, JsonLd, Related, homeCrumb } from "./parts";
import "./templates.css";

// The website templates (/tr/web-sitesi-sablonlari, /en/website-templates):
// the gallery, and one page per template with the page itself running in it.

const copy = {
  tr: {
    inside: "Bu şablonda ne var", adapt: "Kendine uyarla", prompt: "Baştan kurduran prompt", more: "Diğer şablonlar", faq: "Sık sorulanlar", how: "Üç adımda yayına çık", fonts: "Yazı tipi", file: "Dosya", tone: "Ton", industry: "Sektör", licence: "Kullanım", updated: "Güncellendi",
    fileValue: "Tek HTML dosyası, kurulum yok", licenceValue: "Kendi işin ve müşteri projelerin için ücretsiz. Şablonu şablon olarak yeniden satma.",
    promptNote: "Claude Code ya da kullandığın başka bir araca yapıştır. Bu şablonun kopyasını değil, aynı fikirle kurulmuş yeni bir sayfa verir. Köşeli parantezli yerleri yukarıdaki düğme senin adın ve renginle doldurur.",
    steps: [
      { t: "Seç ve uyarla", d: "Bir şablon seç, adını ve rengini gir. Sayfa anında değişir." },
      { t: "İndir", d: "Tek HTML dosyası. Metinleri ve görselleri bir düzenleyiciyle ya da yapay zekâ aracıyla değiştir." },
      { t: "Yayına al", d: "Dosyayı index.html adıyla Vercel, Netlify ya da kendi hesabına yükle." },
    ],
    own: { title: "Sana özel olsun", text: "Markan için sıfırdan bir site tasarlayıp kurayım.", go: "Projeni anlat" },
  },
  en: {
    inside: "What is in this template", adapt: "Make it yours", prompt: "The prompt that builds it", more: "Other templates", faq: "Questions", how: "Go live in three steps", fonts: "Typeface", file: "File", tone: "Tone", industry: "Industry", licence: "Use", updated: "Updated",
    fileValue: "One HTML file, nothing to install", licenceValue: "Free for your own business and for client projects. Do not resell the template as a template.",
    promptNote: "Paste it into Claude Code or the tool you use. It gives you a new page built on the same idea, not a copy of this one. The button above fills the bracketed parts with your name and colour.",
    steps: [
      { t: "Choose and adapt", d: "Choose a template and enter your name and colour. The page changes at once." },
      { t: "Download", d: "One HTML file. Change the texts and pictures in an editor or with an AI tool." },
      { t: "Publish", d: "Upload the file as index.html to Vercel, Netlify or your own hosting." },
    ],
    own: { title: "Have one made for you", text: "I design and build a site from scratch for your brand.", go: "Tell me about it" },
  },
};

export function templatesHubMetadata(locale: Locale): Metadata {
  const h = hubs.templates[locale];
  return pageMeta({
    locale, title: h.title, description: h.description, path: templatePath(locale),
    alternates: pairAlternates(templatePath("tr"), templatePath("en")), image: ogPath(locale, "hub", "templates"),
  });
}

export function TemplatesHub({ locale }: { locale: Locale }) {
  const h = hubs.templates[locale];
  const l = labels[locale];
  const c = copy[locale];
  const path = templatePath(locale);
  return (
    <main id="content" className="sub-page tp-hub relative z-10">
      <PageMotion />
      <TemplateGallery
        locale={locale}
        languages={locales.length}
        items={templates.map((t) => ({
          key: t.key, openLive: t.openLive, href: templatePath(locale, t), live: templateLive(locale, t), poster: templatePoster(locale, t),
          name: t.name[locale], title: t.title[locale], accent: t.accent, description: t.description[locale],
          category: t.category, categoryLabel: templateCategories[t.category][locale], tone: t.tone, toneLabel: templateTones[t.tone][locale],
        }))}
        categories={TEMPLATE_CATEGORIES.filter((x) => templates.some((t) => t.category === x)).map((x) => ({ id: x, label: templateCategories[x][locale] }))}
        tones={(["light", "dark", "colour"] as const).map((x) => ({ id: x, label: templateTones[x][locale] }))}
        cta={{ href: contactPath(locale), ...c.own }}
      />
      <div className="hx-shell tp-shell">
        <section className="tp-guide" aria-labelledby="how">
          <svg className="tp-tide" viewBox="0 0 1200 380" preserveAspectRatio="none" aria-hidden>
            {Array.from({ length: 48 }, (_, i) => (
              <path key={i} strokeDasharray={i % 5 === 0 ? "1 7" : "0.3 4"}
                d={`M-50 ${42 + i * 6} C210 ${-140 + i * 15} 320 ${405 - i * 6} 585 ${171 + i * 3} S940 ${-165 + i * 15} 1250 ${160 - i * 3}`} />
            ))}
          </svg>
          <h2 id="how" className="hx-h2">{c.how}<span>.</span></h2>
          <ol className="tp-steps">{c.steps.map((s, index) => (
            <li key={s.t}><b><span aria-hidden>0{index + 1}</span>{s.t}</b>{s.d}</li>
          ))}</ol>
        </section>
        <Newsletter locale={locale} source="templates-hub" />
        <section aria-labelledby="faq">
          <h2 id="faq" className="hx-h2 mb-8">{c.faq}</h2>
          <Faq items={templatesFaq[locale]} />
        </section>
        <Related
          locale={locale}
          self={{ topics: ["web-design", "web-dev", "seo"] }}
          specs={[
            { types: ["article"], heading: l.relatedArticles, limit: 3 },
          ]}
        />
      </div>
      <Footer t={site[locale].footer} name={site[locale].name} locale={locale} />
      <JsonLd
        data={[
          ...collectionLd({ path, name: h.title, description: h.description, locale, items: templates.map((t) => ({ name: t.title[locale], path: templatePath(locale, t) })) }),
          faqLd(templatesFaq[locale]),
          breadcrumbLd([{ name: l.home, path: `/${locale}` }, { name: h.name, path }]),
        ]}
      />
    </main>
  );
}

export function templateMetadata(locale: Locale, t: TemplateEntry): Metadata {
  return pageMeta({
    locale, title: t.seoTitle[locale], description: t.description[locale], path: templatePath(locale, t),
    alternates: templateAlternates(t), image: ogPath(locale, "template", t.key), type: "article", published: t.published, updated: t.updated,
  });
}

function Marked({ text }: { text: string }) {
  return <>{text.split(/(\[[A-Z][A-Z ]+\])/g).map((part, i) => (/^\[[A-Z]/.test(part) ? <mark key={i}>{part}</mark> : part))}</>;
}

export function TemplatePage({ locale, template: t }: { locale: Locale; template: TemplateEntry }) {
  const l = labels[locale];
  const h = hubs.templates[locale];
  const c = copy[locale];
  const path = templatePath(locale, t);
  const url = `${BASE_URL}${path}`;
  const cta = ctas[t.cta];
  return (
    <main id="content" className="sub-page relative z-10">
      <PageMotion />
      <ViewBeacon event="template_view" params={{ template: t.key, category: t.category }} />
      <article>
        <header className="tp-head">
          <Crumbs items={[homeCrumb(locale), { label: h.name, href: templatePath(locale) }, { label: t.name[locale] }]} />
          <div className="tp-head-row">
            <h1>{t.title[locale]}</h1>
            <p>{t.lead[locale]}</p>
          </div>
        </header>
        <TemplateStudio
          locale={locale} id={t.key} live={templateLive(locale, t)} poster={templatePoster(locale, t)} title={t.title[locale]} brand={t.brand} accent={t.accent}
          swatches={t.swatches} prompt={t.prompt} filename={`${t.slug[locale]}.html`} source={url.replace("https://www.", "")}
        />
        <div className="sub-body">
          <SubSection heading={c.inside}>
            <dl className="hx-facts">
              {t.highlights[locale].map((x) => (
                <div key={x.name}><dt>{x.name}</dt><dd>{x.desc}</dd></div>
              ))}
              <div><dt>{c.file}</dt><dd>{c.fileValue}</dd></div>
              <div><dt>{c.fonts}</dt><dd>{t.fonts.join(", ")} (Google Fonts)</dd></div>
              <div><dt>{c.licence}</dt><dd>{c.licenceValue}</dd></div>
              <div><dt>{c.updated}</dt><dd><time dateTime={t.updated}>{dateLabel(t.updated, locale)}</time>, <Link href={`/${locale}/about`} rel="author" className="link-draw">Ataberk Soylu</Link></dd></div>
            </dl>
            <div className="sub-actions"><SharePage locale={locale} title={t.title[locale]} event="template_share" params={{ template: t.key }} /></div>
          </SubSection>
          <SubSection heading={c.adapt}>
            <ul className="hx-ul">{t.adapt[locale].map((x) => <li key={x}>{x}</li>)}</ul>
          </SubSection>
          <section className="px-block" aria-labelledby="prompt-title">
            <div className="px-block-head"><h2 id="prompt-title">{c.prompt}</h2></div>
            <p className="px-5 pt-4 text-bone-dim md:px-7">{c.promptNote}</p>
            <pre lang="en"><Marked text={t.prompt} /></pre>
            <div className="px-block-foot"><CopyText text={t.prompt} locale={locale} event="template_prompt_copy" params={{ template: t.key, where: "page" }} /></div>
          </section>
          <SubSection heading={c.faq}><Faq items={t.faq[locale]} /></SubSection>
          <Related
            locale={locale}
            self={{ type: "template", key: t.key, topics: t.topics }}
            specs={[
              { types: ["article"], heading: l.relatedArticles, limit: 3 },
              { types: ["service"], heading: l.relatedServices, limit: 2, rows: true },
            ]}
          />
        </div>
        <section className="tp-more" aria-labelledby="more">
          <h2 id="more" className="hx-h2">{c.more}</h2>
          <ul className="tp-more-grid">
            {[...templates.slice(templates.indexOf(t) + 1), ...templates.slice(0, templates.indexOf(t))].slice(0, 3).map((x) => (
              <li key={x.key}>
                <Link href={templatePath(locale, x)} className="tp-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <span className="tp-shot"><img src={templatePoster(locale, x)} alt={x.title[locale]} width={1280} height={800} loading="lazy" decoding="async" /></span>
                  <span className="tp-cap"><strong>{x.name[locale]}</strong><span>{templateCategories[x.category][locale]}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
      <ContactBlock locale={locale} heading={cta.line[locale]} serviceKey={cta.service} />
      <Footer t={site[locale].footer} name={site[locale].name} locale={locale} />
      <JsonLd
        data={[
          {
            "@type": "CreativeWork", "@id": `${url}#template`, name: t.title[locale], description: t.description[locale], url,
            genre: templateCategories[t.category][locale], encodingFormat: "text/html", inLanguage: locale, isAccessibleForFree: true,
            image: `${BASE_URL}${templatePoster(locale, t)}`, datePublished: t.published, dateModified: t.updated, author: { "@id": PERSON_ID }, creator: { "@id": PERSON_ID },
          },
          webPageLd({ path, name: t.seoTitle[locale], description: t.description[locale], locale, published: t.published, updated: t.updated, about: { "@id": `${url}#template` } }),
          faqLd(t.faq[locale]),
          breadcrumbLd([{ name: l.home, path: `/${locale}` }, { name: h.name, path: templatePath(locale) }, { name: t.name[locale], path }]),
        ]}
      />
    </main>
  );
}
