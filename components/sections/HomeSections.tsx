import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import type { SiteContent } from "@/content/site";
import { HologramBust } from "../gl/HologramBust";
import { CodeRain } from "./CodeRain";
import { ContactForm } from "./ContactForm";
import { services, servicePath } from "@/content/services";
import { guides, guidePath } from "@/content/guides";
import { PROFILES } from "@/lib/url";
import { templates } from "@/content/hub/templates";
import { sectionPath } from "@/lib/hub/sections";
import { hubs } from "@/content/hub/copy";
import { tools } from "@/content/hub/tools";
import { prompts } from "@/content/hub/prompts";
import { aiTools } from "@/content/hub/ai-tools";
import { films } from "@/content/films";
import { OWNER, privacy, privacyPath } from "@/content/privacy";
import { ConsentSettings } from "@/components/track/ConsentBanner";

const CONTACT_EMAIL = "ataberk@ataberksoylu.com";

// Second act of the page: the About story, set openly beside the
// holographic scan that materializes and turns as the section scrolls.
export function AboutPreview({
  locale,
  t,
  about,
}: {
  locale: Locale;
  t: SiteContent["aboutPreview"];
  about: SiteContent["about"];
}) {
  return (
    <section
      id="about"
      className="relative z-20 px-5 md:px-10"
      style={{ paddingBlock: "var(--space-section)" }}
    >
      <div className="mx-auto grid max-w-[88rem] items-center gap-10 md:grid-cols-12 md:gap-6">
        <div data-reveal className="hero-copy order-2 md:order-1 md:col-span-6">
          <p
            className="font-display leading-[1.02] font-semibold tracking-[-0.04em] text-balance"
            style={{ fontSize: "clamp(2.2rem, 4.4vw, 4.4rem)" }}
          >
            {t.line}
          </p>
          <p className="mt-8 max-w-lg text-base leading-relaxed text-bone-dim md:text-lg">
            {about.intro}
          </p>
          <Link
            href={`/${locale}/about`}
            className="link-draw mt-10 inline-block text-base text-bone"
          >
            {t.cta} →
          </Link>
        </div>
        <div data-reveal aria-hidden className="portrait-frame relative order-1 h-[46svh] md:order-2 md:col-span-6 md:h-[72svh]">
          {/* Falling code behind, HUD ticks and markers round the portrait. */}
          <CodeRain className="absolute inset-0 h-full w-full opacity-70" />
          <span className="portrait-mark portrait-mark-tl">[[&nbsp;&nbsp;001&nbsp;&nbsp;]]</span>
          <span className="portrait-ticks portrait-ticks-top" />
          <span className="portrait-ticks portrait-ticks-bottom" />
          <span className="portrait-cross" style={{ left: "4%", top: "50%" }} />
          <span className="portrait-cross" style={{ right: "4%", top: "50%" }} />
          <div className="relative h-full w-full">
            <HologramBust />
          </div>
        </div>
      </div>
    </section>
  );
}

// Final scene: transparent stage — the code matter returns behind the words.
// Everything is centred: the line, the glass form over the matter, then the direct lines.
export function ContactFinale({ locale, t }: { locale: Locale; t: SiteContent["contact"] }) {
  return (
    <section
      id="contact"
      className="pointer-events-none relative z-20 px-5 md:px-10"
      style={{ paddingBlock: "var(--space-section)" }}
    >
      <div className="mx-auto flex w-full max-w-[88rem] flex-col items-center text-center">
        <div className="hero-copy flex flex-col items-center">
          <h2
            data-reveal
            className="font-display max-w-[18ch] leading-[0.95] font-semibold tracking-[-0.05em] text-balance"
            style={{ fontSize: "clamp(2.6rem, 6.2vw, 6.4rem)" }}
          >
            {t.line}
          </h2>
          <p data-reveal className="mt-6 max-w-xl text-base leading-relaxed text-bone-dim md:text-lg">
            {t.note}
          </p>
        </div>
        <div className="pointer-events-auto mt-14 w-full max-w-[46rem] text-left">
          <ContactForm locale={locale} intents={t.intents} t={t.form} />
        </div>
        <div className="hero-copy pointer-events-auto mt-12 flex flex-col items-center gap-3 text-sm text-bone-dim">
          <span>{t.form.direct}</span>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            data-track="email"
            className="contact-link group font-display inline-flex items-baseline gap-2 text-xl font-semibold tracking-[-0.02em] text-bone md:text-2xl"
          >
            <span className="link-draw">{CONTACT_EMAIL}</span>
            <span aria-hidden className="text-lime transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

// The free side of the site, in a few lines before the contact scene: tools,
// prompts, the AI tools directory and the films, each with what is really in it.
export function Discover({ locale }: { locale: Locale }) {
  const tr = locale === "tr";
  const rows = [
    { href: sectionPath("tools", locale), name: hubs.tools[locale].name, n: tools.length, unit: tr ? "ücretsiz araç" : "free tools", note: tr ? "Video promptu, kadraj oranı, renk paleti, maliyet kapsamı" : "Video prompts, aspect ratios, palettes, cost scoping" },
    { href: sectionPath("templates", locale), name: tr ? "Site Şablonları" : "Website Templates", n: templates.length, unit: tr ? "şablon" : "templates", note: tr ? "Adını ve rengini gir, canlı dene, indir" : "Enter your name and colour, try it live, download" },
    { href: sectionPath("prompts", locale), name: hubs.prompts[locale].name, n: prompts.length, unit: tr ? "prompt" : "prompts", note: tr ? "Video, görsel, web ve ajanlar için kopyalanmaya hazır" : "Ready to copy, for video, images, web and agents" },
    { href: sectionPath("aiTools", locale), name: hubs.aiTools[locale].name, n: aiTools.length, unit: tr ? "araç" : "tools", note: tr ? "Resmî kaynaklardan doğrulanmış rehber" : "A directory checked against official sources" },
    { href: sectionPath("films", locale), name: tr ? "Filmler" : "Films", n: films(locale).length, unit: tr ? "film" : "films", note: tr ? "Yapay zekâ tanıtım filmlerinin tamamı" : "Every AI brand film, each on its own page" },
  ].filter((r) => r.n > 0);
  if (!rows.length) return null;
  return (
    <section id="resources" aria-labelledby="discover-title" className="relative z-20 px-5 md:px-10" style={{ paddingBlock: "calc(var(--space-section) * 0.6)" }}>
      <div className="mx-auto grid max-w-[88rem] gap-8 md:grid-cols-12 md:gap-6">
        <div data-reveal className="hero-copy md:col-span-4">
          <h2 id="discover-title" className="font-display leading-[1.02] font-semibold tracking-[-0.04em] text-balance" style={{ fontSize: "clamp(1.9rem, 3.2vw, 3.2rem)" }}>
            {tr ? "Ücretsiz araçlar ve kaynaklar" : "Free tools and resources"}
          </h2>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-bone-dim">
            {tr ? "Kendi işlerimde kullandığım hesapları, prompt kalıplarını ve notları açık tutuyorum. Üyelik yok." : "The calculations, prompt patterns and notes I use in my own work, kept open. No sign-up."}
          </p>
        </div>
        <ul data-reveal className="hero-copy md:col-span-8">
          {rows.map((r) => (
            <li key={r.href} className="border-t border-white/10 last:border-b">
              <Link href={r.href} data-track="home_discover" className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-5 md:grid-cols-[minmax(0,14rem)_1fr_auto]">
                <span className="font-display text-2xl font-semibold tracking-[-0.03em] text-bone md:text-[1.75rem]">{r.name}</span>
                <span className="order-3 col-span-2 text-sm text-bone-dim md:order-none md:col-span-1 md:text-base">{r.note}</span>
                <span className="text-sm whitespace-nowrap text-bone-dim">
                  {r.n} {r.unit} <span aria-hidden className="inline-block text-lime transition-transform duration-500 group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Footer({ t, name, locale }: { t: SiteContent["footer"]; name: string; locale: Locale }) {
  const s = services[locale];
  const legal = privacy[locale].footer;
  return (
    <footer className="relative z-20 bg-ink px-5 py-10 md:px-10">
      <nav aria-label={s.labels.all} className="mx-auto mb-8 flex max-w-[88rem] flex-wrap gap-x-6 gap-y-2 border-b border-white/10 pb-8 text-sm text-bone-dim">
        <Link href={servicePath(locale)} className="link-draw text-bone">{s.labels.all}</Link>
        <Link href={guidePath(locale)} className="link-draw text-bone">{guides[locale].hub.h1}</Link>
        {s.items.map((item) => (
          <Link key={item.slug} href={servicePath(locale, item.slug)} className="link-draw hover:text-bone">
            {item.name}
          </Link>
        ))}
      </nav>
      <nav aria-label={locale === "tr" ? "Araçlar ve kaynaklar" : "Tools and resources"} className="mx-auto mb-8 flex max-w-[88rem] flex-wrap gap-x-6 gap-y-2 border-b border-white/10 pb-8 text-sm text-bone-dim">
        <Link href={sectionPath("tools", locale)} className="link-draw text-bone">{hubs.tools[locale].name}</Link>
        <Link href={sectionPath("templates", locale)} className="link-draw hover:text-bone">{locale === "tr" ? "Site Şablonları" : "Website Templates"}</Link>
        <Link href={sectionPath("prompts", locale)} className="link-draw hover:text-bone">{hubs.prompts[locale].name}</Link>
        <Link href={sectionPath("aiTools", locale)} className="link-draw hover:text-bone">{hubs.aiTools[locale].name}</Link>
        <Link href={sectionPath("resources", locale)} className="link-draw hover:text-bone">{hubs.resources[locale].name}</Link>
        <Link href={sectionPath("films", locale)} className="link-draw hover:text-bone">{locale === "tr" ? "Filmler" : "Films"}</Link>
        <Link href={`/${locale}/about`} className="link-draw hover:text-bone">{locale === "tr" ? "Hakkımda" : "About"}</Link>
        <Link href={sectionPath("links", locale)} className="link-draw hover:text-bone">{locale === "tr" ? "Bağlantılar" : "Links"}</Link>
        <a href={`/${locale}/rss.xml`} className="link-draw hover:text-bone">RSS</a>
      </nav>
      <div className="mx-auto flex max-w-[88rem] flex-wrap items-baseline justify-between gap-4 text-sm text-bone-dim">
        <p className="font-display font-semibold text-bone">{name}</p>
        <p className="flex flex-wrap gap-x-4 gap-y-1">
          {PROFILES.map((p) => (
            <a key={p.name} href={p.url} target="_blank" rel="me noopener noreferrer" className="link-draw hover:text-bone">
              {p.name}
            </a>
          ))}
        </p>
        <p>{t.built}</p>
        <p>
          © {new Date().getFullYear()} {t.rights}
        </p>
      </div>
      {/* Who runs the site, as the e-commerce law asks of a service provider. */}
      <div className="mx-auto mt-6 flex max-w-[88rem] flex-wrap gap-x-4 gap-y-1 text-xs text-bone-dim">
        <span>{OWNER.name}</span>
        <span>{OWNER.city[locale]}</span>
        <a href={`mailto:${CONTACT_EMAIL}`} className="link-draw hover:text-bone">{CONTACT_EMAIL}</a>
        <Link href={privacyPath(locale)} className="link-draw hover:text-bone">{legal.privacy}</Link>
        <ConsentSettings label={legal.cookies} className="link-draw hover:text-bone" />
      </div>
    </footer>
  );
}
