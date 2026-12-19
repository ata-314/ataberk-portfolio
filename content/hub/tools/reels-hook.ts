import type { ToolEntry } from "@/content/hub/types";

export const reelsHook: ToolEntry = {
  key: "reels-hook",
  slug: { tr: "reels-hook-olusturucu", en: "reels-hook-generator" },
  category: "social",
  title: { tr: "Reels giriş cümlesi oluşturucu", en: "Reels hook generator" },
  seoTitle: { tr: "Reels giriş cümlesi oluşturucu", en: "Reels hook generator" },
  description: {
    tr: "Kısa videon için farklı açılış cümleleri hazırla. Konuyu, izleyiciyi ve tempoyu seçip ilk kareye uygun bir giriş bul.",
    en: "Write opening lines for a short video. Match the topic, audience and pace to what viewers see in the first frame.",
  },
  lead: {
    tr: "Kısa videon için farklı açılış cümleleri hazırla. Konuyu, izleyiciyi ve tempoyu seçip ilk kareye uygun bir giriş bul.",
    en: "Write opening lines for a short video. Match the topic, audience and pace to what viewers see in the first frame.",
  },
  engine: "rules",
  engineNote: { tr: "Sonuç tarayıcında şablonlarla hazırlanır.", en: "Templates generate the result in your browser." },
  steps: {
    tr: ["Videonun konusunu yaz.", "İzleyiciyi ve tempoyu seç.", "Seçenekleri ilk kareyle birlikte sesli oku."],
    en: ["Enter the topic.", "Pick an audience and pace.", "Read the options aloud over the first frame."],
  },
  useCases: {
    tr: [{ name: "Kısa eğitim", desc: "İlk karede sonucu gösterip nasıl yaptığını anlat." }],
    en: [{ name: "Quick tutorial", desc: "Show the result first and walk through the technique." }],
  },
  faq: {
    tr: [{ q: "Sayı girmek gerekiyor mu?", a: "Hayır. Yalnızca videoda gerçekten gösterebildiğin adım sayısını kullan." }],
    en: [{ q: "Do I need a number?", a: "Leave it blank unless you can show the promised number of steps." }],
  },
  related: ["caption", "youtube-title"],
  promptCategories: ["social-media"],
  topics: ["social-media", "instagram"],
  cta: "brand",
  applicationCategory: "BusinessApplication",
  published: "2026-12-18",
  updated: "2026-12-18",
  status: "published",
};
