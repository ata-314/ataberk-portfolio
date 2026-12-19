import type { ToolEntry } from "@/content/hub/types";

export const bio: ToolEntry = {
  key: "bio",
  slug: { tr: "instagram-bio-olusturucu", en: "instagram-bio-generator" },
  category: "social",
  title: { tr: "Instagram bio oluşturucu", en: "Instagram bio generator" },
  seoTitle: { tr: "Instagram bio oluşturucu", en: "Instagram bio generator" },
  description: {
    tr: "Ne yaptığını, kime çalıştığını ve iletişim yolunu kısa bir Instagram profil metnine dönüştür. Farklı düzenleri karşılaştır.",
    en: "Describe your work, audience and next step in a short Instagram bio. Compare layouts for your profile.",
  },
  lead: {
    tr: "Ne yaptığını, kime çalıştığını ve iletişim yolunu kısa bir Instagram profil metnine dönüştür. Farklı düzenleri karşılaştır.",
    en: "Describe your work, audience and next step in a short Instagram bio. Compare layouts for your profile.",
  },
  engine: "rules",
  engineNote: { tr: "Sonuç tarayıcında şablonlarla hazırlanır.", en: "Templates generate the result in your browser." },
  steps: {
    tr: ["Sunduğun hizmeti yaz.", "Hedef kitleni ve varsa konumunu ekle.", "Profilindeki bağlantıya uygun bir çağrı seç."],
    en: ["Name your service.", "Add your audience and location if relevant.", "Match the invitation to your profile link."],
  },
  useCases: {
    tr: [{ name: "Tasarım portfolyosu", desc: "Uzmanlık alanını yazıp ziyaretçiyi iş örneklerine yönlendir." }],
    en: [{ name: "Design portfolio", desc: "Lead with a speciality and direct visitors to selected work." }],
  },
  faq: {
    tr: [{ q: "Kanıt alanına ne yazabilirim?", a: "Yayınlanmış bir projenin adını kullanabilir veya alanı boş bırakabilirsin." }],
    en: [{ q: "What belongs in the proof field?", a: "Use the name of a published project or leave it blank." }],
  },
  related: ["caption", "reels-hook"],
  promptCategories: ["social-media"],
  topics: ["social-media", "branding"],
  cta: "brand",
  applicationCategory: "BusinessApplication",
  published: "2026-12-18",
  updated: "2026-12-18",
  status: "published",
};
