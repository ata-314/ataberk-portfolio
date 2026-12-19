import type { Lang } from "@/components/tools/social-shared";

// Title tag and meta description patterns. Slots: {kw} (primary keyword),
// {topic} (page topic, when it differs from the keyword), {sec} and {sec2}
// (secondary keywords), {brand}, {city}, {usp1} and {usp2} (the user's own
// selling points, word for word). Patterns put the keyword first; the brand
// is appended to titles by the builder so it always comes last.

export const PAGE_TYPES = ["home", "service", "product", "article", "category", "local"] as const;
export type PageType = (typeof PAGE_TYPES)[number];
type Bank = Record<Lang, Record<PageType | "general", string[]>>;

export const TITLES: Bank = {
  tr: {
    home: ["{kw}: {usp1}", "{kw} ve {sec}", "{kw} | {topic}", "{kw} {city}", "{kw}: {topic}", "{kw}, {sec}, {sec2}"],
    service: ["{kw} Hizmeti: {usp1}", "{kw} Hizmeti {city}", "{kw}: Süreç ve Kapsam", "{kw} Hizmeti | {sec}", "{kw} Hizmeti: Nasıl Çalışıyor?", "{kw}: {topic}"],
    product: ["{kw}: Özellikler ve Ayrıntılar", "{kw} | {usp1}", "{kw}: {usp1}, {usp2}", "{kw} Modelleri ve Özellikleri", "{kw} ve {sec}", "{kw}: {topic}"],
    article: ["{kw}: Adım Adım Rehber", "{kw} Nedir, Nasıl Çalışır?", "{kw} Rehberi: {topic}", "{kw}: Bilmen Gerekenler", "{kw} Nasıl Yapılır?", "{kw} ve {sec}: Kısa Rehber"],
    category: ["{kw} Çeşitleri ve Modelleri", "{kw}: Tüm Seçenekler", "{kw} | {sec}", "{kw} ve {sec}", "{kw}: {usp1}", "{kw} Koleksiyonu"],
    local: ["{kw} {city}: {usp1}", "{kw} {city}", "{city} {kw}", "{kw} {city}: {topic}", "{kw} {city} | {sec}", "{kw}: {city} ve Çevresi"],
    general: ["{kw}", "{kw}: {topic}", "{kw} | {topic}", "{kw}: {usp1}", "{kw} ve {sec}", "{kw}: Genel Bakış"],
  },
  en: {
    home: ["{kw}: {usp1}", "{kw} and {sec}", "{kw} | {topic}", "{kw} in {city}", "{kw}: {topic}", "{kw}, {sec}, {sec2}"],
    service: ["{kw} Services: {usp1}", "{kw} Services in {city}", "{kw}: Process and Scope", "{kw} Services | {sec}", "{kw} Services: How It Works", "{kw}: {topic}"],
    product: ["{kw}: Features and Details", "{kw} | {usp1}", "{kw}: {usp1}, {usp2}", "{kw}: Models and Features", "{kw} and {sec}", "{kw}: {topic}"],
    article: ["{kw}: A Step-by-Step Guide", "{kw}: What It Is and How It Works", "{kw} Guide: {topic}", "{kw}: What You Need to Know", "{kw}: How to Get Started", "{kw} and {sec}: A Short Guide"],
    category: ["{kw}: Types and Models", "{kw}: All Options", "{kw} | {sec}", "{kw} and {sec}", "{kw}: {usp1}", "{kw} Collection"],
    local: ["{kw} in {city}: {usp1}", "{kw} in {city}", "{kw} | {city}", "{kw} in {city}: {topic}", "{kw} in {city} | {sec}", "{kw}: {city} and Nearby"],
    general: ["{kw}", "{kw}: {topic}", "{kw} | {topic}", "{kw}: {usp1}", "{kw} and {sec}", "{kw}: An Overview"],
  },
};

export const DESCRIPTIONS: Bank = {
  tr: {
    home: [
      "{kw}: {topic}. {usp1}. Ayrıntılar için sayfayı incele.",
      "{brand}: {kw} ve {sec}. {usp1}, {usp2}.",
      "{kw} arıyorsan doğru yerdesin. {usp1}. {brand} ile tanış.",
      "{topic}. {kw} için ne sunduğumuzu ve nasıl çalıştığımızı bu sayfada bulabilirsin.",
      "{kw} {city}: {usp1}. İletişim bilgileri ve ayrıntılar bu sayfada.",
      "{kw} hakkında bilmen gerekenler tek sayfada: {usp1}, {usp2}.",
    ],
    service: [
      "{kw} hizmeti: {usp1}. Süreç, kapsam ve iletişim bilgileri bu sayfada.",
      "{kw} için {brand} nasıl çalışıyor? {usp1}, {usp2}. Ayrıntıları incele.",
      "{city} bölgesinde {kw} hizmeti. {usp1}. Teklif için iletişime geç.",
      "{kw} hizmeti arıyorsan: {usp1}. Süreci ve kapsamı adım adım anlattık.",
      "{topic}. {kw} hizmeti, {sec} ve daha fazlası için sayfayı incele.",
      "{kw}: neleri kapsıyor, süreç nasıl ilerliyor? {usp1}.",
    ],
    product: [
      "{kw}: {usp1}, {usp2}. Özellikleri ve ayrıntıları bu sayfada incele.",
      "{kw} hakkında bilmen gerekenler: {usp1}. {brand} sayfasında incele.",
      "{topic}. {kw} özellikleri, kullanım alanları ve ayrıntılar.",
      "{kw} arıyorsan: {usp1}. Özellikleri karşılaştır, sana uygun olanı seç.",
      "{kw} ve {sec}: {usp1}. Ayrıntılar için sayfayı ziyaret et.",
      "{kw}: özellikler, kullanım ve sık sorulan sorular tek sayfada.",
    ],
    article: [
      "{kw} nedir, nasıl çalışır? {topic}. Adım adım anlattık.",
      "{kw} rehberi: {usp1}, {usp2}. Başlamadan önce bilmen gerekenler.",
      "{kw} hakkında net bir rehber: {topic}.",
      "{topic}. {kw} için temel adımlar, sık yapılan hatalar ve ipuçları.",
      "{kw} ve {sec} hakkında merak edilenler. {usp1}.",
      "{kw}: nereden başlamalı, nelere dikkat etmeli? Kısa ve uygulanabilir bir rehber.",
    ],
    category: [
      "{kw} seçenekleri tek sayfada. {usp1}. Karşılaştır ve sana uygun olanı bul.",
      "{kw} kategorisi: {sec}, {sec2} ve daha fazlası.",
      "{kw} çeşitlerini incele: {usp1}, {usp2}.",
      "{brand}: {kw} kategorisi. {topic}.",
      "{kw} arıyorsan tüm seçenekler burada. {usp1}.",
      "{kw} ve {sec}: seçenekleri karşılaştır, ayrıntıları incele.",
    ],
    local: [
      "{kw} {city}: {usp1}. Adres ve iletişim bilgileri bu sayfada.",
      "{city} bölgesinde {kw} arıyorsan: {usp1}, {usp2}.",
      "{brand}, {city}: {kw}. {usp1}. İletişime geç.",
      "{kw} {city}. {topic}. Yol tarifi ve iletişim için sayfayı ziyaret et.",
      "{city} ve çevresinde {kw} hizmeti. {usp1}.",
      "{kw} için {city} bölgesinde {brand}. {usp1}, {usp2}.",
    ],
    general: [
      "{kw}: {topic}.",
      "{kw} hakkında ayrıntılı bilgi. {usp1}.",
      "{kw} için aradığın bilgiler bu sayfada: {topic}.",
      "{kw}: {usp1}.",
      "{kw} hakkında kısa ve net bilgi. Ayrıntılar için sayfayı incele.",
    ],
  },
  en: {
    home: [
      "{kw}: {topic}. {usp1}. See the page for details.",
      "{brand}: {kw} and {sec}. {usp1}, {usp2}.",
      "Looking for {kw}? {usp1}. Meet {brand}.",
      "{topic}. See what we offer for {kw} and how we work.",
      "{kw} in {city}: {usp1}. Contact details and more on this page.",
      "What you need to know about {kw}, on one page: {usp1}, {usp2}.",
    ],
    service: [
      "{kw} services: {usp1}. Process, scope and contact details on this page.",
      "How does {brand} handle {kw}? {usp1}, {usp2}. See the details.",
      "{kw} services in {city}. {usp1}. Get in touch for a quote.",
      "Looking for {kw} services? {usp1}. The process and scope, explained step by step.",
      "{topic}. See the page for {kw} services, {sec} and more.",
      "{kw}: what it covers and how the process works. {usp1}.",
    ],
    product: [
      "{kw}: {usp1}, {usp2}. See features and details on this page.",
      "What to know about {kw}: {usp1}. See it at {brand}.",
      "{topic}. {kw} features, uses and details.",
      "Looking for {kw}? {usp1}. Compare the features and pick what suits you.",
      "{kw} and {sec}: {usp1}. Visit the page for details.",
      "{kw}: features, use and frequently asked questions on one page.",
    ],
    article: [
      "What is {kw} and how does it work? {topic}. Explained step by step.",
      "{kw} guide: {usp1}, {usp2}. What to know before you start.",
      "A clear guide to {kw}: {topic}.",
      "{topic}. The basic steps, common mistakes and tips for {kw}.",
      "Common questions about {kw} and {sec}. {usp1}.",
      "{kw}: where to start and what to watch for. A short, practical guide.",
    ],
    category: [
      "{kw} options on one page. {usp1}. Compare and find what suits you.",
      "{kw} category: {sec}, {sec2} and more.",
      "Browse {kw} types: {usp1}, {usp2}.",
      "{kw} at {brand}. {topic}.",
      "Looking for {kw}? All the options are here. {usp1}.",
      "{kw} and {sec}: compare the options and see the details.",
    ],
    local: [
      "{kw} in {city}: {usp1}. Address and contact details on this page.",
      "Looking for {kw} in {city}? {usp1}, {usp2}.",
      "{brand}, {city}: {kw}. {usp1}. Get in touch.",
      "{kw} in {city}. {topic}. Visit the page for directions and contact details.",
      "{kw} services in and around {city}. {usp1}.",
      "{brand} offers {kw} in {city}. {usp1}, {usp2}.",
    ],
    general: [
      "{kw}: {topic}.",
      "Detailed information about {kw}. {usp1}.",
      "What you are looking for on {kw} is on this page: {topic}.",
      "{kw}: {usp1}.",
      "Clear, brief information about {kw}. See the page for details.",
    ],
  },
};
