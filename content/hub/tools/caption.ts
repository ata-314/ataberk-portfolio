import type { ToolEntry } from "@/content/hub/types";

export const caption: ToolEntry = {
  key: "caption",
  slug: { tr: "instagram-aciklama-olusturucu", en: "instagram-caption-generator" },
  category: "social",
  title: { tr: "Instagram açıklama oluşturucu", en: "Instagram caption generator" },
  seoTitle: { tr: "Instagram açıklama oluşturucu", en: "Instagram caption generator" },
  description: {
    tr: "Gönderi konusunu ve ayrıntıları yaz. Hedef kitlene uygun bir ton ve eylem çağrısı seçerek Instagram açıklamaları hazırla.",
    en: "Turn a topic and a concrete detail into Instagram captions with a tone and call to action suited to your audience.",
  },
  lead: {
    tr: "Gönderi konusunu ve ayrıntıları yaz. Hedef kitlene uygun bir ton ve eylem çağrısı seçerek Instagram açıklamaları hazırla.",
    en: "Turn a topic and a concrete detail into Instagram captions with a tone and call to action suited to your audience.",
  },
  engine: "rules",
  engineNote: { tr: "Sonuç tarayıcında şablonlarla hazırlanır.", en: "Templates generate the result in your browser." },
  steps: {
    tr: ["Gönderide görünenleri yaz.", "Hedef kitleni ve paylaşım türünü seç.", "Metni okuyup çağrıyı düzenle."],
    en: ["Describe the post.", "Choose the audience and post type.", "Read the draft and refine the invitation."],
  },
  useCases: {
    tr: [{ name: "Proje paylaşımı", desc: "Önce ve sonra karelerinde neyin değiştiğini anlat." }],
    en: [{ name: "Project post", desc: "Explain one visible change between two frames." }],
  },
  faq: {
    tr: [
      {
        q: "Nasıl daha özgün bir açıklama yazarım?",
        a: "Ayrıntı alanına çekimdeki gerçek bir kararı ekle. Örneğin ışığı neden yandan verdiğini anlat.",
      },
    ],
    en: [
      {
        q: "How can I personalise a draft?",
        a: "Add a specific choice to the detail field, such as why you lit the subject from one side.",
      },
    ],
  },
  related: ["reels-hook", "bio", "youtube-title"],
  promptCategories: ["social-media"],
  topics: ["social-media", "instagram"],
  cta: "brand",
  applicationCategory: "BusinessApplication",
  published: "2026-12-18",
  updated: "2026-12-18",
  status: "published",
};
