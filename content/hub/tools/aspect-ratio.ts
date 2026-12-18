import type { ToolEntry } from "@/content/hub/types";

export const aspectRatio: ToolEntry = {
  key: "aspect-ratio",
  slug: { tr: "en-boy-orani-cozunurluk-hesaplayici", en: "aspect-ratio-resolution-calculator" },
  category: "planning",
  title: { tr: "En-boy oranı ve çözünürlük hesaplayıcı", en: "Aspect ratio and resolution calculator" },
  seoTitle: { tr: "En-Boy Oranı ve Çözünürlük Hesaplayıcı (9:16, 16:9, 4:5)", en: "Aspect Ratio & Resolution Calculator (9:16, 16:9, 4:5)" },
  description: {
    tr: "Genişlik ya da yüksekliği gir, 9:16, 16:9, 4:5, 1:1 veya 21:9 için eksik kenarı, megapikseli ve kodeklere uygun yuvarlanmış çözünürlüğü anında gör.",
    en: "Enter a width or a height and get the missing side for 9:16, 16:9, 4:5, 1:1 or 21:9, with megapixels and a codec-friendly rounded resolution.",
  },
  lead: {
    tr: "Bir kenarı ve oranı ver, diğer kenarı hesaplasın; ya da elindeki çözünürlüğün hangi orana denk geldiğini söylesin. Video, görsel ve AI üretimi için.",
    en: "Give one side and a ratio and it works out the other, or tells you which ratio a resolution you already have comes to. For video, images and AI generation.",
  },
  engine: "rules",
  engineNote: {
    tr: "Bu araç yalnızca aritmetik yapar: oranı sadeleştirir, eksik kenarı hesaplar ve sonucu seçtiğin katlara yuvarlar. Tarayıcında çalışır, hiçbir veri gönderilmez.",
    en: "This tool only does arithmetic: it reduces the ratio, works out the missing side and rounds the result to the multiple you choose. It runs in your browser and sends nothing.",
  },
  steps: {
    tr: [
      "Hazır bir oran seç ya da kendi oranını yaz (örneğin 2.39:1).",
      "Bildiğin kenarı gir: genişlik ya da yükseklik.",
      "Kodeğin ya da modelin istediği kata göre yuvarlamayı seç (2, 8 veya 16).",
      "Sonucu kopyala; alttaki tabloda aynı oranın yaygın çözünürlüklerini gör.",
    ],
    en: [
      "Pick a preset ratio or type your own (2.39:1, for example).",
      "Enter the side you know: width or height.",
      "Choose the rounding your codec or model asks for (2, 8 or 16).",
      "Copy the result; the table below lists common resolutions of the same ratio.",
    ],
  },
  useCases: {
    tr: [
      { name: "Reels, Shorts ve TikTok", desc: "Dikey 9:16 kurgu için sekans ve dışa aktarma çözünürlüğünü belirlemek." },
      { name: "AI video ve görsel üretimi", desc: "Modelin kabul ettiği orana ve piksel katına uyan bir başlangıç karesi hazırlamak." },
      { name: "Yeniden kadrajlama", desc: "16:9 çekilmiş bir filmi 4:5 ya da 9:16'ya çevirirken ne kadar alan kaybedileceğini görmek." },
      { name: "Web ve arayüz", desc: "Kapak görseli, video alanı ve kart oranlarını tasarımdan önce sabitlemek." },
    ],
    en: [
      { name: "Reels, Shorts and TikTok", desc: "Setting the sequence and export resolution for a vertical 9:16 edit." },
      { name: "AI video and image generation", desc: "Preparing a start frame that matches the ratio and pixel multiple a model accepts." },
      { name: "Reframing", desc: "Seeing how much of a 16:9 film is lost when it is recut to 4:5 or 9:16." },
      { name: "Web and interface work", desc: "Fixing cover, video and card ratios before the design starts." },
    ],
  },
  faq: {
    tr: [
      { q: "En-boy oranı nedir?", a: "Bir görüntünün genişliğinin yüksekliğine oranıdır. 1920×1080 piksel 16:9'dur; aynı oran 1280×720 ve 3840×2160 için de geçerlidir. Oran biçimi, çözünürlük ise piksel sayısını söyler." },
      { q: "9:16 için hangi çözünürlüğü kullanmalıyım?", a: "En yaygın dikey çözünürlük 1080×1920'dir. Aynı oranın daha küçük hali 720×1280, daha büyüğü 2160×3840'tır." },
      { q: "Neden 2, 8 ya da 16'nın katına yuvarlanıyor?", a: "Çoğu video kodeği çift sayılı kenar ister; bazı kodlayıcılar ve üretken modeller 8 ya da 16'nın katlarıyla çalışır. Yuvarlama oranı çok az değiştirir; araç gerçek oranı ayrıca gösterir." },
      { q: "4:5 ile 9:16 arasındaki fark ne?", a: "İkisi de dikeydir. 4:5 (1080×1350) daha geniştir; 9:16 (1080×1920) ekranın tamamını kaplayan uzun biçimdir." },
    ],
    en: [
      { q: "What is an aspect ratio?", a: "It is the relation of an image's width to its height. 1920×1080 pixels is 16:9, and so are 1280×720 and 3840×2160. The ratio describes the shape; the resolution says how many pixels fill it." },
      { q: "Which resolution should I use for 9:16?", a: "The most common vertical resolution is 1080×1920. The same ratio is 720×1280 one step down and 2160×3840 one step up." },
      { q: "Why round to a multiple of 2, 8 or 16?", a: "Most video codecs need even dimensions, and some encoders and generative models work in multiples of 8 or 16. Rounding shifts the ratio very slightly; the tool shows the true ratio next to it." },
      { q: "What is the difference between 4:5 and 9:16?", a: "Both are vertical. 4:5 (1080×1350) is wider; 9:16 (1080×1920) is the tall format that fills a phone screen." },
    ],
  },
  related: ["video-prompt", "camera-moves", "video-cost"],
  promptCategories: ["ai-video", "social-media"],
  topics: ["ai-video", "ai-image", "social-media", "motion", "photography"],
  cta: "film",
  featured: 6,
  embeddable: true,
  applicationCategory: "MultimediaApplication",
  published: "2026-12-18",
  updated: "2026-12-18",
  status: "published",
};
