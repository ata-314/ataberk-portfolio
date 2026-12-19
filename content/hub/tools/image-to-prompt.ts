import type { ToolEntry } from "@/content/hub/types";

export const imageToPrompt: ToolEntry = {
  key: "image-to-prompt",
  slug: { tr: "gorselden-prompt", en: "image-to-prompt" },
  category: "image",
  title: { tr: "Görselden prompt oluşturucu", en: "Image to prompt generator" },
  seoTitle: { tr: "Görselden Prompt Oluşturucu: Palet, Işık, Kadraj", en: "Image to Prompt Generator: Palette, Light, Framing" },
  description: {
    tr: "Bir görsel yükle: paleti, ışığı, kontrastı, oranı ve kadraj ağırlığını tarayıcında ölçsün, senin yazdığın konuyla birleştirip düzenli bir prompt kursun.",
    en: "Upload an image: it measures palette, light, contrast, ratio and visual weight in your browser and builds a structured prompt around the subject you type.",
  },
  lead: {
    tr: "Bir görselin ölçülebilir özelliklerini çıkarır: renk paleti, parlaklık, kontrast, renk sıcaklığı, oran ve kadrajın ağırlık merkezi. Resimde ne olduğunu sen yazarsın, araç geri kalanını prompta çevirir.",
    en: "It extracts what can be measured in an image: colour palette, brightness, contrast, colour temperature, ratio and where the frame's weight sits. You say what the picture shows, and the tool turns the rest into a prompt.",
  },
  engine: "ai-optional",
  engineNote: {
    tr: "Varsayılan mod tamamen tarayıcında çalışır: görsel bir canvas üzerinde ölçülür ve cihazından çıkmaz. Kurallar yalnızca pikselleri ölçer, resmin içeriğini göremez; konu, mekân ve stil senin yazdıklarından gelir. Sunucuda model açıksa ayrı bir “Yapay zekâ ile tarif et” düğmesi çıkar: yalnızca onay verirsen görselin küçültülmüş kopyası tarif edilmek üzere Anthropic'e gönderilir ve bu sitede saklanmaz.",
    en: "The default mode runs entirely in your browser: the image is measured on a canvas and does not leave your device. The rules measure pixels only and cannot see what the picture contains; subject, setting and style come from what you type. When a model is enabled on the server a separate “Describe with AI” button appears: only if you confirm, a downscaled copy of the image is sent to Anthropic to be described, and it is not stored by this site.",
  },
  steps: {
    tr: [
      "Görseli sürükle, yapıştır ya da dosyadan seç (JPEG, PNG, WebP).",
      "Konuyu yaz: resimde ne var? İstersen mekânı ve stili de ekle.",
      "Prompt sekmesinde ölçülen ışık, palet ve kadrajla kurulan metni oku.",
      "Palet, Ölçümler ve JSON sekmelerinden ihtiyacın olanı kopyala ya da indir.",
      "Model açıksa ve istersen, uyarıyı onaylayıp görseli yapay zekâya tarif ettir.",
    ],
    en: [
      "Drop, paste or choose an image (JPEG, PNG, WebP).",
      "Type the subject: what is in the picture? Add the setting and style if you like.",
      "Read the prompt built from the measured light, palette and framing.",
      "Copy or download what you need from the Palette, Measurements and JSON tabs.",
      "If a model is enabled and you want it, confirm the notice and let AI describe the image.",
    ],
  },
  useCases: {
    tr: [
      { name: "Referans görseli tarif etmek", desc: "Beğendiğin bir karenin ışığını ve paletini kendi konunla yeniden üretmek için prompta dökmek." },
      { name: "Marka paletini çıkarmak", desc: "Bir kampanya görselinin baskın renklerini hex kodlarıyla alıp diğer üretimlerde sabit tutmak." },
      { name: "Seri üretimde tutarlılık", desc: "Aynı ışık, ton ve oran satırlarını her yeni promptun altına ekleyerek görsel bütünlüğü korumak." },
      { name: "Videodan önce başlangıç karesi", desc: "Görselden videoya geçmeden önce karenin oranını, tonunu ve ağırlık merkezini not etmek." },
    ],
    en: [
      { name: "Describing a reference image", desc: "Putting the light and palette of a frame you like into a prompt, around your own subject." },
      { name: "Pulling a brand palette", desc: "Taking the dominant colours of a campaign image with their hex codes and keeping them fixed elsewhere." },
      { name: "Consistency across a series", desc: "Adding the same light, tone and ratio lines under every new prompt to keep a set coherent." },
      { name: "A start frame before video", desc: "Noting a frame's ratio, key and visual weight before taking it into image-to-video." },
    ],
  },
  faq: {
    tr: [
      { q: "Görselim bir yere yükleniyor mu?", a: "Yerel analizde hayır: görsel tarayıcında bir canvas üzerinde ölçülür ve cihazından çıkmaz. Yalnızca “Yapay zekâ ile tarif et” seçeneğini onaylarsan küçültülmüş bir kopyası Anthropic'e gönderilir; bu site onu saklamaz." },
      { q: "Araç resimde ne olduğunu anlıyor mu?", a: "Kural tabanlı mod anlamaz. Pikselleri ölçer: renk, parlaklık, kontrast, keskinliğin dağılımı. Konuyu sen yazarsın. İçeriği okuyan tek mod, açık olduğunda çıkan yapay zekâ seçeneğidir." },
      { q: "Palet nasıl çıkarılıyor?", a: "Görsel küçültülür ve pikselleri medyan kesim yöntemiyle altı gruba ayrılır; her grubun ortalama rengi hex koduyla ve kapladığı payla gösterilir." },
      { q: "Alan derinliği tahmini ne kadar güvenilir?", a: "Bir tahmindir. Keskinliğin kadraja nasıl dağıldığına bakar: ayrıntı küçük bir bölgede toplanmışsa sığ derinlik der. Düz bir fon önündeki net bir nesne de aynı sonucu verir, bu yüzden sonucu kendi gözünle doğrula." },
      { q: "Çıkan promptu hangi modelde kullanabilirim?", a: "Prompt düz İngilizce satırlardan oluşur ve belirli bir modele bağlı değildir. Kullandığın görsel ya da video modelinin kendi söz dizimine göre kısaltıp düzenleyebilirsin." },
    ],
    en: [
      { q: "Is my image uploaded anywhere?", a: "Not in local analysis: the image is measured on a canvas in your browser and does not leave your device. Only if you confirm “Describe with AI” is a downscaled copy sent to Anthropic; this site does not store it." },
      { q: "Does the tool understand what is in the picture?", a: "The rule-based mode does not. It measures pixels: colour, brightness, contrast, how sharpness is spread. You write the subject. The only mode that reads content is the AI option, when it is enabled." },
      { q: "How is the palette extracted?", a: "The image is downscaled and its pixels are split into six groups by median cut; each group's average colour is shown with its hex code and the share it covers." },
      { q: "How reliable is the depth of field estimate?", a: "It is an estimate. It looks at how sharpness is spread over the frame: when detail sits in a small area it reads shallow. A sharp object on a plain background gives the same reading, so check it with your own eyes." },
      { q: "Which model can I use the prompt with?", a: "The prompt is plain English lines and is not tied to one model. Shorten and reorder it to suit the syntax of the image or video model you use." },
    ],
  },
  related: ["image-prompt", "palette", "aspect-ratio", "video-prompt"],
  promptCategories: ["ai-image", "photography", "cinematic"],
  topics: ["ai-image", "prompting", "color", "photography"],
  cta: "film",
  featured: 11,
  applicationCategory: "MultimediaApplication",
  published: "2026-12-18",
  updated: "2026-12-18",
  status: "published",
};
