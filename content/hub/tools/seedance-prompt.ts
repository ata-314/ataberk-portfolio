import type { ToolEntry } from "@/content/hub/types";

export const seedancePrompt: ToolEntry = {
  key: "seedance-prompt",
  slug: { tr: "seedance-prompt-olusturucu", en: "seedance-prompt-generator" },
  category: "video",
  title: { tr: "Seedance prompt oluşturucu", en: "Seedance prompt generator" },
  seoTitle: { tr: "Seedance prompt oluşturucu", en: "Seedance prompt generator" },
  description: {
    tr: "Seedance için başlangıç karesini, hareketi ve ses tasarımını tek çekim planında birleştir. Sahneleri sırala ve promptu indir.",
    en: "Build a Seedance shot list with first-frame direction, camera cues and sound notes. Check the timing and download your prompt.",
  },
  lead: {
    tr: "Seedance için başlangıç karesini, hareketi ve ses tasarımını tek çekim planında birleştir. Sahneleri sırala ve promptu indir.",
    en: "Build a Seedance shot list with first-frame direction, camera cues and sound notes. Check the timing and download your prompt.",
  },
  engine: "ai-optional",
  engineNote: {
    tr: "Metin tarayıcıda kurallarla hazırlanır. İsteğe bağlı yapay zekâ düzenlemesi yalnızca seçildiğinde çalışır.",
    en: "Rules compose the prompt in your browser. Optional AI editing runs only on request.",
  },
  steps: {
    tr: [
      "İlk karede görünenleri yaz.",
      "Kamera yönünü seç ve tutarlı kalacak ayrıntıları belirt.",
      "Çok sahneli modda süre dağılımını gözden geçir.",
    ],
    en: [
      "Describe the opening frame.",
      "Choose a camera move and identify details to preserve.",
      "Check the time split in multi-scene mode.",
    ],
  },
  useCases: {
    tr: [{ name: "Ürün tanıtımı", desc: "İlk planda şişeyi göster, ikinci planda etikete yaklaş." }],
    en: [{ name: "Product reveal", desc: "Start on the whole bottle and move to the label in shot two." }],
  },
  faq: {
    tr: [
      {
        q: "Referans görseli buraya yüklemeli miyim?",
        a: "Buraya görselin hangi ayrıntılarının korunacağını yaz. Görseli üretim aşamasında ekle.",
      },
    ],
    en: [
      {
        q: "Where do I attach my reference image?",
        a: "Describe the details to preserve here. Attach the file when you generate the clip.",
      },
    ],
  },
  related: ["video-prompt", "camera-moves", "video-cost"],
  promptCategories: ["ai-video"],
  topics: ["ai-video", "cinematic"],
  cta: "film",
  applicationCategory: "MultimediaApplication",
  published: "2026-12-18",
  updated: "2026-12-18",
  status: "published",
};
