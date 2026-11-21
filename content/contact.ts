import type { Locale } from "@/lib/i18n";

// The contact page (/tr/iletisim, /en/contact): a light page every "start a
// project" button leads to, so nobody has to scroll the home stage to reach the
// form. Same rule as the rest of the site: no invented prices, timelines or metrics.

export const contactBase: Record<Locale, string> = { tr: "iletisim", en: "contact" };
export const contactPath = (locale: Locale) => `/${locale}/${contactBase[locale]}`;

type ContactPage = {
  title: string;
  description: string;
  h1: string;
  lead: string;
  cta: string; // the short button label used site-wide
  steps: { heading: string; items: { name: string; desc: string }[] };
  clients: string;
  faq: { heading: string; items: { q: string; a: string }[] };
};

// Client work shown on the contact page as proof, linked to its case page.
export const clientWork = ["ala-cekmekoy", "ucay-360", "dbh-group", "the-lock", "fidan-property", "ecombox"];

// The logo band (components/sections/ClientStrip.tsx): each client's own mark, taken
// from the sites built for them. `h` evens out how large each reads (wide marks lower).
export const clientLogos = [
  { slug: "ucay-360", name: "Üçay 360", src: "/clients/ucay-360.svg", w: 334, hgt: 132, h: 0.95 },
  { slug: "the-lock", name: "The Lock Adres Barbarossa", src: "/clients/the-lock.png", w: 164, hgt: 160, h: 1.35 },
  { slug: "dbh-group", name: "DBH Group", src: "/clients/dbh-group.svg", w: 167, hgt: 49, h: 0.7 },
  { slug: "ala-cekmekoy", name: "A'lâ Çekmeköy Nefes", src: "/clients/ala-cekmekoy.png", w: 276, hgt: 160, h: 1.25 },
  { slug: "fidan-property", name: "Fidan Property", src: "/clients/fidan-property.png", w: 448, hgt: 160, h: 0.95 },
];

export const contactPage: Record<Locale, ContactPage> = {
  tr: {
    title: "İletişim ve Proje Teklifi: Web Sitesi, AI, Tasarım",
    description:
      "Web sitesi, yapay zekâ reklam filmi, AI agent ya da marka tasarımı için projeni anlat. Ataberk Soylu kapsamı okuyup sana özel teklifle dönüyor. İstanbul ve uzaktan.",
    h1: "Projeni anlat.",
    lead: "WhatsApp'tan hemen yazabilir ya da forma bir telefon veya e-posta bırakabilirsin; ben dönerim. Fiyat işin kapsamına göre belirleniyor.",
    cta: "Projeni anlat",
    steps: {
      heading: "Sonrasında ne oluyor",
      items: [
        { name: "Özetini okurum", desc: "Ne istediğini, ne zamana ve hangi hedefle istediğini." },
        { name: "Kısa bir görüşme", desc: "Kapsamı ve yolu birlikte netleştiriyoruz." },
        { name: "Net teklif", desc: "Kapsam, takvim ve fiyat tek dokümanda." },
        { name: "Üretim ve yayın", desc: "Ara teslimlerle ilerliyor, senin onayınla yayına çıkıyor." },
      ],
    },
    clients: "Birlikte çalıştığım markalardan",
    faq: {
      heading: "Sık sorulanlar",
      items: [
        { q: "Bir proje ne kadar tutar?", a: "Her proje kapsamına göre fiyatlanıyor. WhatsApp'tan yaz ya da formu doldur; kapsamı konuştuktan sonra net bir teklif gönderiyorum." },
        { q: "Hangi işleri alıyorsun?", a: "Web sitesi ve web uygulamaları, yapay zekâ destekli reklam filmi ve video, özel AI agent ve otomasyon, marka kimliği, grafik ve UI/UX tasarım." },
        { q: "İstanbul dışından ya da yurt dışından çalışabilir miyiz?", a: "Evet. İstanbul merkezliyim; Türkiye genelinde ve yurt dışıyla uzaktan, Türkçe ve İngilizce çalışıyorum." },
      ],
    },
  },
  en: {
    title: "Contact and Project Enquiry | AI, Web and Design",
    description:
      "Tell Ataberk Soylu about your website, AI commercial, AI agent or brand design project and get a proposal built for your scope. Based in Istanbul, working worldwide.",
    h1: "Tell me about your project.",
    lead: "Message me on WhatsApp right away, or leave a phone or an email in the form and I'll get back to you. Pricing follows the scope of the work.",
    cta: "Start a project",
    steps: {
      heading: "What happens next",
      items: [
        { name: "I read your brief", desc: "What you want, by when and to what end." },
        { name: "A short call", desc: "We pin down the scope and the route together." },
        { name: "A clear proposal", desc: "Scope, timeline and price in one document." },
        { name: "Production and launch", desc: "Built in reviewed stages, launched on your approval." },
      ],
    },
    clients: "From brands I've worked with",
    faq: {
      heading: "Questions",
      items: [
        { q: "How much does a project cost?", a: "Every project is priced on its scope. Fill in the form; once we've talked it through I send a clear proposal." },
        { q: "What kind of work do you take on?", a: "Websites and web apps, AI-driven commercials and video, custom AI agents and automation, brand identity, graphic and UI/UX design." },
        { q: "Do you work with clients outside Türkiye?", a: "Yes. I'm based in Istanbul and work remotely with clients worldwide, in English and Turkish." },
      ],
    },
  },
};

// The free site review offer (components/contact/AuditOffer.tsx): one link and one
// way back. What it looks at is what the owner reviews by hand; no promised turnaround.
export const auditOffer: Record<Locale, {
  intent: string; title: string; body: string; points: string[]; site: string; siteHint: string;
  reach: string; reachHint: string; send: string; sending: string; sentTitle: string; sentBody: string;
  badSite: string; badReach: string; error: string;
}> = {
  tr: {
    intent: "Ücretsiz site ön değerlendirmesi",
    title: "Siten müşteri getiriyor mu? Ücretsiz bakayım.",
    body: "Mevcut sitenin linkini bırak; telefonda nasıl göründüğüne, hızına, ilk ekranın ne anlattığına ve ziyaretçinin sana ulaşmasının ne kadar kolay olduğuna bakıp kısa bir değerlendirme göndereyim. Bağlayıcı değil, satış görüşmesi değil.",
    points: ["Telefonda görünüm ve hız", "İlk ekran ve mesaj", "Form ve iletişim yolları", "Arama motoru temelleri"],
    site: "Sitenin adresi",
    siteHint: "firman.com",
    reach: "Telefon (WhatsApp) ya da e-posta",
    reachHint: "Değerlendirmeyi nereye göndereyim?",
    send: "Değerlendirme iste",
    sending: "Gönderiliyor",
    sentTitle: "Aldım.",
    sentBody: "Siteye bakıp değerlendirmeyi yazdığın adrese göndereceğim.",
    badSite: "Site adresi eksik görünüyor; örneğin firman.com",
    badReach: "Bir telefon ya da e-posta yaz ki değerlendirmeyi gönderebileyim.",
    error: "Gönderilemedi. Tekrar dene ya da WhatsApp'tan yaz.",
  },
  en: {
    intent: "Free website review",
    title: "Is your website bringing in clients? I'll take a look, free.",
    body: "Leave your current site's link; I'll look at how it works on a phone, its speed, what the first screen says and how easy it is for a visitor to reach you, and send you a short review. No strings, no sales call.",
    points: ["Phone layout and speed", "First screen and message", "Forms and ways to reach you", "Search basics"],
    site: "Your website",
    siteHint: "yourcompany.com",
    reach: "Phone (WhatsApp) or email",
    reachHint: "Where should I send the review?",
    send: "Request a review",
    sending: "Sending",
    sentTitle: "Got it.",
    sentBody: "I'll look at the site and send the review to the address you gave.",
    badSite: "The address looks incomplete; for example yourcompany.com",
    badReach: "Add a phone or an email so I can send you the review.",
    error: "It didn't go through. Try again or message me on WhatsApp.",
  },
};
