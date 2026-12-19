import type { Guide } from "@/content/guides";

// Expert line (craft and method pieces for practitioners), part A.
// Third-party facts were read on the makers' own pages on 2026-12-18; the
// pages are listed in each article's `sources`. The owner's work is cited only
// as content/work.ts, content/films.ts and content/services.ts describe it.

type Source = { label: string; url: string };

const DATE = "2026-12-19";

const src = {
  vitals: { label: "web.dev: Web Vitals", url: "https://web.dev/articles/vitals" },
  wcag: { label: "W3C WAI: How to Meet WCAG 2.2 (quick reference)", url: "https://www.w3.org/WAI/WCAG22/quickref/" },
  easyChecks: { label: "W3C WAI: Easy Checks, a first review of web accessibility", url: "https://www.w3.org/WAI/test-evaluate/easy-checks/" },
  reducedMotion: { label: "web.dev: prefers-reduced-motion", url: "https://web.dev/articles/prefers-reduced-motion" },
  lighthouse: { label: "Chrome for Developers: Lighthouse overview", url: "https://developer.chrome.com/docs/lighthouse/overview" },
  tokens: { label: "Design Tokens Community Group", url: "https://www.designtokens.org/" },
  figmaVariables: { label: "Figma Help: Guide to variables in Figma", url: "https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma" },
  figmaMcp: { label: "Figma Help: Guide to the Figma MCP server", url: "https://help.figma.com/hc/en-us/articles/32132100833559-Guide-to-the-Dev-Mode-MCP-Server" },
  figmaMake: { label: "Figma Make", url: "https://www.figma.com/make/" },
  claudeCode: { label: "Claude Code docs: Overview", url: "https://code.claude.com/docs/en/overview" },
  claudeCodePractices: { label: "Claude Code docs: Best practices", url: "https://code.claude.com/docs/en/best-practices" },
  claude: { label: "Claude: product overview", url: "https://claude.com/product/overview" },
  euAiAct: { label: "European Commission: AI Act", url: "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai" },
  youtubeDisclosure: { label: "YouTube Help: Disclosing use of altered or synthetic content", url: "https://support.google.com/youtube/answer/14328491" },
  youtubeShorts: { label: "YouTube Help: Get started creating YouTube Shorts", url: "https://support.google.com/youtube/answer/10059070" },
  metaLabels: { label: "Meta: Our approach to labeling AI-generated content and manipulated media", url: "https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/" },
  copyrightAi: { label: "U.S. Copyright Office: Copyright and Artificial Intelligence", url: "https://www.copyright.gov/ai/" },
  copyrightPart2: { label: "U.S. Copyright Office: Part 2 of the AI report, on copyrightability", url: "https://www.copyright.gov/newsnet/2025/1060.html" },
  c2pa: { label: "C2PA: Content Credentials", url: "https://c2pa.org/" },
  firefly: { label: "Adobe Firefly", url: "https://www.adobe.com/products/firefly.html" },
  chatgptImages: { label: "OpenAI Help: Images in ChatGPT", url: "https://help.openai.com/en/articles/11084440-images-in-chatgpt" },
  geminiImages: { label: "Google AI Studio docs: Image generation", url: "https://aistudio.google.com/docs/image-generation" },
  midjourneySref: { label: "Midjourney docs: Style Reference", url: "https://docs.midjourney.com/hc/en-us/articles/32180011136653-Style-Reference" },
  midjourneyMoodboards: { label: "Midjourney docs: Moodboards", url: "https://docs.midjourney.com/hc/en-us/articles/39193335040013-Moodboards" },
  runway: { label: "Runway: Product", url: "https://runway.com/product" },
  veo: { label: "Google DeepMind: Veo", url: "https://deepmind.google/models/veo/" },
  kling: { label: "Kling AI", url: "https://kling.ai/" },
  illustratorVector: { label: "Adobe Illustrator: Text to Vector Graphic", url: "https://www.adobe.com/products/illustrator/text-to-vector-graphic.html" },
  recraft: { label: "Recraft", url: "https://www.recraft.ai/" },
  meshy: { label: "Meshy", url: "https://www.meshy.ai/" },
  spline: { label: "Spline docs", url: "https://docs.spline.design/" },
  v0: { label: "v0 docs: Introduction", url: "https://v0.app/docs/introduction" },
  vercelEnv: { label: "Vercel docs: Environments", url: "https://vercel.com/docs/deployments/environments" },
  neonBranching: { label: "Neon docs: Branching", url: "https://neon.com/docs/introduction/branching" },
  supabaseRls: { label: "Supabase docs: Row Level Security", url: "https://supabase.com/docs/guides/database/postgres/row-level-security" },
  playwright: { label: "Playwright docs: Installation", url: "https://playwright.dev/docs/intro" },
  owasp: { label: "OWASP Top 10:2025", url: "https://top10.owasp.org/2025" },
} satisfies Record<string, Source>;

const webDesignSources: Source[] = [src.vitals, src.wcag, src.easyChecks, src.reducedMotion, src.lighthouse, src.tokens, src.figmaVariables, src.figmaMcp, src.figmaMake, src.claudeCode];
const agencySources: Source[] = [src.euAiAct, src.youtubeDisclosure, src.metaLabels, src.copyrightAi, src.copyrightPart2, src.c2pa, src.firefly];
const filmSources: Source[] = [src.veo, src.runway, src.youtubeDisclosure, src.youtubeShorts, src.metaLabels, src.euAiAct];
const toolSources: Source[] = [
  src.claude, src.chatgptImages, src.geminiImages, src.midjourneySref, src.midjourneyMoodboards, src.firefly, src.runway, src.veo, src.kling,
  src.illustratorVector, src.recraft, src.figmaMake, src.figmaMcp, src.meshy, src.spline, src.claudeCode, src.v0,
];
const productSources: Source[] = [src.claudeCode, src.claudeCodePractices, src.v0, src.vercelEnv, src.neonBranching, src.supabaseRls, src.playwright, src.owasp, src.lighthouse, src.easyChecks];

const tr: Guide[] = [
  {
    key: "ai-web-design",
    slug: "yapay-zeka-ile-web-tasarimi",
    title: "Yapay Zekâ ile Modern Web Tasarımı: İş Akışı",
    description:
      "Yapay zekâ web tasarım sürecinin neresinde işe yarar, neresinde yaramaz? Araştırmadan koda uygulanabilir bir akış, erişilebilirlik ve hız kontrolleri.",
    h1: "Yapay zekâ ile modern web tasarımı nasıl yapılır?",
    lead: "Yapay zekâ web tasarımında en çok tekrar eden işlerde işe yarar: araştırma, referansları token'a çevirme, metin taslağı, görsel üretimi, kodda prototip ve kontrol. Zevk, hiyerarşi ve marka kararları ise tasarımcıda kalır. Bu yazı, ikisini ayıran uygulanabilir bir akışı ve yayından önce elle yapılması gereken erişilebilirlik ve hız kontrollerini anlatıyor.",
    published: DATE,
    updated: DATE,
    service: "web-design",
    work: ["web-development-agent", "modd-ai-web-experience"],
    keywords: ["yapay zekâ ile web tasarımı", "yapay zeka web tasarım", "ai web tasarım süreci", "tasarım token", "claude code ile web sitesi", "web erişilebilirlik kontrolü"],
    topics: ["web-design", "ui-ux", "claude-code", "coding", "prompting"],
    tools: ["palette", "seo-meta", "image-prompt"],
    prompts: ["web-design", "ui-ux", "claude-code"],
    category: "expert",
    status: "published",
    faq: [
      { q: "Yapay zekâ tek başına bir web sitesi tasarlayabilir mi?", a: "Çalışan bir sayfa üretebilir, ama neyin önce görüneceğine, markanın nasıl konuşacağına ve neyin çıkarılacağına karar veremez. Bu kararları sen vermezsen ortaya herkesinkine benzeyen bir sayfa çıkar." },
      { q: "Tasarıma Figma'da mı, kodda mı başlamalıyım?", a: "Yön belli değilse tuvalde, yön belliyse kodda. Hareket, kaydırma ve gerçek içerik içeren sayfalarda kod prototipi sorunları statik bir çizimden daha erken gösterir." },
      { q: "Lighthouse'tan tam puan almak erişilebilir olduğum anlamına gelir mi?", a: "Hayır. Otomatik denetimler sorunların yalnızca bir kısmını yakalar. W3C'nin Easy Checks sayfası bile kendi kontrollerini geçen bir sayfada ciddi engeller kalabileceğini söyler. Klavye ve ekran okuyucu ile elle bakmak gerekir." },
      { q: "Yapay zekânın yazdığı metni doğrudan yayınlayabilir miyim?", a: "Rakam, ad, tarih ve vaat içeren her cümleyi kaynağıyla karşılaştırmadan hayır. Model eksik bilgiyi inandırıcı bir cümleyle doldurabilir, sorumluluğu ise sitenin sahibi taşır." },
    ],
    sources: webDesignSources,
    sections: [
      {
        h2: "Yapay zekâ nerede işe yarar, nerede yaramaz",
        body: [
          "Ayrım basit: girdisi ve doğru cevabı tarif edilebilen işler devredilir, tercih gerektiren işler devredilmez. Bir rengin kontrast oranı hesaplanır, hangi rengin marka olduğu ise seçilir.",
        ],
        table: {
          caption: "Tasarım sürecinde iş bölümü",
          rows: [
            ["Aşama", "Yapay zekânın yaptığı", "Sende kalan"],
            ["Araştırma", "Rakip sitelerin yapısını ve dilini özetler, soru listesi çıkarır", "Hangi bulgunun önemli olduğuna karar vermek"],
            ["Referanslar", "Seçtiğin örneklerden renk, tipografi ve boşluk değerlerini token'a döker", "Referansları seçmek ve markaya uymayanı elemek"],
            ["Metin", "Başlık ve bölüm metni için seçenek üretir, uzunluğu ayarlar", "Sesi, vaadi ve gerçekleri onaylamak"],
            ["Görsel", "Belirlenen dile uygun taslak ve nihai görsel üretir", "Sanat yönetimi, ürün ve mekân doğruluğu"],
            ["Prototip", "Tasarımı çalışan bileşenlere çevirir, durumları yazar", "Hiyerarşi, ritim, hareketin dozu"],
            ["Kontrol", "Denetimleri çalıştırır, ekran görüntülerini karşılaştırır", "Klavye ve ekran okuyucu ile elle bakmak, son onay"],
          ],
        },
      },
      {
        h2: "Uygulanabilir bir iş akışı",
        body: [
          "Aşağıdaki sıra, kararları başa, üretimi ortaya, kontrolü sona koyar. Her adımın çıktısı bir sonrakinin girdisidir, bu yüzden adım atlamak sonradan aynı işi iki kez yapmak demektir.",
        ],
        steps: [
          "Tek cümlelik fikri yaz: site kime, ne hissettirmeli, ziyaretçi hangi eylemi yapmalı. Bu cümleyi modele değil kendine yazıyorsun.",
          "Referansları kendin seç. Modelden örnek istemek yerine beğendiğin üç dört sayfanın ekran görüntüsünü ver ve ortak yapıyı tarif etmesini iste.",
          "Referanslardan token çıkar: renk, yazı ölçeği, boşluk, köşe yarıçapı, hareket süresi. Bunları adlandırılmış değerler olarak tek dosyada tut.",
          "İçeriği tasarımdan önce topla. Gerçek başlık, gerçek rakam ve gerçek görselle kurulan sayfa, yer tutucu metinle kurulandan farklı bir sayfadır.",
          "Kodda prototip kur. Kodlama ajanına token dosyasını, içerik dosyasını ve tek bir bölümün tarifini ver. Sayfayı bölüm bölüm ilerlet.",
          "Her bölümü telefonda ve masaüstünde aç, hiyerarşiyi kendin düzelt: ne büyük, ne küçük, ne sessiz olacak.",
          "Yayından önce erişilebilirlik ve hız kontrollerini çalıştır, ardından elle doğrula.",
        ],
      },
      {
        h2: "Referanstan token'a",
        body: [
          "Token, bir tasarım kararının adlandırılmış hâlidir: “marka ana rengi”, “bölüm arası boşluk”, “başlık ölçeği”. Değeri bir kez yazarsın, her yerde adıyla kullanırsın. Design Tokens Community Group, token'ların nasıl tanımlanıp araçlar arasında taşınacağını standartlaştırıyor ve belirtimin ilk kararlı sürümünü 2025.10 adıyla yayımladı.",
          "Figma tarafında bunun karşılığı değişkenlerdir. Figma, değişkenleri ve modları tasarım sisteminin token'larını uygulamak için kullanmanı önerir. Bir değişken, açık ve koyu tema gibi her mod için ayrı değer taşıyabilir.",
          "Yapay zekânın bu adımdaki işi dökümdür: ekran görüntüsünden renkleri okur, yazı boyutlarını bir ölçeğe oturtur, tutarsız değerleri işaretler. Paletin kendisi senin kararındır. Renkleri denemek için sitedeki renk paleti aracını kullanabilirsin.",
        ],
        code: {
          lang: "text",
          text: "Ekteki üç ekran görüntüsü, tasarım yönü için seçtiğim referanslar.\nBunlardan bir token dosyası çıkar: renk (arka plan, yüzey, metin, vurgu),\nyazı ölçeği (en fazla 6 basamak), boşluk ölçeği, köşe yarıçapı, hareket süresi.\nHer token'a anlamına göre ad ver (color.text.primary gibi), değerine göre değil.\nMetin ve arka plan çiftlerinin kontrast oranını hesapla, 4.5:1 altında kalanları işaretle.\nTasarım önerme, yalnızca gördüğünü dök ve tutarsızlıkları listele.",
        },
        links: [{ label: "Renk paleti oluşturucu", href: "/tr/araclar/renk-paleti-olusturucu" }],
      },
      {
        h2: "Kodda prototip: ajanı nasıl yönlendirirsin",
        body: [
          "Anthropic, Claude Code'u kod tabanını okuyan, dosyaları düzenleyen, komut çalıştıran ve geliştirme araçlarına bağlanan bir kodlama aracı olarak tanımlar. Tasarımcı için anlamı şu: çizimi anlatmak yerine tarayıcıda açılan sayfayı görür, düzeltmeyi cümleyle istersin.",
          "Tasarım Figma'da duruyorsa Figma MCP sunucusu, bileşen, değişken ve yerleşim bilgisini Claude Code gibi bir istemciye taşır. Böylece üretilen kod tahmine değil dosyadaki gerçek değerlere dayanır. Figma Make ise benzer işi Figma'nın içinde, prompt ve tuval üzerinde düzenlemeyle yapar.",
          "Ajana tek seferde tüm siteyi yazdırma. Token dosyasını ve içeriği sabit tut, her seferinde tek bir bölüm iste, sonucu gör, sonra ilerle. Kendi Web Development Agent sistemimde bu disiplin görev yönlendirme kurallarına, staging ve production onay kapılarına ve Playwright ile görsel doğrulamaya yazılı. Bu portfolyo da o hattan çıkan ilk işlerden biri.",
        ],
        links: [{ label: "Web Development Agent vaka çalışması", href: "/tr/work/web-development-agent" }],
      },
      {
        h2: "Erişilebilirlik kontrolleri",
        body: [
          "Yapay zekânın ürettiği arayüz çoğu zaman güzel görünür ve klavyeyle kullanılamaz. WCAG 2.2'den şu ölçütleri her sayfada kontrol et. Tam metinleri W3C'nin hızlı başvuru sayfasında.",
        ],
        list: [
          "Kontrast (1.4.3, AA): metin ile arka plan arasında en az 4.5:1. Büyük metin ve logolar için istisnalar tanımlı.",
          "Metin alternatifi (1.1.1, A): bilgi taşıyan her görselin aynı amaca hizmet eden bir metin karşılığı olmalı. Yapay zekâ ile üretilen görseller de buna dahil.",
          "Görünür odak (2.4.7, AA): klavyeyle gezerken odağın nerede olduğu görülmeli.",
          "Hedef boyutu (2.5.8, AA): dokunma ve tıklama hedefleri, tanımlı istisnalar dışında en az 24×24 CSS pikseli.",
          "Hareket: kullanıcı işletim sisteminde hareketi azaltmayı seçtiyse prefers-reduced-motion sorgusuyla sade bir sürüm sun. WCAG 2.3.3 (AAA), etkileşimle tetiklenen hareketin kapatılabilmesini ister.",
        ],
      },
      {
        h2: "Hız kontrolleri",
        body: [
          "Google'ın web.dev sayfası üç Core Web Vitals ölçütü tanımlar ve her biri için “iyi” eşiğini verir. Eşikler sayfa yüklemelerinin 75. yüzdeliğinde, mobil ve masaüstü ayrı ayrı ölçülür.",
        ],
        table: {
          caption: "Core Web Vitals: web.dev'in verdiği iyi eşikleri",
          rows: [
            ["Ölçüt", "Neyi ölçer", "İyi eşiği"],
            ["LCP (Largest Contentful Paint)", "Ana içeriğin ne kadar çabuk göründüğü", "2,5 saniye veya altı"],
            ["INP (Interaction to Next Paint)", "Etkileşime ne kadar çabuk cevap verildiği", "200 milisaniye veya altı"],
            ["CLS (Cumulative Layout Shift)", "Sayfanın yüklenirken ne kadar kaydığı", "0,1 veya altı"],
          ],
        },
      },
      {
        h2: "Kontrolleri nasıl çalıştırırsın",
        body: [
          "Lighthouse açık kaynaklı, otomatik bir denetim aracıdır. Chrome DevTools'tan, komut satırından veya PageSpeed Insights üzerinden çalışır, performans, erişilebilirlik ve SEO denetimlerini raporlar. Kodlama ajanına bu raporu okutup düzeltme isteyebilirsin, ama rapor temiz çıktı diye iş bitmez.",
        ],
        steps: [
          "Lighthouse'u gerçek içerikli sayfada, mobil profilde çalıştır.",
          "Fareyi bırak, sayfayı yalnızca Tab ve Enter ile kullan: menü, form, video denetimleri.",
          "İşletim sisteminde hareketi azalt seçeneğini aç ve sayfayı yeniden gez.",
          "Sayfayı yüzde 200 yakınlaştır, taşan ya da üst üste binen metin var mı bak.",
          "W3C WAI Easy Checks listesini baştan sona uygula: sayfa başlığı, başlık sırası, görsel metinleri, form etiketleri.",
          "Sayfayı gerçek bir telefonda, mobil veriyle aç.",
        ],
      },
      {
        h2: "Sık yapılan hatalar",
        body: ["Yapay zekâ ile kurulan sitelerde aynı sorunlar tekrar eder:"],
        list: [
          "Referansı modele seçtirmek. Sonuç, modelin en çok gördüğü sayfaların ortalamasıdır.",
          "Yer tutucu metinle tasarlamak, gerçek içerik gelince düzenin bozulması.",
          "Token dosyası olmadan ilerlemek. Her bölümde biraz farklı bir gri ve biraz farklı bir boşluk çıkar.",
          "Tek bir uzun prompt ile bütün siteyi istemek, hatayı bulmanın zorlaşması.",
          "Üretilen görsellere alt metin yazmamak.",
          "Hareketi kısıtlamadan eklemek. Telefonda takılan bir animasyon, olmayan bir animasyondan kötüdür.",
          "Otomatik denetim puanını son onay saymak.",
        ],
        links: [
          { label: "Rehber: interaktif ve 3D web sitesi", href: "/tr/rehber/interaktif-3d-web-sitesi" },
          { label: "Web tasarım hizmeti", href: "/tr/hizmetler/web-tasarim" },
        ],
      },
    ],
  },
  {
    key: "agency-ai-department",
    slug: "reklam-ajansinda-yapay-zeka-departmani",
    title: "Reklam Ajansında Yapay Zekâ Departmanı Nasıl Kurulur?",
    description:
      "Reklam ajansında yapay zekâ departmanı için işletim modeli: roller, briften teslimata üretim hattı, onay kapıları, araç seti, hak ve beyan politikaları, eğitim.",
    h1: "Reklam ajansında yapay zekâ departmanı nasıl kurulur?",
    lead: "Yapay zekâ departmanı bir araç aboneliği değil, bir işletim modelidir: kimin neye karar verdiği, işin briften teslimata hangi kapılardan geçtiği, hangi aracın hangi iş için kullanıldığı ve hak ile beyan kurallarının yazılı olduğu bir yapı. Aşağıda bu modeli parça parça kuruyorum: roller, üretim hattı, onay kapıları, araç seti, politikalar ve eğitim.",
    published: DATE,
    updated: DATE,
    service: "ai",
    work: ["modd-ai", "web-development-agent"],
    keywords: ["reklam ajansında yapay zekâ", "yapay zekâ departmanı", "ajans yapay zeka süreci", "yapay zekâ içerik üretim hattı", "ai onay süreci", "yapay zekâ kullanım politikası"],
    topics: ["ai-agents", "automation", "marketing", "branding", "social-media"],
    tools: ["model-compare", "video-cost"],
    prompts: ["ai-agents", "automation", "social-media"],
    category: "expert",
    status: "published",
    faq: [
      { q: "Ayrı bir departman mı kurmalı, mevcut ekiplere mi dağıtmalı?", a: "Küçük bir çekirdek ekip kuralları, araç setini ve marka hafızasını tutar, üretim ise mevcut kreatif ekiplerde yapılır. Tamamen ayrı bir birim işi kreatiften koparır, tamamen dağıtılmış yapı ise standardı dağıtır." },
      { q: "İlk atanacak rol hangisi?", a: "Araç uzmanı değil, hattın sahibi: brifi, kalite ölçütünü ve onay kapılarını yazacak kişi. Araçlar değişir, hat kalır." },
      { q: "Müşteriye yapay zekâ kullandığımızı söylemeli miyiz?", a: "Evet, sözleşmede ve iş bazında. Hangi aşamada kullanıldığı, hangi girdilerin araçlara yüklendiği ve çıktının hak durumu baştan yazılırsa sonradan tartışma çıkmaz." },
      { q: "Yapay zekâ ile üretilen işin telif hakkı kime ait?", a: "Ülkeye göre değişir ve hukuki görüş gerektirir. ABD Telif Ofisi, çıktının ancak bir insanın yeterli ifade unsurunu belirlediği yerde korunabileceğini, yalnızca prompt yazmanın yetmediğini söylüyor. İnsan katkısını belgele." },
    ],
    sources: agencySources,
    sections: [
      {
        h2: "Departman değil, işletim modeli",
        body: [
          "Ajansların çoğu yapay zekâya araç alarak başlar: birkaç abonelik, birkaç meraklı kişi, tutarsız sonuçlar. Sorun araçta değil, işin nasıl aktığının yazılı olmamasındadır. Her marka için ses ve görsel kurallar birinin kafasındadır, her üretim sıfırdan başlar, kimin onayladığı belli değildir.",
          "İşletim modeli beş soruya yazılı cevap verir: işi kim yapar, iş hangi sırayla ilerler, hangi adım insan onayı olmadan geçemez, hangi iş için hangi araç kullanılır, hangi girdi ve çıktı kurallara tabidir.",
          "Buradaki modeli kendi kurduğum iki sistemden çıkarıyorum. ModdTeam, çok markalı bir içerik zekâsı: her marka için ses, palet, yasaklı ifadeler ve onaylanmış desenlerin tek kartta yaşadığı bir Brand Brain, markdown tabanlı ajan mimarisi, marka izolasyonu ve onay kapılı bir yayın kuyruğu. Web Development Agent ise web projelerini briften yayına taşıyan ajan altyapısı. İkisinin vaka çalışması sitede duruyor.",
        ],
        links: [
          { label: "ModdTeam vaka çalışması", href: "/tr/work/modd-ai" },
          { label: "Web Development Agent vaka çalışması", href: "/tr/work/web-development-agent" },
        ],
      },
      {
        h2: "Roller",
        body: [
          "ModdTeam'de üretim tek bir modele atılmıyor, yaratıcı rollere dağıtılıyor: stratejist, art director, prodüksiyon tasarımcısı ve QA. Aynı ayrım insan ekibinde de geçerli. Bir kişi birden fazla rolü taşıyabilir, ama rollerin kendisi ayrı kalmalı, çünkü üreten ile denetleyen aynı olduğunda denetim yapılmaz.",
        ],
        table: {
          caption: "Roller ve sorumlulukları",
          rows: [
            ["Rol", "Sorumluluğu", "Ürettiği belge"],
            ["Hat sahibi", "Süreci, onay kapılarını ve araç setini yazar, günceller", "İşletim kılavuzu"],
            ["Stratejist", "Brifi, hedef kitleyi ve mesajı netleştirir", "Yaratıcı brif"],
            ["Art director", "Görsel dili ve referansları belirler, sonucu seçer", "Görsel yön ve prompt çerçevesi"],
            ["Prodüksiyon", "Görseli, videoyu, metni üretir ve sürümler", "Çıktılar ve üretim kaydı"],
            ["QA", "Marka uyumu, doğruluk ve teknik kaliteyi denetler", "Kontrol listesi sonucu"],
            ["Hak ve uyum sorumlusu", "Girdi haklarını, beyanı ve müşteri onayını takip eder", "Hak kaydı"],
          ],
        },
      },
      {
        h2: "Briften teslimata üretim hattı",
        body: ["Hat, her adımın bir sonrakine yazılı bir çıktı bıraktığı bir sıradır. Sözlü aktarım olan yerde tutarsızlık başlar."],
        steps: [
          "Brif alımı: amaç, kanal, format, teslim listesi ve yasaklar tek belgede toplanır. Eksik brif üretime girmez.",
          "Marka hafızası: markanın sesi, paleti, yasaklı ifadeleri ve daha önce onaylanmış örnekleri okunur. Yoksa önce o yazılır.",
          "Strateji: tek cümlelik fikir ve mesaj hiyerarşisi. Müşteriyle burada hizalanılır, üretimden sonra değil.",
          "Yaratıcı yön: referanslar, görsel dil, format başına kompozisyon. Art director onaylar.",
          "Üretim: çıktılar sürümlenir. Hangi araç, hangi girdi, hangi prompt ile üretildiği kaydedilir.",
          "İç kalite kontrol: QA, üretenin dışında biri olarak marka kartına ve kontrol listesine göre denetler.",
          "Müşteri onayı: yalnızca iç kontrolden geçen iş müşteriye gider.",
          "Yayın veya teslim: onaylanan iş yayın kuyruğuna girer. Onaysız hiçbir şey yayınlanmaz.",
          "Öğrenme: onaylanan ve reddedilen örnekler marka hafızasına geri yazılır.",
        ],
      },
      {
        h2: "Onay kapıları",
        body: [
          "Onay kapısı, bir insanın “evet” demeden işin geçemediği noktadır. Her adıma kapı koymak hattı yavaşlatır, hiç koymamak ise geri alınamaz hatalara yol açar. Kapıyı geri dönüşü pahalı olan yerlere koy.",
          "ModdTeam'de kural açık: insan onay kapısı olmadan hiçbir şey yayına çıkmıyor, yayın kuyruğu onaya bağlı. Web Development Agent'ta aynı mantık staging ve production arasında duruyor.",
        ],
        list: [
          "Strateji kapısı: fikir ve mesaj onaylanmadan üretim başlamaz.",
          "Yaratıcı yön kapısı: görsel dil onaylanmadan seri üretime geçilmez.",
          "Kalite kapısı: QA geçmeden müşteriye gösterilmez.",
          "Hak kapısı: gerçek kişi, ses, marka ya da üçüncü taraf görseli içeren iş, hak kaydı tamamlanmadan ilerlemez.",
          "Yayın kapısı: yayınlama, gönderme ve reklam harcaması başlatma gibi geri alınamayan adımlar yalnızca insan onayıyla çalışır.",
        ],
      },
      {
        h2: "İşe göre araç seti",
        body: [
          "Araç listesini marka adıyla değil işle yaz. Araçlar birkaç ayda değişir, iş tanımı değişmez. Her iş için bir birincil ve bir yedek araç belirle, hangi verinin o araca yüklenebileceğini yanına yaz.",
        ],
        table: {
          caption: "İş tanımına göre araç seçimi",
          rows: [
            ["İş", "Araç türü", "Seçerken bakılacak"],
            ["Araştırma ve brif", "Dil modeli asistanı", "Müşteri verisinin nasıl kullanıldığı, ekip planı"],
            ["Metin", "Dil modeli asistanı ve marka kartı", "Türkçe kalitesi, proje bazında talimat ve dosya tutabilmesi"],
            ["Görsel", "Görsel üretim modeli", "Ticari kullanım şartları, referans görsel desteği, yazı doğruluğu"],
            ["Video", "Video üretim modeli", "Görselden videoya geçiş, ses, çıkış çözünürlüğü, kullanım şartları"],
            ["Kurgu ve bitirme", "Klasik kurgu ve motion yazılımı", "Ekibin mevcut alışkanlığı"],
            ["Otomasyon", "Kodlama ajanı ve ajan mimarisi", "Yetki sınırları, onay adımı tanımlayabilme"],
            ["Köken bilgisi", "Content Credentials destekleyen araçlar", "Dosyanın nasıl üretildiğini taşıyıp taşımadığı"],
          ],
        },
        links: [
          { label: "Yapay zekâ model karşılaştırma aracı", href: "/tr/araclar/ai-model-karsilastirma" },
          { label: "Yapay zekâ araçları dizini", href: "/tr/yapay-zeka-araclari" },
        ],
      },
      {
        h2: "Hak ve beyan politikaları",
        body: [
          "Politika tek sayfa olmalı ve herkes okumuş olmalı. Hukuki metin değil, günlük kararları belirleyen kurallar. Hukuki sorular için müşterinin ve ajansın hukukçusu devreye girer.",
          "Beyan tarafında platformların ve düzenleyicilerin kuralları ayrı ayrı okunmalı. Avrupa Komisyonu, AI Act'in şeffaflık kurallarının yürürlük tarihini Ağustos 2026 olarak veriyor ve deepfake içeriklerin açıkça etiketlenmesi gerektiğini belirtiyor. YouTube, gerçekçi görünen üretilmiş ya da değiştirilmiş içeriğin beyan edilmesini istiyor, senaryo, başlık ya da küçük estetik düzeltmeler gibi üretim yardımlarını ise bunun dışında tutuyor. Meta, yapay zekâ ile üretildiğini tespit ettiği ya da kullanıcının beyan ettiği içerikte “AI info” etiketi gösteriyor ve etiketlenmesi gereken beyansız içeriğin erişiminin sınırlanabileceğini söylüyor.",
          "Hak tarafında ABD Telif Ofisi'nin raporu yol gösterici: üretken yapay zekâ çıktısı, ancak bir insan yazarın yeterli ifade unsurunu belirlediği yerde korunabiliyor, yalnızca prompt vermek bunu sağlamıyor. Bu yüzden insan katkısını, yani seçimi, düzenlemeyi ve kurguyu belgelemek politikanın parçası olmalı. Araç seçimi de buraya bağlanır: örneğin Adobe, kendi Firefly modellerini ticari kullanım için güvenli olarak tanımlıyor ve çıktılara Content Credentials ekliyor.",
        ],
        list: [
          "Girdi kuralı: müşteri verisi, yayınlanmamış ürün ve kişisel veri hangi araçlara yüklenebilir, hangilerine yüklenemez.",
          "Kişi kuralı: gerçek bir kişinin yüzü ya da sesi yazılı izin olmadan üretilmez, değiştirilmez.",
          "Marka kuralı: başka markaların logosu, karakteri ve yaşayan sanatçıların adı prompt'a girmez.",
          "Doğruluk kuralı: ürün, mekân ve rakam gerçeğinden farklı gösterilmez.",
          "Beyan kuralı: hangi içerik hangi platformda nasıl etiketlenir, kim etiketler.",
          "Kayıt kuralı: her teslim için araç, girdi, insan katkısı ve onaylayan kişi kaydedilir.",
          "Köken kuralı: mümkün olan yerde Content Credentials gibi köken bilgisi dosyada korunur.",
        ],
      },
      {
        h2: "Eğitim",
        body: [
          "Eğitim bir araç tanıtımı değil, hattın öğretilmesidir. Araç eğitimi birkaç ayda eskir, brif yazmak, referans seçmek ve çıktıyı eleştirmek eskimez.",
        ],
        list: [
          "Herkes için: politika, onay kapıları, neyin araca yüklenmeyeceği.",
          "Kreatif ekip için: brif ve prompt yazımı, referansla çalışma, çıktıyı marka kartına göre değerlendirme.",
          "Prodüksiyon için: sürümleme, üretim kaydı, kurgu ve bitirme ile birleştirme.",
          "Müşteri ekibi için: müşteriye süreci, sınırları ve beyanı anlatma.",
          "Düzenli gözden geçirme: reddedilen işler üzerinden kısa oturumlar. En iyi eğitim malzemesi ajansın kendi hatalarıdır.",
        ],
      },
      {
        h2: "Küçük başlamak",
        body: [
          "Bütün ajansı aynı gün dönüştürmeye çalışma. Tek bir marka ve tek bir iş türü seç, örneğin bir markanın sosyal medya içeriği. Marka kartını yaz, hattı o iş için kur, onay kapılarını çalıştır, sonra neyin takıldığına bak.",
          "İkinci markayı eklerken dikkat edilecek şey izolasyondur: bir markanın sesi, paleti ve hafızası diğerinin çıktısına sızmamalı. Hat çalışıyorsa tekrar eden adımları ajanlara devretmek sonraki adımdır. Onun nasıl kurulduğunu özel AI agent rehberinde anlattım.",
        ],
        links: [
          { label: "Rehber: özel AI agent nedir, nasıl kurulur", href: "/tr/rehber/ozel-ai-agent-nedir" },
          { label: "Yapay zekâ uzmanı hizmeti", href: "/tr/hizmetler/yapay-zeka-uzmani" },
        ],
      },
    ],
  },
  {
    key: "real-estate-film-process",
    slug: "gayrimenkul-reklam-filmi-uretim-sureci",
    title: "Gayrimenkul Reklam Filmi Üretim Süreci: Adım Adım",
    description:
      "Gayrimenkul reklam filmi nasıl üretilir? Brif, malzeme dökümü, senaryo, çekim listesi, görsel dil, üretim ya da çekim, kurgu, ses, revizyon ve teslimler.",
    h1: "Gayrimenkul reklam filmi üretim süreci adım adım",
    lead: "Bir gayrimenkul reklam filmi on aşamadan geçer: brif, malzeme dökümü, senaryo, çekim listesi, görsel dil, üretim ya da çekim, kurgu, ses, revizyon turları ve platforma göre teslimler. Bu filmi diğer reklam filmlerinden ayıran şey, çoğu zaman henüz var olmayan bir binayı gerçeğine sadık göstermek zorunda olmasıdır. Aşağıda her aşamanın girdisini, çıktısını ve kimin onayladığını yazdım.",
    published: DATE,
    updated: DATE,
    service: "ai-art",
    work: ["ala-cekmekoy", "the-lock", "ucay-360"],
    keywords: ["gayrimenkul reklam filmi", "konut projesi tanıtım filmi", "emlak tanıtım filmi nasıl yapılır", "render'dan video", "lansman filmi üretim süreci", "yapay zekâ ile tanıtım filmi"],
    topics: ["real-estate", "architecture", "ai-video", "cinematic", "marketing"],
    tools: ["video-prompt", "camera-moves", "aspect-ratio", "video-cost"],
    prompts: ["real-estate", "architecture", "cinematic", "drone"],
    category: "expert",
    status: "published",
    faq: [
      { q: "Bina henüz yokken film yapılabilir mi?", a: "Evet. Render, vaziyet planı, kat planı ve logo ile sahneler üretilebilir. Koşul, üretilen her karenin onaylı mimari projeyle karşılaştırılmasıdır." },
      { q: "Elimizde yalnızca render varsa yeterli mi?", a: "Başlamak için evet, ama filmin sınırını belirler. Render'ın çözünürlüğü, açı çeşitliliği ve güncelliği ne kadar iyiyse film o kadar zenginleşir. Eksik açılar malzeme dökümünde ortaya çıkar ve mimardan istenir." },
      { q: "Yapay zekâ ile üretilen sahneleri etiketlemek gerekir mi?", a: "Platformun kuralına bağlı. YouTube, gerçek bir yere ait yapay zekâ ile üretilmiş ek görüntüyü beyan gerektiren örnekler arasında sayıyor. Yayınlamadan önce her platformun güncel kuralını oku." },
      { q: "Dikey ve yatay sürüm ayrı mı üretilir?", a: "Karar çekim listesinde verilir. Ana format belirlenir, diğer format için kadraj payı bırakılır ya da kritik sahneler iki oranda ayrı üretilir. Sonradan kırpmak çoğu zaman binayı kadrajdan çıkarır." },
    ],
    sources: filmSources,
    sections: [
      {
        h2: "Bu filmi farklı kılan şey",
        body: [
          "Bir ürün filminde ürün masanın üzerindedir. Konut projesinde ürün çoğu zaman bir şantiye, bir render seti ve bir vaattir. Film, alıcının karar verirken baktığı bir belgeye dönüşür, bu yüzden güzel olması yetmez, doğru olması gerekir: kat sayısı, cephe, peyzaj, manzara.",
          "Konut projeleri için dikey, sesli, yapay zekâ destekli tanıtım filmleri üretiyorum. Sitedeki filmler bölümünde bunların her biri izlenebilir. Yapay zekâ ile reklam filminin genel mantığını ayrı bir rehberde anlattım. Bu yazı yalnızca gayrimenkule özgü süreci, aşama aşama ele alıyor.",
        ],
        links: [
          { label: "Filmler", href: "/tr/filmler" },
          { label: "Rehber: yapay zekâ reklam filmi nasıl üretilir", href: "/tr/rehber/ai-reklam-filmi-nasil-uretilir" },
        ],
      },
      {
        h2: "1. Brif",
        body: [
          "Brif, filmin neye hizmet ettiğini tek sayfada söyler. Satış ofisinin, pazarlama ekibinin ve üretimi yapanın aynı cümleyi okuması gerekir.",
        ],
        list: [
          "Filmin işi: lansman duyurusu, satış ofisi ekranı, sosyal medya reklamı, site açılışı.",
          "Hedef alıcı: oturumcu, yatırımcı, yurt dışından alıcı.",
          "Tek cümlelik fikir: alıcı ilk saniyede ne hissetmeli.",
          "Öne çıkacak üç şey: konum, mimari, sosyal alan, manzara, teslim durumu gibi.",
          "Kanallar ve formatlar: dikey, yatay, kare ve hangi uzunluklar.",
          "Zorunlu öğeler: logo, slogan, yasal metin, iletişim bilgisi.",
          "Yasaklar: gösterilmeyecek komşu yapılar, kullanılmayacak ifadeler.",
        ],
      },
      {
        h2: "2. Malzeme dökümü",
        body: [
          "Üretimden önce eldeki her şey listelenir ve değerlendirilir. Bu aşama atlandığında eksik, kurgu masasında fark edilir.",
        ],
        table: {
          caption: "Malzeme dökümü: ne istenir, neye bakılır",
          rows: [
            ["Malzeme", "Neye bakılır", "Eksikse"],
            ["Dış cephe render'ları", "Çözünürlük, açı çeşitliliği, güncel proje ile uyum", "Mimardan yeni açı istenir"],
            ["İç mekân render'ları", "Daire tipleriyle eşleşme, malzeme ve ışık tutarlılığı", "Gösterilecek daire tipi azaltılır"],
            ["Vaziyet ve kat planları", "Blok yerleşimi, yönler, peyzaj", "Hava sahneleri planlanmaz"],
            ["Şantiye ya da çevre fotoğrafları", "Gerçek konum, gerçek manzara", "Konum sahnesi için çekim planlanır"],
            ["Logo ve marka kılavuzu", "Vektör dosya, renk kodları, yazı tipi", "Logo sahnesi bekler, tahminle çizilmez"],
            ["Onaylı rakamlar ve metinler", "Konut sayısı, alan, teslim bilgisi", "Ekrana rakam yazılmaz"],
          ],
        },
      },
      {
        h2: "3. Senaryo",
        body: [
          "Senaryo kısa bir akıştır: açılış, konum, mimari, yaşam, kapanış. Her bölümün tek bir işi olur. Dış ses varsa metni burada yazılır ve yüksek sesle okunarak süreye oturtulur. Yoksa ekrandaki yazılar senaryonun parçasıdır.",
          "Senaryodaki her iddia malzeme dökümündeki bir kaynağa bağlanır. “Orman manzaralı” yazıyorsa manzaranın hangi bloktan, hangi yönde göründüğü bellidir. Senaryoyu müşterinin pazarlama ve satış ekibi onaylar.",
        ],
      },
      {
        h2: "4. Çekim listesi",
        body: [
          "Çekim listesi senaryoyu tek tek planlara böler. Her satır üretilecek ya da çekilecek bir plandır ve kaynağı bellidir. Kamera hareketlerinin adları ve ne işe yaradıkları için sitedeki kamera hareketi aracına bakabilirsin.",
        ],
        table: {
          caption: "Çekim listesinin sütunları",
          rows: [
            ["Sütun", "İçeriği"],
            ["Plan numarası ve bölüm", "Senaryodaki yeri"],
            ["Kaynak", "Hangi render, fotoğraf ya da çekim"],
            ["Kadraj ve hareket", "Geniş, orta, detay. İleri kayma, yükselme, yörünge gibi"],
            ["Işık ve saat", "Gün doğumu, öğle, altın saat, gece"],
            ["Format", "Dikey, yatay ya da ikisi"],
            ["Doğruluk notu", "Değişmemesi gereken öğeler: kat sayısı, cephe, logo"],
            ["Ekran yazısı", "Varsa metin ve onay durumu"],
          ],
        },
        links: [{ label: "Sinematik kamera hareketi oluşturucu", href: "/tr/araclar/sinematik-kamera-hareketi-olusturucu" }],
      },
      {
        h2: "5. Görsel dil",
        body: [
          "Üretime geçmeden önce birkaç anahtar kare hazırlanır: filmin ışığı, renk tonu, lens hissi ve insan kullanımı bu karelerde kararlaştırılır. Müşteri filmi değil, önce bu kareleri onaylar. Bu onay, sonraki revizyon turlarının çoğunu önler.",
          "Burada kararlaştırılanlar: günün hangi saati, sıcak mı soğuk mu bir palet, insanlar görünecek mi, peyzaj hangi mevsimde, logo ve yazılar hangi tipografiyle girecek.",
        ],
      },
      {
        h2: "6. Üretim ya da çekim",
        body: [
          "Planlar üç yoldan biriyle elde edilir ve çoğu film bunları karıştırır: render'dan yapay zekâ ile hareketlendirme, gerçek çekim ve motion tasarım. Güncel video modelleri bir görseli başlangıç noktası olarak alıp hareket üretebiliyor. Google'ın Veo sayfası görselden videoyu ve referans görsellerle çalışmayı, Runway'in ürün sayfası görselden videoyu ve doğal dille düzenlemeyi listeliyor.",
          "Kural değişmez: her plan ayrı üretilir, birkaç deneme arasından seçilir ve doğruluk notuna göre kontrol edilir. Kat sayısı değişen, cephesi eriyen ya da komşu parsele bina ekleyen bir plan ne kadar güzel olursa olsun kullanılmaz.",
        ],
        list: [
          "Render'dan üretim: bina henüz yokken ana yol. Kaynak render ne kadar temizse sonuç o kadar sadık.",
          "Gerçek çekim: konum, çevre, şantiye ilerlemesi ve gerçek insanlar için.",
          "Motion tasarım: logo, rakamlar, harita ve yazılar. Bunlar üretilmez, gerçek dosyalardan yerleştirilir.",
        ],
        links: [{ label: "Yapay zekâ video prompt oluşturucu", href: "/tr/araclar/ai-video-prompt-olusturucu" }],
      },
      {
        h2: "7. Kurgu",
        body: [
          "Kurgu, planları senaryonun ritmine oturtur. Önce yalnızca sıralama ve süre için kaba bir kurgu yapılır ve bu sürüm müşteriye gösterilir. Renk, yazı ve ses bu onaydan sonra gelir. Sıralama onaylanmadan bitirme yapmak, aynı işi iki kez yapmak demektir.",
          "Renk düzeltme farklı kaynaklardan gelen planları tek bir görünüme çeker. Yazılar ve logo güvenli alanın içinde kalır: dikey videoda platform arayüzünün kapattığı üst ve alt bölgeye metin konmaz.",
        ],
      },
      {
        h2: "8. Ses",
        body: [
          "Ses üç katmandır: müzik, dış ses ve ortam sesleri. Müziğin lisansı filmin yayınlanacağı her kanalı ve reklam kullanımını kapsamalı. Dış ses varsa metni onaylanmış senaryodan okunur, sonradan eklenen bir cümle onay sürecinden yeniden geçer.",
          "Sosyal medyada film çoğu zaman sessiz başlar. Bu yüzden ana mesaj yalnızca seste değil, ekranda da okunur olmalı.",
        ],
      },
      {
        h2: "9. Revizyon turları",
        body: [
          "Revizyon, kimin neye baktığı belli olduğunda kısa sürer. Geri bildirim tek bir kişide toplanır ve zaman koduyla yazılır.",
        ],
        steps: [
          "Kaba kurgu turu: sıralama, süre, eksik plan. Renk ve ses yorumu bu turda toplanmaz.",
          "Doğruluk turu: mimar ya da proje ekibi her planı onaylı projeyle karşılaştırır.",
          "Bitirme turu: renk, yazılar, logo, ses dengesi.",
          "Yasal ve marka turu: rakamlar, yasal metinler, logo kullanımı.",
          "Son onay: teslim dosyaları üzerinden, tek imza.",
        ],
      },
      {
        h2: "10. Platforma göre teslimler",
        body: [
          "Teslim listesi brifte yazılanla aynı olmalı. Her dosya, gideceği yerin oranına ve kurallarına göre hazırlanır. Oran ve çözünürlük hesabı için sitedeki en boy oranı aracını kullanabilirsin.",
          "Platform kuralları değişir, bu yüzden yüklemeden önce güncel yardım sayfasını oku. YouTube, Shorts için dikey video, en fazla 1080p çözünürlük ve 3 dakikaya kadar süre belirtiyor. Aynı platform gerçekçi üretilmiş içeriğin beyan edilmesini istiyor. Meta, tespit ettiği ya da beyan edilen içerikte “AI info” etiketi gösteriyor. Avrupa'da yayın yapıyorsan AI Act'in şeffaflık kurallarına da bak.",
        ],
        list: [
          "Dikey ana film: Instagram Reels, TikTok, YouTube Shorts ve hikâyeler için.",
          "Yatay sürüm: web sitesi, YouTube ve satış ofisi ekranı için.",
          "Kısa kesimler: reklam için farklı uzunluklarda, açılışı farklı sürümler.",
          "Web için sıkıştırılmış dosya ve kapak görseli: sitede hızlı açılması için.",
          "Yazısız temiz sürüm: farklı dil ya da kampanya için sonradan yazı eklemek üzere.",
          "Kaynak paketi: proje dosyaları, onaylı kareler, lisans belgeleri.",
        ],
        links: [
          { label: "En boy oranı ve çözünürlük hesaplayıcı", href: "/tr/araclar/en-boy-orani-cozunurluk-hesaplayici" },
          { label: "Rehber: konut projesi lansman sitesi", href: "/tr/rehber/konut-projesi-lansman-sitesi" },
          { label: "Yapay zekâ artist hizmeti", href: "/tr/hizmetler/yapay-zeka-artist" },
        ],
      },
    ],
  },
  {
    key: "ai-tools-for-designers",
    slug: "tasarimcilar-icin-yapay-zeka-araclari",
    title: "Tasarımcıların Öğrenmesi Gereken Yapay Zekâ Araçları",
    description:
      "Tasarımcılar için yapay zekâ araçları, işe göre: fikir, görsel, video, vektör ve yerleşim, 3D, kod, yazı. Üreticisi ne belgeliyor, tasarımcı nasıl kullanır?",
    h1: "Tasarımcıların öğrenmesi gereken yapay zekâ araçları",
    lead: "Araç adı ezberleme, iş öğren: fikir geliştirme, görsel, video, vektör ve yerleşim, 3D, kod ve yazı. Her iş için bir araç seçip onu iyi öğrenmek, on aracı yüzeysel bilmekten değerlidir. Aşağıda her iş için birkaç aracı, üreticisinin kendi sayfasında ne belgelediğini ve bir tasarımcının onu nasıl kullanacağını yazdım. Sıralama ya da “en iyi” hükmü yok.",
    published: DATE,
    updated: DATE,
    service: "graphic",
    work: ["oneavex-ai-studio", "web-development-agent"],
    keywords: ["tasarımcılar için yapay zekâ araçları", "grafik tasarım yapay zeka araçları", "yapay zekâ görsel üretim araçları", "ai video araçları", "tasarımcı için claude code", "yapay zekâ vektör çizim"],
    topics: ["graphic-design", "ai-image", "ai-video", "ui-ux", "3d"],
    tools: ["model-compare", "image-prompt", "video-prompt", "image-to-prompt", "palette"],
    prompts: ["graphic-design", "ai-image", "ai-video", "ui-ux", "motion-design"],
    category: "expert",
    status: "published",
    faq: [
      { q: "Hangi araçtan başlamalıyım?", a: "En çok zaman harcadığın işten. Günün görsel aramakla geçiyorsa bir görsel modeli, sunum ve metinle geçiyorsa bir dil modeli asistanı. Aracı gerçek bir işte kullanarak öğren, deneme prompt'larıyla değil." },
      { q: "Bu araçlar ücretsiz mi?", a: "Koşullar araca göre ve zamanla değişiyor. Karar vermeden önce her aracın kendi fiyat sayfasına ve ticari kullanım şartlarına bak. Bu yazıda bilerek fiyat ve kota yok." },
      { q: "Üretilen görseli müşteri işinde kullanabilir miyim?", a: "Aracın kullanım şartlarına ve plana bağlı. Adobe, kendi Firefly modellerini ticari kullanım için güvenli olarak tanımlıyor. Diğer araçlarda şartları oku, gerçek kişi, marka ve yaşayan sanatçı adlarını prompt'a koyma." },
      { q: "Kod bilmeden kodlama ajanı kullanılır mı?", a: "Prototip için evet. Ne istediğini net tarif edebilmek ve sonucu tarayıcıda kontrol edebilmek yeterli. Yayına çıkacak bir üründe güvenlik, veri ve bakım için kod okuyabilen biri gerekir." },
    ],
    sources: toolSources,
    sections: [
      {
        h2: "Araç değil, iş öğren",
        body: [
          "Araç listeleri hızla eskir. Aşağıdaki araçların sürüm adları, planları ve sınırları değişecek, bu yüzden burada sürüm ve fiyat yok, yalnızca her aracın ne iş için olduğu ve üreticisinin kendi sayfasında ne belgelediği var. Güncel durum için her zaman üreticinin sayfasına bak.",
          "Değişmeyen şey işin kendisidir: referans vermek, sonucu eleştirmek, tutarlılığı korumak, son dokunuşu elle yapmak. Bir araçta öğrendiğin bu alışkanlıklar diğerine taşınır.",
        ],
        table: {
          caption: "İşe göre araçlar: bu yazıda geçenler",
          rows: [
            ["İş", "Araçlar", "Tasarımcının ürettiği"],
            ["Fikir geliştirme", "Claude, Midjourney moodboard'ları", "Yön seçenekleri, moodboard"],
            ["Görsel", "Midjourney, ChatGPT Images, Nano Banana, Adobe Firefly", "Kampanya görseli, ürün karesi, taslak"],
            ["Video", "Runway, Veo, Kling", "Kısa planlar, hareketli görsel"],
            ["Vektör ve yerleşim", "Illustrator Text to Vector Graphic, Recraft, Figma Make", "İkon, illüstrasyon, arayüz taslağı"],
            ["3D", "Meshy, Spline", "Model, etkileşimli sahne"],
            ["Kod", "Claude Code, v0, Figma MCP sunucusu", "Çalışan prototip"],
            ["Yazı", "Claude ve benzeri asistanlar", "Başlık, metin taslağı, sunum"],
          ],
        },
      },
      {
        h2: "Fikir geliştirme",
        body: [
          "Bir dil modeli asistanı fikrin yerine geçmez, senin fikrini sınar: brifi sorularla açar, yön seçeneklerini adlandırır, bir konsepti farklı kitlelere göre yeniden yazar. Anthropic, Claude'da Projects ile bağlamın, talimatların ve dosyaların proje bazında düzenlendiğini belirtiyor. Tasarımcı için bu, marka kılavuzunu ve brifi bir kez yükleyip her konuşmada yeniden anlatmamak demek.",
          "Görsel tarafta moodboard işi görsel modellere kayıyor. Midjourney belgeleri, moodboard'ları seçtiğin görsellerden projeye özel bir stil oluşturan bir kişiselleştirme türü olarak tanımlıyor. Kullanımı: önce kendi referanslarını topla, sonra moodboard'u yön tartışması için kullan, nihai iş için değil.",
        ],
      },
      {
        h2: "Görsel",
        body: [
          "Görsel modelleri birbirinden ayıran şey çoğunlukla kontrol yöntemidir: stili nasıl sabitlersin, bir görseli nasıl düzenlersin, yazıyı nasıl doğru yazdırırsın.",
        ],
        list: [
          "Midjourney: belgeleri, stil referansı görsellerinin ya da kodlarının renk, teknik, doku ve ışık gibi genel stili yakaladığını söylüyor. Bir kampanyanın bütün görsellerinde aynı havayı tutmak için kullanılır.",
          "ChatGPT Images: OpenAI'ın yardım sayfasına göre görseli sohbette tarif ederek üretir, bir görsel yükleyip değişikliği anlatarak düzenler ve en boy oranını seçersin. Mevcut bir görsel üzerinde yönlendirmeli düzeltme için uygun.",
          "Nano Banana (Gemini görsel üretimi): Google'ın belgeleri sohbet ederek üretim ve düzenlemeyi, referans görsellerle çalışmayı ve gelişmiş yazı işlemeyi anlatıyor. Üretilen bütün görsellerin SynthID filigranı taşıdığını da belirtiyor.",
          "Adobe Firefly: Adobe, Firefly'ı görsel, video ve ses üretimi için bir stüdyo olarak tanımlıyor, kendi modellerinin ticari kullanım için güvenli olduğunu ve çıktılara Content Credentials eklendiğini söylüyor. Aynı arayüzde iş ortağı modeller de seçilebiliyor.",
        ],
        links: [
          { label: "Yapay zekâ görsel prompt oluşturucu", href: "/tr/araclar/ai-gorsel-prompt-olusturucu" },
          { label: "Görselden prompt", href: "/tr/araclar/gorselden-prompt" },
        ],
      },
      {
        h2: "Video",
        body: [
          "Tasarımcı için video modellerinin en kullanışlı girişi metin değil, görseldir: kendi tasarladığın ya da ürettiğin bir kareyi başlangıç olarak verir, hareketi tarif edersin. Böylece kompozisyon ve renk senin kontrolünde kalır.",
        ],
        list: [
          "Runway: ürün sayfası metinden videoyu, görselden videoyu, doğal dille düzenlemeyi ve video büyütmeyi listeliyor. Üretilmiş ya da çekilmiş bir planı sonradan düzenlemek için de kullanılır.",
          "Veo: Google, Veo'nun ses efektlerini, ortam sesini ve diyaloğu kendisinin ürettiğini, görselden videoyu ve sahne, karakter ya da nesne için referans görsel vermeyi desteklediğini belirtiyor. Gemini ve Flow üzerinden kullanılıyor.",
          "Kling: sitesi metinden video, görselden video, video düzenleyici ve Motion Control araçlarını listeliyor.",
        ],
        links: [
          { label: "Yapay zekâ video prompt oluşturucu", href: "/tr/araclar/ai-video-prompt-olusturucu" },
          { label: "Yapay zekâ model karşılaştırma", href: "/tr/araclar/ai-model-karsilastirma" },
        ],
      },
      {
        h2: "Vektör ve yerleşim",
        body: [
          "Piksel görsel ölçeklenmez, düzenlenmesi zordur. Logo, ikon ve illüstrasyon işinde vektör çıktı veren araçlar bu yüzden ayrı bir kategori.",
        ],
        list: [
          "Illustrator Text to Vector Graphic: Adobe, üretilen vektörlerin tamamen düzenlenebilir ve ölçeklenebilir olduğunu, sahne, özne ya da ikon olarak üretilebildiğini ve kendi çizimini stil referansı olarak verebildiğini söylüyor. Mevcut bir ikon setini aynı dilde genişletmek için kullanılır.",
          "Recraft: kendini görsel, vektör ve mockup üretip düzenleyen bir platform olarak tanımlıyor ve kendi görsellerinden özel stil oluşturmayı anlatıyor.",
          "Figma Make: Figma, bir kod tabanından, tasarım dosyalarından ya da sıfırdan başlayıp prompt ile ve tuval üzerinde düzenleyerek prototip kurmayı anlatıyor. Tasarım sistemini ve dosyaları bağlam olarak verebiliyorsun.",
        ],
      },
      {
        h2: "3D",
        body: [
          "3D, tasarımcının en çok zaman harcadığı alanlardan biri. Üretilen modeller çoğu zaman bir başlangıçtır: topoloji, ölçek ve malzeme elle düzeltilir.",
        ],
        list: [
          "Meshy: sitesi metinden ve görselden 3D model üretimini, PBR doku seti oluşturmayı, STL, OBJ ve 3MF dışa aktarımını ve Blender ile Unity eklentilerini listeliyor. Sahneye hızlı dolgu nesnesi ya da baskı öncesi taslak için kullanılır.",
          "Spline: belgeleri, tarayıcıda etkileşimli 3D ve 2D deneyimler kurmaya yarayan bir tasarım aracı olduğunu, prompt ya da görselden 3D model üretebildiğini ve sahnenin web'e gömülebildiğini söylüyor. Bir web sayfasına etkileşimli sahne koymak isteyen tasarımcı için.",
        ],
      },
      {
        h2: "Kod",
        body: [
          "Kodlama ajanları tasarımcının çalışma biçimini en çok değiştiren araçlar: çizdiğin şeyi anlatmak yerine çalışır hâlini görürsün. Yapay zekâ ile web tasarım akışını ayrı bir yazıda adım adım anlattım.",
        ],
        list: [
          "Claude Code: Anthropic, kod tabanını okuyan, dosyaları düzenleyen, komut çalıştıran ve geliştirme araçlarına bağlanan bir kodlama aracı olarak tanımlıyor. Terminalde, IDE'de, masaüstü uygulamasında ve tarayıcıda çalışıyor.",
          "v0: Vercel, v0'ı gerçek kod ve tam yığın uygulamalar kurmaya yardım eden bir ajan olarak tanımlıyor. Belgeleri, taslak ya da mockup'tan arayüz üretmeyi ve Vercel altyapısına yayınlamayı anlatıyor.",
          "Figma MCP sunucusu: Figma'yı Claude Code gibi bir istemciye bağlar. Bileşen, değişken ve yerleşim bilgisi koda taşınır, böylece çıktı tasarım dosyasındaki gerçek değerlere dayanır.",
        ],
        links: [{ label: "Rehber: yapay zekâ ile modern web tasarımı", href: "/tr/rehber/yapay-zeka-ile-web-tasarimi" }],
      },
      {
        h2: "Yazı",
        body: [
          "Tasarımcı metin yazarı değildir, ama yer tutucu metinle tasarım yapmak da doğru değildir. Dil modeli asistanları başlık seçenekleri, arayüz mikro metinleri, sunum akışı ve müşteriye gidecek gerekçe yazısı için kullanılır.",
          "Kullanım kuralı aynıdır: markanın sesini ve yasaklı ifadeleri baştan ver, birden fazla seçenek iste, rakam ve vaat içeren her cümleyi kaynağıyla karşılaştır. Model eksik bilgiyi inandırıcı bir cümleyle doldurabilir.",
        ],
      },
      {
        h2: "Nasıl seçersin",
        body: ["Bir aracı ekibe ya da kendi akışına almadan önce şu sorulara cevap ara:"],
        list: [
          "Hangi işi çözüyor? İş tanımlı değilse araç da gereksizdir.",
          "Kontrol yöntemi ne? Referans görsel, stil sabitleme, bölgesel düzenleme var mı?",
          "Çıktıyı kendi dosyana alabiliyor musun? Katmanlı, vektör ya da kod olarak mı çıkıyor, yoksa düz görsel mi?",
          "Ticari kullanım şartları ve yüklediğin dosyaların nasıl kullanıldığı açık mı?",
          "Çıktı köken bilgisi ya da filigran taşıyor mu, bu müşteri için sorun mu?",
          "Mevcut araçlarınla, yani Figma, Adobe ya da kod deposuyla nasıl bağlanıyor?",
        ],
      },
      {
        h2: "Sık yapılan hatalar",
        body: ["Araç öğrenirken tekrar eden hatalar:"],
        list: [
          "Her yeni aracı denemek, hiçbirini gerçek bir işte kullanmamak.",
          "Referans vermeden yalnızca metinle çalışmak, sonra sonucun sıradan çıkmasına şaşırmak.",
          "Aynı görseli üst üste düzelttirmek. Temiz bir tarifle yeniden üretmek çoğu zaman daha iyi sonuç verir.",
          "Üretilen yazıyı ve logoyu kontrol etmeden teslim etmek.",
          "Kullanım şartlarını okumadan müşteri dosyası yüklemek.",
          "Aracın çıktısını nihai iş saymak. Tipografi, hizalama ve son renk hâlâ elle yapılır.",
        ],
        links: [
          { label: "Yapay zekâ araçları dizini", href: "/tr/yapay-zeka-araclari" },
          { label: "Prompt kütüphanesi", href: "/tr/promptlar" },
        ],
      },
    ],
  },
  {
    key: "idea-to-product-ai",
    slug: "yapay-zeka-ile-fikirden-dijital-urune",
    title: "Yapay Zekâ ile Fikirden Dijital Ürüne: Adım Adım",
    description:
      "Yapay zekâ ile bir fikri çalışan dijital ürüne çevirmek: problem tanımı, kapsam, kodlama ajanıyla prototip, veri ve giriş, test, yayın ve elle doğrulanacaklar.",
    h1: "Yapay zekâ ile fikirden dijital ürüne nasıl gidilir?",
    lead: "Kodlama ajanları bir fikri kısa sürede çalışan bir prototipe çevirebilir, ama prototip ürün değildir. Aradaki fark problem tanımında, kapsamda, veri ve giriş tasarımında, testte ve yayından önce elle yapılan doğrulamada kapanır. Bu yazı o yolu sırayla anlatıyor ve hangi noktada bir profesyonele ihtiyaç olduğunu söylüyor.",
    published: DATE,
    updated: DATE,
    service: "web-dev",
    work: ["web-development-agent", "modd-ai"],
    keywords: ["yapay zekâ ile uygulama yapmak", "yapay zeka ile dijital ürün", "claude code ile uygulama", "fikirden ürüne", "kod bilmeden uygulama yapmak", "yapay zeka ile mvp"],
    topics: ["claude-code", "coding", "web-dev", "ai-agents", "productivity"],
    tools: ["website-cost", "seo-meta"],
    prompts: ["claude-code", "ai-agents", "web-design"],
    category: "expert",
    status: "published",
    faq: [
      { q: "Kod bilmeden ürün çıkarabilir miyim?", a: "Prototip çıkarabilirsin. Gerçek kullanıcı verisi tutan, ödeme alan ya da giriş gerektiren bir ürünü yayına almadan önce, kodu okuyabilen birinin yetki, veri ve gizli anahtarları gözden geçirmesi gerekir." },
      { q: "Prototip ile ürün arasındaki fark nedir?", a: "Prototip mutlu yolu gösterir. Ürün, yanlış girişi, boş durumu, yavaş bağlantıyı, yetkisiz erişimi ve yedekten dönmeyi de kaldırır. Aradaki işin çoğu görünmez." },
      { q: "Hangi teknolojiyi seçmeliyim?", a: "Belgeleri güncel, yayın yolu basit ve yaygın kullanılan bir yığını. Nadir bir teknoloji, ajanın tahmin yürütmesine ve senin hatayı bulamamana yol açar." },
      { q: "Ajanın yazdığı kod güvenli mi?", a: "Varsayılan olarak öyle kabul etme. Çalışan kod ile güvenli kod aynı şey değil. Erişim kontrolünü, girdi doğrulamayı ve gizli anahtarları elle kontrol et, OWASP Top 10 listesini başlangıç noktası olarak kullan." },
    ],
    sources: productSources,
    sections: [
      {
        h2: "Önce problem, sonra ekran",
        body: [
          "Yapay zekâ ile ürün kurmanın en büyük tuzağı hızdır: ekranlar o kadar çabuk ortaya çıkar ki, neyi çözdüğünü yazmadan bir uygulaman olur. Kimsenin ihtiyaç duymadığı bir şeyi hızlı kurmak yine de boşa giden emektir.",
          "Ajanı açmadan önce bir sayfa yaz. Bu sayfa hem senin düşünceni netleştirir hem de ajanın okuyacağı bağlam olur.",
        ],
        list: [
          "Kim: tek bir kullanıcı tipi, mümkünse adıyla tanıdığın biri.",
          "Hangi iş: bugün bunu nasıl yapıyor, nerede takılıyor.",
          "Tek cümlelik vaat: ürün bu kişi için neyi kısaltıyor ya da mümkün kılıyor.",
          "Başarı ölçütü: çalıştığını nasıl anlayacaksın.",
          "Yapmayacakları: ilk sürümde bilerek dışarıda bıraktıkların.",
        ],
      },
      {
        h2: "Kapsam: ilk sürümde ne var, ne yok",
        body: [
          "İlk sürüm tek bir akışı baştan sona çalıştırır. Beş yarım özellik yerine bir tam özellik. Kapsamı ekran listesiyle değil, kullanıcının yaptığı işle yaz: “kayıt olur, bir kayıt ekler, listesinde görür, paylaşır”.",
          "Her özelliği üç soruyla sına: ilk kullanıcı bunu ilk gün kullanacak mı, bu olmadan ana akış çalışır mı, bunu sonradan eklemek zor mu. Yalnızca sonradan eklemesi zor olanlar, yani veri modeli, giriş ve yetki, baştan düşünülmeli.",
        ],
      },
      {
        h2: "Kodlama ajanıyla prototip",
        body: [
          "Anthropic'in Claude Code belgelerine göre ne istediğini düz bir dille tarif edersin, ajan yaklaşımı planlar, kodu birden fazla dosyada yazar ve çalıştığını doğrular. Proje köküne koyduğun CLAUDE.md dosyasını her oturumun başında okur: kodlama standartların, mimari kararların ve kontrol listen oraya yazılır. Vercel'in v0'ı da benzer bir yoldan, arayüz ve tam yığın uygulama kurmaya yardım eden bir ajan olarak belgeleniyor.",
          "Claude Code'un en iyi uygulamalar sayfasının üç önerisi ürün kuran biri için de geçerli: ajana göremediği şeyi söyle, çalıştıracağı bir kontrol ver ve istisnası olmayan kuralları zorunlu kıl.",
        ],
        steps: [
          "Problem sayfasını ve kapsamı depoya koy, ajandan önce bunları okuyup anlamadığı yerleri sormasını iste.",
          "Kod yazdırmadan önce plan iste: veri modeli, sayfalar, hangi kütüphaneler. Planı oku, anlamadığın şeyi sor.",
          "Tek bir akışı uçtan uca kur. Görünüş sonra.",
          "Her adımdan sonra uygulamayı kendin aç ve kullan. Ajanın “bitti” demesi kontrol değildir.",
          "Çalışan her adımı sürüm kontrolüne işle. Geri dönebileceğin bir nokta olmadan ilerleme.",
          "Ajana bir kontrol ver: testler, tip kontrolü, ekran görüntüsü. Böylece işini kendisi sınayabilir.",
        ],
        code: {
          lang: "text",
          text: "docs/problem.md ve docs/scope.md dosyalarını oku. Kod yazma.\nÖnce bana şunları çıkar:\n1. Veri modeli: tablolar, alanlar, ilişkiler ve her tabloya kimin erişebileceği.\n2. Sayfa ve API listesi: her biri kapsamdaki hangi adıma hizmet ediyor.\n3. Kapsamda olmayan ama eklemeye yeltenebileceğin şeyler: bunları ekleme, listele.\n4. Belirsiz bulduğun her nokta için bana bir soru.\nPlanı onayladıktan sonra yalnızca ilk akışı kur ve bitince nasıl test edeceğimi yaz.",
        },
      },
      {
        h2: "Veri ve giriş",
        body: [
          "Prototipin ürüne dönüştüğü yer burası. Kullanıcı verisi tutmaya başladığın an sorumluluğun da başlar.",
          "Giriş sistemini sıfırdan yazdırma. Yaygın, bakımı yapılan bir kimlik doğrulama çözümü kullan. Yetkiyi ise her istekte sunucu tarafında kontrol et: arayüzde bir düğmeyi gizlemek erişimi engellemez. OWASP Top 10'un 2025 sürümünde ilk sırada Broken Access Control, yani bozuk erişim kontrolü yer alıyor.",
          "Veritabanı tarafında sağlayıcının güvenlik belgelerini oku. Örneğin Supabase, satır düzeyi güvenliği veritabanının içinde çalışan ayrıntılı yetki kuralları olarak tanımlıyor ve dışarıya açık şemadaki her tabloda etkinleştirilmesini söylüyor. Neon ise bir dalı verinin yazıldıkça kopyalanan bir klonu olarak tanımlıyor: geliştirme ve testi canlı veriye dokunmadan yapabilirsin. Kendi ModdTeam stüdyo arayüzüm Next.js üzerinde, Neon ve Vercel Blob ile çalışıyor.",
        ],
        list: [
          "Gizli anahtarlar ortam değişkenlerinde durur, depoya ve tarayıcıya gitmez.",
          "Her tablo için kim okur, kim yazar sorusunun yazılı bir cevabı olur.",
          "Kişisel veri topluyorsan hangi veriyi neden topladığını ve nasıl sileceğini bilirsin. Avrupa'da GDPR, Türkiye'de KVKK kapsamındaki yükümlülükler için hukukçuya danış.",
          "Yedek alınır ve yedekten dönmek en az bir kez denenir.",
        ],
        links: [{ label: "ModdTeam vaka çalışması", href: "/tr/work/modd-ai" }],
      },
      {
        h2: "Test",
        body: [
          "Ajan test yazabilir, ama neyin test edileceğine sen karar verirsin. Mutlu yolu test etmek kolaydır, ürünü kıran şeyler kenardadır.",
          "Uçtan uca testler için Playwright yaygın bir seçenek: belgeleri onu modern web uygulamaları için, Chromium, WebKit ve Firefox'ta çalışan bir uçtan uca test çatısı olarak tanımlıyor. Kendi Web Development Agent sistemimde Playwright görsel doğrulama için kullanılıyor.",
        ],
        list: [
          "Ana akış: kayıttan sonuca, gerçek bir tarayıcıda.",
          "Yanlış ve eksik girdi: boş form, çok uzun metin, yanlış dosya türü.",
          "Yetki: A kullanıcısı B'nin kaydının adresini açınca ne oluyor.",
          "Boş ve hata durumları: hiç veri yokken, bağlantı koptuğunda ekran ne gösteriyor.",
          "Telefon: küçük ekran, dokunma, yavaş bağlantı.",
        ],
        links: [{ label: "Web Development Agent vaka çalışması", href: "/tr/work/web-development-agent" }],
      },
      {
        h2: "Yayın",
        body: [
          "Yayın tek bir düğme değil, üç ortamdır. Vercel belgeleri bunları yerel, önizleme ve production olarak tanımlıyor: production dalı dışındaki bir dala gönderdiğin değişiklik, canlı siteyi etkilemeden kendi adresinde bir önizleme oluşturuyor ve önizlemeler önizleme ortamının değişkenlerini kullanıyor. Aynı belgeler yeni bir projenin ilk yayınının her zaman production olduğunu da not ediyor. İlk gönderimden önce bunu bil.",
          "Kural: hiçbir değişiklik önizlemede görülmeden canlıya çıkmaz. Önizleme için ayrı bir veritabanı dalı ya da test verisi kullan, canlı veriyle deneme yapma.",
        ],
      },
      {
        h2: "Yayından önce elle doğrulanacaklar",
        body: ["Bu listeyi ajana bırakma. Her maddeyi kendin, canlıya en yakın ortamda dene."],
        steps: [
          "Yeni bir hesapla baştan sona ana akışı tamamla.",
          "Çıkış yap ve giriş gerektiren bir sayfanın adresini doğrudan aç.",
          "İkinci bir hesapla ilk hesabın verisine ulaşmayı dene.",
          "Depoda ve tarayıcıya giden kodda gizli anahtar ara.",
          "Formu boş, hatalı ve çok uzun girdilerle gönder.",
          "Lighthouse çalıştır, ardından sayfayı yalnızca klavyeyle kullan. W3C'nin Easy Checks listesi iyi bir başlangıç.",
          "Hata olduğunda nereden haberdar olacağını kontrol et: kayıt ve uyarı var mı.",
          "Veriyi yedekten geri yüklemeyi dene.",
          "Gizlilik metni, çerez bildirimi ve iletişim bilgisi yerinde mi bak.",
        ],
      },
      {
        h2: "Nerede bir profesyonele ihtiyacın var",
        body: [
          "Yapay zekâ işin yazma kısmını hızlandırır, sorumluluk kısmını devralmaz. Aşağıdaki durumlarda kodu okuyabilen ve sonucun arkasında duran birini dahil et:",
        ],
        list: [
          "Ödeme, sağlık, finans ya da çocuklara ait veri işleniyorsa.",
          "Birden fazla rol ve yetki seviyesi varsa.",
          "Başka sistemlerle, yani muhasebe, CRM ya da kurumsal girişle bağlantı gerekiyorsa.",
          "Ürün büyüyünce: performans, maliyet ve veritabanı tasarımı.",
          "Hukuki metinler ve kişisel veri yükümlülükleri için hukukçu.",
          "Marka, arayüz ve deneyim ürünün ayırt edici yanıysa tasarımcı.",
        ],
        links: [
          { label: "Rehber: özel AI agent nedir", href: "/tr/rehber/ozel-ai-agent-nedir" },
          { label: "Rehber: web sitesi yaptırırken dikkat edilmesi gerekenler", href: "/tr/rehber/web-sitesi-yaptirirken-dikkat-edilmesi-gerekenler" },
          { label: "Web geliştirme hizmeti", href: "/tr/hizmetler/web-gelistirme" },
        ],
      },
    ],
  },
];

const en: Guide[] = [
  {
    key: "ai-web-design",
    slug: "ai-web-design-workflow",
    title: "Modern Web Design With AI: A Practical Workflow",
    description:
      "Where AI helps in the web design process and where it does not: a workflow from research to code, plus the accessibility and performance checks to run by hand.",
    h1: "How to design a modern website with AI",
    lead: "AI is useful in web design wherever the work repeats: research, turning references into tokens, draft copy, imagery, prototypes in code and QA. Taste, hierarchy and brand decisions stay with the designer. This guide gives a workflow that keeps the two apart, and the accessibility and performance checks to run by hand before launch.",
    published: DATE,
    updated: DATE,
    service: "web-design",
    work: ["web-development-agent", "modd-ai-web-experience"],
    keywords: ["AI web design", "web design with AI", "AI web design workflow", "design tokens from references", "Claude Code for designers", "website accessibility checks"],
    topics: ["web-design", "ui-ux", "claude-code", "coding", "prompting"],
    tools: ["palette", "seo-meta", "image-prompt"],
    prompts: ["web-design", "ui-ux", "claude-code"],
    category: "expert",
    status: "published",
    faq: [
      { q: "Can AI design a website on its own?", a: "It can produce a working page. It cannot decide what a visitor should see first, how the brand should sound or what to leave out. Without those decisions the result looks like everyone else's page." },
      { q: "Should I start in Figma or in code?", a: "On the canvas while the direction is open, in code once it is set. For pages with motion, scroll and real content, a coded prototype shows problems earlier than a static drawing." },
      { q: "Does a perfect Lighthouse score mean the site is accessible?", a: "No. Automated audits catch only part of the problems. W3C's own Easy Checks page warns that a page can pass its checks and still have significant barriers. Test with a keyboard and a screen reader." },
      { q: "Can I publish AI-written copy as it is?", a: "Not before checking every sentence that carries a number, a name, a date or a promise against its source. A model can fill a gap with a convincing sentence, and the site owner answers for it." },
    ],
    sources: webDesignSources,
    sections: [
      {
        h2: "Where AI helps and where it does not",
        body: [
          "The line is simple. Work whose input and correct answer can be described can be handed over. Work that needs a preference cannot. A contrast ratio is calculated; which colour is the brand is chosen.",
        ],
        table: {
          caption: "Division of labour in the design process",
          rows: [
            ["Stage", "What AI does", "What stays with you"],
            ["Research", "Summarises competitors' structure and language, drafts questions", "Deciding which finding matters"],
            ["References", "Extracts colour, type and spacing values from the examples you picked", "Picking the references and rejecting what does not fit"],
            ["Copy", "Produces options for headlines and sections, adjusts length", "Approving voice, promise and facts"],
            ["Imagery", "Generates drafts and finals in the agreed language", "Art direction, product and place accuracy"],
            ["Prototype", "Turns the design into working components and states", "Hierarchy, rhythm, how much motion"],
            ["QA", "Runs audits, compares screenshots", "Keyboard and screen reader testing, sign-off"],
          ],
        },
      },
      {
        h2: "A practical workflow",
        body: [
          "The order below puts decisions first, production in the middle and checking last. Each step's output is the next step's input, so skipping one usually means doing the same work twice.",
        ],
        steps: [
          "Write the one-line idea: who the site is for, what it should make them feel and what they should do. You write this for yourself, not for the model.",
          "Choose the references yourself. Give the model screenshots of three or four pages you admire and ask it to describe what they share, instead of asking it for examples.",
          "Extract tokens from the references: colour, type scale, spacing, radius, motion timing. Keep them as named values in one file.",
          "Gather the content before designing. A page built with the real headline, real figures and real images is a different page from one built on placeholder text.",
          "Prototype in code. Give the coding agent the token file, the content file and a description of one section. Move through the page section by section.",
          "Open every section on a phone and on a desktop and fix the hierarchy yourself: what is large, what is small, what stays quiet.",
          "Before launch, run the accessibility and performance checks, then verify by hand.",
        ],
      },
      {
        h2: "From references to tokens",
        body: [
          "A token is a design decision with a name: “brand primary”, “section gap”, “heading scale”. You write the value once and use the name everywhere. The Design Tokens Community Group is standardising how tokens are defined and exchanged between tools, and has published the first stable version of its specification, 2025.10.",
          "In Figma the counterpart is variables. Figma's guide recommends variables and modes for implementing a design system's tokens; one variable can hold a different value per mode, such as light and dark themes.",
          "The model's job at this step is inventory: read the colours from a screenshot, fit the type sizes to a scale, flag values that disagree. The palette itself is your call. The colour palette tool on this site is a quick place to try combinations.",
        ],
        code: {
          lang: "text",
          text: "The three attached screenshots are the references I chose for the design direction.\nExtract a token file from them: colour (background, surface, text, accent),\ntype scale (6 steps at most), spacing scale, corner radius, motion duration.\nName each token by its role (color.text.primary), not by its value.\nCalculate the contrast ratio of each text and background pair and flag any below 4.5:1.\nDo not propose a design. List what you see and where the references disagree.",
        },
        links: [{ label: "Colour palette generator", href: "/en/tools/color-palette-generator" }],
      },
      {
        h2: "Prototyping in code: directing the agent",
        body: [
          "Anthropic describes Claude Code as an agentic coding tool that reads your codebase, edits files, runs commands and integrates with your development tools. For a designer that means you look at the page in a browser and ask for the correction in a sentence, instead of annotating a drawing.",
          "If the design lives in Figma, the Figma MCP server brings components, variables and layout into a client such as Claude Code, so the generated code rests on the values in the file and not on a guess. Figma Make does similar work inside Figma, by prompting and then editing on the canvas.",
          "Do not ask for the whole site at once. Hold the token file and the content fixed, ask for one section, look at it, move on. In my own Web Development Agent that discipline is written down as task routing rules, staging and production approval gates and visual verification with Playwright. This portfolio is one of the first works shipped through that pipeline.",
        ],
        links: [{ label: "Web Development Agent case study", href: "/en/work/web-development-agent" }],
      },
      {
        h2: "Accessibility checks",
        body: [
          "Generated interfaces often look finished and cannot be used with a keyboard. Check these WCAG 2.2 criteria on every page; the full wording is in W3C's quick reference.",
        ],
        list: [
          "Contrast (1.4.3, AA): at least 4.5:1 between text and its background, with defined exceptions for large text and logotypes.",
          "Text alternatives (1.1.1, A): every image that carries information needs a text alternative serving the same purpose. Generated images are no exception.",
          "Focus visible (2.4.7, AA): the keyboard focus indicator must be visible.",
          "Target size (2.5.8, AA): pointer targets of at least 24 by 24 CSS pixels, apart from the listed exceptions.",
          "Motion: when a user has asked their operating system to reduce motion, serve a calmer variant through the prefers-reduced-motion media query. WCAG 2.3.3 (AAA) asks that motion triggered by interaction can be disabled.",
        ],
      },
      {
        h2: "Performance checks",
        body: [
          "Google's web.dev defines three Core Web Vitals and a “good” threshold for each, measured at the 75th percentile of page loads and segmented across mobile and desktop.",
        ],
        table: {
          caption: "Core Web Vitals: the good thresholds given by web.dev",
          rows: [
            ["Metric", "What it measures", "Good threshold"],
            ["LCP (Largest Contentful Paint)", "How soon the main content appears", "Within 2.5 seconds"],
            ["INP (Interaction to Next Paint)", "How quickly the page responds to input", "200 milliseconds or less"],
            ["CLS (Cumulative Layout Shift)", "How much the layout moves while loading", "0.1 or less"],
          ],
        },
      },
      {
        h2: "How to run the checks",
        body: [
          "Lighthouse is an open-source automated tool that audits a page and reports on performance, accessibility and SEO. It runs from Chrome DevTools, from the command line or through PageSpeed Insights. A coding agent can read the report and fix what it lists, but a clean report is not the end of the job.",
        ],
        steps: [
          "Run Lighthouse on the page with its real content, in the mobile profile.",
          "Put the mouse away and use the page with Tab and Enter only: menu, form, video controls.",
          "Turn on reduced motion in the operating system and go through the page again.",
          "Zoom to 200 percent and look for clipped or overlapping text.",
          "Work through W3C WAI's Easy Checks: page title, heading order, image text alternatives, form labels.",
          "Open the page on a real phone over mobile data.",
        ],
      },
      {
        h2: "Common mistakes",
        body: ["The same problems recur on sites built with AI:"],
        list: [
          "Letting the model choose the references. The result is the average of the pages it has seen most.",
          "Designing on placeholder text and watching the layout break when the real content arrives.",
          "Working without a token file, so every section has a slightly different grey and a slightly different gap.",
          "Asking for the whole site in one long prompt, which makes errors hard to locate.",
          "Leaving generated images without alt text.",
          "Adding motion without limits. An animation that stutters on a phone is worse than none.",
          "Treating an automated audit score as sign-off.",
        ],
        links: [
          { label: "Guide: interactive and 3D websites", href: "/en/guides/interactive-3d-website" },
          { label: "Web design service", href: "/en/services/web-design" },
        ],
      },
    ],
  },
  {
    key: "agency-ai-department",
    slug: "ai-department-in-an-advertising-agency",
    title: "How to Build an AI Department in an Advertising Agency",
    description:
      "An operating model for an agency AI department: roles, the brief-to-delivery pipeline, approval gates, tools by job, rights and disclosure policies, training.",
    h1: "How to build an AI department in an advertising agency",
    lead: "An AI department is an operating model, not a set of subscriptions: who decides what, which gates a job passes between brief and delivery, which tool is used for which job, and written rules on rights and disclosure. This guide builds that model piece by piece: roles, pipeline, approval gates, tool stack, policies and training.",
    published: DATE,
    updated: DATE,
    service: "ai",
    work: ["modd-ai", "web-development-agent"],
    keywords: ["AI department advertising agency", "agency AI operating model", "AI content pipeline", "AI approval workflow", "agency AI policy", "generative AI in advertising"],
    topics: ["ai-agents", "automation", "marketing", "branding", "social-media"],
    tools: ["model-compare", "video-cost"],
    prompts: ["ai-agents", "automation", "social-media"],
    category: "expert",
    status: "published",
    faq: [
      { q: "A separate department, or spread across existing teams?", a: "A small core team owns the rules, the tool stack and the brand memory; production stays inside the creative teams. A fully separate unit drifts away from the creative work, and a fully distributed setup loses the standard." },
      { q: "Which role comes first?", a: "The pipeline owner, not a tool specialist: the person who writes the brief template, the quality criteria and the approval gates. Tools change; the pipeline stays." },
      { q: "Should we tell clients we use AI?", a: "Yes, in the contract and per job. Stating at which stage it is used, which inputs go into which tools and where the output stands on rights prevents the argument later." },
      { q: "Who owns the copyright in AI-generated work?", a: "It depends on the jurisdiction and needs legal advice. The U.S. Copyright Office says outputs can be protected only where a human author has determined sufficient expressive elements, and that prompts alone are not enough. Document the human contribution." },
    ],
    sources: agencySources,
    sections: [
      {
        h2: "An operating model, not a department",
        body: [
          "Most agencies start with tools: a few subscriptions, a few enthusiasts, uneven results. The tools are rarely the problem. The problem is that nobody has written down how the work flows. Each brand's voice and visual rules live in one person's head, every job starts from zero and it is unclear who signed off.",
          "An operating model answers five questions in writing: who does the work, in what order it moves, which steps cannot pass without a person's approval, which tool is used for which job, and which inputs and outputs are subject to rules.",
          "I draw the model here from two systems I built. ModdTeam is a multi-brand content intelligence: a Brand Brain per brand, where voice, palette, banned phrases and proven patterns live on one card, a markdown agent architecture, brand isolation and an approval-gated publish queue. Web Development Agent is agent infrastructure that runs web projects from brief to deployment. Both have case studies on this site.",
        ],
        links: [
          { label: "ModdTeam case study", href: "/en/work/modd-ai" },
          { label: "Web Development Agent case study", href: "/en/work/web-development-agent" },
        ],
      },
      {
        h2: "Roles",
        body: [
          "In ModdTeam, production is not thrown at a single model. It is distributed across creative roles: strategist, art director, production designer and QA. The same split applies to the human team. One person can hold more than one role, but the roles stay separate, because when the maker is also the checker, nothing gets checked.",
        ],
        table: {
          caption: "Roles and what each one owns",
          rows: [
            ["Role", "Responsibility", "Document it produces"],
            ["Pipeline owner", "Writes and maintains the process, the gates and the tool stack", "Operating manual"],
            ["Strategist", "Sharpens the brief, the audience and the message", "Creative brief"],
            ["Art director", "Sets the visual language and references, selects results", "Visual direction and prompt framework"],
            ["Production", "Generates and versions images, video and copy", "Outputs and a production log"],
            ["QA", "Reviews brand fit, accuracy and technical quality", "Checklist result"],
            ["Rights and compliance lead", "Tracks input rights, disclosure and client approval", "Rights log"],
          ],
        },
      },
      {
        h2: "The pipeline from brief to delivery",
        body: ["A pipeline is a sequence in which every step leaves a written output for the next. Inconsistency starts wherever a handover is verbal."],
        steps: [
          "Intake: objective, channel, formats, deliverables and exclusions in one document. An incomplete brief does not enter production.",
          "Brand memory: read the brand's voice, palette, banned phrases and previously approved examples. If the card does not exist, write it first.",
          "Strategy: the one-line idea and the message hierarchy. Align with the client here, not after production.",
          "Creative direction: references, visual language, composition per format. The art director approves.",
          "Production: outputs are versioned, with the tool, inputs and prompt recorded for each.",
          "Internal QA: someone other than the maker reviews against the brand card and the checklist.",
          "Client approval: only work that passed internal QA reaches the client.",
          "Publish or deliver: approved work enters the publish queue. Nothing unapproved goes out.",
          "Learning: approved and rejected examples are written back into the brand memory.",
        ],
      },
      {
        h2: "Approval gates",
        body: [
          "An approval gate is a point the work cannot pass until a person says yes. A gate at every step slows the pipeline; no gates at all leads to mistakes that cannot be undone. Put gates where reversing is expensive.",
          "The rule in ModdTeam is plain: nothing ships without a human approval gate, and the publish queue depends on it. Web Development Agent applies the same logic between staging and production.",
        ],
        list: [
          "Strategy gate: no production before the idea and message are approved.",
          "Direction gate: no volume production before the visual language is approved.",
          "Quality gate: nothing is shown to the client before QA.",
          "Rights gate: work that involves a real person, a voice, a brand or third-party imagery does not move until the rights log is complete.",
          "Publish gate: irreversible steps such as publishing, sending or starting ad spend run only on a person's approval.",
        ],
      },
      {
        h2: "The tool stack, by job",
        body: [
          "Write the stack by job, not by product name. Products change within months; the job description does not. Name a primary and a fallback tool for each job, and note beside each which data may be uploaded to it.",
        ],
        table: {
          caption: "Choosing tools by the job they do",
          rows: [
            ["Job", "Kind of tool", "What to check when choosing"],
            ["Research and briefs", "Language model assistant", "How client data is handled, team plans"],
            ["Copy", "Language model assistant plus the brand card", "Quality in your working languages, per-project instructions and files"],
            ["Images", "Image generation model", "Commercial use terms, reference image support, text accuracy"],
            ["Video", "Video generation model", "Image to video, audio, output resolution, usage terms"],
            ["Edit and finishing", "Conventional editing and motion software", "What the team already works in"],
            ["Automation", "Coding agent and an agent architecture", "Permission limits, the ability to define an approval step"],
            ["Provenance", "Tools that support Content Credentials", "Whether the file carries how it was made"],
          ],
        },
        links: [
          { label: "AI model comparison tool", href: "/en/tools/ai-model-comparison" },
          { label: "AI tools directory", href: "/en/ai-tools" },
        ],
      },
      {
        h2: "Rights and disclosure policies",
        body: [
          "The policy should fit on one page and everyone should have read it. It is not a legal document; it is the set of rules that settle daily decisions. Legal questions go to the agency's and the client's lawyers.",
          "On disclosure, read each platform's and regulator's rules separately. The European Commission gives August 2026 as the date the AI Act's transparency rules take effect, and says deep fakes must be clearly and visibly labelled. YouTube requires creators to disclose realistic altered or synthetic content, and excludes production assistance such as scripts and titles and minor aesthetic edits. Meta shows an “AI info” label on content it detects as AI-generated or that people disclose, and says undisclosed content that should carry a label can have its reach limited.",
          "On rights, the U.S. Copyright Office's report is a useful reference: generative AI outputs can be protected only where a human author has determined sufficient expressive elements, and the mere provision of prompts does not do that. Documenting the human contribution, meaning selection, arrangement and editing, belongs in the policy. Tool choice ties in here too: Adobe, for example, describes its own Firefly models as commercially safe and attaches Content Credentials to their outputs.",
        ],
        list: [
          "Input rule: which tools may receive client data, unreleased products and personal data, and which may not.",
          "People rule: no real person's face or voice is generated or altered without written consent.",
          "Brand rule: other brands' logos and characters and living artists' names stay out of prompts.",
          "Accuracy rule: a product, a place or a figure is never shown as other than it is.",
          "Disclosure rule: which content is labelled on which platform, how, and by whom.",
          "Record rule: for every delivery, the tool, the inputs, the human contribution and the approver are logged.",
          "Provenance rule: where possible, provenance data such as Content Credentials stays in the file.",
        ],
      },
      {
        h2: "Training",
        body: [
          "Training teaches the pipeline, not a product tour. Tool training goes stale in months. Writing a brief, choosing references and criticising an output do not.",
        ],
        list: [
          "For everyone: the policy, the gates and what never goes into a tool.",
          "For creatives: writing briefs and prompts, working from references, judging output against the brand card.",
          "For production: versioning, the production log, joining generated material with edit and finishing.",
          "For account teams: explaining the process, its limits and disclosure to clients.",
          "Regular reviews: short sessions on rejected work. An agency's own mistakes are its best training material.",
        ],
      },
      {
        h2: "Starting small",
        body: [
          "Do not try to convert the whole agency in one go. Pick one brand and one kind of work, for example one brand's social content. Write the brand card, set up the pipeline for that work, run the gates, then look at where it stuck.",
          "When the second brand arrives, the thing to protect is isolation: one brand's voice, palette and memory must not leak into another's output. Once the pipeline holds, handing its repeating steps to agents is the next move. My guide to custom AI agents covers how those are built.",
        ],
        links: [
          { label: "Guide: what is a custom AI agent", href: "/en/guides/what-is-a-custom-ai-agent" },
          { label: "AI specialist service", href: "/en/services/ai-specialist" },
        ],
      },
    ],
  },
  {
    key: "real-estate-film-process",
    slug: "real-estate-commercial-production-process",
    title: "Real Estate Commercial Production Process, Step by Step",
    description:
      "How a real estate commercial is produced: brief, materials audit, script, shot list, look development, generation or shoot, edit, sound, reviews and deliveries.",
    h1: "The production process of a real estate commercial",
    lead: "A real estate commercial moves through ten stages: brief, materials audit, script, shot list, look development, generation or shoot, edit, sound, review rounds and deliveries by platform. What sets it apart from other commercials is that it usually has to show a building that does not exist yet, and show it accurately. For each stage, this guide gives the input, the output and who signs off.",
    published: DATE,
    updated: DATE,
    service: "ai-art",
    work: ["ala-cekmekoy", "the-lock", "ucay-360"],
    keywords: ["real estate commercial", "property development film", "real estate video production process", "render to video", "property launch film", "AI real estate video"],
    topics: ["real-estate", "architecture", "ai-video", "cinematic", "marketing"],
    tools: ["video-prompt", "camera-moves", "aspect-ratio", "video-cost"],
    prompts: ["real-estate", "architecture", "cinematic", "drone"],
    category: "expert",
    status: "published",
    faq: [
      { q: "Can the film be made before the building exists?", a: "Yes. Scenes can be built from renders, a site plan, floor plans and the logo. The condition is that every generated frame is compared with the approved architectural design." },
      { q: "Are renders alone enough?", a: "Enough to start, and they set the film's limits. The better their resolution, range of angles and currency, the richer the film. Missing angles show up in the materials audit and are requested from the architect." },
      { q: "Do AI-generated scenes need a label?", a: "That depends on the platform. YouTube lists AI-generated extra footage of a real place among the examples that require disclosure. Read each platform's current rule before publishing." },
      { q: "Are vertical and horizontal versions produced separately?", a: "The decision is made in the shot list. Either one format leads and the other is protected with framing room, or the key shots are produced in both ratios. Cropping afterwards tends to push the building out of frame." },
    ],
    sources: filmSources,
    sections: [
      {
        h2: "What makes this film different",
        body: [
          "In a product film the product is on the table. In a residential development the product is often a construction site, a set of renders and a promise. Buyers look at the film while deciding, so it has to be correct as well as attractive: storeys, facade, landscaping, view.",
          "I produce vertical AI-assisted brand films, with sound, for residential projects; they can all be watched in the films section of this site. A separate guide covers how AI commercials are made in general. This one stays with the stages specific to real estate.",
        ],
        links: [
          { label: "Films", href: "/en/films" },
          { label: "Guide: how AI commercials are made", href: "/en/guides/how-ai-commercials-are-made" },
        ],
      },
      {
        h2: "1. Brief",
        body: [
          "The brief says on one page what the film is for. The sales office, the marketing team and whoever produces it should all be reading the same sentence.",
        ],
        list: [
          "The film's job: launch announcement, sales office screen, social ad, website opening.",
          "The buyer: owner-occupier, investor, international buyer.",
          "The one-line idea: what a buyer should feel in the first second.",
          "The three things to lead with, such as location, architecture, amenities, view or delivery status.",
          "Channels and formats: vertical, horizontal, square, and which lengths.",
          "Mandatory elements: logo, tagline, legal text, contact details.",
          "Exclusions: neighbouring buildings not to show, phrases not to use.",
        ],
      },
      {
        h2: "2. Materials audit",
        body: [
          "Before production, everything available is listed and assessed. Skip this stage and the gap is discovered in the edit.",
        ],
        table: {
          caption: "Materials audit: what to ask for and what to check",
          rows: [
            ["Material", "What to check", "If it is missing"],
            ["Exterior renders", "Resolution, range of angles, match with the current design", "Request new angles from the architect"],
            ["Interior renders", "Match with unit types, consistent materials and light", "Show fewer unit types"],
            ["Site plan and floor plans", "Block layout, orientation, landscaping", "Do not plan aerial scenes"],
            ["Site or neighbourhood photographs", "The real location, the real view", "Plan a shoot for the location scene"],
            ["Logo and brand guidelines", "Vector file, colour values, typeface", "Hold the logo scene; never redraw it by guess"],
            ["Approved figures and copy", "Number of homes, areas, delivery information", "Put no figures on screen"],
          ],
        },
      },
      {
        h2: "3. Script",
        body: [
          "The script is a short arc: opening, location, architecture, life, close. Each part has one job. If there is a voiceover it is written here and read aloud against the running time; if not, the on-screen text is part of the script.",
          "Every claim in the script is tied to an item in the materials audit. If it says “forest views”, it is known from which block and in which direction. The client's marketing and sales teams approve the script.",
        ],
      },
      {
        h2: "4. Shot list",
        body: [
          "The shot list breaks the script into single shots. Each row is one shot to be generated or filmed, with a known source. For the names of camera moves and what each is for, see the camera movement tool on this site.",
        ],
        table: {
          caption: "Columns of the shot list",
          rows: [
            ["Column", "Content"],
            ["Shot number and section", "Where it sits in the script"],
            ["Source", "Which render, photograph or filmed shot"],
            ["Framing and movement", "Wide, medium, detail; push in, rise, orbit and so on"],
            ["Light and time", "Dawn, midday, golden hour, night"],
            ["Format", "Vertical, horizontal or both"],
            ["Accuracy note", "What must not change: storeys, facade, logo"],
            ["On-screen text", "The copy, if any, and its approval status"],
          ],
        },
        links: [{ label: "Cinematic camera movement generator", href: "/en/tools/cinematic-camera-movement-generator" }],
      },
      {
        h2: "5. Look development",
        body: [
          "Before production starts, a handful of key frames are prepared. They settle the film's light, colour, lens feel and use of people. The client approves these frames before any film exists, which prevents most later revision rounds.",
          "Decisions made here: time of day, a warm or cool palette, whether people appear, the season of the landscaping, and the type used for logo and titles.",
        ],
      },
      {
        h2: "6. Generation or shoot",
        body: [
          "Shots come from three routes, and most films combine them: animating renders with AI, a live shoot, and motion design. Current video models can take a still as the starting point and generate movement from it. Google's Veo page lists image to video and working from reference images; Runway's product page lists image to video and editing with natural language.",
          "The rule does not change: each shot is produced on its own, chosen from several takes and checked against its accuracy note. A shot that changes the number of storeys, melts the facade or adds a building to the neighbouring plot is not used, however good it looks.",
        ],
        list: [
          "Generation from renders: the main route while the building does not exist. The cleaner the source render, the more faithful the result.",
          "Live shoot: for the location, the surroundings, construction progress and real people.",
          "Motion design: logo, figures, maps and titles. These are not generated; they are placed from the real files.",
        ],
        links: [{ label: "AI video prompt generator", href: "/en/tools/ai-video-prompt-generator" }],
      },
      {
        h2: "7. Edit",
        body: [
          "The edit sets the shots to the rhythm of the script. A rough cut comes first, for order and length only, and that is what the client sees. Colour, titles and sound follow its approval. Finishing before the order is approved means doing the work twice.",
          "Colour grading pulls shots from different sources into one look. Titles and logo stay inside the safe area: on vertical video, no text goes in the top and bottom zones covered by the platform's interface.",
        ],
      },
      {
        h2: "8. Sound",
        body: [
          "Sound has three layers: music, voiceover and ambience. The music licence has to cover every channel the film will run on, including paid advertising. A voiceover is read from the approved script; a sentence added later goes back through approval.",
          "On social platforms a film often starts muted, so the main message has to be readable on screen and not only audible.",
        ],
      },
      {
        h2: "9. Review rounds",
        body: [
          "Reviews are short when it is clear who is looking at what. Feedback is collected by one person and written against timecodes.",
        ],
        steps: [
          "Rough cut round: order, length, missing shots. Colour and sound comments are not collected here.",
          "Accuracy round: the architect or project team compares every shot with the approved design.",
          "Finishing round: colour, titles, logo, sound balance.",
          "Legal and brand round: figures, legal text, logo use.",
          "Final approval: on the delivery files, one signature.",
        ],
      },
      {
        h2: "10. Deliveries by platform",
        body: [
          "The delivery list should match the brief. Each file is prepared for the ratio and rules of where it will run. The aspect ratio tool on this site handles the ratio and resolution arithmetic.",
          "Platform rules change, so read the current help page before uploading. YouTube states that Shorts are vertical, up to 1080p and up to 3 minutes long, and requires disclosure of realistic generated content. Meta shows an “AI info” label on content it detects or that people disclose. If the film runs in the EU, check the AI Act's transparency rules as well.",
        ],
        list: [
          "Vertical master: for Instagram Reels, TikTok, YouTube Shorts and stories.",
          "Horizontal version: for the website, YouTube and the sales office screen.",
          "Cut-downs: several lengths for ads, with alternative openings.",
          "A compressed file and poster frame for the web, so it loads fast on the site.",
          "A clean version without text, for other languages or later campaigns.",
          "A source package: project files, approved frames, licence documents.",
        ],
        links: [
          { label: "Aspect ratio and resolution calculator", href: "/en/tools/aspect-ratio-resolution-calculator" },
          { label: "Guide: a real estate launch website", href: "/en/guides/real-estate-launch-website" },
          { label: "AI artist service", href: "/en/services/ai-artist" },
        ],
      },
    ],
  },
  {
    key: "ai-tools-for-designers",
    slug: "ai-tools-for-designers",
    title: "AI Tools Designers Should Learn, Organised by Job",
    description:
      "AI tools for designers by the job they do: ideation, image, video, vector and layout, 3D, code and writing. What each maker documents and how to use it.",
    h1: "AI tools designers should learn",
    lead: "Learn jobs, not product names: ideation, image, video, vector and layout, 3D, code and writing. Knowing one tool per job well is worth more than a passing acquaintance with ten. For each job this guide names a few tools, what the maker documents on its own pages and how a designer would use it. There is no ranking and no “best” verdict.",
    published: DATE,
    updated: DATE,
    service: "graphic",
    work: ["oneavex-ai-studio", "web-development-agent"],
    keywords: ["AI tools for designers", "AI tools for graphic designers", "AI image generators for design", "AI video tools for designers", "AI vector generator", "Claude Code for designers"],
    topics: ["graphic-design", "ai-image", "ai-video", "ui-ux", "3d"],
    tools: ["model-compare", "image-prompt", "video-prompt", "image-to-prompt", "palette"],
    prompts: ["graphic-design", "ai-image", "ai-video", "ui-ux", "motion-design"],
    category: "expert",
    status: "published",
    faq: [
      { q: "Which tool should I start with?", a: "The one for the job that takes most of your time. If your day goes on finding images, an image model; if it goes on decks and copy, a language model assistant. Learn it on a real job, not on test prompts." },
      { q: "Are these tools free?", a: "Terms differ by tool and change over time. Check each maker's pricing page and commercial use terms before deciding. Prices and quotas are left out of this guide on purpose." },
      { q: "Can I use generated images in client work?", a: "That depends on the tool's terms and your plan. Adobe describes its own Firefly models as commercially safe. For other tools read the terms, and keep real people, brands and living artists' names out of prompts." },
      { q: "Can I use a coding agent without knowing how to code?", a: "For a prototype, yes. Being able to describe what you want and check the result in a browser is enough. A product going live needs someone who can read code for security, data and maintenance." },
    ],
    sources: toolSources,
    sections: [
      {
        h2: "Learn the job, not the tool",
        body: [
          "Tool lists age fast. Version names, plans and limits of the tools below will change, so this guide carries no versions and no prices: only what each tool is for and what its maker documents on its own pages. For the current state, read the maker's page.",
          "What does not change is the work itself: giving references, criticising a result, holding consistency, finishing by hand. Habits learned in one tool carry over to the next.",
        ],
        table: {
          caption: "Tools by job, as covered in this guide",
          rows: [
            ["Job", "Tools", "What the designer makes"],
            ["Ideation", "Claude, Midjourney moodboards", "Directions, moodboards"],
            ["Image", "Midjourney, ChatGPT Images, Nano Banana, Adobe Firefly", "Campaign visuals, product frames, drafts"],
            ["Video", "Runway, Veo, Kling", "Short shots, moving visuals"],
            ["Vector and layout", "Illustrator Text to Vector Graphic, Recraft, Figma Make", "Icons, illustration, interface drafts"],
            ["3D", "Meshy, Spline", "Models, interactive scenes"],
            ["Code", "Claude Code, v0, the Figma MCP server", "Working prototypes"],
            ["Writing", "Claude and similar assistants", "Headlines, draft copy, decks"],
          ],
        },
      },
      {
        h2: "Ideation",
        body: [
          "A language model assistant does not replace the idea; it tests yours. It opens up a brief with questions, names the possible directions and rewrites a concept for different audiences. Anthropic notes that Projects in Claude keep context, instructions and files organised by project. For a designer that means uploading the brand guidelines and the brief once, not explaining them in every conversation.",
          "On the visual side, moodboards are moving into the image models. Midjourney's docs describe moodboards as a type of personalisation that builds a style for a project from images you select. Use it this way: collect your own references first, then use the moodboard to discuss direction, not to produce finals.",
        ],
      },
      {
        h2: "Image",
        body: [
          "What separates image models is mostly the method of control: how you lock a style, how you edit an existing image, how you get text rendered correctly.",
        ],
        list: [
          "Midjourney: its docs say style reference images or codes capture the overall style, such as colours, medium, textures and lighting. Use it to hold one mood across every visual of a campaign.",
          "ChatGPT Images: per OpenAI's help page you create an image by describing it in a chat, edit by uploading an image and describing the change, and pick an aspect ratio. It suits directed corrections on an existing image.",
          "Nano Banana (Gemini image generation): Google's docs cover conversational generation and editing, working from reference images and advanced text rendering. They also state that all generated images include a SynthID watermark.",
          "Adobe Firefly: Adobe describes Firefly as a studio for producing images, video and audio, says its own models are commercially safe and that outputs carry Content Credentials. Partner models can be chosen in the same interface.",
        ],
        links: [
          { label: "AI image prompt generator", href: "/en/tools/ai-image-prompt-generator" },
          { label: "Image to prompt", href: "/en/tools/image-to-prompt" },
        ],
      },
      {
        h2: "Video",
        body: [
          "For a designer the most useful way into a video model is an image, not text: you supply a frame you designed or generated and describe the movement. Composition and colour stay under your control.",
        ],
        list: [
          "Runway: its product page lists text to video, image to video, editing with natural language and video upscaling. It is also used to rework a shot after it has been generated or filmed.",
          "Veo: Google states that Veo generates sound effects, ambient noise and dialogue natively, and supports image to video and reference images of a scene, character or object. It is available through Gemini and Flow.",
          "Kling: its site lists text to video, image to video, a video editor and Motion Control.",
        ],
        links: [
          { label: "AI video prompt generator", href: "/en/tools/ai-video-prompt-generator" },
          { label: "AI model comparison", href: "/en/tools/ai-model-comparison" },
        ],
      },
      {
        h2: "Vector and layout",
        body: [
          "A raster image does not scale and is hard to edit. For logo, icon and illustration work, tools that output vectors are a category of their own.",
        ],
        list: [
          "Illustrator Text to Vector Graphic: Adobe says the generated vectors are fully editable and scalable, can be produced as a scene, a subject or an icon, and can follow your own artwork as a style reference. Use it to extend an existing icon set in the same language.",
          "Recraft: describes itself as a platform for generating and editing images, vectors and mockups, and explains how to build a custom style from your own images.",
          "Figma Make: Figma describes starting from a codebase, from design assets or from nothing, then shaping the prototype by prompting and editing on the canvas. Design systems and files can be attached as context.",
        ],
      },
      {
        h2: "3D",
        body: [
          "3D is one of the places designers spend the most time. Generated models are usually a starting point: topology, scale and materials still get fixed by hand.",
        ],
        list: [
          "Meshy: its site lists text to 3D and image to 3D, PBR texture generation, export as STL, OBJ or 3MF, and plugins for Blender and Unity. Use it for quick set dressing or a draft before printing.",
          "Spline: its docs call it a design tool for making interactive 3D and 2D experiences in the browser, document generating a 3D model from a prompt or an image, and embedding scenes on the web. It fits a designer who wants an interactive scene on a web page.",
        ],
      },
      {
        h2: "Code",
        body: [
          "Coding agents change a designer's way of working more than any other tool here: you look at the working thing, not a description of the drawing. A separate guide walks through the AI web design workflow step by step.",
        ],
        list: [
          "Claude Code: Anthropic describes it as an agentic coding tool that reads your codebase, edits files, runs commands and integrates with your development tools. It is available in the terminal, the IDE, a desktop app and the browser.",
          "v0: Vercel describes v0 as an AI agent that helps anyone create real code and full-stack apps. Its docs cover building interfaces from wireframes or mockups and deploying on Vercel's infrastructure.",
          "The Figma MCP server: connects Figma to a client such as Claude Code. Components, variables and layout reach the code, so the output rests on the real values in the design file.",
        ],
        links: [{ label: "Guide: modern web design with AI", href: "/en/guides/ai-web-design-workflow" }],
      },
      {
        h2: "Writing",
        body: [
          "A designer is not a copywriter, but designing on placeholder text is not right either. Language model assistants are used for headline options, interface microcopy, the flow of a deck and the rationale that goes to the client.",
          "The rule is the same as elsewhere: give the brand's voice and banned phrases up front, ask for several options, and check every sentence carrying a number or a promise against its source. A model can fill a gap with a convincing sentence.",
        ],
      },
      {
        h2: "How to choose",
        body: ["Before a tool enters your team or your own workflow, answer these questions:"],
        list: [
          "Which job does it solve? Without a defined job the tool is not needed.",
          "What is the method of control? Reference images, style locking, regional edits?",
          "Can you take the output into your own file? Layered, vector or code, or a flat image only?",
          "Are the commercial use terms clear, and how are the files you upload used?",
          "Does the output carry provenance data or a watermark, and is that a problem for the client?",
          "How does it connect to what you already use: Figma, Adobe, a code repository?",
        ],
      },
      {
        h2: "Common mistakes",
        body: ["Mistakes that recur while learning these tools:"],
        list: [
          "Trying every new tool and using none of them on a real job.",
          "Working from text alone, with no references, then being surprised that the result is generic.",
          "Correcting the same image over and over. Regenerating from a clean description usually gives a better result.",
          "Delivering generated text and logos unchecked.",
          "Uploading client files before reading the terms.",
          "Treating the tool's output as the final piece. Type, alignment and final colour are still done by hand.",
        ],
        links: [
          { label: "AI tools directory", href: "/en/ai-tools" },
          { label: "Prompt library", href: "/en/prompts" },
        ],
      },
    ],
  },
  {
    key: "idea-to-product-ai",
    slug: "idea-to-digital-product-with-ai",
    title: "From Idea to Digital Product With AI, Step by Step",
    description:
      "Turning an idea into a working digital product with AI: problem definition, scope, a coding agent prototype, data and auth, testing, deploy and manual checks.",
    h1: "How to go from idea to digital product with AI",
    lead: "A coding agent can turn an idea into a working prototype quickly, but a prototype is not a product. The gap closes in the problem definition, the scope, the design of data and sign-in, testing, and what you verify by hand before launch. This guide follows that path in order and says where a professional is needed.",
    published: DATE,
    updated: DATE,
    service: "web-dev",
    work: ["web-development-agent", "modd-ai"],
    keywords: ["build an app with AI", "idea to product with AI", "build an MVP with AI", "Claude Code app", "build an app without coding", "AI coding agent prototype"],
    topics: ["claude-code", "coding", "web-dev", "ai-agents", "productivity"],
    tools: ["website-cost", "seo-meta"],
    prompts: ["claude-code", "ai-agents", "web-design"],
    category: "expert",
    status: "published",
    faq: [
      { q: "Can I ship a product without knowing how to code?", a: "You can ship a prototype. Before a product that stores real user data, takes payments or requires sign-in goes live, someone who can read the code should review permissions, data and secrets." },
      { q: "What is the difference between a prototype and a product?", a: "A prototype shows the happy path. A product also survives wrong input, empty states, slow connections, unauthorised access and a restore from backup. Most of that work is invisible." },
      { q: "Which stack should I choose?", a: "A widely used one with current documentation and a simple route to deployment. An obscure stack leaves the agent guessing and leaves you unable to find the fault." },
      { q: "Is the code an agent writes secure?", a: "Do not assume so. Working code and secure code are different things. Check access control, input validation and secrets by hand, and use the OWASP Top 10 as a starting list." },
    ],
    sources: productSources,
    sections: [
      {
        h2: "The problem first, the screens second",
        body: [
          "The trap in building with AI is speed. Screens appear so fast that you have an app before you have written down what it solves. Building something nobody needs is wasted effort even when it is quick.",
          "Write one page before you open the agent. It clears your own thinking and becomes the context the agent reads.",
        ],
        list: [
          "Who: one kind of user, ideally someone you know by name.",
          "Which task: how they do it today and where it stalls.",
          "The one-line promise: what the product shortens or makes possible for them.",
          "The measure: how you will know it works.",
          "Non-goals: what you are leaving out of the first version on purpose.",
        ],
      },
      {
        h2: "Scope: what is in the first version",
        body: [
          "A first version runs one flow from start to finish. One complete feature, not five half-built ones. Write the scope as the work the user does, not as a list of screens: “signs up, adds a record, sees it in a list, shares it”.",
          "Test every feature with three questions: will the first user need it on day one, does the main flow work without it, and is it hard to add later. Only the things that are hard to add later, meaning the data model, sign-in and permissions, need thought up front.",
        ],
      },
      {
        h2: "Prototyping with a coding agent",
        body: [
          "According to Anthropic's Claude Code docs, you describe what you want in plain language and the agent plans the approach, writes the code across multiple files and verifies that it works. It reads a CLAUDE.md file in the project root at the start of every session, which is where coding standards, architecture decisions and review checklists go. Vercel documents v0 along similar lines, as an agent that helps create interfaces and full-stack apps.",
          "Three recommendations from the Claude Code best practices page apply to anyone building a product: tell the agent what it cannot see, give it a check to run, and enforce the rules that cannot have exceptions.",
        ],
        steps: [
          "Put the problem page and the scope in the repository, and ask the agent to read them and question what is unclear before anything else.",
          "Ask for a plan before code: data model, pages, libraries. Read it and ask about anything you do not follow.",
          "Build one flow end to end. Appearance comes later.",
          "Open and use the app yourself after every step. The agent saying it is done is not a check.",
          "Commit every working step to version control. Do not move on without a point to return to.",
          "Give the agent a check: tests, type checking, a screenshot. Then it can test its own work.",
        ],
        code: {
          lang: "text",
          text: "Read docs/problem.md and docs/scope.md. Do not write code yet.\nFirst give me:\n1. The data model: tables, fields, relations, and who may access each table.\n2. The list of pages and API routes, each mapped to a step in the scope.\n3. Things outside the scope you might be tempted to add: list them, do not build them.\n4. One question for every point you find ambiguous.\nAfter I approve the plan, build the first flow only, and tell me how to test it when you finish.",
        },
      },
      {
        h2: "Data and sign-in",
        body: [
          "This is where a prototype becomes a product. Responsibility starts the moment you hold user data.",
          "Do not have sign-in written from scratch. Use a widely adopted, maintained authentication solution. Check permissions on the server on every request: hiding a button in the interface does not block access. Broken Access Control is the first item in the 2025 edition of the OWASP Top 10.",
          "Read your database provider's security documentation. Supabase, for example, describes Row Level Security as granular authorization rules that run inside the database, and tells you to enable it on every table in an exposed schema. Neon describes a branch as a copy-on-write clone of your data, which lets you develop and test without touching live data. My own ModdTeam studio interface runs on Next.js with Neon and Vercel Blob.",
        ],
        list: [
          "Secrets live in environment variables, never in the repository or in code sent to the browser.",
          "For every table there is a written answer to who reads and who writes.",
          "If you collect personal data, you know which data, why, and how to delete it. For obligations under laws such as the GDPR, ask a lawyer.",
          "Backups exist, and a restore has been tried at least once.",
        ],
        links: [{ label: "ModdTeam case study", href: "/en/work/modd-ai" }],
      },
      {
        h2: "Testing",
        body: [
          "The agent can write tests. Deciding what to test is yours. The happy path is easy to test; what breaks a product sits at the edges.",
          "Playwright is a common choice for end-to-end tests: its docs describe it as an end-to-end test framework for modern web apps that runs on Chromium, WebKit and Firefox. In my own Web Development Agent, Playwright is used for visual verification.",
        ],
        list: [
          "The main flow: from sign-up to result, in a real browser.",
          "Wrong and missing input: an empty form, very long text, the wrong file type.",
          "Permissions: what happens when user A opens the address of user B's record.",
          "Empty and error states: what the screen shows with no data, or when the connection drops.",
          "Phones: small screen, touch, slow connection.",
        ],
        links: [{ label: "Web Development Agent case study", href: "/en/work/web-development-agent" }],
      },
      {
        h2: "Deploy",
        body: [
          "Deployment is three environments, not one button. Vercel's docs define them as local, preview and production: a push to any branch other than the production branch creates a preview at its own URL without affecting the live site, and previews use the Preview environment's variables. The same docs note that the first deployment of a new project is always a production deployment, which is worth knowing before your first push.",
          "The rule: no change reaches production without being seen in a preview. Give previews their own database branch or test data, and do not experiment on live data.",
        ],
      },
      {
        h2: "What to verify by hand before launch",
        body: ["Do not leave this list to the agent. Try every item yourself, in the environment closest to production."],
        steps: [
          "Complete the main flow from start to finish with a new account.",
          "Sign out and open the address of a page that requires sign-in.",
          "With a second account, try to reach the first account's data.",
          "Search the repository, and the code sent to the browser, for secrets.",
          "Submit forms empty, with invalid input and with very long input.",
          "Run Lighthouse, then use the page with the keyboard only. W3C's Easy Checks are a good start.",
          "Check how you will hear about errors: are there logs and alerts?",
          "Try restoring data from a backup.",
          "Check that the privacy notice, cookie notice and contact details are in place.",
        ],
      },
      {
        h2: "Where you need a professional",
        body: [
          "AI speeds up the writing. It does not take over the responsibility. Bring in someone who can read the code and stand behind the result when:",
        ],
        list: [
          "The product handles payments, health, financial or children's data.",
          "There are several roles and permission levels.",
          "It has to connect to other systems, such as accounting, a CRM or company sign-in.",
          "The product grows: performance, running cost and database design.",
          "Legal texts and personal data obligations are involved: that is a lawyer's job.",
          "Brand, interface and experience are what set the product apart: that is a designer's job.",
        ],
        links: [
          { label: "Guide: what is a custom AI agent", href: "/en/guides/what-is-a-custom-ai-agent" },
          { label: "Guide: hiring someone to build a website", href: "/en/guides/hiring-someone-to-build-a-website" },
          { label: "Web development service", href: "/en/services/web-development" },
        ],
      },
    ],
  },
];

export const expertGuidesA: { tr: Guide[]; en: Guide[] } = { tr, en };
