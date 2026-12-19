import type { ToolEntry } from "@/content/hub/types";

export const videoPrompt: ToolEntry = {
  key: "video-prompt",
  slug: { tr: "ai-video-prompt-olusturucu", en: "ai-video-prompt-generator" },
  featured: 1,
  category: "video",
  title: { tr: "AI video prompt oluşturucu", en: "AI video prompt generator" },
  seoTitle: { tr: "AI video prompt oluşturucu", en: "AI video prompt generator" },
  description: {
    tr: "Sahneyi, kamera hareketini ve ışığı tarif et. Türkçe veya İngilizce video promptunu metin ya da JSON olarak indir.",
    en: "Plan a shot with camera moves, lighting and continuity cues. Export a Turkish or English video prompt as text or JSON.",
  },
  lead: {
    tr: "Sahneyi, kamera hareketini ve ışığı tarif et. Türkçe veya İngilizce video promptunu metin ya da JSON olarak indir.",
    en: "Plan a shot with camera moves, lighting and continuity cues. Export a Turkish or English video prompt as text or JSON.",
  },
  engine: "ai-optional",
  engineNote: {
    tr: "Metin tarayıcıda kurallarla hazırlanır. İsteğe bağlı yapay zekâ düzenlemesi yalnızca seçildiğinde çalışır.",
    en: "Rules compose the prompt in your browser. Optional AI editing runs only on request.",
  },
  steps: {
    tr: [
      "Bir model veya hazır sahne seç.",
      "Konuyu ve hareketi yaz, ardından kamera yolunu belirle.",
      "Model uyarılarını kontrol edip metni kopyala.",
    ],
    en: ["Choose a model or a preset.", "Describe the action and set a camera path.", "Review model notes before copying the prompt."],
  },
  useCases: {
    tr: [{ name: "Mimari film", desc: "Cepheyi sabit tutup kamerayı girişe yaklaştır." }],
    en: [{ name: "Architecture film", desc: "Keep the facade consistent as the camera approaches the entrance." }],
  },
  faq: {
    tr: [
      { q: "Bu araç video üretir mi?", a: "Hayır. Metni alıp video modelinde kullanabilirsin. Süre ve çözünürlüğü orada da ayarla." },
    ],
    en: [
      {
        q: "Does this render a video?",
        a: "It writes a prompt. Paste it into a video model and set the duration and resolution there.",
      },
    ],
  },
  related: ["seedance-prompt", "camera-moves", "model-compare"],
  promptCategories: ["ai-video"],
  topics: ["ai-video", "prompting", "camera"],
  cta: "film",
  applicationCategory: "MultimediaApplication",
  published: "2026-12-18",
  updated: "2026-12-18",
  status: "published",
};
