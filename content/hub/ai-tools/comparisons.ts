import type { ComparisonEntry } from "@/content/hub/types";
import { creativeComparisons } from "./comparisons-creative";

export const comparisonList: ComparisonEntry[] = [
  {
    key: "make-vs-n8n",
    a: "make",
    b: "n8n",
    slug: { tr: "make-mi-n8n-mi", en: "make-vs-n8n" },
    title: { tr: "Make mi n8n mi?", en: "Make vs n8n" },
    seoTitle: { tr: "Make mi n8n mi? Otomasyon seçimi", en: "Make vs n8n for workflow automation" },
    description: {
      tr: "Formdan bildirim gönderen bir akış için Make ve n8n seçeneklerini kurulum, bakım ve test yükü üzerinden karşılaştır.",
      en: "Compare Make and n8n for a form notification workflow. Weigh setup, maintenance and testing before choosing where to run it.",
    },
    answer: {
      tr: "Bir formu ekip bildirimine bağlamak için görsel bir deneme yapmak istiyorsan Make ile başla. Akışı kendi sunucunda çalıştırman gerekiyorsa n8n seç. Sunucu yönetmek istemiyorsan n8n Cloud seçeneğini de dene.",
      en: "Start with Make for a visual prototype that turns form submissions into team alerts. Choose n8n if the workflow must run on your infrastructure. For a managed n8n trial, use n8n Cloud.",
    },
    rows: {
      tr: [
        {
          label: "İlk kurulum",
          a: "Görsel düzenleyicide tetikleyiciyle bildirim adımını bağla.",
          b: "Önce n8n Cloud veya kendi sunucunu seç.",
        },
        {
          label: "Deneme",
          a: "Ücretsiz plandaki kredi tüketimini kaydet.",
          b: "Cloud denemesi veya kendi ortamında Community sürümü.",
        },
        {
          label: "İşletme",
          a: "Her form için çalışan adımları ve toplam krediyi izle.",
          b: "Kendi ortamında güncelleme, yedek ve kesinti sorumlularını belirle.",
        },
      ],
      en: [
        {
          label: "Setup",
          a: "Link the trigger to an alert in the visual builder.",
          b: "Choose n8n Cloud or a self-hosted instance first.",
        },
        { label: "Pilot", a: "Measure credit use on the free plan.", b: "Try Cloud or run the Community edition yourself." },
        {
          label: "Operations",
          a: "Track steps and credit usage per form submission.",
          b: "If self-hosting, assign owners for updates, backups and outages.",
        },
      ],
    },
    chooseA: {
      tr: ["İlk denemeyi görsel düzenleyicide kurmak istiyorsan.", "Ekip kredi tüketimini düzenli izleyebiliyorsa."],
      en: ["You want to prototype in a visual editor.", "Your team can monitor credit usage."],
    },
    chooseB: {
      tr: ["Kendi altyapında çalıştırmak zorundaysan.", "Kurulum ve bakım için teknik desteğin varsa."],
      en: ["You need control of the hosting environment.", "You have engineering support for setup and maintenance."],
    },
    faq: {
      tr: [
        {
          q: "Aynı akışı nasıl karşılaştırırım?",
          a: "İki deneme ortamında aynı örnek formu çalıştır. Bir kaydı iki kez gönder, sonra hedefi geçici olarak kapat. Hata kaydını bulma süreni ve tekrarlanan bildirimleri karşılaştır.",
        },
      ],
      en: [
        {
          q: "How can I run a fair pilot?",
          a: "Use identical sample forms in two sandboxes. Replay a submission and simulate an unavailable destination. Compare duplicate alerts and time to locate the failure.",
        },
      ],
    },
    topics: ["automation", "ai-agents"],
    sources: [
      { label: "Make", url: "https://www.make.com/pricing" },
      { label: "n8n", url: "https://docs.n8n.io/choose-how-to-use-n8n" },
    ],
    checked: "2026-12-18",
    published: "2026-12-18",
    updated: "2026-12-18",
    status: "published",
  },
  {
    key: "chatgpt-vs-claude",
    a: "chatgpt",
    b: "claude",
    slug: { tr: "chatgpt-mi-claude-mu", en: "chatgpt-vs-claude" },
    title: { tr: "ChatGPT mi Claude mu?", en: "ChatGPT vs Claude" },
    seoTitle: { tr: "ChatGPT mi Claude mu? Kampanya raporu hazırlama", en: "ChatGPT vs Claude for campaign reporting" },
    description: {
      tr: "Kampanya verilerini ChatGPT ile grafiğe, Claude ile etkileşimli bir rapora dönüştür. İki yöntemi aynı örnek verilerle nasıl sınayacağını gör.",
      en: "Compare a chart in ChatGPT with an interactive report in Claude. Use a sample campaign to check totals, filters and conversion rates.",
    },
    answer: {
      tr: "Kampanya tablosundaki sayıları kontrol edip sunuma bir grafik ekleyeceksen ChatGPT ile başla. Müşterin toplantıda kanalları tek tek seçip sonucu görmek istiyorsa Claude’da etkileşimli bir rapor hazırlamayı dene. Kararı vermeden önce ikisinin de toplam dönüşüm oranını doğru hesapladığını kontrol et.",
      en: "Start with ChatGPT if you need to check a campaign spreadsheet and take a chart into a meeting. Try a Claude artifact if the client wants to switch channels and explore the figures during the meeting. Check the overall conversion rate by hand before presenting either result.",
    },
    rows: {
      tr: [
        {
          label: "İlk adım",
          a: "CSV dosyasını yükle. Her kanal için tıklama ve başvuru sayılarını topla.",
          b: "Örnek kanal verilerini ver. Artifacts ile kanal seçicisi olan bir rapor iste.",
        },
        {
          label: "İnceleme",
          a: "Web önizlemesinde bir sütun seçerek veya adını yazarak eksik değerleri sor.",
          b: "Sohbetin yanındaki raporda tek bir kanal seç. Toplamların ve grafiğin birlikte değiştiğine bak.",
        },
        {
          label: "Toplantı çıktısı",
          a: "Grafiğin menüsünde görsel indirme seçeneği varsa PNG olarak kaydet.",
          b: "Düzenlenebilir raporu aç. Sunum gerekiyorsa Claude Slides ile slaytları PowerPoint veya PDF olarak dışa aktar.",
        },
        {
          label: "Son kontrol",
          a: "Grafiğin altına ölçüm dönemini ve oranı hesaplarken kullandığın paydayı yaz.",
          b: "Bir kanal seçtikten sonra tüm kanallara dön. İlk toplamın geri geldiğini doğrula.",
        },
      ],
      en: [
        {
          label: "Starting point",
          a: "Upload a CSV and ask for clicks and enquiries grouped by channel.",
          b: "Give Claude sample channel figures and request an artifact with a channel selector.",
        },
        {
          label: "Investigation",
          a: "Select a column in the web preview or name it in the chat to check for missing values.",
          b: "Pick one channel in the report beside the chat. Check that the chart and totals update together.",
        },
        {
          label: "Handoff",
          a: "Where the chart offers an image download, save the PNG for your deck.",
          b: "Open the editable report for the meeting. For a deck, use Claude Slides and export to PowerPoint or PDF.",
        },
        {
          label: "Final check",
          a: "Caption the chart with the reporting period and the denominator used for the rate.",
          b: "Switch from a single channel back to all channels. The original totals should return.",
        },
      ],
    },
    chooseA: {
      tr: [
        "Önce hangi satırların toplamı değiştirdiğini bulman gerekiyorsa.",
        "Teslim edeceğin dosyada tek bir sabit grafik yeterliyse.",
      ],
      en: ["You need to identify which rows changed a total.", "The final report only needs one static chart."],
    },
    chooseB: {
      tr: [
        "Toplantıda aynı veriyi farklı kanal seçimleriyle göstereceksen.",
        "Raporu birkaç tur düzenleyip aynı çalışma üzerinden devam edeceksen.",
      ],
      en: [
        "You want to demonstrate several channel selections in one meeting.",
        "You expect to revisit the report and refine its controls over several rounds.",
      ],
    },
    faq: {
      tr: [
        {
          q: "İki araca da hangi örnek veriyi verebilirim?",
          a: "A kanalında 100 tıklama ve 10 başvuru, B kanalında 900 tıklama ve 18 başvuru olduğunu yaz. Toplamda 1.000 tıklamadan 28 başvuru gelir. Doğru oran %2,8. Sonuç %6 çıkarsa araç iki kanalın oranlarını doğrudan ortalamış demektir.",
        },
        {
          q: "Tıklaması olmayan bir kanalı nasıl gösteririm?",
          a: "Üçüncü bir kanala sıfır tıklama ve sıfır başvuru ekle. Bu kanalın oranı tanımsız olduğu için hücreye çizgi koymasını iste. Toplam oran %2,8 kalmalı.",
        },
        {
          q: "Claude’da raporu neden düzenleyemiyorum?",
          a: "Sohbet içinde bir Artifact oluşturmak veya düzenlemek için dosya oluşturma ve kod çalıştırma iznini kontrol et. Kurumsal hesaplarda ekip yöneticisi şablonlara erişimi sınırlayabilir.",
        },
      ],
      en: [
        {
          q: "What sample should I give both assistants?",
          a: "Use 100 clicks and 10 enquiries for channel A, then 900 clicks and 18 enquiries for B. Across both channels, 28 enquiries from 1,000 clicks gives 2.8%. A result of 6% means the two channel rates were averaged without weighting by clicks.",
        },
        {
          q: "How should the report handle zero clicks?",
          a: "Add a third channel with zero clicks and zero enquiries. Ask for a dash in its rate cell because the denominator is zero. The combined rate should stay at 2.8%.",
        },
        {
          q: "Why can’t I edit the report in Claude?",
          a: "Check whether file creation and code execution are enabled for creating or editing artifacts in chat. An organisation administrator can also restrict template access.",
        },
      ],
    },
    topics: ["marketing", "productivity", "presentation"],
    sources: [
      {
        label: "OpenAI · Data analysis in ChatGPT",
        url: "https://help.openai.com/en/articles/9213685-extracting-insights-with-chatgpt-data-analysis",
      },
      {
        label: "Anthropic · Claude Artifacts",
        url: "https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them",
      },
    ],
    checked: "2026-12-18",
    published: "2026-12-18",
    updated: "2026-12-18",
    status: "published",
  },
  {
    key: "claude-vs-gemini",
    a: "claude",
    b: "gemini",
    slug: { tr: "claude-mu-gemini-mi", en: "claude-vs-gemini" },
    title: { tr: "Claude mu Gemini mi?", en: "Claude vs Gemini" },
    seoTitle: { tr: "Claude mu Gemini mi? Proje özeti ve sunum", en: "Claude vs Gemini for creative briefs and slides" },
    description: {
      tr: "Bir proje özetini Claude ve Gemini ile sunuma hazırla. Google Dokümanlar, Slaytlar ve PowerPoint tesliminde hangi adımları izleyeceğini gör.",
      en: "Turn a creative brief into a deck with Claude or Gemini. Compare revision steps and handoff to Google Docs, Google Slides and PowerPoint.",
    },
    answer: {
      tr: "Müşterin metni Google Dokümanlar’da, sunumu Google Slaytlar’da düzenleyecekse Gemini Canvas ile başla. Sunumu Claude içinde düzenleyip müşteriye PowerPoint dosyası teslim edeceksen Claude Slides’ı dene. İkisini de ekibin son değişikliği yapacağı uygulamada kontrol et.",
      en: "Choose Gemini Canvas when the client will edit the copy in Google Docs and the deck in Google Slides. Try Claude Slides if you want to edit and present in Claude, then deliver a PowerPoint file. Open the result in the client’s editor before signing off.",
    },
    rows: {
      tr: [
        {
          label: "Proje özeti",
          a: "Claude Docs şablonunda amaç, hedef kitle ve teslimleri ekipçe düzenle.",
          b: "Canvas’ta metni aç. Bir paragraf seçip yalnızca o bölümü kısaltmasını iste.",
        },
        {
          label: "Sunuma geçiş",
          a: "Sohbetteki notlardan Claude Slides ile sunum oluştur. Tek bir slaytı doğrudan düzenle.",
          b: "Canvas’a sunum istediğini yaz. Her slaytın başlığını ve içeriğini tarif et.",
        },
        {
          label: "Düzenlenebilir teslim",
          a: "Sunumu PowerPoint dosyasına aktar.",
          b: "Metni yeni bir Google dokümanına, sunumu Google Slaytlar’a aktar.",
        },
        {
          label: "Sabit kopya",
          a: "Onaylanan slaytları PDF olarak dışa aktar.",
          b: "Canvas’taki sunumu PDF olarak dışa aktar.",
        },
      ],
      en: [
        {
          label: "Creative brief",
          a: "Use the Docs template to co-edit the objective, audience and deliverables with your team.",
          b: "Open the draft in Canvas. Select one paragraph and ask Gemini to shorten just that passage.",
        },
        {
          label: "Deck creation",
          a: "Turn notes from the conversation into Claude Slides and edit an individual slide directly.",
          b: "Request a slide deck in Canvas. Specify a title and purpose for each slide.",
        },
        {
          label: "Editable handoff",
          a: "Export the deck as a PowerPoint file.",
          b: "Send the copy to a new Google Doc and the deck to Google Slides.",
        },
        { label: "Fixed copy", a: "Export the approved slides as a PDF.", b: "Export the Canvas deck as a PDF." },
      ],
    },
    chooseA: {
      tr: [
        "Metni ekibinle Claude Docs içinde birlikte yazacaksan.",
        "Toplantıyı Claude üzerinden yürütüp sonrasında PowerPoint dosyası göndereceksen.",
      ],
      en: [
        "Your team will co-write the brief in Claude Docs.",
        "You plan to present in Claude and send a PowerPoint file afterwards.",
      ],
    },
    chooseB: {
      tr: [
        "Onay sürecin Google Dokümanlar’daki metinle başlıyorsa.",
        "Müşterinin son düzenlemeleri doğrudan Google Slaytlar’da yapması gerekiyorsa.",
      ],
      en: ["Sign-off starts with a draft in Google Docs.", "The client needs to make last-minute changes in Google Slides."],
    },
    faq: {
      tr: [
        {
          q: "İki araçta aynı işi nasıl denerim?",
          a: "Şu örneği ikisine de ver. “Bir kahve dükkânının açılışı için üç slayt hazırla. İlkinde mahalle sakinlerini, ikincide tadım davetini, üçüncüde tek dikey video teslimini anlat. Tarih ve bütçeyi açık bırak.” Ardından tadımı atölyeyle değiştir. Diğer iki slaytın aynı kaldığını kontrol et.",
        },
        {
          q: "Dışa aktardıktan sonra neye bakmalıyım?",
          a: "En uzun başlığı iki kelime uzat, bir görseli değiştir ve dosyayı yeniden aç. Metin taşması, kaymış satırlar ve düzenlenemeyen alanlar için gereken düzeltme süresini karşılaştır.",
        },
        {
          q: "Sadece onay alacaksam hangisini seçeyim?",
          a: "İkisi de sunumu PDF olarak verebilir. Onayı alacak kişi dosyada değişiklik yapmayacaksa mevcut taslağının bulunduğu araçtan devam et.",
        },
      ],
      en: [
        {
          q: "How can I test revisions fairly?",
          a: "Give both tools the same brief. “Make three slides for a coffee shop opening. Cover local residents, a tasting invitation and one vertical video deliverable, in that order. Leave dates and budget open.” Replace the tasting with a workshop. Check that slides one and three stayed intact.",
        },
        {
          q: "What should I inspect after export?",
          a: "Add two words to the longest heading, replace one image and reopen the deck. Compare the time spent fixing text overflow, line breaks and elements that no longer edit as expected.",
        },
        {
          q: "What if I only need approval?",
          a: "Both can export a slide deck to PDF. If the reviewer only needs to read it, stay in the tool that already holds your draft.",
        },
      ],
    },
    topics: ["writing", "presentation", "productivity"],
    sources: [
      {
        label: "Anthropic · Claude Docs and Slides",
        url: "https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them",
      },
      { label: "Google · Gemini Canvas", url: "https://support.google.com/gemini/answer/16047321?hl=en" },
    ],
    checked: "2026-12-18",
    published: "2026-12-18",
    updated: "2026-12-18",
    status: "published",
  },
  ...creativeComparisons,
];
