import type { ToolEntry } from "@/content/hub/types";

export const websiteCost: ToolEntry = {
  key: "website-cost",
  slug: { tr: "web-sitesi-maliyet-hesaplayici", en: "website-cost-calculator" },
  category: "planning",
  title: { tr: "Web sitesi maliyet hesaplayıcı", en: "Website cost calculator" },
  seoTitle: { tr: "Web Sitesi Maliyet Hesaplayıcı: Kapsam ve Brief", en: "Website Cost Calculator: Scope, Drivers and Brief" },
  description: {
    tr: "Site türünü, şablon sayısını, dilleri ve özellikleri seç: kapsam düzeyini, aşamalara göre iş yükünü, maliyeti en çok etkileyen üç kalemi ve gönderilecek briefi al.",
    en: "Choose the site type, templates, languages and features: get a scope tier, effort by phase, the three biggest cost drivers and a brief you can send.",
  },
  lead: {
    tr: "Bir web sitesinin maliyetini neyin belirlediğini kendi projen üzerinden gösterir: kapsam düzeyi, aşamalara göre iş yükü ve en çok ağırlık yapan üç seçim. Fiyat vermez; teklif istemeden önce kapsamı netleştirir.",
    en: "It shows what sets the cost of a website, on your own project: a scope tier, effort by phase and the three choices that weigh most. It gives no price; it makes the scope clear before you ask for a quote.",
  },
  engine: "rules",
  engineNote: {
    tr: "Bu bir fiyat hesabı değildir. Seçimlerin, açıkça yazılmış ağırlıklarla göreli iş yükü puanına çevrilir; kapsam düzeyi ve aşama payları bu puandan çıkar. Ağırlıklar bu aracın varsayımlarıdır, ölçüm ya da piyasa verisi değildir. Gerçek teklif içeriğe ve ayrıntıya bakılarak verilir. Tarayıcında çalışır, hiçbir veri gönderilmez.",
    en: "This is not a price calculation. Your choices are turned into relative effort points with weights that are written out; the tier and the phase shares come from those points. The weights are this tool's assumptions, not measurements or market data. A real quote is given after looking at the content and the detail. It runs in your browser and sends nothing.",
  },
  steps: {
    tr: [
      "Site türünü seç ve birbirinden farklı sayfa şablonu sayısını gir.",
      "Dil sayısını ve içeriğin ne kadar hazır olduğunu belirt.",
      "Tasarım düzeyini, animasyon derinliğini, içerik yönetimi ve entegrasyon ihtiyacını işaretle.",
      "Kapsam düzeyini, aşama paylarını ve en çok ağırlık yapan üç kalemi oku; azaltma önerilerine bak.",
      "Briefi kopyala, amacını ve yayın tarihini ekle, teklif için gönder.",
    ],
    en: [
      "Choose the site type and enter the number of differently designed page templates.",
      "Set the number of languages and how ready the content is.",
      "Mark the design level, animation depth, content management and integrations you need.",
      "Read the tier, the phase shares and the three biggest drivers; look at what would reduce them.",
      "Copy the brief, add your purpose and launch date, and send it for a quote.",
    ],
  },
  useCases: {
    tr: [
      { name: "Teklif istemeden önce", desc: "Kapsamı tek bir briefte toplayıp farklı tekliflerin aynı işi fiyatladığından emin olmak." },
      { name: "Bütçeyi kapsama uydurmak", desc: "Hangi seçimin işi en çok büyüttüğünü görüp ilk sürümü ona göre sadeleştirmek." },
      { name: "Teklifleri karşılaştırmak", desc: "Alan adı, barındırma, lisans ve bakım gibi yinelenen giderlerin teklife dahil olup olmadığını kontrol etmek." },
      { name: "Ekip içinde karar vermek", desc: "Şablon tabanlı ile özel tasarım, tek dil ile çok dil arasındaki farkı aynı ölçekte görmek." },
    ],
    en: [
      { name: "Before asking for a quote", desc: "Putting the scope in one brief so that different quotes price the same job." },
      { name: "Fitting the scope to a budget", desc: "Seeing which choice grows the work most and trimming the first version around it." },
      { name: "Comparing quotes", desc: "Checking whether recurring costs such as domain, hosting, licences and maintenance are included." },
      { name: "Deciding inside a team", desc: "Seeing template-based against custom design, or one language against several, on the same scale." },
    ],
  },
  faq: {
    tr: [
      { q: "Bu hesaplayıcı fiyat veriyor mu?", a: "Hayır. Kapsam düzeyi (S, M, L, XL) ve iş yükü payları verir. “Bir web sitesi” tek bir şey olmadığı için fiyat, içerik ve ayrıntı görülmeden doğru verilemez; briefi gönderirsen teklif ona göre hazırlanır." },
      { q: "Web sitesi maliyetini en çok ne belirler?", a: "Birbirinden farklı sayfa şablonu sayısı, tasarımın şablon mu özel mi olduğu, hareket ve 3D düzeyi, arama, filtre, form ve ödeme gibi özellikler, dil sayısı, içeriği kimin hazırlayacağı ve takvim." },
      { q: "Şablon sayısı ile sayfa sayısı aynı şey mi?", a: "Hayır. Aynı düzeni kullanan yüz blog yazısı tek şablondur. İşi büyüten, ayrı ayrı tasarlanıp kodlanan sayfa türleridir: ana sayfa, hizmet detayı, proje detayı gibi." },
      { q: "Yayından sonra hangi giderler olur?", a: "Alan adı ve barındırma gibi yinelenen giderler, kullanılan içerik yönetimi ya da eklentilerin lisansları ve bakım. Ödeme ya da rezervasyon varsa sağlayıcının kendi kesintisi de eklenir. Tutarlar sağlayıcıya göre değişir." },
      { q: "Kapsamı nasıl küçültebilirim?", a: "Sonuçtaki ilk üç kalem bunu gösterir. Çoğu projede en etkili adımlar içeriği önceden hazırlamak, benzer sayfaları ortak şablonda toplamak ve ikinci dili ya da ağır entegrasyonları sonraki aşamaya bırakmaktır." },
    ],
    en: [
      { q: "Does this calculator give a price?", a: "No. It gives a scope tier (S, M, L, XL) and effort shares. Because “a website” is not one thing, a price cannot be right without seeing the content and the detail; send the brief and the quote is prepared from it." },
      { q: "What drives the cost of a website most?", a: "The number of differently designed page templates, a template or a custom design, the level of motion and 3D, features such as search, filters, forms and payments, the number of languages, who prepares the content, and the timeline." },
      { q: "Is the number of templates the same as the number of pages?", a: "No. A hundred articles on one layout are one template. What grows the work is each page type designed and coded on its own: home, service detail, project detail." },
      { q: "What costs come after launch?", a: "Recurring costs such as domain and hosting, licences for the content management system or plugins in use, and maintenance. With payments or booking the provider's own fees are added. Amounts depend on the provider." },
      { q: "How can I reduce the scope?", a: "The top three lines in the result show it. On most projects the strongest moves are preparing the content up front, gathering similar pages into a shared template, and leaving the second language or heavy integrations for a later stage." },
    ],
  },
  related: ["seo-meta", "palette", "video-cost", "aspect-ratio"],
  promptCategories: ["web-design", "ui-ux"],
  topics: ["web-design", "web-dev", "cost", "seo"],
  cta: "web",
  featured: 13,
  applicationCategory: "BusinessApplication",
  published: "2026-12-18",
  updated: "2026-12-18",
  status: "published",
};
