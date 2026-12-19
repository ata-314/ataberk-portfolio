import type { ToolEntry } from "@/content/hub/types";

export const modelCompare: ToolEntry = {
  key: "model-compare",
  slug: { tr: "ai-model-karsilastirma", en: "ai-model-comparison" },
  category: "video",
  title: { tr: "AI video modeli karşılaştırma aracı", en: "AI video model comparison tool" },
  seoTitle: { tr: "AI Video Modeli Karşılaştırma: Süre, Oran, Ses", en: "AI Video Model Comparison: Length, Ratio, Audio" },
  description: {
    tr: "AI video modellerini yan yana karşılaştır: klip süresi, en-boy oranı, çözünürlük, bitiş karesi, yerleşik ses ve kamera kontrolü. Her bilgi resmî kaynağıyla.",
    en: "Compare AI video models side by side: clip length, aspect ratios, resolution, end frame, native audio and camera control. Every fact with its official source.",
  },
  lead: {
    tr: "İki ile dört modeli seç, belgelenmiş özelliklerini tek tabloda gör. Planının ihtiyaçlarını işaretlersen, verisi bunları karşılayan modelleri gerekçesiyle listeler.",
    en: "Pick two to four models and see their documented capabilities in one table. Mark what your shot needs and it lists the models whose data satisfies it, with the reason.",
  },
  engine: "rules",
  engineNote: {
    tr: "Bu araç yalnızca üreticilerin kendi sayfalarında belgelediği özellikleri gösterir; her modelin kaynakları ve kontrol tarihi tablonun altında yazar. Üreticinin belirtmediği bir bilgi “belirtilmemiş” olarak görünür ve destek sayılmaz. Görüntü kalitesini sıralamaz, hangi modelin daha iyi olduğunu söylemez. Filtreleme ve eşleştirme tarayıcında, kurallarla yapılır.",
    en: "This tool states only the capabilities makers document on their own pages; each model's sources and the date they were checked are listed under the table. Anything a maker does not state is shown as “not stated” and does not count as support. It does not rank picture quality or say which model is better. Filtering and matching run in your browser, by rules.",
  },
  steps: {
    tr: [
      "İstersen önce filtreleri aç: yerleşik ses, bitiş karesi, 9:16, 1080p ve üstü ya da en az klip süresi.",
      "Karşılaştırmak istediğin iki ile dört modeli seç.",
      "Tabloda işaretli satırlara bak: modellerin ayrıldığı yerler bunlar.",
      "“Planıma hangisi uyar?” bölümünde ihtiyaçlarını seç ve gerekçeli listeyi oku.",
      "Tabloyu Markdown olarak kopyala ya da bağlantıyı paylaş.",
    ],
    en: [
      "Start with the filters if you like: native audio, end frame, 9:16, 1080p or higher, or a minimum clip length.",
      "Choose the two to four models you want to compare.",
      "Look at the marked rows in the table: that is where the models differ.",
      "Under “Which fits my shot?” choose your needs and read the list with its reasons.",
      "Copy the table as Markdown or share the link.",
    ],
  },
  useCases: {
    tr: [
      { name: "Plana göre model seçmek", desc: "Bitiş karesi ya da referans görsel gerektiren bir plan için bunu belgeleyen modelleri bulmak." },
      { name: "Dikey içerik planlamak", desc: "9:16 ve 1080p üretimi açıkça belirtilen modelleri tek bakışta ayırmak." },
      { name: "Sesli üretim", desc: "Görüntüyle birlikte ses üreten modelleri, ayrı ses tasarımı gerektirenlerden ayırmak." },
      { name: "Ekip ve müşteri notu", desc: "Karşılaştırma tablosunu kaynaklarıyla birlikte Markdown olarak bir dokümana yapıştırmak." },
    ],
    en: [
      { name: "Choosing a model for a shot", desc: "Finding the models that document an end frame or reference images when a shot needs them." },
      { name: "Planning vertical content", desc: "Separating at a glance the models that clearly state 9:16 and 1080p output." },
      { name: "Generation with sound", desc: "Telling models that generate audio with the picture from those that need separate sound design." },
      { name: "A note for a team or client", desc: "Pasting the comparison table, with its sources, into a document as Markdown." },
    ],
  },
  faq: {
    tr: [
      { q: "Hangi AI video modeli en iyisi?", a: "Bu araç bunu söylemez, çünkü tek bir cevabı yok. Yalnızca belgelenmiş özellikleri karşılaştırır: süre, oran, çözünürlük, giriş türleri. Görüntü kalitesi plana, konuya ve prompta göre değişir; onu kendi testinle görmen gerekir." },
      { q: "“Belirtilmemiş” ne anlama geliyor?", a: "Üreticinin resmî sayfalarında o bilgi yok demektir. Özelliğin olmadığını göstermez; yalnızca doğrulanamadığını söyler. Filtrelerde ve eşleştirmede belirtilmemiş bir özellik destek olarak sayılmaz." },
      { q: "Bilgiler nereden geliyor ve ne kadar güncel?", a: "Her modelin bilgisi üreticisinin kendi dokümanlarından okunur. Kaynak bağlantıları ve kontrol tarihi tablonun altında yazar. Modeller sık güncellenir; karar vermeden önce kaynağa bakmak iyi olur." },
      { q: "Fiyatları neden göstermiyorsun?", a: "Fiyatlar plana ve döneme göre sık değişir, kopyalanan bir rakam kısa sürede yanlış olur. Üretim maliyetini kendi birim fiyatınla hesaplamak için AI video maliyet hesaplayıcıyı kullanabilirsin." },
      { q: "Bitiş karesi ve referans görsel arasındaki fark ne?", a: "Bitiş karesi, klibin son görüntüsünü sabitler; model başlangıç ve bitiş arasındaki hareketi üretir. Referans görseller ise bir karakterin, nesnenin ya da stilin kareler boyunca tutarlı kalması için verilir." },
    ],
    en: [
      { q: "Which AI video model is the best?", a: "This tool does not say, because there is no single answer. It compares documented capabilities only: length, ratios, resolution, input types. Picture quality depends on the shot, the subject and the prompt; you have to see that in your own tests." },
      { q: "What does “not stated” mean?", a: "That the maker's official pages do not give that fact. It does not show the feature is missing; it only says it could not be confirmed. In the filters and the matching, a feature that is not stated does not count as support." },
      { q: "Where do the facts come from and how current are they?", a: "Each model's facts are read from its maker's own documentation. The source links and the date checked are listed under the table. Models are updated often; it is worth opening the source before you decide." },
      { q: "Why are prices not shown?", a: "Prices change with the plan and over time, and a copied figure is soon wrong. To work out generation cost at your own unit rate, use the AI video production cost calculator." },
      { q: "What is the difference between an end frame and reference images?", a: "An end frame fixes the clip's last image; the model generates the motion between start and end. Reference images are given so that a character, object or style stays consistent across frames." },
    ],
  },
  related: ["video-prompt", "seedance-prompt", "camera-moves", "video-cost", "aspect-ratio"],
  promptCategories: ["ai-video", "cinematic", "camera-moves"],
  topics: ["ai-video", "prompting", "camera", "cinematic"],
  cta: "film",
  featured: 14,
  embeddable: true,
  applicationCategory: "MultimediaApplication",
  published: "2026-12-18",
  updated: "2026-12-18",
  status: "published",
};
