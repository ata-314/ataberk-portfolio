import type { ToolEntry } from "@/content/hub/types";

export const seoMeta: ToolEntry = {
  key: "seo-meta",
  slug: { tr: "seo-baslik-meta-aciklama-olusturucu", en: "seo-title-meta-description-generator" },
  category: "seo",
  title: { tr: "SEO başlık ve meta açıklama oluşturucu", en: "SEO title and meta description generator" },
  seoTitle: { tr: "SEO başlık ve meta açıklama oluşturucu", en: "SEO title and meta description generator" },
  description: {
    tr: "Sayfa başlığını ve meta açıklamasını birlikte önizle. Karakter sayılarını kontrol et, metni veya HTML etiketlerini kopyala.",
    en: "Preview a page title and meta description together. Check character counts and copy the text or HTML tags.",
  },
  lead: {
    tr: "Sayfa başlığını ve meta açıklamasını birlikte önizle. Karakter sayılarını kontrol et, metni veya HTML etiketlerini kopyala.",
    en: "Preview a page title and meta description together. Check character counts and copy the text or HTML tags.",
  },
  engine: "rules",
  engineNote: { tr: "Sonuç tarayıcında şablonlarla hazırlanır.", en: "Templates generate the result in your browser." },
  steps: {
    tr: ["Sayfanın konusunu yaz.", "Özeti ve çağrıyı ekle.", "Markanın yerini deneyip HTML kodunu kopyala."],
    en: ["Enter the page topic.", "Write a summary and a next step.", "Try both brand positions and copy the HTML."],
  },
  useCases: {
    tr: [{ name: "Hizmet sayfası", desc: "Başlıkta hizmeti, özette teslim edilecek işi açıkla." }],
    en: [{ name: "Service page", desc: "Name the service in the title and describe the deliverable in the summary." }],
  },
  faq: {
    tr: [
      {
        q: "55 ve 160 kesin sınırlar mı?",
        a: "Bunlar düzenleme hedefleri. Önizleme, arama sonuçlarında aynı metnin görüneceğini garanti etmez.",
      },
    ],
    en: [
      {
        q: "Are 55 and 160 hard limits?",
        a: "These are editing targets. The preview cannot guarantee the text displayed in search results.",
      },
    ],
  },
  related: ["youtube-title", "website-cost"],
  promptCategories: ["web-design"],
  topics: ["seo", "web-design"],
  cta: "web",
  applicationCategory: "BusinessApplication",
  published: "2026-12-18",
  updated: "2026-12-18",
  status: "published",
};
