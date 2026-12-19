import type { ToolEntry } from "@/content/hub/types";

export const imagePrompt: ToolEntry = {
  key: "image-prompt",
  slug: { tr: "ai-gorsel-prompt-olusturucu", en: "ai-image-prompt-generator" },
  category: "image",
  title: { tr: "AI görsel prompt oluşturucu", en: "AI image prompt generator" },
  seoTitle: { tr: "AI görsel prompt oluşturucu", en: "AI image prompt generator" },
  description: {
    tr: "Konu, ortam, ışık ve kadrajı tek bir görsel promptunda birleştir. Ürün ve mimari çekim örneklerini düzenle.",
    en: "Compose an image prompt with a subject, setting, framing and light. Adapt a product or architecture example to your brief.",
  },
  lead: {
    tr: "Konu, ortam, ışık ve kadrajı tek bir görsel promptunda birleştir. Ürün ve mimari çekim örneklerini düzenle.",
    en: "Compose an image prompt with a subject, setting, framing and light. Adapt a product or architecture example to your brief.",
  },
  engine: "rules",
  engineNote: { tr: "Sonuç tarayıcında şablonlarla hazırlanır.", en: "Templates generate the result in your browser." },
  steps: {
    tr: ["Ana konuyu tek bir ifadeyle yaz.", "Işığın yönünü ve kadrajı belirle.", "Oranı seç ve istemediğin öğeleri ekle."],
    en: ["Name the subject.", "Describe the lighting direction and framing.", "Pick a ratio and list details to avoid."],
  },
  useCases: {
    tr: [{ name: "Katalog çekimi", desc: "Aynı ışığı koruyup yalnızca ürün adını değiştir." }],
    en: [{ name: "Catalogue photography", desc: "Keep lighting consistent and swap the product between shots." }],
  },
  faq: {
    tr: [
      {
        q: "Oran görselin boyutunu belirler mi?",
        a: "Oran kompozisyonu tarif eder. Piksel boyutunu görseli ürettiğin araçta ayarla.",
      },
    ],
    en: [{ q: "Does the ratio set the image size?", a: "It describes the composition. Set the pixel dimensions in your image tool." }],
  },
  related: ["image-to-prompt", "palette", "aspect-ratio"],
  promptCategories: ["ai-image"],
  topics: ["ai-image", "photography"],
  cta: "brand",
  applicationCategory: "MultimediaApplication",
  published: "2026-12-18",
  updated: "2026-12-18",
  status: "published",
};
