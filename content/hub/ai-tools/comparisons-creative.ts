import type { ComparisonEntry } from "@/content/hub/types";

// Comparisons of the video, image and coding tools. Every product fact here is
// also in creative.ts, build.ts or video-models.ts, read on the makers' own
// pages; nothing is a benchmark or a test result.
const dates = { checked: "2026-12-19", published: "2026-12-19", updated: "2026-12-19", status: "published" as const };

export const creativeComparisons: ComparisonEntry[] = [
  {
    key: "kling-vs-veo",
    a: "kling",
    b: "veo",
    slug: { tr: "kling-mi-veo-mu", en: "kling-vs-veo" },
    title: { tr: "Kling mi Veo mu?", en: "Kling vs Veo" },
    seoTitle: { tr: "Kling mi Veo mu? Süre, ses, format", en: "Kling vs Veo: length, sound and formats" },
    description: {
      tr: "Kling 4.0 ve Veo 3.1'i klip süresi, format, referans görsel, ses ve erişim üzerinden resmî belgelere göre karşılaştır.",
      en: "Kling 4.0 and Veo 3.1 compared on clip length, aspect ratios, references, sound and access, based on the makers' own documentation.",
    },
    answer: {
      tr: "Tek üretimde 30 saniyeye kadar, birden çok plandan oluşan ya da kare formatta bir video istiyorsan Kling 4.0'ı seç. Planları 4, 6 veya 8 saniyelik parçalar hâlinde üretip kurguda birleştireceksen ve Google Cloud altyapısında çalışman gerekiyorsa Veo 3.1 daha uygun. İkisi de ses üretir, referans görsel alır ve ilk ile son kareyi kabul eder.",
      en: "Choose Kling 4.0 when you want up to 30 seconds in one generation, several shots in one clip, or a square format. Veo 3.1 fits better when you build the film from 4, 6 or 8 second shots in the edit and need to work on Google Cloud. Both generate sound, take reference images and accept a first and last frame.",
    },
    rows: {
      tr: [
        { label: "Tek üretimde süre", a: "3 ile 30 saniye arası, 1 saniyelik adımlarla.", b: "4, 6 veya 8 saniye. Referans görselle üretim yalnızca 8 saniye." },
        { label: "Format", a: "21:9, 16:9, 1:1, 9:16.", b: "16:9 ve 9:16." },
        { label: "Çoklu plan", a: "Varsayılan olarak açık: model planları kendi bölüyor.", b: "Okunan sayfalarda belirtilmiyor. Planları ayrı üretip kurguda birleştir." },
        { label: "Referans", a: "Omni Reference ile tek işte en fazla 15 varlık. Ana kare moduyla aynı işte birleşmiyor.", b: "Gemini API belgesine göre en fazla 3 referans görsel." },
        { label: "Filigran", a: "Okunan sayfalarda belirtilmiyor; hesabında kontrol et.", b: "Çıktılar SynthID filigranı taşıyor." },
        { label: "Erişim", a: "Kling AI web ve masaüstü uygulamaları, Kling API.", b: "Google Flow, Google Vids ve Google Cloud." },
      ],
      en: [
        { label: "Length per generation", a: "3 to 30 seconds, in 1-second steps.", b: "4, 6 or 8 seconds. Reference-image generation is 8 seconds only." },
        { label: "Aspect ratios", a: "21:9, 16:9, 1:1, 9:16.", b: "16:9 and 9:16." },
        { label: "Several shots", a: "On by default: the model splits the shots itself.", b: "Not stated on the pages read. Generate shots separately and cut them together." },
        { label: "References", a: "Up to 15 assets per task with Omni Reference. It cannot be combined with keyframes in one task.", b: "Up to 3 reference images, according to the Gemini API doc." },
        { label: "Watermark", a: "Not stated on the pages read; check your account.", b: "Outputs carry a SynthID watermark." },
        { label: "Access", a: "Kling AI on the web and desktop, and the Kling API.", b: "Google Flow, Google Vids and Google Cloud." },
      ],
    },
    chooseA: {
      tr: ["Birkaç planlık bir sahneyi tek seferde denemek istiyorsan.", "Kare ya da 21:9 teslim formatın varsa.", "Çok sayıda ürün veya karakter referansı vereceksen."],
      en: ["You want to try a scene of several shots in one pass.", "You deliver in square or 21:9.", "You need to feed many product or character references."],
    },
    chooseB: {
      tr: ["Planları tek tek onaylayıp kurguda birleştiriyorsan.", "Ekibin zaten Google Cloud kullanıyorsa.", "Negatif promptu ayrı bir alana yazmak istiyorsan."],
      en: ["You approve shots one by one and assemble them in the edit.", "Your team already works on Google Cloud.", "You want a separate negative prompt field."],
    },
    faq: {
      tr: [
        { q: "Aynı prompt ikisinde de çalışır mı?", a: "Sahne, ışık ve kamera tarifi taşınır. Değişen kısım referansların yazımı ve olumsuz ifadeler: Kling referansları @Image1 gibi etiketlerle çağırıyor ve olumsuz talimatı en aza indirmeni öneriyor, Veo ise istemediğin şeyleri negatif prompt alanında liste olarak istiyor." },
        { q: "Mimari render için hangisi?", a: "İkisi de ilk kare olarak render kabul ediyor. Kararı kısa bir denemeyle ver: aynı renderı ve aynı yavaş kamera hareketini ikisine de ver, sonra kat ve pencere sayısını plan boyunca say." },
        { q: "Veo kapanıyor mu?", a: "Gemini API'deki Veo 3.1 Preview 22 Ekim 2026'da kapatıldı ve Google yeni işler için Gemini Omni Flash'i de öneriyor. Genel kullanıma açık Veo 3.1 modelleri Google Cloud'da sunuluyor. Uzun süreli bir iş kuracaksan güncel durumu belgeden kontrol et." },
      ],
      en: [
        { q: "Does the same prompt work in both?", a: "The scene, light and camera description carries over. References and exclusions change: Kling calls assets with tags such as @Image1 and advises keeping negative instructions to a minimum, while Veo takes unwanted things as a list in a negative prompt." },
        { q: "Which one for architectural renders?", a: "Both accept a render as the first frame. Decide with a short trial: give both the same render and the same slow move, then count floors and windows through the shot." },
        { q: "Is Veo being shut down?", a: "The Veo 3.1 Preview in the Gemini API closed on October 22, 2026, and Google also points new work to Gemini Omni Flash. The generally available Veo 3.1 models are offered on Google Cloud. Check the documentation before building something long-lived on it." },
      ],
    },
    topics: ["ai-video", "prompting", "camera"],
    sources: [
      { label: "Kling AI: Kling 4.0 User Guide", url: "https://kling.ai/quickstart/kling-4-model-user-guide" },
      { label: "Google Cloud: Veo 3.1 model page", url: "https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/veo/3-1-generate" },
      { label: "Gemini API: Generate videos with Veo 3.1", url: "https://ai.google.dev/gemini-api/docs/veo" },
    ],
    ...dates,
  },
  {
    key: "seedance-vs-kling",
    a: "seedance",
    b: "kling",
    slug: { tr: "seedance-mi-kling-mi", en: "seedance-vs-kling" },
    title: { tr: "Seedance mi Kling mi?", en: "Seedance vs Kling" },
    seoTitle: { tr: "Seedance mi Kling mi? Video modeli seçimi", en: "Seedance vs Kling: choosing a video model" },
    description: {
      tr: "Seedance 2.5 ve Kling 4.0 süre ve çözünürlükte yakın. Referans sınırları, düzenleme, formatlar ve prompt yazımında nerede ayrıldıklarını gör.",
      en: "Seedance 2.5 and Kling 4.0 are close on length and resolution. See where references, editing, formats and prompt writing set them apart.",
    },
    answer: {
      tr: "Süre ve çözünürlük bu kararı vermez: ikisi de tek üretimde 30 saniyeye ve 4K'ya kadar çıkıyor, çoklu plan ve ses üretiyor. Çok sayıda görsel, video ve ses referansıyla çalışıyor ya da bitmiş videonun belirli bir anını düzeltmek istiyorsan Seedance 2.5'e bak. Birçok ana kare arasında hareket kurmak ya da hareketi bir karakterden diğerine aktarmak istiyorsan Kling'e bak.",
      en: "Length and resolution will not settle this: both reach 30 seconds and 4K in one generation, with several shots and sound. Look at Seedance 2.5 if you work from many image, video and audio references or need to fix one moment of a finished clip. Look at Kling if you want to move between several keyframes or transfer a motion from one character to another.",
    },
    rows: {
      tr: [
        { label: "Referans sınırı", a: "30 görsel, 10 video, 10 ses (Seedance-2.5).", b: "Tek işte en fazla 15 varlık; en çok 10 görsel ve 5 video." },
        { label: "Format", a: "21:9, 16:9, 4:3, 1:1, 3:4, 9:16.", b: "21:9, 16:9, 1:1, 9:16." },
        { label: "Ana kareler", a: "İlk kare, ilk ve son kare. Çıktı ilk karenin oranını alır.", b: "En fazla 10 ana kare. Referans modu ile aynı işte kullanılamıyor." },
        { label: "Düzenleme", a: "Zaman damgasıyla videonun belirli bir anını promptla değiştirme.", b: "Motion Control ile hareket referansını başka bir karaktere aktarma." },
        { label: "Planları yazma", a: "Zaman damgası ya da “Shot N” ile böl.", b: "Varlıkların rolü, genel ayarlar, zamanlı olay sırası, sonra ses." },
        { label: "Geliştirici erişimi", a: "BytePlus ModelArk API.", b: "Kling AI API." },
      ],
      en: [
        { label: "Reference limits", a: "30 images, 10 videos, 10 audio clips (Seedance-2.5).", b: "Up to 15 assets per task, with at most 10 images and 5 videos." },
        { label: "Aspect ratios", a: "21:9, 16:9, 4:3, 1:1, 3:4, 9:16.", b: "21:9, 16:9, 1:1, 9:16." },
        { label: "Keyframes", a: "First frame, or first and last. The output follows the first frame's ratio.", b: "Up to 10 keyframes. Cannot be used with references in the same task." },
        { label: "Editing", a: "Timestamp editing: change one moment of a video with a prompt.", b: "Motion Control: transfer a motion reference to another character." },
        { label: "Writing the shots", a: "Split with timestamps or “Shot N”.", b: "Asset roles, overall settings, a timed sequence of events, then audio." },
        { label: "Developer access", a: "BytePlus ModelArk API.", b: "Kling AI API." },
      ],
    },
    chooseA: {
      tr: ["Elinde çok sayıda ürün, stil ve ses referansı varsa.", "4:3 ya da 3:4 teslim edeceksen.", "Onaylanan videoda tek bir anı düzeltmen gerekiyorsa."],
      en: ["You have many product, style and audio references.", "You deliver in 4:3 or 3:4.", "You need to correct one moment of an approved clip."],
    },
    chooseB: {
      tr: ["Hareketi birkaç ana kareyle adım adım kurmak istiyorsan.", "Bir hareket referansını başka bir karaktere taşıyacaksan.", "macOS ya da Windows masaüstü uygulaması istiyorsan."],
      en: ["You want to build the motion through several keyframes.", "You need to carry a motion reference onto another character.", "You want a macOS or Windows desktop app."],
    },
    faq: {
      tr: [
        { q: "Gerçek kişilerin yüzünü kullanabilir miyim?", a: "BytePlus, gerçek insan yüzü içeren referans görsel ve videonun doğrudan yüklenemediğini yazıyor ve portre için ayrı yollar sunuyor. Hangi aracı seçersen seç, görseldeki kişinin izni gerekir." },
        { q: "İkisini adil biçimde nasıl denerim?", a: "Aynı ilk kareyi, aynı tek kamera hareketini ve aynı süreyi ver. Her birinden üç üretim al. Ürünün ya da binanın biçimi bozulan üretimleri say, sonra kullanılabilir plan başına harcanan krediyi karşılaştır." },
        { q: "Yeni sürümler bu tabloyu değiştirir mi?", a: "Evet. Kling 4.5 Preview ve Seedance 2.6 duyurulmuş durumda; bu sayfa genel erişimde olan 4.0 ve 2.5 sürümlerini anlatıyor. Kontrol tarihi sayfada yazıyor." },
      ],
      en: [
        { q: "Can I use real people's faces?", a: "BytePlus says reference images and videos containing real human faces cannot be uploaded directly, and offers separate routes for portraits. Whichever tool you pick, you need the person's permission." },
        { q: "How do I test them fairly?", a: "Give both the same first frame, one identical camera move and the same length. Take three generations from each. Count the ones where the product or building changes shape, then compare credits spent per usable shot." },
        { q: "Will newer versions change this table?", a: "Yes. Kling 4.5 Preview and Seedance 2.6 have been announced; this page covers 4.0 and 2.5, the versions open for general use. The date of the last check is on the page." },
      ],
    },
    topics: ["ai-video", "prompting", "camera"],
    sources: [
      { label: "BytePlus ModelArk: Seedance 2.5 series tutorial", url: "https://docs.byteplus.com/en/docs/ModelArk/seedance-2-5" },
      { label: "BytePlus ModelArk: Seedance 2.5 prompt guide", url: "https://docs.byteplus.com/en/docs/ModelArk/seedance-2-5-prompt-guide" },
      { label: "Kling AI: Kling 4.0 User Guide", url: "https://kling.ai/quickstart/kling-4-model-user-guide" },
    ],
    ...dates,
  },
  {
    key: "midjourney-vs-flux",
    a: "midjourney",
    b: "flux",
    slug: { tr: "midjourney-mi-flux-mu", en: "midjourney-vs-flux" },
    title: { tr: "Midjourney mi FLUX mu?", en: "Midjourney vs FLUX" },
    seoTitle: { tr: "Midjourney mi FLUX mu? Görsel üretimi", en: "Midjourney vs FLUX for image generation" },
    description: {
      tr: "Görsel dil arayan tasarımcı ile görsel üretimini uygulamaya bağlayan ekip farklı araç ister. Midjourney ve FLUX'ı buna göre karşılaştır.",
      en: "A designer looking for a visual language and a team wiring images into an app need different tools. Compare Midjourney and FLUX on that basis.",
    },
    answer: {
      tr: "Bir kampanyanın görsel dilini arıyor ve arayüzde deneyerek ilerliyorsan Midjourney'yi seç: moodboard ve stil referansları bunun için var. Görsel üretimini bir uygulamaya bağlayacak, yerleşimi kutu ve maskeyle belirleyecek ya da modeli kendi sunucunda çalıştıracaksan FLUX'ı seç.",
      en: "Choose Midjourney when you are searching for a campaign's look and want to work by trying things in an interface: moodboards and style references exist for that. Choose FLUX when images have to come from an app, when layout is set with boxes and masks, or when the model must run on your own server.",
    },
    rows: {
      tr: [
        { label: "Çalışma yeri", a: "Web sitesi ve Discord.", b: "API; denemek için tarayıcıda Playground ve FLUX Studio." },
        { label: "Ödeme biçimi", a: "Abonelik. İlk görselden önce plan gerekiyor.", b: "Kullandıkça ödeme, abonelik yok." },
        { label: "Stili yönlendirme", a: "Kişiselleştirme profilleri, moodboard ve stil referansları.", b: "Çoklu referans: istek başına 10 görsele kadar." },
        { label: "Yerleşimi yönlendirme", a: "Görseli metin talimatıyla düzenleme.", b: "Sınırlayıcı kutu, boyanmış maske ve yazılı talimat." },
        { label: "Kendi sunucunda", a: "Belgelerinde böyle bir seçenek yok.", b: "Açık ağırlıklı modellerle mümkün; lisans koşulları ayrı." },
        { label: "Gizlilik", a: "Stealth Mode yalnızca Pro ve Mega planlarda.", b: "Kendi altyapında çalıştırırsan üretim sende kalır." },
      ],
      en: [
        { label: "Where you work", a: "The website and Discord.", b: "The API, with a browser Playground and FLUX Studio for trying it." },
        { label: "How you pay", a: "Subscription. A plan is needed before the first image.", b: "Pay per use, no subscription." },
        { label: "Steering style", a: "Personalization profiles, moodboards and style references.", b: "Multiple references: up to 10 images per request." },
        { label: "Steering layout", a: "Editing an image with a text instruction.", b: "Bounding boxes, painted masks and written instructions." },
        { label: "On your own server", a: "Not an option in its documentation.", b: "Possible with the open-weight models, under separate licence terms." },
        { label: "Privacy", a: "Stealth Mode on Pro and Mega plans only.", b: "Generation stays with you if you run it on your own infrastructure." },
      ],
    },
    chooseA: {
      tr: ["Marka filmi ya da kampanya için görsel dünya arıyorsan.", "Kod yazmadan çalışacaksan.", "Görselden kısa videoya aynı sayfada geçmek istiyorsan."],
      en: ["You are developing the look of a brand film or campaign.", "You will not write code.", "You want to go from image to short video on the same page."],
    },
    chooseB: {
      tr: ["Ürün görsellerini toplu ve aynı yerleşimle üreteceksen.", "Üretimi bir otomasyona ya da siteye bağlayacaksan.", "Verinin kendi altyapında kalması gerekiyorsa."],
      en: ["You produce product images in batches with the same layout.", "Generation is part of an automation or a website.", "Data has to stay on your own infrastructure."],
    },
    faq: {
      tr: [
        { q: "İkisini birlikte kullanmak mantıklı mı?", a: "Evet, sık işleyen bir bölüşüm: görsel dili Midjourney'de ara, seçtiğin kareleri referans vererek çok sayıda çeşidi FLUX ile üret. Her iki hizmetin kullanım koşullarını ticari işten önce oku." },
        { q: "Görselin içine Türkçe yazı yazabilir miyim?", a: "Midjourney V9'un metni daha güvenilir yazdığını belirtiyor, ama ğ, ş, ı gibi harfleri her çıktıda kontrol etmen gerekir. Yayına çıkacak başlığı tasarım programında ayrıca dizmek daha güvenli." },
      ],
      en: [
        { q: "Does it make sense to use both?", a: "Yes, as a division of labour: look for the visual language in Midjourney, then feed the chosen frames to FLUX as references to produce many variations. Read both services' terms before commercial work." },
        { q: "Can I put text inside the image?", a: "Midjourney says V9 renders text more reliably, but check every letter in every output. For a headline that will be published, setting the type in a design program is safer." },
      ],
    },
    topics: ["ai-image", "prompting"],
    sources: [
      { label: "Midjourney docs: Version", url: "https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version" },
      { label: "Midjourney docs: Comparing Midjourney Plans", url: "https://docs.midjourney.com/hc/en-us/articles/27870484040333-Comparing-Midjourney-Plans" },
      { label: "BFL docs: FLUX 3.1 Image overview", url: "https://docs.bfl.ml/flux_3_1/flux31_image_overview.md" },
      { label: "Black Forest Labs: Pricing", url: "https://bfl.ai/pricing" },
    ],
    ...dates,
  },
  {
    key: "cursor-vs-claude-code",
    a: "cursor",
    b: "claude-code",
    slug: { tr: "cursor-mi-claude-code-mu", en: "cursor-vs-claude-code" },
    title: { tr: "Cursor mı Claude Code mu?", en: "Cursor vs Claude Code" },
    seoTitle: { tr: "Cursor mı Claude Code mu? Kodlama ajanı", en: "Cursor vs Claude Code: which coding agent" },
    description: {
      tr: "Adı Grok Build olan Cursor ile Claude Code'u çalışma yeri, ücretsiz erişim, model seçimi ve proje kuralları üzerinden karşılaştır.",
      en: "Cursor, now named Grok Build, and Claude Code compared on where you work, free access, model choice and project rules.",
    },
    answer: {
      tr: "Kodu satır satır görerek, düzenleyicide tamamlama ve fark görünümüyle çalışmak istiyorsan Cursor ile başla; ücretsiz planı denemeye yeter. Terminalde çalışan, betiklere ve CI'a bağlanan bir ajana iş devretmek istiyorsan Claude Code'u seç; bunun için ücretli erişim gerekiyor. Cursor 30 Kasım 2026'dan beri Grok Build adını taşıyor.",
      en: "Start with Cursor if you want to see the code line by line, with completion and a diff view in an editor; its free plan is enough for a trial. Choose Claude Code if you want to hand work to an agent that lives in the terminal and plugs into scripts and CI; it needs paid access. Cursor has been called Grok Build since 30 November 2026.",
    },
    rows: {
      tr: [
        { label: "Çalışma biçimi", a: "Masaüstü uygulaması: Agent, sohbet ve Tab ile kod tamamlama.", b: "Terminal; VS Code ve JetBrains eklentileri, masaüstü ve web." },
        { label: "Ücretsiz deneme", a: "Free plan temel özellikleri sınırlı kullanımla içeriyor.", b: "Ücretsiz Claude planına dahil değil." },
        { label: "Model seçimi", a: "Birinci taraf modeller; üçüncü taraf modeller plana bağlı.", b: "Anthropic'in Claude modelleri." },
        { label: "Önce plan", a: "Plan Mode plan yazar ve onayını bekler.", b: "İzin modları neyin sorulmadan yapılacağını belirler." },
        { label: "Proje kuralları", a: "Rules, Skills, Hooks ve MCP.", b: "CLAUDE.md, skill'ler, hook'lar ve MCP." },
        { label: "Uzaktan çalışma", a: "Bulut ajanları ayrı dalda çalışır; Free ve Plus planlarında yok.", b: "Web üzerinden ve CI içinde çalışır; zamanlanmış görevleri var." },
      ],
      en: [
        { label: "Way of working", a: "A desktop app with Agent, chat and Tab completion.", b: "The terminal, plus VS Code and JetBrains extensions, desktop and web." },
        { label: "Trying it free", a: "The Free plan has the core features with limited usage.", b: "Not part of the free Claude plan." },
        { label: "Model choice", a: "First-party models; third-party ones depend on the plan.", b: "Anthropic's Claude models." },
        { label: "Planning first", a: "Plan Mode writes a plan and waits for approval.", b: "Permission modes set what it may do without asking." },
        { label: "Project rules", a: "Rules, Skills, Hooks and MCP.", b: "CLAUDE.md, skills, hooks and MCP." },
        { label: "Working remotely", a: "Cloud agents work on a separate branch; not in Free and Plus.", b: "Runs on the web and in CI, with scheduled tasks." },
      ],
    },
    chooseA: {
      tr: ["Kodu çoğunlukla kendin yazıyor, tamamlama istiyorsan.", "Ödeme yapmadan denemek istiyorsan.", "Farklı üreticilerin modelleri arasında geçmek istiyorsan."],
      en: ["You write most of the code yourself and want completion.", "You want to try it without paying.", "You want to switch between models from different makers."],
    },
    chooseB: {
      tr: ["Terminalde rahatsan ve işi bütün olarak devretmek istiyorsan.", "Ajanı betik ya da CI içinde çalıştıracaksan.", "Zaten ücretli bir Claude aboneliğin varsa."],
      en: ["You are comfortable in a terminal and want to delegate whole tasks.", "You will run the agent in scripts or CI.", "You already pay for a Claude subscription."],
    },
    faq: {
      tr: [
        { q: "İkisi aynı projede kullanılabilir mi?", a: "Evet, ikisi de aynı dosyalarda çalışır. Aynı anda aynı dallarda çalıştırma: birinin değişikliğini kaydedip gözden geçirdikten sonra diğerine geç. Kuralları tek yerde tutmak için ortak talimatları kısa bir belgede topla." },
        { q: "Kod bilmeyen biri hangisiyle başlamalı?", a: "Değişikliği görsel olarak görmek istiyorsa masaüstü uygulaması olan bir araçla. Hangisi olursa olsun yayına almadan önce girişleri, ödeme ve kişisel veri bölümlerini bilen birine kontrol ettir." },
        { q: "Nasıl denerim?", a: "Kendi projenden küçük ve gerçek bir hata seç. İkisine de aynı açıklamayı ver, düzeltmeden önce hatayı gösteren bir test yazmasını iste. Testin geçip geçmediğine, değişen satır sayısına ve senin kaç kez araya girdiğine bak." },
      ],
      en: [
        { q: "Can I use both on one project?", a: "Yes, both work on the same files. Do not run them on the same branch at the same time: commit and review one agent's changes before moving to the other. Keep shared instructions in one short document so the rules stay in one place." },
        { q: "Which should a non-developer start with?", a: "One with a desktop app, if seeing the change matters. Either way, have someone who knows the subject check sign-in, payment and personal data before anything goes live." },
        { q: "How should I try them?", a: "Pick a small, real bug from your own project. Give both the same description and ask for a test that shows the bug before the fix. Look at whether the test passes, how many lines changed and how often you had to step in." },
      ],
    },
    topics: ["coding", "claude-code", "web-dev"],
    sources: [
      { label: "Grok news: Cursor is now Grok Build", url: "https://grok.com/news/cursor-is-now-grok-build" },
      { label: "Grok Build docs: Pricing and plans", url: "https://docs.grok.com/build/agents-window/help/account-and-billing/pricing" },
      { label: "Claude Code docs: Overview", url: "https://code.claude.com/docs/en/overview" },
      { label: "Claude pricing", url: "https://claude.com/pricing" },
    ],
    ...dates,
  },
];
