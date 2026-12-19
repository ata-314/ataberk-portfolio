import type { Metadata } from "next";
import Link from "next/link";
import "@/components/sections/work.css";
import "@/components/work/case.css";
import "@/components/page/subpage.css";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/lib/i18n";
import { work, getWorkItem } from "@/content/work";
import { Footer } from "@/components/sections/HomeSections";
import { site } from "@/content/site";
import { galleries } from "@/content/work-gallery";
import { CaseShow } from "@/components/work/CaseShow";
import { BASE_URL, PERSON_ID } from "@/lib/url";
import { ContactBlock } from "@/components/contact/ContactPage";
import { ldJson } from "@/lib/ld";
import { services, servicePath } from "@/content/services";
import { guides, guidePath } from "@/content/guides";
import { Related } from "@/components/hub/parts";
import { workTopics } from "@/lib/hub/graph";
import { labels as hubLabels } from "@/content/hub/copy";

const labels = {
  tr: {
    role: "Rol", year: "Yıl", category: "Kategori", next: "Sonraki proje", back: "Tüm işler",
    built: "Kullanılanlar", chapter: "Bölüm", phones: "Cepte de aynı his.", scroll: "Kaydır", screens: "Ekranlar", desktop: "Masaüstü", phone: "Mobil", app: "Uygulama ekranları",
    ask: "Markan için benzerini birlikte kuralım.", askCta: "İletişime geç",
    related: "Bu işle ilgili", service: "Hizmet", guide: "Rehber",
  },
  en: {
    role: "Role", year: "Year", category: "Category", next: "Next project", back: "All work",
    built: "Built with", chapter: "Chapter", phones: "The same feel, in hand.", scroll: "Scroll", screens: "Screens", desktop: "Desktop", phone: "Mobile", app: "App screens",
    ask: "Let's build something like this for your brand.", askCta: "Get in touch",
    related: "Related to this work", service: "Service", guide: "Guide",
  },
};

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    work[locale].items.map((w) => ({ locale, slug: w.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const l = isLocale(locale) ? locale : "tr";
  const item = getWorkItem(l, slug);
  if (!item) return {};
  // "Üçay 360 — Web Deneyimi | Vaka Çalışması": the name plus what it is, for search.
  // The case label goes when the full title (with " — Ataberk Soylu") would pass 60 characters and get cut.
  const named = `${item.title} — ${item.category}`;
  const labelled = `${named} | ${l === "tr" ? "Vaka Çalışması" : "Case Study"}`;
  const title = labelled.length + 16 <= 60 ? labelled : named;
  const image = item.media && "image" in item.media ? item.media.image : item.media?.poster;
  return {
    title,
    description: item.idea,
    alternates: {
      canonical: `/${l}/work/${slug}`,
      languages: { tr: `/tr/work/${slug}`, en: `/en/work/${slug}`, "x-default": `/tr/work/${slug}` },
    },
    openGraph: { title, description: item.idea, type: "article", url: `/${l}/work/${slug}`, images: [image || `/og/${l}/work/${slug}`] },
    twitter: { card: "summary_large_image", title, description: item.idea, images: [image || `/og/${l}/work/${slug}`] },
  };
}

export default async function CasePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const item = getWorkItem(locale, slug);
  if (!item) notFound();
  const l = labels[locale];
  const items = work[locale].items;
  const next = items[(items.findIndex((w) => w.slug === slug) + 1) % items.length];
  const gallery = galleries[slug];
  const stack = item.sections.find((s) => s.kind === "technical")?.body.join(" · ").split(/\s*·\s*/).map((t) => t.replace(/\.$/, "")).filter(Boolean) ?? [];
  const story = item.sections.filter((s) => s.kind !== "technical");
  const host = item.live?.host;
  // The services this work shows and the guides that cite it: the way on from a case.
  const relatedServices = services[locale].items.filter((s) => s.work.includes(slug)).slice(0, 3);
  const relatedGuides = guides[locale].items.filter((g) => g.work.includes(slug)).slice(0, 3);

  const pageUrl = `${BASE_URL}/${locale}/work/${slug}`;
  const image = item.media && "image" in item.media ? item.media.image : item.media?.poster;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      "@id": `${pageUrl}#work`,
      name: item.title,
      description: item.idea,
      genre: item.category,
      dateCreated: item.year.slice(0, 4),
      inLanguage: locale,
      creator: { "@id": PERSON_ID },
      author: { "@id": PERSON_ID },
      mainEntityOfPage: pageUrl,
      ...(image ? { image: `${BASE_URL}${image}` } : {}),
      ...(item.live ? { url: item.live.url } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: locale === "tr" ? "Ana sayfa" : "Home", item: `${BASE_URL}/${locale}` },
        { "@type": "ListItem", position: 2, name: work[locale].heading, item: `${BASE_URL}/${locale}#work` },
        { "@type": "ListItem", position: 3, name: item.title, item: pageUrl },
      ],
    },
  ];

  return (
    <main id="content" className="relative z-10 bg-ink">
      {/* The product, large and sharp, the way a product page shows it */}
      {gallery && (
        <CaseShow
          locale={locale}
          title={item.title}
          kicker={`${item.category} · ${item.year}`}
          idea={item.idea}
          live={item.live}
          contact={l.askCta}
          hero={item.media && "image" in item.media && gallery.desktop.length ? item.media.image : undefined}
          desktop={gallery.desktop}
          phone={gallery.phone}
          facts={gallery.facts}
          labels={{ chapter: l.chapter, phones: l.phones, scroll: l.scroll }}
        />
      )}

      {/* Case hero (projects without screens) */}
      {!gallery && (
      <header className="case-hero px-6 pt-32 md:px-10 md:pt-44">
        <div className="mx-auto max-w-7xl">
          <Link
            href={`/${locale}#work`}
            className="link-draw text-sm text-bone-dim transition-colors hover:text-bone"
          >
            ← {l.back}
          </Link>
          <p className="case-kicker mt-10">{item.category} · {item.year}</p>
          <h1
            className="font-display case-title mt-4 leading-[0.9] font-semibold tracking-[-0.05em]"
            style={{ fontSize: "clamp(3.2rem, 9vw, 9rem)" }}
          >
            {item.title}
          </h1>
          <div className="mt-8 grid grid-cols-12 gap-6">
            {!gallery && <p className="col-span-12 max-w-2xl text-lg text-bone-dim md:col-span-7">{item.idea}</p>}
            <dl className={`col-span-12 grid grid-cols-3 gap-4 text-sm md:col-span-5 ${gallery ? "md:col-start-8" : ""}`}>
              <div>
                <dt className="text-bone-dim">{l.category}</dt>
                <dd className="mt-1 text-bone">{item.category}</dd>
              </div>
              <div>
                <dt className="text-bone-dim">{l.year}</dt>
                <dd className="mt-1 text-bone">{item.year}</dd>
              </div>
              <div>
                <dt className="text-bone-dim">{l.role}</dt>
                <dd className="mt-1 text-bone">{item.role}</dd>
              </div>
            </dl>
          </div>
          {item.live && (
            <a href={item.live.url} target="_blank" rel="noopener noreferrer" className="case-live mt-10">
              {item.live.label} <span aria-hidden="true">↗</span>
              <em>{item.live.host}</em>
            </a>
          )}
        </div>
      </header>
      )}

      {/* Without a gallery: a capture of it in a browser frame, or its film */}
      {!gallery && item.media && (
        <div className="px-6 pt-16 md:px-10 md:pt-24">
          <div className="mx-auto max-w-7xl">
            {"video" in item.media ? (
              <video
                className="case-film"
                src={item.media.video}
                poster={item.media.poster}
                style={{ aspectRatio: String(item.media.aspect), width: `min(100%, calc(82svh * ${item.media.aspect}))` }}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={item.title}
              />
            ) : (
              <figure className="case-browser">
                {host && (
                  <figcaption className="case-browser-bar" aria-hidden="true">
                    <i /><i /><i />
                    <span>{host}</span>
                  </figcaption>
                )}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.media.image} alt={item.title} style={{ aspectRatio: String(item.media.aspect) }} decoding="async" />
              </figure>
            )}
          </div>
        </div>
      )}

      {/* Story — editorial tempo: alternating column starts */}
      <div className="px-6 md:px-10" style={{ paddingTop: "var(--space-section)" }}>
        <div className="mx-auto max-w-7xl space-y-20">
          {gallery && (
            <div className="case-rise grid grid-cols-12 gap-6">
              <dl className="col-span-12 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 text-sm md:col-span-6 md:col-start-6">
                <div><dt className="text-bone-dim">{l.category}</dt><dd className="mt-1 text-bone">{item.category}</dd></div>
                <div><dt className="text-bone-dim">{l.year}</dt><dd className="mt-1 text-bone">{item.year}</dd></div>
                <div><dt className="text-bone-dim">{l.role}</dt><dd className="mt-1 text-bone">{item.role}</dd></div>
              </dl>
            </div>
          )}
          {story.map((s, i) => (
            <section key={s.title} className="case-rise grid grid-cols-12 gap-6">
              <h2
                className={`font-display col-span-12 text-2xl font-semibold tracking-tight md:col-span-4 ${
                  i % 2 ? "md:col-start-2" : ""
                }`}
              >
                {s.title}
              </h2>
              <div
                className={`col-span-12 space-y-5 md:col-span-6 ${
                  i % 2 ? "md:col-start-7" : "md:col-start-6"
                }`}
              >
                {s.body.map((p) => (
                  <p key={p.slice(0, 24)} className="text-lg leading-relaxed text-bone-dim">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
          {(relatedServices.length > 0 || relatedGuides.length > 0) && (
            <section className="case-rise grid grid-cols-12 gap-6">
              <h2 className="font-display col-span-12 text-2xl font-semibold tracking-tight md:col-span-4">{l.related}</h2>
              <ul className="sub-links col-span-12 md:col-span-6 md:col-start-6">
                {relatedServices.map((s) => (
                  <li key={s.slug}>
                    <Link href={servicePath(locale, s.slug)}>
                      <span><span className="text-bone-dim">{l.service}: </span>{s.name}</span>
                      <span aria-hidden>→</span>
                    </Link>
                  </li>
                ))}
                {relatedGuides.map((g) => (
                  <li key={g.slug}>
                    <Link href={guidePath(locale, g.slug)}>
                      <span><span className="text-bone-dim">{l.guide}: </span>{g.h1}</span>
                      <span aria-hidden>→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {stack.length > 0 && (
            <section className="case-rise grid grid-cols-12 gap-6">
              <h2 className="font-display col-span-12 text-2xl font-semibold tracking-tight md:col-span-4">{l.built}</h2>
              <ul className="case-stack col-span-12 md:col-span-6 md:col-start-6">
                {stack.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </section>
          )}
        </div>
      </div>

      <Related
        locale={locale}
        self={{ type: "work", key: item.slug, topics: workTopics(item) }}
        specs={[
          { types: ["tool", "prompt"], heading: hubLabels[locale].relatedTools, limit: 3 },
          { types: ["article"], heading: hubLabels[locale].relatedArticles, limit: 3, rows: true },
        ]}
      />

      {/* The offer: a brief for the visitor's own project */}
      <div style={{ paddingTop: "var(--space-section)" }}>
        <ContactBlock locale={locale} heading={l.ask} />
      </div>

      {/* Next project */}
      <Link
        href={`/${locale}/work/${next.slug}`}
        data-cursor="view"
        className="group block px-6 py-20 md:px-10 md:py-28"
      >
        <div className="case-next mx-auto max-w-7xl">
          <div>
            <span className="text-sm text-bone-dim">{l.next}</span>
            <span className="font-display mt-3 block text-4xl font-semibold tracking-[-0.04em] transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-2 md:text-7xl">
              {next.title} →
            </span>
          </div>
          {next.media && "image" in next.media && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={next.media.image} alt="" className="case-next-shot" loading="lazy" decoding="async" />
          )}
        </div>
      </Link>
      <Footer t={site[locale].footer} name={site[locale].name} locale={locale} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(schema) }} />
    </main>
  );
}
