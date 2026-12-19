import type { ToolEntry } from "@/content/hub/types";

export const youtubeTitle: ToolEntry = {
  key: "youtube-title",
  slug: { tr: "youtube-baslik-olusturucu", en: "youtube-title-generator" },
  category: "social",
  title: { tr: "YouTube başlık oluşturucu", en: "YouTube title generator" },
  seoTitle: { tr: "YouTube başlık oluşturucu", en: "YouTube title generator" },
  description: {
    tr: "Videonun konusu, anahtar kelimesi ve izleyici seviyesine göre YouTube başlıkları oluştur. Eğitim ve karşılaştırma seçeneklerini dene.",
    en: "Draft YouTube titles around your topic, keyword and audience level. Try tutorial and comparison formats.",
  },
  lead: {
    tr: "Videonun konusu, anahtar kelimesi ve izleyici seviyesine göre YouTube başlıkları oluştur. Eğitim ve karşılaştırma seçeneklerini dene.",
    en: "Draft YouTube titles around your topic, keyword and audience level. Try tutorial and comparison formats.",
  },
  engine: "rules",
  engineNote: { tr: "Sonuç tarayıcında şablonlarla hazırlanır.", en: "Templates generate the result in your browser." },
  steps: {
    tr: ["Konuyu ve arama ifadesini gir.", "Video biçimini seç.", "Başlığı kapak görseliyle birlikte oku."],
    en: ["Enter a topic and search phrase.", "Choose a video format.", "Read the title alongside your thumbnail."],
  },
  useCases: {
    tr: [{ name: "Karşılaştırma", desc: "İki yöntemi aynı çekim üzerinden anlat." }],
    en: [{ name: "Comparison video", desc: "Frame two techniques around the same shot." }],
  },
  faq: {
    tr: [
      { q: "Anahtar kelimeyi nasıl seçerim?", a: "İzleyicinin çözmeye çalıştığı işi yaz. Örneğin gece çekiminde kumlanmayı azaltma." },
    ],
    en: [
      { q: "Which keyword should I use?", a: "Name the task your viewer wants to complete, such as reducing noise in night footage." },
    ],
  },
  related: ["reels-hook", "caption", "seo-meta"],
  promptCategories: ["social-media"],
  topics: ["social-media", "youtube"],
  cta: "brand",
  applicationCategory: "BusinessApplication",
  published: "2026-12-18",
  updated: "2026-12-18",
  status: "published",
};
