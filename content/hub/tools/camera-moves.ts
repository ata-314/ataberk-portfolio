import type { ToolEntry } from "@/content/hub/types";

export const cameraMoves: ToolEntry = {
  key: "camera-moves",
  slug: { tr: "sinematik-kamera-hareketi-olusturucu", en: "cinematic-camera-movement-generator" },
  category: "video",
  title: { tr: "Sinematik kamera hareketi oluşturucu", en: "Cinematic camera movement generator" },
  seoTitle: { tr: "Sinematik kamera hareketi oluşturucu", en: "Cinematic camera movement generator" },
  description: {
    tr: "Çekimin amacına göre kamera hareketi seç. Hız, lens ve başlangıç kadrajını değiştirerek hareket tarifini oluştur.",
    en: "Pick a camera move by shot objective. Adjust speed, lens and framing to write precise directions for your scene.",
  },
  lead: {
    tr: "Çekimin amacına göre kamera hareketi seç. Hız, lens ve başlangıç kadrajını değiştirerek hareket tarifini oluştur.",
    en: "Pick a camera move by shot objective. Adjust speed, lens and framing to write precise directions for your scene.",
  },
  engine: "rules",
  engineNote: { tr: "Sonuç tarayıcında şablonlarla hazırlanır.", en: "Templates generate the result in your browser." },
  steps: {
    tr: ["Bir hareket seç veya sahneye göre öneri al.", "Konuyu ve hızı gir.", "İlk ve son kadrajı karşılaştır."],
    en: ["Choose a move or ask for a scene suggestion.", "Set the subject and speed.", "Compare the opening and closing frames."],
  },
  useCases: {
    tr: [{ name: "Mekân keşfi", desc: "Dar bir kapıdan geniş avluya geçişi planla." }],
    en: [{ name: "Location reveal", desc: "Plan the transition from a narrow doorway into a courtyard." }],
  },
  faq: {
    tr: [
      {
        q: "Önizleme gerçek çekimi gösterir mi?",
        a: "Şema hareket yönünü anlatır. Son görüntü sahnenin derinliğine ve lense bağlıdır.",
      },
    ],
    en: [
      {
        q: "Is the preview a simulation of my shot?",
        a: "The diagram illustrates direction. Lens choice and scene depth shape the final image.",
      },
    ],
  },
  related: ["video-prompt", "seedance-prompt"],
  promptCategories: ["cinematic"],
  topics: ["camera", "cinematic"],
  cta: "film",
  applicationCategory: "MultimediaApplication",
  published: "2026-12-18",
  updated: "2026-12-18",
  status: "published",
};
