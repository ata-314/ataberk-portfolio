import type { ToolEntry } from "@/content/hub/types";

export const videoCost: ToolEntry = {
  key: "video-cost",
  slug: { tr: "ai-video-maliyet-hesaplayici", en: "ai-video-production-cost-calculator" },
  category: "planning",
  title: { tr: "AI video üretim maliyeti hesaplayıcı", en: "AI video production cost calculator" },
  seoTitle: { tr: "AI Video Maliyet Hesaplayıcı: Üretim ve Kapsam", en: "AI Video Production Cost Calculator: Scope & Takes" },
  description: {
    tr: "Film süresi, plan sayısı ve kendi birim maliyetinle kaç üretim gerektiğini, toplam üretim maliyetini ve yapımın iş yükü dağılımını hesapla. Fiyat listesi değildir.",
    en: "Work out how many generations a film needs, the total generation cost at your own rate and how the production effort splits. Arithmetic, not a price list.",
  },
  lead: {
    tr: "İki şeyi hesaplar: kendi birim maliyetinle üretimin ne tutacağını, ve fikirden teslime yapımın hangi kalemlerden oluştuğunu. Hiçbir fiyat içermez; sayıları sen girersin.",
    en: "It calculates two things: what generation will cost at your own unit rate, and which lines a production is made of from concept to delivery. It contains no prices; you enter the numbers.",
  },
  engine: "rules",
  engineNote: {
    tr: "Bu bir fiyat listesi değil, senin girdiğin sayılarla yapılan aritmetik. Üretim maliyeti, plan sayısı, klip süresi, klip başına üretim oranı ve senin yazdığın birim maliyetin çarpımıdır; araç hiçbir platformun fiyatını bilmez, yalnızca resmî fiyat sayfalarına bağlantı verir. Yapım kapsamı para değil, göreli iş yükü payıdır ve ağırlıkları bu aracın açık varsayımlarıdır. Tarayıcında çalışır.",
    en: "This is not a price list; it is arithmetic on the numbers you enter. Generation cost is the product of shots, clip length, the generations-per-clip ratio and the unit cost you type; the tool knows no platform's prices and only links the official pricing pages. The production scope is a share of relative effort, not money, and its weights are this tool's stated assumptions. It runs in your browser.",
  },
  steps: {
    tr: [
      "Bitmiş film süresini ve plan sayısını (ya da ortalama plan süresini) gir.",
      "Modelinin tek üretimde verdiği klip süresini ve kullanılan klip başına kaç üretim yaptığını ayarla.",
      "Platformunun fiyat sayfasından birim maliyeti bul; üretim ya da saniye başına, kendi para biriminle yaz.",
      "Kapsamı işaretle: fikir durumu, kaynak malzeme, ses, müzik, seslendirme, revizyon, oran ve dil sayısı.",
      "Proje özetini kopyala ya da teklif için iletişim sayfasına gönder.",
    ],
    en: [
      "Enter the finished film length and the number of shots (or the average shot length).",
      "Set the clip length your model returns per generation and how many generations you make per usable clip.",
      "Find the unit cost on your platform's pricing page; enter it per generation or per second, in your own currency.",
      "Mark the scope: concept status, source material, sound, music, voice-over, revisions, ratios and languages.",
      "Copy the project summary or send it through the contact page for a quote.",
    ],
  },
  useCases: {
    tr: [
      { name: "Kredi bütçesi planlamak", desc: "Bir filme başlamadan önce abonelikteki kredinin yetip yetmeyeceğini görmek." },
      { name: "Deneme oranının etkisini görmek", desc: "Kullanılan klip başına 3 yerine 6 üretim yapıldığında toplamın nasıl değiştiğini tabloda okumak." },
      { name: "Teklif istemeden önce kapsamı netleştirmek", desc: "Süre, oran, dil ve revizyon sayısını tek bir özette toplayıp göndermek." },
      { name: "Müşteriye üretimi anlatmak", desc: "Üretim maliyetinin yapımın yalnızca bir parçası olduğunu, kalan emeğin nereye gittiğini göstermek." },
    ],
    en: [
      { name: "Planning a credit budget", desc: "Seeing whether a subscription's credits will cover a film before you start." },
      { name: "Seeing what the take ratio does", desc: "Reading in the table how the total moves when a usable clip takes 6 generations instead of 3." },
      { name: "Fixing the scope before asking for a quote", desc: "Putting length, ratios, languages and revision rounds into one summary and sending it." },
      { name: "Explaining production to a client", desc: "Showing that generation cost is only one part of a production, and where the rest of the work goes." },
    ],
  },
  faq: {
    tr: [
      { q: "Bu araç bir AI videonun fiyatını söyler mi?", a: "Hayır. Kendi girdiğin birim maliyetle üretimin toplamını hesaplar ve yapımın iş yükünü paylara böler. Bir filmin fiyatı kapsama göre verilir; bunun için özeti iletişim sayfasından gönderebilirsin." },
      { q: "Neden her klip için birden fazla üretim gerekiyor?", a: "Yapay zekâ video modelleri aynı prompta her seferinde farklı sonuç verir. Hareket bozulabilir, ayrıntılar kayabilir ya da model istenen kadrajı tutturamayabilir. Kullanılabilir bir klip çoğu zaman birkaç denemeden seçilir; oran modele, plana ve beklentiye göre değişir." },
      { q: "Birim maliyeti nereden bulurum?", a: "Kullandığın platformun kendi fiyat sayfasından. Fiyatlar plana, çözünürlüğe ve süreye göre değişir ve sık güncellenir; bu yüzden araç onları kopyalamaz, yalnızca resmî sayfaların bağlantısını verir." },
      { q: "Üretim maliyeti yapımın tamamı mı?", a: "Hayır. Fikir ve senaryo, storyboard, kaynak malzeme hazırlığı, seçim, kurgu, ses, müzik, renk ve revizyonlar üretimin dışındaki emektir. Kapsam sekmesi bunların birbirine oranını gösterir." },
      { q: "Müzik lisansı neden ayrı bir satır?", a: "Çünkü iş yükünden bağımsız bir haktır. Kütüphane müziğinde bile kullanım alanı, süre ve mecra lisansa göre değişir; reklam kullanımını ayrıca kontrol etmek gerekir." },
    ],
    en: [
      { q: "Does this tool tell me the price of an AI video?", a: "No. It totals generation at the unit cost you enter and splits the production effort into shares. A film is priced by its scope; you can send the summary through the contact page for that." },
      { q: "Why does each clip take several generations?", a: "AI video models return a different result for the same prompt each time. Motion can break, details can drift, or the model may miss the framing you asked for. A usable clip is usually chosen from several attempts; the ratio depends on the model, the shot and the standard you hold." },
      { q: "Where do I find the unit cost?", a: "On your platform's own pricing page. Prices vary by plan, resolution and length and change often, so the tool does not copy them; it only links the official pages." },
      { q: "Is generation cost the whole production?", a: "No. Concept and script, storyboard, source material, selection, edit, sound, music, colour and revisions are work outside generation. The scope tab shows how they relate to each other." },
      { q: "Why is music licensing a separate line?", a: "Because it is a right, not a workload. Even with library music the permitted use, term and channels depend on the licence; advertising use has to be checked separately." },
    ],
  },
  related: ["model-compare", "video-prompt", "aspect-ratio", "website-cost"],
  promptCategories: ["ai-video", "cinematic", "real-estate"],
  topics: ["ai-video", "cost", "marketing", "cinematic"],
  cta: "film",
  featured: 12,
  applicationCategory: "BusinessApplication",
  published: "2026-12-18",
  updated: "2026-12-18",
  status: "published",
};
