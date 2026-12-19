import type { Guide } from "@/content/guides";

// Traffic guides, set B: how-to articles (AI commercial production, building a
// site with Claude Code, building an AI agent, logo animation, cinematic video
// prompts). Every statement about a third-party product was read on the
// maker's own page on 2026-12-18/19 and that page is in `sources`. No owner
// prices, results or timelines. `key` pairs the TR and EN articles.

const DATE = "2026-12-19";
const base = { published: DATE, updated: DATE, category: "traffic", status: "published" } satisfies Partial<Guide>;
const lines = (...l: string[]) => l.join("\n");

// ── 1. How to make a commercial with AI (production how-to) ────────────────
// The existing "ai-commercial" article explains the process to a buyer; this
// one is the working procedure: brief, shot list, frames, generation, edit,
// sound and delivery files.
const commercial = {
  ...base,
  key: "ai-commercial-production",
  service: "ai-art",
  work: ["oneavex-ai-studio"],
  topics: ["ai-video", "marketing", "cinematic", "prompting", "audio"],
  tools: ["video-prompt", "camera-moves", "aspect-ratio", "video-cost"],
  prompts: ["ai-video", "product", "cinematic"],
  sources: [
    { label: "Google Cloud · Veo 3.1 model page", url: "https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/veo/3-1-generate" },
    { label: "Google Cloud · Generate videos from reference images", url: "https://docs.cloud.google.com/gemini/platform/models/video/generate-videos-from-references" },
    { label: "Google Cloud · Video generation prompt guide", url: "https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide" },
    { label: "Kling AI · Kling 4.0 user guide", url: "https://kling.ai/quickstart/kling-4-model-user-guide" },
    { label: "YouTube Help · Recommended upload encoding settings", url: "https://support.google.com/youtube/answer/1722171?hl=en" },
    { label: "YouTube Help · Disclosing altered or synthetic content", url: "https://support.google.com/youtube/answer/14328491?hl=en" },
    { label: "Instagram Help · Reels size and aspect ratio", url: "https://www.facebook.com/help/instagram/1038071743007909" },
    { label: "Meta Ads Guide · Instagram Reels video ads", url: "https://www.facebook.com/business/ads-guide/update/video/instagram-reels" },
    { label: "Meta · Labeling AI-generated content", url: "https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/" },
    { label: "TikTok · AI-generated content", url: "https://www.tiktok.com/safety/en/policies-and-engagement/supporting-responsible-transparent-ai-generated-content" },
  ],
} satisfies Partial<Guide>;

const commercialTr: Guide = {
  ...commercial,
  slug: "yapay-zeka-ile-reklam-filmi-nasil-yapilir",
  title: "Yapay Zekâ ile Reklam Filmi Nasıl Yapılır?",
  h1: "Yapay zekâ ile reklam filmi nasıl yapılır?",
  description:
    "Yapay zekâ ile reklam filmi üretiminin adımları: brief, çekim listesi, referans kareler, üretim, tutarlılık, kurgu, ses ve teslim formatları.",
  keywords: ["yapay zekâ ile reklam filmi", "AI reklam filmi nasıl yapılır", "yapay zekâ video prodüksiyon", "çekim listesi", "referans kare", "reklam filmi teslim formatları"],
  lead: "Yapay zekâ ile reklam filmi, tek bir prompttan çıkmaz: bir sayfalık brief yazılır, film birkaç saniyelik çekimlere bölünür, her çekimin karesi önce durağan görsel olarak onaylanır, sonra bu kareler videoya çevrilir ve film kurguda, sesle birlikte kurulur. Logo, ürün adı ve yasal metinler modele bırakılmaz, kurguda gerçek dosyalardan eklenir.",
  sections: [
    {
      h2: "Araç açmadan önce: bir sayfalık brief",
      body: ["Üretimde en pahalı hata, ne istediğini üretirken keşfetmektir. Bu yüzden ilk iş bir araç seçmek değil, şu soruları bir sayfada cevaplamak:"],
      list: [
        "Film neyi satıyor ve izleyen kişi sonunda ne yapacak?",
        "Tek cümlelik fikir ne? İki fikir varsa iki film var demektir.",
        "Nerede yayınlanacak: Reels, YouTube, web sitesi, ücretli reklam? Oranı ve süreyi bu belirler.",
        "Kaç saniye olacak ve hangi kısa versiyonlar gerekecek?",
        "Filmde mutlaka görünmesi gerekenler: ürünün kendisi, logo, slogan, yasal uyarı.",
        "Elindeki gerçek malzeme: ürün fotoğrafı, vektör logo, marka renkleri, font.",
      ],
      links: [{ label: "Sürecin müşteri tarafı: AI reklam filmi nasıl üretilir?", href: "/tr/rehber/ai-reklam-filmi-nasil-uretilir" }],
    },
    {
      h2: "Senaryo ve çekim listesi",
      body: [
        "Video modelleri kısa klipler üretir. Bu yazı yazılırken Google, Veo 3.1 için üretim başına 4, 6 ya da 8 saniye; Kling ise Kling 4.0 için 3 ile 30 saniye arası süre listeliyor. Yani film, zaten kurguda birleşecek kısa çekimlerden oluşur ve senaryoyu baştan çekim çekim yazmak gerekir.",
        "Her satır tek bir çekim olsun: tek özne eylemi, tek kamera hareketi. Örnek olarak seramik bir kahve demleme seti için 15 saniyelik dikey bir filmin çekim listesi şöyle görünebilir:",
      ],
      table: {
        caption: "Örnek çekim listesi (kurgusal ürün, 15 saniye, 9:16)",
        rows: [
          ["Çekim", "Süre", "Görüntü", "Kamera", "Ses"],
          ["1", "3 sn", "Karanlık tezgâhta setin silueti, sabah ışığı yavaşça vuruyor", "Yavaş ileri kaydırma", "Sessizlik, hafif oda tonu"],
          ["2", "3 sn", "Sıcak su kahvenin üzerine dökülüyor, buhar yükseliyor", "Sabit makro", "Su sesi"],
          ["3", "4 sn", "Demlik dolarken seramiğin dokusu", "Yarım tur yörünge", "Müzik giriyor"],
          ["4", "3 sn", "El fincanı alıyor, kadrajdan çıkıyor", "Sabit, sığ alan derinliği", "Fincan sesi"],
          ["5", "2 sn", "Ürün tek başına, logo ve slogan", "Sabit", "Müzik kapanışı"],
        ],
      },
    },
    {
      h2: "Referans kareler: önce durağan görsel",
      body: [
        "Her çekimin ilk karesini video üretmeden önce durağan görsel olarak hazırla ve onayla. Bir görseli düzeltmek bir videoyu yeniden üretmekten hızlı ve ucuzdur; ışık, palet ve kadraj kararları bu aşamada verilir.",
        "Ürünün gerçek fotoğrafı varsa onu kullan. Modelden ürünü hayal etmesini istersen her çekimde biraz farklı bir ürün çıkar. Kareleri yan yana koyup tek bir filmin kareleri gibi görünüp görünmediğine bak: aynı ışık yönü, aynı renk sıcaklığı, aynı lens hissi.",
        "Konut projeleri için ürettiğim dikey tanıtım filmlerinde de çıkış noktası aynı: projenin kendi render'ları, fotoğrafları ve logosu.",
      ],
      links: [{ label: "Yapay zekâ reklam filmi hizmeti", href: "/tr/hizmetler/yapay-zeka-artist" }],
    },
    {
      h2: "Üretim: kareden videoya",
      body: ["Onaylı kareler hazır olunca her çekim için aynı sırayı izle:"],
      steps: [
        "Çekimin onaylı karesini ilk kare olarak yükle (image-to-video).",
        "Promptta yalnızca hareketi tarif et: özne ne yapıyor, kamera ne yapıyor. Kare zaten görüntüyü anlatıyor.",
        "Oranı baştan hedef formata göre seç. Dikey film için yatay üretip sonradan kırpmak kadrajı bozar.",
        "Her çekimden birkaç varyasyon üret, en temiz olanı seç. Elde, yüzde ve üründe bozulma olan klibi kurguda kurtarmaya çalışma.",
        "Bozuk çıkan klibi aynı klip üzerinde tekrar tekrar düzeltme. Promptu sadeleştir ve temiz kareden yeniden üret.",
        "Seçilen klipleri çekim numarasıyla adlandır; hangi prompt ve kareden çıktığını not et.",
      ],
    },
    {
      h2: "Çekimler arasında tutarlılık",
      body: ["Filmi dağınık gösteren şey çoğu zaman tek tek kliplerin kalitesi değil, birbirine benzememeleridir. Tutarlılığı şunlar sağlar:"],
      list: [
        "Her promptun sonunda aynı stil cümlesi: aynı ışık tarifi, aynı palet, aynı lens dili.",
        "Aynı ürün ve aynı karakter için her çekimde aynı referans görseller.",
        "Referans görsel özelliği olan modeller: Google'ın belgelerine göre Veo'da tek bir kişi, karakter ya da ürün için en fazla üç görsel verilebiliyor.",
        "Başlangıç karelerinin tek bir oturumda, aynı ayarlarla üretilmesi.",
        "Kurguda tek bir renk düzeltmesi: bütün klipler aynı görünüme çekilir.",
      ],
    },
    {
      h2: "Kurgu: film burada kurulur",
      body: [
        "Klipleri çekim listesindeki sırayla diz ve her klibin yalnızca en iyi bölümünü kullan. Üretilen klibin başı ve sonu çoğu zaman en zayıf yeridir; iki üç temiz saniye genellikle yeter.",
        "Logo, ürün adı, slogan, fiyat ve yasal metinleri kurgu programında, gerçek dosyalardan ekle. Vektör logo ve markanın fontu her karede doğru kalır; modelin çizdiği harfler kalmayabilir. Son karedeki ürün görüntüsü de mümkünse gerçek fotoğraftan gelsin.",
      ],
    },
    {
      h2: "Ses: seslendirme, müzik, efekt",
      body: [
        "Ses üç katmandır: seslendirme, müzik ve efektler. Bazı video modelleri görüntüyle birlikte ses de üretiyor. Google, Veo promptunda sesi ayrı cümlelerle tarif etmeyi öneriyor. Üretilen sesi bir taslak gibi düşün: marka filminde seslendirmeyi ve müziği ayrıca hazırlayıp kurguda dengelemek daha kontrollü sonuç verir.",
        "Müziğin ticari kullanım lisansını ve kullandığın araçların planındaki ticari kullanım koşullarını yayından önce kontrol et. Filmi sesi kapalı izleyenler için altyazı ya da ekran yazısı ekle.",
      ],
    },
    {
      h2: "Teslim formatları ve yapay zekâ etiketi",
      body: ["Her kanal için ayrı dosya çıkar. Platformların kendi belgelerinde yazanlar:"],
      table: {
        caption: "Kanala göre teslim dosyası",
        rows: [
          ["Kanal", "Oran", "Platformun belgesinde yazan"],
          ["YouTube", "16:9", "MP4 kapsayıcı, H.264 video, AAC-LC ses; çekildiği kare hızıyla yükle"],
          ["Instagram Reels", "9:16", "1,91:1 ile 9:16 arası oran kabul ediliyor; en az 30 fps ve 720 piksel"],
          ["Reels reklamı (Meta)", "9:16", "MP4 ya da MOV, H.264 sıkıştırma"],
          ["Web sitesi", "Tasarıma göre", "Platform kuralı yok: hızlı açılması için sıkıştırılmış, sessiz başlayan dosya"],
        ],
      },
      list: [
        "YouTube, gerçekçi görünen yapay zekâ üretimi ya da değiştirilmiş içeriğin yükleme sırasında bildirilmesini istiyor.",
        "TikTok, gerçekçi sahne ya da kişi gösteren yapay zekâ içeriğinin etiketlenmesini şart koşuyor.",
        "Meta, uygulamalarında “AI info” etiketini kullanıyor ve içeriğin yapay zekâ ile üretildiğini kendin bildirebiliyorsun.",
      ],
    },
    {
      h2: "Sık yapılan hatalar",
      body: [],
      list: [
        "Bütün filmi tek prompta yazmak: çekimlere böl.",
        "Durağan kareleri onaylamadan videoya geçmek.",
        "Logoyu ve yazıyı modele çizdirmek.",
        "Bir çekime birden fazla eylem ve kamera hareketi sıkıştırmak.",
        "Yatay üretip dikeye kırpmak.",
        "Bozuk klibi yeniden üretmek yerine üst üste düzeltmeye çalışmak.",
        "Müzik lisansını ve platformun yapay zekâ bildirimini yayından sonraya bırakmak.",
      ],
    },
  ],
  faq: [
    { q: "Yapay zekâ ile reklam filmi yapmak için hangi araçlar gerekir?", a: "Dört iş için birer araç: durağan kare üreten bir görsel model, kareyi videoya çeviren bir video modeli, bir kurgu programı ve ses için seslendirme ile lisanslı müzik. Hangi modeli seçeceğin, ihtiyacın olan süre, oran ve referans özelliklerine bağlı." },
    { q: "Film tek seferde, tek prompttan üretilebilir mi?", a: "Kısa bir klip üretilebilir, ama bir reklam filmi birden fazla çekimden oluşur. Çekimleri ayrı ayrı üretip kurguda birleştirmek hem kontrolü hem tutarlılığı artırır." },
    { q: "Üretilen filmi ücretli reklamda kullanabilir miyim?", a: "Kullandığın aracın, bulunduğun plandaki ticari kullanım koşullarına bağlı. Ayrıca müziğin lisansını ve filmde gerçek kişi benzerliği olup olmadığını kontrol et." },
    { q: "Yapay zekâ ile üretildiğini belirtmek zorunda mıyım?", a: "Platforma göre değişir. YouTube ve TikTok gerçekçi görünen yapay zekâ içeriği için bildirim istiyor; Meta “AI info” etiketi uyguluyor. Yüklemeden önce platformun güncel kuralını oku." },
  ],
};

const commercialEn: Guide = {
  ...commercial,
  slug: "how-to-make-a-commercial-with-ai",
  title: "How to Make a Commercial with AI, Step by Step",
  h1: "How to make a commercial with AI",
  description:
    "The working steps of an AI commercial: brief, shot list, reference frames, generation, consistency, edit, sound and the files each channel needs.",
  keywords: ["how to make a commercial with AI", "AI commercial production", "AI video ad workflow", "shot list", "reference frames", "AI video delivery formats"],
  lead: "An AI commercial does not come out of one prompt. You write a one-page brief, split the film into shots a few seconds long, approve each shot as a still frame, turn those frames into video, then build the film in the edit with sound. The logo, product name and legal copy are never left to the model: they are added in the edit from the real files.",
  sections: [
    {
      h2: "Before you open a tool: a one-page brief",
      body: ["The most expensive mistake in production is finding out what you want while you generate. So the first job is not picking a tool. It is answering these on one page:"],
      list: [
        "What is the film selling, and what should the viewer do at the end?",
        "What is the idea in one sentence? Two ideas mean two films.",
        "Where will it run: Reels, YouTube, a website, paid ads? That sets the ratio and the length.",
        "How many seconds, and which cut-downs will be needed?",
        "What must appear: the product itself, the logo, the tagline, a legal line.",
        "What real material you hold: product photos, the vector logo, brand colours, the typeface.",
      ],
      links: [{ label: "The buyer's view of the process: how an AI commercial is made", href: "/en/guides/how-ai-commercials-are-made" }],
    },
    {
      h2: "Script and shot list",
      body: [
        "Video models produce short clips. At the time of writing Google lists 4, 6 or 8 seconds per generation for Veo 3.1, and Kling lists 3 to 30 seconds for Kling 4.0. The film is therefore made of short shots joined in the edit, and the script should be written shot by shot from the start.",
        "Give each row one shot: one subject action and one camera move. As an example, a 15-second vertical film for a ceramic pour-over coffee set could be listed like this:",
      ],
      table: {
        caption: "Sample shot list (fictional product, 15 seconds, 9:16)",
        rows: [
          ["Shot", "Length", "Picture", "Camera", "Sound"],
          ["1", "3 s", "Silhouette of the set on a dark counter, morning light arriving", "Slow push in", "Quiet room tone"],
          ["2", "3 s", "Hot water poured over the coffee, steam rising", "Locked-off macro", "Water"],
          ["3", "4 s", "The ceramic texture as the carafe fills", "Half orbit", "Music enters"],
          ["4", "3 s", "A hand lifts the cup and leaves frame", "Static, shallow depth of field", "Cup on wood"],
          ["5", "2 s", "The product alone, logo and tagline", "Static", "Music resolves"],
        ],
      },
    },
    {
      h2: "Reference frames: stills first",
      body: [
        "Prepare and approve the first frame of every shot as a still image before any video is generated. Fixing an image is faster and cheaper than regenerating a clip, and this is where light, palette and framing are decided.",
        "If a real photo of the product exists, use it. Ask a model to imagine the product and you get a slightly different product in every shot. Put the frames side by side and check that they read as frames of one film: the same light direction, the same colour temperature, the same lens feel.",
        "The vertical brand films I produce for residential projects start the same way: from the project's own renders, photos and logo.",
      ],
      links: [{ label: "AI commercial production service", href: "/en/services/ai-artist" }],
    },
    {
      h2: "Generation: from frame to clip",
      body: ["With approved frames in hand, follow the same order for every shot:"],
      steps: [
        "Upload the approved frame as the first frame (image-to-video).",
        "Describe only the motion in the prompt: what the subject does and what the camera does. The frame already describes the picture.",
        "Choose the ratio for the target format from the start. Generating wide and cropping to vertical breaks the framing.",
        "Generate a few variations per shot and keep the cleanest. Do not plan to rescue warped hands, faces or products in the edit.",
        "Do not keep correcting a broken clip on top of itself. Simplify the prompt and regenerate from the clean frame.",
        "Name the chosen clips by shot number and note the prompt and frame each one came from.",
      ],
    },
    {
      h2: "Consistency across shots",
      body: ["What makes a film look scattered is rarely the quality of single clips. It is that they do not match. These keep them together:"],
      list: [
        "One style sentence at the end of every prompt: the same light, palette and lens language.",
        "The same reference images for the same product and the same character in every shot.",
        "Models with a reference-image feature: according to Google's documentation, Veo accepts up to three images of a single person, character or product.",
        "Start frames made in one session with the same settings.",
        "One colour grade in the edit that pulls every clip into the same look.",
      ],
    },
    {
      h2: "The edit is where the film is built",
      body: [
        "Lay the clips out in shot-list order and use only the best part of each. The head and tail of a generated clip are usually its weakest moments, and two or three clean seconds are often enough.",
        "Add the logo, product name, tagline, price and legal copy in the editing software, from the real files. A vector logo and the brand typeface stay correct on every frame; letters drawn by a model may not. If you can, let the closing product shot come from a real photograph too.",
      ],
    },
    {
      h2: "Sound: voice, music, effects",
      body: [
        "Sound has three layers: voice-over, music and effects. Some video models generate audio with the picture, and Google advises describing the audio in separate sentences of a Veo prompt. Treat generated audio as a draft: for a brand film, a separately produced voice-over and music track, balanced in the edit, gives you more control.",
        "Check the commercial licence of the music and the commercial-use terms of your plan on each tool before release. Add captions or on-screen text for people who watch with the sound off.",
      ],
    },
    {
      h2: "Delivery formats and AI disclosure",
      body: ["Export a separate file for each channel. What the platforms' own pages state:"],
      table: {
        caption: "Delivery file by channel",
        rows: [
          ["Channel", "Ratio", "What the platform documents"],
          ["YouTube", "16:9", "MP4 container, H.264 video, AAC-LC audio; upload in the frame rate it was made in"],
          ["Instagram Reels", "9:16", "Ratios between 1.91:1 and 9:16 are accepted; at least 30 fps and 720 pixels"],
          ["Reels ads (Meta)", "9:16", "MP4 or MOV, H.264 compression"],
          ["Website", "Set by the design", "No platform rule: a compressed file that starts muted so the page stays fast"],
        ],
      },
      list: [
        "YouTube requires creators to disclose realistic AI-generated or altered content when uploading.",
        "TikTok requires a label on AI-generated content that shows realistic scenes or people.",
        "Meta uses an “AI info” label across its apps and lets you self-disclose that content was made with AI.",
      ],
    },
    {
      h2: "Common mistakes",
      body: [],
      list: [
        "Writing the whole film as one prompt instead of shots.",
        "Moving to video before the stills are approved.",
        "Letting the model draw the logo and the copy.",
        "Packing several actions and camera moves into one shot.",
        "Generating wide and cropping to vertical.",
        "Stacking corrections on a broken clip instead of regenerating it.",
        "Leaving the music licence and the platform's AI disclosure until after release.",
      ],
    },
  ],
  faq: [
    { q: "What tools do I need to make a commercial with AI?", a: "One for each of four jobs: an image model for still frames, a video model that turns a frame into a clip, editing software, and for sound a voice-over plus licensed music. Which model you choose depends on the length, ratio and reference features you need." },
    { q: "Can the whole film come from a single prompt?", a: "A short clip can, but a commercial is made of several shots. Generating the shots separately and joining them in the edit gives you both control and consistency." },
    { q: "Can I run the result as a paid ad?", a: "That depends on the commercial-use terms of the tool on the plan you are on. Also check the music licence and whether the film shows the likeness of a real person." },
    { q: "Do I have to say it was made with AI?", a: "It depends on the platform. YouTube and TikTok ask for disclosure of realistic AI content, and Meta applies an “AI info” label. Read the platform's current rule before you upload." },
  ],
};

// ── 2. How to build a website with Claude Code ─────────────────────────────
// Commands are copied from Anthropic's documentation (quickstart, setup,
// permission modes, Chrome) as read on 2026-12-18. The CLAUDE.md block is an
// example file for an imaginary project, not a quote.
const INSTALL = lines(
  "# macOS, Linux, WSL",
  "curl -fsSL https://claude.ai/install.sh | bash",
  "",
  "# Windows PowerShell",
  "irm https://claude.ai/install.ps1 | iex",
  "",
  "# confirm the install, then start in your project folder",
  "claude --version",
  "cd /path/to/your/project",
  "claude",
);
const CLAUDE_MD = lines(
  "# Project",
  "One-page site for a ceramics studio. Next.js, deployed on Vercel.",
  "",
  "# Commands",
  "- Dev server: npm run dev",
  "- Build check: npm run build",
  "",
  "# Rules",
  "- Copy comes from content/copy.md. Never invent text, prices or reviews.",
  "- Colours and type only from the tokens in styles/tokens.css.",
  "- Mobile first: check every section at 390px wide.",
  "- Never deploy to production without asking me.",
);
const claudeCode = {
  ...base,
  key: "claude-code-website",
  service: "web-dev",
  work: ["web-development-agent"],
  topics: ["claude-code", "web-dev", "coding", "ai-agents", "web-design"],
  tools: ["website-cost", "seo-meta", "palette"],
  prompts: ["claude-code", "web-design"],
  sources: [
    { label: "Claude Code Docs · Quickstart", url: "https://code.claude.com/docs/en/quickstart" },
    { label: "Claude Code Docs · Advanced setup (requirements, install, accounts)", url: "https://code.claude.com/docs/en/setup" },
    { label: "Claude Code Docs · How Claude remembers your project (CLAUDE.md)", url: "https://code.claude.com/docs/en/memory" },
    { label: "Claude Code Docs · Best practices", url: "https://code.claude.com/docs/en/best-practices" },
    { label: "Claude Code Docs · Permission modes", url: "https://code.claude.com/docs/en/permission-modes" },
    { label: "Claude Code Docs · Checkpointing", url: "https://code.claude.com/docs/en/checkpointing" },
    { label: "Claude Code Docs · Use Claude Code with Chrome", url: "https://code.claude.com/docs/en/chrome" },
    { label: "Vercel Docs · Deploying Git repositories", url: "https://vercel.com/docs/git" },
    { label: "Vercel Docs · vercel deploy (CLI)", url: "https://vercel.com/docs/cli/deploy" },
    { label: "Google Search Central · Using generative AI content", url: "https://developers.google.com/search/docs/fundamentals/using-gen-ai-content" },
    { label: "Chrome for Developers · Lighthouse overview", url: "https://developer.chrome.com/docs/lighthouse/overview" },
  ],
} satisfies Partial<Guide>;

const claudeCodeTr: Guide = {
  ...claudeCode,
  slug: "claude-code-ile-web-sitesi-nasil-yapilir",
  title: "Claude Code ile Web Sitesi Nasıl Yapılır?",
  h1: "Claude Code ile web sitesi nasıl yapılır?",
  description:
    "Claude Code'u kur, projeye bir CLAUDE.md yaz, siteyi küçük ve doğrulanan adımlarla kur, tasarım referansı ver ve yayına al. Neyin yerini tutmadığıyla birlikte.",
  keywords: ["Claude Code ile web sitesi", "Claude Code kurulumu", "CLAUDE.md nedir", "yapay zekâ ile web sitesi yapmak", "Claude Code plan modu", "Claude Code nasıl kullanılır"],
  lead: "Claude Code ile web sitesi yapmak için aracı resmî kurulum komutuyla kurarsın, proje klasöründe claude yazıp başlatırsın, projenin kurallarını bir CLAUDE.md dosyasına yazarsın ve siteyi bölüm bölüm, her adımı tarayıcıda ve build ile doğrulayarak kurdurursun. Kod yazma işini büyük ölçüde üstlenir; neyin iyi göründüğüne, metnin doğru olup olmadığına ve sitenin yayına hazır olduğuna sen karar verirsin.",
  sections: [
    {
      h2: "Claude Code nedir, ne gerekir?",
      body: [
        "Claude Code, Anthropic'in terminalde çalışan kodlama aracı: proje dosyalarını okur, değiştirir, komut çalıştırır ve yaptığı değişikliği sana gösterir. Terminal dışında masaüstü uygulaması, VS Code ve web üzerinden de kullanılabiliyor.",
        "Anthropic'in belgelerine göre gerekenler:",
      ],
      list: [
        "İşletim sistemi: macOS 13.0+, Windows 10 1809+, Ubuntu 20.04+, Debian 10+ ya da Alpine Linux 3.19+.",
        "En az 4 GB RAM ve internet bağlantısı.",
        "Bir Claude aboneliği (Pro, Max, Ultra, Team ya da Enterprise) ya da Claude Console hesabı. Belgelere göre ücretsiz claude.ai planı Claude Code erişimi içermiyor; güncel planlar için fiyat sayfasına bak.",
        "Hiç terminal kullanmadıysan Anthropic'in terminal rehberi ve terminalsiz çalışan masaüstü uygulaması var.",
      ],
    },
    {
      h2: "Kurulum ve ilk çalıştırma",
      body: [
        "Önerilen yol yerel kurulum (native install): tek komutla kurulur ve arka planda kendini günceller. macOS'ta Homebrew, Windows'ta WinGet ile de kurulabiliyor, ama bu ikisi belgelere göre varsayılan olarak kendini güncellemiyor.",
        "Kurulumdan sonra yeni bir terminal penceresi aç, sürümü kontrol et, site için bir klasör oluşturup içine gir ve claude yaz. İlk açılışta tarayıcıda giriş yapman istenir.",
      ],
      code: { lang: "bash", text: INSTALL },
    },
    {
      h2: "Projeye hafıza ver: CLAUDE.md",
      body: [
        "Her oturum boş bir bağlamla başlar. CLAUDE.md, proje kökünde duran ve Claude'un her oturumun başında okuduğu düz bir markdown dosyası: kuralları her seferinde yeniden anlatmak yerine buraya bir kez yazarsın.",
        "Belgelerin önerisi dosyayı kısa tutmak (200 satırın altı hedefleniyor) ve yalnızca Claude'un koda bakarak bulamayacağı şeyleri yazmak: çalıştırılacak komutlar, uyulacak kurallar, verilmiş kararlar. Var olan bir projede /init komutu bir başlangıç dosyası üretir. Aynı hatayı ikinci kez düzelttiğinde dosyaya bir satır ekle.",
        "Bir uyarı: Anthropic, CLAUDE.md'nin zorlayıcı bir ayar değil bağlam olduğunu söylüyor. Asla olmaması gereken şeyler için izin kuralları (deny) ve hook'lar var.",
      ],
      code: { lang: "markdown", text: CLAUDE_MD },
    },
    {
      h2: "Küçük ve doğrulanan adımlarla çalış",
      body: ["“Bana bir web sitesi yap” tek cümlesi, senin aklındakinden farklı bir siteyle sonuçlanır. Siteyi şu sırayla kurdur:"],
      steps: [
        "Önce plan iste. Plan modunda Claude dosyaları okur ve işe başlamadan önce ne yapacağını önerir. Tek bir istemi planla başlatmak için başına /plan yaz ya da Shift+Tab ile moda geç.",
        "Tek seferde tek bölüm: önce iskelet ve tipografi, sonra hero, sonra sıradaki bölüm. Her istemde dosyayı, kaynağı ve “bitti”nin ne demek olduğunu söyle.",
        "Çalıştırabileceği bir kontrol ver: build komutu, linter ya da tarayıcıdaki ekran görüntüsü. Belgelerin ifadesiyle Claude iş bitmiş göründüğünde durur; geçti ya da kaldı diyen bir kontrolü varsa hatayı kendi yakalar.",
        "Kanıt iste: çalıştırdığı komut ve çıktısı ya da ekran görüntüsü. “Her şey çalışıyor” cümlesi tek başına bir şey söylemez.",
        "Çalışan her adımı Git'e kaydet. “commit my changes with a descriptive message” gibi düz bir istek yeter.",
        "Yanlış yöne giderse /rewind ile (ya da boş istemde iki kez Esc) önceki noktaya dön. Belgeler bunun sürüm kontrolünün yerini tutmadığını, shell komutlarının yaptığı değişikliklerin her zaman izlenmediğini belirtiyor.",
        "Konu değiştiğinde /clear ile yeni bir konuşma başlat.",
      ],
      code: { lang: "text", text: "/plan Build the hero section from design/hero.png. Use the copy in content/copy.md. No new libraries. Done means: npm run build passes and the section matches the image at 390px and 1440px." },
    },
    {
      h2: "Tasarım referansı ver",
      body: [
        "Claude ekranında ne hayal ettiğini göremez. Elindeki şeyi tarif etmek yerine ver: tasarımın ekran görüntüsünü isteme yapıştır, bir dosyayı @ ile yolunu yazarak ekle. Renkleri, fontları ve boşluk ölçülerini bir token dosyasında topla ve CLAUDE.md'de yalnızca oradan kullanılmasını söyle.",
        "Chrome entegrasyonuyla (claude --chrome, Claude in Chrome uzantısı ve doğrudan bir Anthropic planı gerekiyor) Claude yerel sunucuyu tarayıcıda açabiliyor, konsol hatalarını okuyabiliyor ve yaptığı arayüzü tasarımla karşılaştırabiliyor.",
        "Kendi web projelerimi Claude Code üzerine kurduğum bir agent düzeniyle yürütüyorum: görev yönlendirme kuralları, Playwright ile görsel doğrulama ve staging ile production için onay kapıları var. Bu site o hattan çıkan ilk işlerden biri.",
      ],
      links: [{ label: "Web Development Agent vaka çalışması", href: "/tr/work/web-development-agent" }],
      code: { lang: "text", text: "Open localhost:3000, compare the hero with design/hero.png at 390px and 1440px wide, and check the console for errors. Show me the screenshots." },
    },
    {
      h2: "Yayına alma",
      body: [
        "Yayın, kodun bir barındırma hizmetine gitmesi demek. Örnek olarak Vercel'de bir Git deposunu bağladığında her push için bir önizleme (preview) dağıtımı oluşuyor, production dalına birleştirilen her değişiklik de production dağıtımı oluyor. Komut satırından vercel --prod ile de production dağıtımı yapılabiliyor.",
        "Önce önizleme adresini telefonda ve masaüstünde kendin gez, sonra production'a al. Claude Code'un otomatik modunda production dağıtımları, sınıflandırıcının varsayılan olarak engellediği işlemler arasında sayılıyor: bu adımın senin kararınla atılması tasarımın parçası.",
      ],
    },
    {
      h2: "Neyin yerini tutmaz?",
      body: ["Araç kodu hızlandırır; şu üç iş sende kalır:"],
      list: [
        "Tasarım kararı: neyin öne çıkacağı, hiyerarşi, boşluk, hareketin nerede duracağı. Referanssız bırakırsan ortalama görünen bir site alırsın.",
        "İçerik: metinler, fotoğraflar, fiyatlar, referanslar gerçek olmalı. Google, yapay zekâ ile üretilen içeriğin yayından önce doğruluk açısından elle kontrol edilmesini kritik sayıyor.",
        "Kalite kontrol: gerçek telefonda gezmek, formu gerçekten göndermek, bağlantıları tıklamak, Lighthouse ile performans, erişilebilirlik ve SEO denetimlerine bakmak.",
      ],
      links: [{ label: "Web sitesi yaptırırken nelere dikkat edilmeli?", href: "/tr/rehber/web-sitesi-yaptirirken-dikkat-edilmesi-gerekenler" }, { label: "Web geliştirme hizmeti", href: "/tr/hizmetler/web-gelistirme" }],
    },
    {
      h2: "Sık yapılan hatalar",
      body: [],
      list: [
        "Bütün siteyi tek istemle istemek.",
        "CLAUDE.md'yi uzun bir kurallar listesine çevirmek: satır arttıkça her birine uyum azalır.",
        "“Bitti” cevabını kanıt istemeden kabul etmek.",
        "Git kullanmamak ve yalnızca /rewind'e güvenmek.",
        "API anahtarlarını isteme ya da depoya yazmak.",
        "Üretilen metni ve görseli okumadan yayına almak.",
        "Önizlemeyi telefonda denemeden production'a geçmek.",
      ],
    },
  ],
  faq: [
    { q: "Kod bilmeden Claude Code ile site yapılır mı?", a: "Kod yazmadan çalışan bir site çıkarabilirsin, ama ne yapıldığını okuyabilmek, terminalde birkaç komut çalıştırmak ve sonucu test etmek sana kalır. Anthropic'in terminal rehberi ve masaüstü uygulaması başlangıcı kolaylaştırır." },
    { q: "Claude Code ücretsiz mi?", a: "Anthropic'in belgelerine göre ücretsiz claude.ai planı Claude Code erişimi içermiyor; Pro, Max, Ultra, Team, Enterprise ya da Console hesabı gerekiyor. Güncel koşullar için fiyat sayfasına bak." },
    { q: "CLAUDE.md'ye ne yazılır?", a: "Claude'un koda bakarak bulamayacağı şeyler: build ve test komutları, uyulacak kurallar, verilmiş kararlar ve iki kez düzeltmek zorunda kaldığın hatalar. Belgeler dosyayı 200 satırın altında tutmayı öneriyor." },
    { q: "Claude Code siteyi kendi yayınlayabilir mi?", a: "Komut çalıştırabildiği için dağıtım komutunu da çalıştırabilir, ancak otomatik modda production dağıtımları varsayılan olarak engellenen işlemler arasında. Önizlemeyi kendin kontrol edip production kararını kendin vermek doğru sıra." },
  ],
};

const claudeCodeEn: Guide = {
  ...claudeCode,
  slug: "build-a-website-with-claude-code",
  title: "How to Build a Website with Claude Code",
  h1: "How to build a website with Claude Code",
  description:
    "Install Claude Code, write a CLAUDE.md, build the site in small verified steps, feed it design references and deploy. Plus what it does not replace.",
  keywords: ["build a website with Claude Code", "Claude Code install", "CLAUDE.md", "Claude Code plan mode", "AI website builder for developers", "Claude Code tutorial"],
  lead: "To build a website with Claude Code you install it with the official command, start it by typing claude in the project folder, write the project's rules into a CLAUDE.md file, and have it build the site section by section while each step is checked in the browser and by the build. It takes over most of the typing. Deciding what looks right, whether the copy is true and whether the site is ready to ship stays with you.",
  sections: [
    {
      h2: "What Claude Code is and what you need",
      body: [
        "Claude Code is Anthropic's coding tool that runs in your terminal: it reads the project files, edits them, runs commands and shows you each change. Besides the terminal it is available as a desktop app, in VS Code and on the web.",
        "According to Anthropic's documentation you need:",
      ],
      list: [
        "An operating system from this list: macOS 13.0+, Windows 10 1809+, Ubuntu 20.04+, Debian 10+ or Alpine Linux 3.19+.",
        "At least 4 GB of RAM and an internet connection.",
        "A Claude subscription (Pro, Max, Ultra, Team or Enterprise) or a Claude Console account. The docs state that the free claude.ai plan does not include Claude Code; see the pricing page for current plans.",
        "If you have never used a terminal, Anthropic has a terminal guide and a desktop app that works without one.",
      ],
    },
    {
      h2: "Install and first run",
      body: [
        "The recommended route is the native install: one command, and it updates itself in the background. Homebrew on macOS and WinGet on Windows also work, but according to the docs those two do not auto-update by default.",
        "When the installer finishes, open a new terminal window, check the version, create a folder for the site, move into it and type claude. On first use you are asked to log in through the browser.",
      ],
      code: { lang: "bash", text: INSTALL },
    },
    {
      h2: "Give the project a memory: CLAUDE.md",
      body: [
        "Every session starts with an empty context. CLAUDE.md is a plain markdown file in the project root that Claude reads at the start of every session: you write the rules there once and stop repeating them.",
        "The docs advise keeping it short (the target is under 200 lines) and writing only what Claude cannot find by reading the code: the commands to run, the conventions to follow, the decisions already made. In an existing project, /init generates a starting file. When you correct the same mistake a second time, add a line.",
        "One caveat: Anthropic describes CLAUDE.md as context, not enforced configuration. For things that must never happen there are permission deny rules and hooks.",
      ],
      code: { lang: "markdown", text: CLAUDE_MD },
    },
    {
      h2: "Work in small steps you can verify",
      body: ["The single sentence “build me a website” produces a site that differs from the one in your head. Build it in this order instead:"],
      steps: [
        "Ask for a plan first. In plan mode Claude reads files and proposes changes before starting the work. Prefix a single prompt with /plan, or press Shift+Tab to switch into the mode.",
        "One section at a time: the shell and typography, then the hero, then the next section. In each prompt name the file, the source and what done means.",
        "Give it a check it can run: the build command, a linter, or a browser screenshot. As the docs put it, Claude stops when the work looks done; with a pass or fail check it catches its own mistakes.",
        "Ask for evidence: the command it ran and the output, or the screenshot. “Everything works” on its own tells you very little.",
        "Commit every working step to Git. A plain request such as “commit my changes with a descriptive message” is enough.",
        "If it goes the wrong way, run /rewind (or press Esc twice on an empty prompt) to return to an earlier point. The docs are clear that this is not a replacement for version control and that changes made by shell commands are not always tracked.",
        "When the topic changes, start a new conversation with /clear.",
      ],
      code: { lang: "text", text: "/plan Build the hero section from design/hero.png. Use the copy in content/copy.md. No new libraries. Done means: npm run build passes and the section matches the image at 390px and 1440px." },
    },
    {
      h2: "Give it design references",
      body: [
        "Claude cannot see what you imagine. Hand over what you have instead of describing it: paste a screenshot of the design into the prompt, or include a file by typing @ and its path. Keep colours, type and spacing in one tokens file and tell CLAUDE.md that nothing else may be used.",
        "With the Chrome integration (claude --chrome; it needs the Claude in Chrome extension and a direct Anthropic plan) Claude can open your local server in the browser, read console errors and check the interface it built against the design.",
        "I run my own web projects through an agent setup built on Claude Code, with routing rules, visual verification in Playwright and approval gates for staging and production. This site was one of the first pieces shipped through it.",
      ],
      links: [{ label: "Web Development Agent case study", href: "/en/work/web-development-agent" }],
      code: { lang: "text", text: "Open localhost:3000, compare the hero with design/hero.png at 390px and 1440px wide, and check the console for errors. Show me the screenshots." },
    },
    {
      h2: "Deploy",
      body: [
        "Deploying means getting the code onto a host. On Vercel, as one example, connecting a Git repository creates a preview deployment for every push, and each merge to the production branch creates a production deployment. From the command line, vercel --prod also creates a production deployment.",
        "Walk through the preview URL yourself on a phone and a desktop, then promote. In Claude Code's auto mode, production deploys are on the list of actions the classifier blocks by default: that step being yours is part of the design.",
      ],
    },
    {
      h2: "What it does not replace",
      body: ["The tool speeds up the code. Three jobs stay with you:"],
      list: [
        "Design judgement: what leads, the hierarchy, the spacing, where motion stops. Without references you get a site that looks average.",
        "Content: copy, photos, prices and testimonials have to be real. Google calls it critical to manually fact-check AI-generated content before publishing.",
        "QA: using the site on a real phone, actually submitting the form, clicking every link, and running Lighthouse for its performance, accessibility and SEO audits.",
      ],
      links: [{ label: "Hiring someone to build a website: what to check", href: "/en/guides/hiring-someone-to-build-a-website" }, { label: "Web development service", href: "/en/services/web-development" }],
    },
    {
      h2: "Common mistakes",
      body: [],
      list: [
        "Asking for the whole site in one prompt.",
        "Turning CLAUDE.md into a long rulebook: the more lines, the less each one is followed.",
        "Accepting “done” without asking for evidence.",
        "Skipping Git and relying on /rewind alone.",
        "Pasting API keys into the prompt or the repository.",
        "Publishing generated copy and images without reading them.",
        "Going to production before trying the preview on a phone.",
      ],
    },
  ],
  faq: [
    { q: "Can I build a site with Claude Code without knowing how to code?", a: "You can get a working site without writing code, but reading what was done, running a few terminal commands and testing the result are still yours. Anthropic's terminal guide and desktop app make the start easier." },
    { q: "Is Claude Code free?", a: "According to Anthropic's docs the free claude.ai plan does not include Claude Code; you need a Pro, Max, Ultra, Team, Enterprise or Console account. Check the pricing page for current terms." },
    { q: "What goes into CLAUDE.md?", a: "What Claude cannot find by reading the code: build and test commands, conventions, decisions already made, and mistakes you have had to correct twice. The docs recommend keeping the file under 200 lines." },
    { q: "Can Claude Code deploy the site by itself?", a: "It can run commands, so it can run a deploy command, but in auto mode production deploys are among the actions blocked by default. Checking the preview yourself and making the production call yourself is the right order." },
  ],
};

// ── 3. How to build an AI agent ────────────────────────────────────────────
// "custom-ai-agent" is the buying-side piece (what an agent is for a business);
// this is the builder's how-to. Product facts: Anthropic, OpenAI, n8n,
// Microsoft, Google and MCP documentation, read 2026-12-18.
const AGENT_INSTRUCTIONS = lines(
  "ROLE",
  "You triage incoming support emails for [COMPANY].",
  "",
  "GOAL",
  "For each email: classify it, draft a reply, and file it. Never send.",
  "",
  "INPUT",
  "One email (subject, body, sender) and the customer's order history.",
  "",
  "TOOLS",
  "- search_orders(email): read-only. Use before answering any order question.",
  "- search_help_center(query): read-only. Quote only what it returns.",
  "- save_draft(reply, category): writes a draft for a person to review.",
  "",
  "RULES",
  "- If the help center has no answer, say so in the draft. Do not guess.",
  "- Refunds, legal threats and press requests: category \"escalate\", no draft.",
  "- Stop after save_draft. Stop and escalate after 8 tool calls without a draft.",
  "",
  "DONE MEANS",
  "A saved draft with a category, or an escalation with one sentence of reason.",
);
const agent = {
  ...base,
  key: "build-ai-agent",
  service: "ai",
  work: ["modd-ai", "web-development-agent"],
  topics: ["ai-agents", "automation", "claude-code", "coding", "productivity"],
  tools: [],
  prompts: ["ai-agents", "automation", "claude-code"],
  sources: [
    { label: "Anthropic · Building effective agents", url: "https://www.anthropic.com/engineering/building-effective-agents" },
    { label: "Claude Docs · Tool use with Claude", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview" },
    { label: "Claude Docs · Memory tool", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool" },
    { label: "Claude Code Docs · Agent SDK overview", url: "https://code.claude.com/docs/en/agent-sdk/overview" },
    { label: "Claude Code Docs · Agent SDK permissions", url: "https://code.claude.com/docs/en/agent-sdk/permissions" },
    { label: "Model Context Protocol · What is MCP?", url: "https://modelcontextprotocol.io/docs/getting-started/intro" },
    { label: "Anthropic · Demystifying evals for AI agents", url: "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents" },
    { label: "Claude Docs · Define success criteria and build evaluations", url: "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests" },
    { label: "OpenAI · Agents SDK guide", url: "https://developers.openai.com/api/docs/guides/agents/sdk" },
    { label: "OpenAI · Agent Builder retirement", url: "https://developers.openai.com/api/docs/guides/agent-builder" },
    { label: "n8n Docs · AI Agent node", url: "https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/" },
    { label: "n8n Docs · Human-in-the-loop for tools", url: "https://docs.n8n.io/build/integrate-ai/ai-examples/human-in-the-loop-for-tools/" },
    { label: "Microsoft Learn · What is Copilot Studio?", url: "https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio" },
    { label: "Google · Agent Development Kit", url: "https://adk.dev/" },
  ],
} satisfies Partial<Guide>;

const agentTr: Guide = {
  ...agent,
  slug: "yapay-zeka-ajani-nasil-olusturulur",
  title: "Yapay Zekâ Ajanı Nasıl Oluşturulur? Adım Adım",
  h1: "Yapay zekâ ajanı nasıl oluşturulur?",
  description:
    "Bir yapay zekâ ajanını adım adım kur: kapsam, talimatlar, araçlar ve yetkiler, hafıza, değerlendirme, insan onayı. Kodsuz ve kodlu yollar, resmî kaynaklarla.",
  keywords: ["yapay zekâ ajanı nasıl oluşturulur", "AI agent nasıl yapılır", "yapay zekâ ajanı oluşturma", "kodsuz AI agent", "Claude Agent SDK", "ajan değerlendirme"],
  lead: "Bir yapay zekâ ajanı dört parçadan oluşur: bir model, kullanabileceği araçlar, ne yapacağını söyleyen talimatlar ve bunları iş bitene kadar döndüren bir döngü. Oluşturmak için tek bir dar iş seçersin, talimatı ve araçları yazarsın, yetkileri sınırlarsın, gerçek örneklerden küçük bir test seti kurarsın ve geri alınamayan adımların önüne insan onayı koyarsın. Bunu n8n gibi kodsuz bir araçla da, bir SDK ile kod yazarak da yapabilirsin.",
  sections: [
    {
      h2: "Ajan dediğimiz şey: model, araçlar, talimatlar, döngü",
      body: [
        "Anthropic'in tanımıyla ajanlar çoğu zaman, ortamdan gelen geri bildirime göre araç kullanan ve bunu bir döngü içinde yapan dil modelleridir. Model bir araç çağırmak ister, senin kodun ya da platform o aracı çalıştırır, sonuç modele geri döner ve model bir sonraki adıma karar verir. Döngü, iş bitince ya da bir durma koşuluna gelince biter.",
        "İşletme tarafındaki soruyu, yani ajanın chatbot'tan farkını ve hangi işlerin devredilebileceğini ayrı bir yazıda anlattım. Burada konu kurmak.",
      ],
      table: {
        caption: "Bir ajanın dört parçası",
        rows: [
          ["Parça", "Ne işe yarar", "Senin yazdığın"],
          ["Model", "Okur, karar verir, araç çağırır", "Model seçimi"],
          ["Talimatlar", "İşi, kuralları ve “bitti”yi tanımlar", "Sistem istemi ya da talimat dosyası"],
          ["Araçlar", "Modelin dış dünyada yapabildikleri", "Ad, açıklama ve girdi şeması; arkasındaki kod"],
          ["Döngü", "Araç sonucunu modele geri verir, durma koşulunu uygular", "SDK ya da platform bunu hazır verir"],
        ],
      },
      links: [{ label: "Özel AI agent nedir, işletmene ne kazandırır?", href: "/tr/rehber/ozel-ai-agent-nedir" }],
    },
    {
      h2: "Önce kapsam: tek ve dar bir iş",
      body: [
        "Anthropic'in ilk tavsiyesi mümkün olan en basit çözümü bulmak ve karmaşıklığı yalnızca gerektiğinde artırmak. Adımları baştan belli olan bir iş için ajan gerekmeyebilir: sabit adımlı bir iş akışı (workflow) daha ucuz, daha hızlı ve daha öngörülebilir olur. Ajan, kaç adım gerekeceğinin önceden bilinmediği işlerde anlam kazanır.",
        "Kapsamı yazıya dök:",
      ],
      list: [
        "Girdi ne? (Bir e-posta, bir form, bir dosya.)",
        "Çıktı ne? (Bir taslak, bir kayıt, bir rapor.)",
        "“İyi sonuç” nasıl anlaşılır? Bunu bir insana tarif edemiyorsan modele de edemezsin.",
        "Ajanın hiç dokunmayacağı şeyler neler?",
        "Ne zaman durup bir insana sorar?",
      ],
    },
    {
      h2: "Talimatları yaz",
      body: [
        "Talimat, yeni işe başlayan birine verdiğin bir görev tanımı gibi yazılır: rol, hedef, girdi, araçların ne zaman kullanılacağı, kurallar ve işin ne zaman bitmiş sayılacağı. Kısa ve somut ol. “Dikkatli ol” bir kural değildir; “yardım merkezinde cevap yoksa taslakta bunu söyle” bir kuraldır.",
        "Aşağıdaki iskelet, destek e-postalarını sınıflayıp cevap taslağı hazırlayan bir ajan için. Köşeli parantezli yeri ve araç adlarını kendi işine göre değiştir.",
      ],
      code: { lang: "text", text: AGENT_INSTRUCTIONS },
    },
    {
      h2: "Araçlar ve yetkiler",
      body: [
        "Bir araç model için üç şeyden ibarettir: ad, açıklama ve girdi şeması. Model, aracı ne zaman çağıracağına açıklamaya bakarak karar verir. Anthropic'in ölçütü şu: aracın nasıl kullanılacağı açıklamasından sana net gelmiyorsa modele de gelmez.",
        "Hazır sistemlere bağlanmak için Model Context Protocol (MCP) var: yapay zekâ uygulamalarını dış sistemlere bağlamak için açık kaynak bir standart. Bir MCP sunucusu araçlar, kaynaklar ve hazır istemler sunar.",
        "Araç vermek yetki vermektir. Kural basit: işin gerektirdiği en az yetki.",
      ],
      list: [
        "Önce yalnızca okuma araçlarıyla başla; yazma araçlarını tek tek ekle.",
        "Silme, gönderme, yayınlama ve ödeme araçlarını ayrı tut ve onaya bağla.",
        "API anahtarlarını talimata yazma; ajanın okuyamayacağı bir yerde dursunlar.",
        "Kullandığın çerçevenin yetki ayarlarını kullan. Örneğin Claude Agent SDK'da izin verilen ve yasaklanan araç listeleri, izin modları, araç çağrısından önce çalışan hook'lar ve her çağrıyı onaylayıp reddedebilen bir canUseTool geri çağrısı var.",
        "Bir adım sınırı koy. Anthropic, en fazla tekrar sayısı gibi durma koşullarını kontrolü korumanın yolu olarak sayıyor.",
      ],
    },
    {
      h2: "Hafıza: neyi hatırlamalı?",
      body: [
        "Model konuşmalar arasında kendiliğinden bir şey hatırlamaz. Hafıza, bir sonraki çalışmada bağlama geri koyduğun metindir ve iki türü vardır: senin yazdığın kalıcı kurallar (marka sesi, yasaklar, kararlar) ve ajanın çalışırken tuttuğu notlar.",
        "Çoğu ajan için bir dosya yeter. Anthropic'in hafıza aracı da bu fikre dayanıyor: Claude bilgiyi konuşmalar arasında bir hafıza dosyaları klasöründe saklıyor ve geri okuyor; dosya işlemlerini senin uygulaman yürütüyor.",
        "Hafızaya her şeyi yazma. Birkaç kez doğrulanmış desenler hafızaya, tek seferlik denemeler bir günlüğe gitsin. ModdTeam'de her markanın sesi, paleti ve yasaklı ifadeleri ayrı bir hafızada duruyor ve bir markanın bilgisi diğerinin çıktısına girmiyor.",
      ],
      links: [{ label: "ModdTeam vaka çalışması", href: "/tr/work/modd-ai" }],
    },
    {
      h2: "Değerlendirme: çalıştığını nereden bileceksin?",
      body: ["Birkaç denemede iyi görünmesi, çalıştığı anlamına gelmez. Anthropic'in ajan değerlendirme rehberinden çıkan pratik sıra:"],
      steps: [
        "Gerçek örneklerden küçük bir görev seti kur. Anthropic, gerçek hatalardan alınmış 20 ile 50 basit görevin iyi bir başlangıç olduğunu söylüyor.",
        "Her görev için girdiyi ve başarı ölçütünü yaz.",
        "Puanlayıcıyı seç. Kodla kontrol en hızlı ve en güvenilir olanı; yargı gerektiren yerde modelle puanlama, ikisinin yetmediği yerde insan değerlendirmesi kullanılır.",
        "Ajanın izlediği yolu değil ürettiği sonucu puanla.",
        "Çalışma kayıtlarını oku. Puanlayıcının doğru çalışıp çalışmadığını ancak böyle anlarsın.",
        "Talimatı ya da bir aracı her değiştirdiğinde seti yeniden çalıştır: eskiden geçen görevler hâlâ geçiyor mu?",
      ],
    },
    {
      h2: "İnsan onayı",
      body: [
        "Geri alınamayan her adımın önüne bir insan koy: yayınlamak, e-posta göndermek, para hareketi, silmek. Ajan taslağı hazırlar, insan onaylar, işlem ondan sonra çalışır. Onay bir talimat cümlesi olarak değil, sistemin kendisinde bir kapı olarak kurulmalı: model ikna edilebilir, kapı edilemez.",
        "Bunu çoğu araç destekliyor. n8n, bir ajanın belirli bir aracı çalıştırmadan önce Slack, n8n Chat ya da başka bir kanaldan insan onayı beklemesini belgeliyor. ModdTeam'de yayın kuyruğu onaya bağlı: bir içerik, insan onayından geçmeden dışarı çıkmıyor.",
      ],
    },
    {
      h2: "Kodsuz mu, kodlu mu?",
      body: ["İki yol da aynı dört parçayı kurar; fark, döngüyü ve araçları kimin yazdığıdır. Yapımcıların kendi tarifleriyle:"],
      table: {
        caption: "Ajan kurmanın yolları (resmî belgelere göre)",
        rows: [
          ["Yol", "Ne olduğu", "Ne zaman uygun"],
          ["n8n AI Agent düğümü", "Bir n8n iş akışının içinde ajan: sohbet modeli, hafıza ve en az bir araç bağlanır", "İş zaten uygulamalar arası bir otomasyonsa ve kod yazmak istemiyorsan"],
          ["Microsoft Copilot Studio", "Ajan ve iş akışı kurmak için grafik, az kodlu bir stüdyo", "Ekibin Microsoft araçlarıyla çalışıyorsa"],
          ["Claude Agent SDK", "Claude Code'un araçları, ajan döngüsü ve bağlam yönetimi; Python ve TypeScript kütüphanesi olarak", "Dosya okuyan, komut çalıştıran, kendi sürecinde çalışan bir ajan istiyorsan"],
          ["OpenAI Agents SDK", "Python ve TypeScript; çalıştırıcısı ajan döngüsünü ve ajanlar arası devri yürütür", "OpenAI modelleriyle, devir ve guardrail yapılarıyla çalışacaksan"],
          ["Google Agent Development Kit", "Ajanları kurmak, değerlendirmek ve yayına almak için açık kaynak bir kit", "Google Cloud üzerinde çalışıyorsan"],
          ["Doğrudan model API'si", "Araç döngüsünü kendin yazarsın", "Tam kontrol istiyorsan ve iş küçükse"],
        ],
      },
      list: [
        "Bir not: OpenAI'ın görsel Agent Builder'ı 30 Kasım 2026'da kapatıldı. Hangi aracı seçersen seç, talimatlarını, araç tanımlarını ve test setini kendi dosyalarında tut ki taşıyabilesin.",
      ],
      links: [{ label: "Özel AI agent geliştirme hizmeti", href: "/tr/hizmetler/yapay-zeka-uzmani" }],
    },
    {
      h2: "Sık yapılan hatalar",
      body: [],
      list: [
        "Her şeyi yapan tek bir ajanla başlamak.",
        "Sabit adımlı bir iş için ajan kurmak.",
        "Araç açıklamalarını bir satırla geçiştirmek.",
        "İlk günden yazma ve gönderme yetkisi vermek.",
        "Test seti olmadan talimatı değiştirmek.",
        "Onayı bir talimat cümlesine bırakmak.",
        "Durma koşulu koymamak.",
      ],
    },
  ],
  faq: [
    { q: "Yapay zekâ ajanı oluşturmak için kod bilmek gerekir mi?", a: "Hayır. n8n ya da Microsoft Copilot Studio gibi araçlarda ajan görsel olarak kurulur. Kod, kendi sistemlerine özel araçlar yazmak, yetkileri ince ayarlamak ve ajanı kendi altyapında çalıştırmak istediğinde gerekir." },
    { q: "Ajan ile iş akışı (workflow) arasındaki fark ne?", a: "İş akışında adımlar önceden kodla belirlenir; ajanda hangi aracın hangi sırayla kullanılacağına model karar verir. Adımlar belliyse iş akışı daha öngörülebilir ve ucuzdur." },
    { q: "MCP nedir, şart mı?", a: "Model Context Protocol, yapay zekâ uygulamalarını dış sistemlere bağlamak için açık kaynak bir standart. Şart değil: kendi araçlarını doğrudan da tanımlayabilirsin. Hazır bir MCP sunucusu varsa bağlantıyı yeniden yazmaktan kurtarır." },
    { q: "Ajanım hata yaparsa ne olur?", a: "Bunu tasarım belirler. Okuma yetkisiyle sınırlı, adım sınırı olan ve geri alınamayan adımlarda insan onayı bekleyen bir ajanın hatası bir taslakta kalır. Hataları test setine görev olarak ekle." },
  ],
};

const agentEn: Guide = {
  ...agent,
  slug: "how-to-build-an-ai-agent",
  title: "How to Build an AI Agent, Step by Step",
  h1: "How to build an AI agent",
  description:
    "Build an AI agent step by step: scope, instructions, tools and permissions, memory, evaluation and human approval. No-code and code routes, with official docs.",
  keywords: ["how to build an AI agent", "create an AI agent", "AI agent tutorial", "no-code AI agent", "Claude Agent SDK", "AI agent evaluation"],
  lead: "An AI agent has four parts: a model, the tools it may use, instructions that say what to do, and a loop that keeps running them until the job is done. To build one you pick a single narrow job, write the instructions and the tools, limit the permissions, build a small test set from real examples and put human approval in front of anything that cannot be undone. You can do it in a no-code tool such as n8n or in code with an SDK.",
  sections: [
    {
      h2: "What an agent is: model, tools, instructions, loop",
      body: [
        "In Anthropic's words, agents are typically just LLMs using tools based on environmental feedback in a loop. The model asks to call a tool, your code or the platform runs it, the result goes back to the model, and the model decides the next step. The loop ends when the work is done or a stopping condition is reached.",
        "The business question, how an agent differs from a chatbot and which work can be handed over, has its own article. This one is about building.",
      ],
      table: {
        caption: "The four parts of an agent",
        rows: [
          ["Part", "What it does", "What you write"],
          ["Model", "Reads, decides, calls tools", "The model choice"],
          ["Instructions", "Define the job, the rules and what done means", "A system prompt or an instruction file"],
          ["Tools", "What the model can do in the outside world", "A name, a description and an input schema, plus the code behind it"],
          ["Loop", "Feeds tool results back and applies the stopping condition", "An SDK or platform gives you this"],
        ],
      },
      links: [{ label: "What is a custom AI agent, and what can it do for your business?", href: "/en/guides/what-is-a-custom-ai-agent" }],
    },
    {
      h2: "Scope first: one narrow job",
      body: [
        "Anthropic's first advice is to find the simplest solution possible and add complexity only when needed. A job whose steps are known in advance may not need an agent: a workflow with fixed steps is cheaper, faster and more predictable. An agent earns its place when the number of steps cannot be known up front.",
        "Put the scope in writing:",
      ],
      list: [
        "What is the input? (An email, a form, a file.)",
        "What is the output? (A draft, a record, a report.)",
        "How do you recognise a good result? If you cannot describe it to a person, you cannot describe it to a model.",
        "What will the agent never touch?",
        "When does it stop and ask a person?",
      ],
    },
    {
      h2: "Write the instructions",
      body: [
        "Write the instructions like a job description for a new hire: role, goal, input, when to use each tool, rules, and when the job counts as finished. Be short and concrete. “Be careful” is not a rule. “If the help center has no answer, say so in the draft” is.",
        "The skeleton below is for an agent that triages support emails and drafts replies. Change the bracketed part and the tool names to fit your job.",
      ],
      code: { lang: "text", text: AGENT_INSTRUCTIONS },
    },
    {
      h2: "Tools and permissions",
      body: [
        "To the model a tool is three things: a name, a description and an input schema. The model decides when to call it from the description. Anthropic's test is simple: if it is not obvious to you how to use the tool from its description, it is not obvious to the model.",
        "For connecting to existing systems there is the Model Context Protocol (MCP), an open-source standard for connecting AI applications to external systems. An MCP server offers tools, resources and prompts.",
        "Giving a tool is giving authority. The rule is the least permission the job needs.",
      ],
      list: [
        "Start with read-only tools and add write tools one at a time.",
        "Keep delete, send, publish and pay tools separate and behind approval.",
        "Never put API keys in the instructions. Keep them where the agent cannot read them.",
        "Use your framework's permission controls. The Claude Agent SDK, for example, has allowed and disallowed tool lists, permission modes, hooks that run before a tool call and a canUseTool callback that can approve or deny each call.",
        "Set a step limit. Anthropic lists stopping conditions such as a maximum number of iterations as the way to keep control.",
      ],
    },
    {
      h2: "Memory: what should it remember?",
      body: [
        "A model remembers nothing between conversations by itself. Memory is text you put back into context on the next run, and it comes in two kinds: lasting rules you write (brand voice, bans, decisions) and notes the agent keeps while it works.",
        "For most agents a file is enough. Anthropic's memory tool is built on the same idea: Claude stores and retrieves information across conversations in a directory of memory files, and your application runs the file operations.",
        "Do not write everything to memory. Patterns confirmed several times go to memory; one-off experiments go to a log. In ModdTeam each brand's voice, palette and banned phrases live in their own memory, and one brand's knowledge never enters another brand's output.",
      ],
      links: [{ label: "ModdTeam case study", href: "/en/work/modd-ai" }],
    },
    {
      h2: "Evaluation: how will you know it works?",
      body: ["Looking good in a few tries is not the same as working. A practical order, from Anthropic's guide to agent evals:"],
      steps: [
        "Build a small task set from real examples. Anthropic says 20 to 50 simple tasks drawn from real failures is a great start.",
        "For each task write the input and the success criteria.",
        "Choose the grader. A code check is the fastest and most reliable; use model-based grading where judgement is needed and human review where neither is enough.",
        "Grade what the agent produced, not the path it took.",
        "Read the transcripts. It is the only way to know whether your graders work.",
        "Rerun the set every time you change the instructions or a tool: do the tasks that used to pass still pass?",
      ],
    },
    {
      h2: "Human approval",
      body: [
        "Put a person in front of every step that cannot be undone: publishing, sending email, moving money, deleting. The agent prepares the draft, a person approves, and only then does the action run. Build approval as a gate in the system, not as a sentence in the instructions: a model can be talked round, a gate cannot.",
        "Most tools support this. n8n documents making an agent wait for human approval in Slack, n8n Chat or another channel before it runs a specific tool. In ModdTeam the publish queue is approval-gated: nothing leaves without a person's approval.",
      ],
    },
    {
      h2: "No-code or code?",
      body: ["Both routes build the same four parts. The difference is who writes the loop and the tools. In the makers' own descriptions:"],
      table: {
        caption: "Routes to an agent (per the official docs)",
        rows: [
          ["Route", "What it is", "Fits when"],
          ["n8n AI Agent node", "An agent inside an n8n workflow: you attach a chat model, memory and at least one tool", "The job is already an automation between apps and you do not want to write code"],
          ["Microsoft Copilot Studio", "A graphical, low-code studio for building agents and workflows", "Your team works in Microsoft's tools"],
          ["Claude Agent SDK", "Claude Code's tools, agent loop and context management as a Python and TypeScript library", "You want an agent that reads files and runs commands in a process you operate"],
          ["OpenAI Agents SDK", "Python and TypeScript; its runner handles the agent loop and handoffs", "You build on OpenAI models with handoffs and guardrails"],
          ["Google Agent Development Kit", "An open-source kit to build, evaluate and deploy agents", "You work on Google Cloud"],
          ["The model API directly", "You write the tool loop yourself", "You want full control and the job is small"],
        ],
      },
      list: [
        "One note: OpenAI's visual Agent Builder shut down on November 30, 2026. Whichever tool you choose, keep your instructions, tool definitions and test set in files you own, so you can move.",
      ],
      links: [{ label: "Custom AI agent development service", href: "/en/services/ai-specialist" }],
    },
    {
      h2: "Common mistakes",
      body: [],
      list: [
        "Starting with one agent that does everything.",
        "Building an agent for a job with fixed steps.",
        "Writing one-line tool descriptions.",
        "Granting write and send permissions on day one.",
        "Changing the instructions with no test set.",
        "Leaving approval to a sentence in the prompt.",
        "Setting no stopping condition.",
      ],
    },
  ],
  faq: [
    { q: "Do I need to code to build an AI agent?", a: "No. In tools such as n8n or Microsoft Copilot Studio an agent is assembled visually. Code is needed when you want tools specific to your own systems, fine-grained permissions, or an agent running on your own infrastructure." },
    { q: "What is the difference between an agent and a workflow?", a: "In a workflow the steps are fixed in code in advance. In an agent the model decides which tool to use and in what order. When the steps are known, a workflow is more predictable and cheaper." },
    { q: "What is MCP, and do I need it?", a: "The Model Context Protocol is an open-source standard for connecting AI applications to external systems. You do not need it: you can define your own tools directly. Where an MCP server already exists, it saves you from writing the connection again." },
    { q: "What happens when my agent gets something wrong?", a: "The design decides. An agent limited to read access, with a step limit and human approval on irreversible steps, leaves its mistake in a draft. Add each mistake to the test set as a task." },
  ],
};

// ── 4. How to animate a logo with AI ───────────────────────────────────────
// Which models take a last frame: each maker's own documentation, read
// 2026-12-18 (see content/hub/video-models.ts for the same facts).
const LOGO_END_PROMPT = lines(
  "Fine golden dust drifts through a dark studio space, slowly gathers toward",
  "the center and swirls tighter until it settles into the shape of the final",
  "frame. Slow push in, soft top light, shallow depth of field.",
  "The last second is completely still.",
);
const LOGO_START_PROMPT = lines(
  "The mark in the center stays perfectly still and unchanged.",
  "A soft band of light sweeps across the dark surface from left to right and",
  "fine dust drifts in the background. Static camera, no zoom.",
);
const logo = {
  ...base,
  key: "ai-logo-animation",
  service: "motion",
  work: [],
  topics: ["logo-animation", "ai-video", "motion", "branding"],
  tools: ["video-prompt", "camera-moves", "aspect-ratio"],
  prompts: ["logo-animation", "motion-design"],
  sources: [
    { label: "Google Cloud · Generate videos from first and last frames (Veo)", url: "https://docs.cloud.google.com/gemini/platform/models/video/generate-videos-from-first-and-last-frames" },
    { label: "Kling AI · Kling 4.0 user guide", url: "https://kling.ai/quickstart/kling-4-model-user-guide" },
    { label: "Luma API docs · Video generation (start_frame, end_frame)", url: "https://docs.agents.lumalabs.ai/guides/videos/generation/" },
    { label: "BytePlus ModelArk · Dreamina-Seedance-2.5 tutorial", url: "https://docs.byteplus.com/en/docs/ModelArk/seedance-2-5" },
    { label: "BytePlus ModelArk · Dreamina-Seedance-2.5 prompt guide", url: "https://docs.byteplus.com/en/docs/ModelArk/seedance-2-5-prompt-guide" },
    { label: "Pika · Pikaframes", url: "https://pika.art/apps/pikaframes" },
    { label: "Runway API docs · Inputs", url: "https://docs.dev.runwayml.com/assets/inputs/" },
    { label: "MDN · Web video codec guide", url: "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Video_codecs" },
    { label: "Apple Developer · HEVC video with alpha (WWDC 2019)", url: "https://developer.apple.com/videos/play/wwdc2019/506/" },
    { label: "Lottie · Open-source animation file format", url: "https://lottie.github.io/" },
    { label: "web.dev · Replace animated GIFs with video", url: "https://web.dev/articles/replace-gifs-with-videos" },
    { label: "MDN · prefers-reduced-motion", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion" },
    { label: "Instagram Help · Reels size and aspect ratio", url: "https://www.facebook.com/help/instagram/1038071743007909" },
  ],
} satisfies Partial<Guide>;

const logoTr: Guide = {
  ...logo,
  slug: "yapay-zeka-ile-logo-animasyonu",
  title: "Yapay Zekâ ile Logo Animasyonu Nasıl Yapılır?",
  h1: "Yapay zekâ ile logo animasyonu nasıl yapılır?",
  description:
    "Yapay zekâ logoyu neden bozar ve nasıl önlenir: son kare ve ilk kare teknikleri, gerçek vektör logoyu kurguda yerleştirmek, web ve sosyal medya formatları.",
  keywords: ["yapay zekâ ile logo animasyonu", "AI logo animasyonu", "logo animasyonu nasıl yapılır", "son kare tekniği", "logo intro yapay zekâ", "Lottie logo animasyonu"],
  lead: "Yapay zekâ ile logo animasyonunda logoyu modele çizdirmezsin: model logoya giden hareketi (toz, ışık, sıvı, parçacık) üretir, logonun kendisi ise son karelerde kurgu programında gerçek vektör dosyadan yerleştirilir. Bunun için logoyu son kare ya da ilk kare olarak verirsin, klibin sonunu gerçek logoyla üst üste bindirirsin ve dosyayı kanala göre dışa aktarırsın.",
  sections: [
    {
      h2: "Yapay zekâ logoyu neden bozar?",
      body: [
        "Bir video modeli logonu geometri olarak tutmaz. Her kareyi bir prompttan ve birkaç referans görselden piksel piksel üretir. İnce çizgiler, harf aralıkları, küçük yazılar ve kesin açılar kareden kareye kayar; logo tanınır ama doğru olmaz. Bir marka için “neredeyse doğru” logo, yanlış logodur.",
        "Yapımcıların kendi belgeleri de aynı yönü gösteriyor ya da birbirinden ayrılıyor: Seedance'in prompt rehberi videodaki yazının yanlış yazılabileceğini açıkça söylüyor, Kling ise kılavuzunda yazı ve logoların net ve kararlı üretildiğini belirtiyor. Hangi modeli kullanırsan kullan, sonucu kare kare kontrol etmek sana kalır.",
      ],
    },
    {
      h2: "İlke: hareketi model üretir, logo dosyadan gelir",
      body: [
        "İşi ikiye böl. Yapay zekâ, elle kurması uzun süren şeyi üretir: tozun toplanması, sıvının akması, ışığın bir yüzeyde gezmesi. Logonun kendisi, yani izleyicinin okuyacağı son görüntü, vektör dosyadan gelir ve hiç üretilmez.",
        "Başlamadan önce logoyu vektörden, üreteceğin videonun tam ölçüsünde ve oranında bir PNG olarak dışa aktar. Arka plan, videoda kullanacağın düz renk olsun; logo ortada ve kenarlardan uzakta dursun. Bu görsel hem modele vereceğin kare hem de kurguda hizalama şablonun olacak.",
      ],
    },
    {
      h2: "Son kare tekniği: hareket logoya varır",
      body: ["Model son kareyi kabul ediyorsa en temiz yol bu: klip, senin verdiğin logoda biter."],
      steps: [
        "Son kare olarak logo görselini yükle.",
        "İlk kareyi boş bırak ya da başlangıç için ayrı bir görsel ver: boş koyu bir yüzey, dağınık parçacıklar, ürünün bir yakın planı.",
        "Promptta logoyu tarif etme. Yalnızca oraya nasıl varıldığını yaz: ne toplanıyor, kamera ne yapıyor, ışık nasıl.",
        "Son saniyenin tamamen durağan olmasını iste; kurguda gerçek logoya geçiş bu durağan bölümde yapılır.",
        "Birkaç varyasyon üret ve son kareleri orijinal görselle üst üste koyup karşılaştır.",
      ],
      code: { lang: "text", text: LOGO_END_PROMPT },
    },
    {
      h2: "İlk kare tekniği: logodan başla",
      body: [
        "Model yalnızca ilk kareyi kabul ediyorsa logoyu ilk kare olarak ver. İki kullanım var.",
        "Birincisi, logo sabit kalır ve çevresi hareket eder: ışık süpürmesi, toz, hafif bir yansıma. Promptta logonun hareketsiz ve değişmeden kaldığını açıkça yaz ve kamerayı sabit tut.",
        "İkincisi, logo dağılır ya da erir ve klibi kurguda tersten oynatırsın: dağılma, toplanmaya dönüşür ve film yine doğru logoda biter. Toz ve parçacıkta iyi çalışır; dökülen sıvı ya da duman gibi yönü belli hareketlerde tersten oynatma göze batabilir.",
      ],
      code: { lang: "text", text: LOGO_START_PROMPT },
    },
    {
      h2: "Son karelerde gerçek vektör logoyu yerleştir",
      body: ["Hangi tekniği kullanırsan kullan, bitiş kurgu programında yapılır:"],
      steps: [
        "Üretilen klibi kurgu ya da kompozisyon programına al.",
        "Vektör logoyu (SVG, AI ya da yüksek çözünürlüklü PNG) üst katmana koy; hazırladığın şablonla aynı konum ve ölçekte hizala.",
        "Üretilen logonun durağanlaştığı noktada birkaç karelik bir geçişle gerçek logoya geç. Geçişi bir ışık parlaması ya da hareketin en yoğun anına saklamak izini siler.",
        "Gerçek logoyu sonda en az bir saniye sabit tut; slogan ve web adresi gibi yazıları da burada, markanın fontuyla ekle.",
        "Sesi ekle: hareketin logoya oturduğu ana denk gelen tek bir ses vurgusu çoğu zaman yeter.",
        "Son kareleri tam ekranda, kare kare kontrol et.",
      ],
    },
    {
      h2: "Hangi modeller son kare kabul ediyor?",
      body: ["Yapımcıların kendi belgelerine göre, bu yazı yazılırken durum şöyle. Özellikler plana ve model sürümüne göre değişebilir; üretmeden önce kendi hesabında doğrula."],
      table: {
        caption: "İlk ve son kare desteği (resmî belgelere göre)",
        rows: [
          ["Model", "İlk + son kare", "Not"],
          ["Veo 3.1 (Google Cloud)", "Var", "İlk ve son kareyi vererek üretim belgelenmiş"],
          ["Kling 4.0", "Var", "İlk, son ve ara kareler; Kling 4.0 Flash'te ilk + son kare yok"],
          ["Luma Ray3.2", "Var", "start_frame ve end_frame ayrı ayrı ya da birlikte verilebiliyor"],
          ["Seedance 2.5", "Var", "İlk-son kare üretimi belgelenmiş"],
          ["Pika (Pikaframes)", "Var", "İki ile beş arası sıralı görselden video"],
          ["Runway Gen-4.5", "Yalnızca ilk kare", "API'de görsel yalnızca ilk kare olarak veriliyor"],
        ],
      },
    },
    {
      h2: "Web ve sosyal medya için formatlar",
      body: ["Yapay zekâ ile üretilen logo animasyonu bir videodur: piksellerden oluşur, vektör değildir. Nerede kullanılacağı formatı belirler."],
      table: {
        caption: "Kullanım yerine göre dosya",
        rows: [
          ["Nerede", "Dosya", "Dikkat"],
          ["Reels, Stories, TikTok", "MP4 (H.264), 9:16", "Instagram Reels için 1,91:1 ile 9:16 arası oran, en az 30 fps ve 720 piksel istiyor"],
          ["YouTube açılış ve kapanış", "MP4 (H.264), 16:9", "Videonun geri kalanıyla aynı kare hızı"],
          ["Web sitesinde düz zeminli animasyon", "Sessiz video dosyası", "web.dev, animasyonlu GIF yerine video kullanmayı öneriyor"],
          ["Web'de şeffaf zeminli animasyon", "İki dosya: alfa kanallı WebM ve alfa kanallı HEVC", "MDN'e göre Safari VP8 ve VP9'da alfa şeffaflığını desteklemiyor; Apple, Safari için alfa kanallı HEVC'yi belgeliyor"],
          ["Arayüzde küçük logo hareketi", "Lottie ya da SVG", "Lottie, JSON tabanlı açık bir vektör animasyon formatı. Yapay zekâ videosundan çıkmaz, klasik motion tasarımla hazırlanır"],
        ],
      },
      list: [
        "Web'de hareketi azaltmayı tercih eden kullanıcılar için prefers-reduced-motion sorgusuyla durağan logoyu göster.",
        "Her format için ayrı dışa aktar; dikey dosyayı yataya kırpma.",
      ],
    },
    {
      h2: "Ne zaman klasik motion tasarım doğru araç?",
      body: ["Yapay zekâ atmosferi ve dokuyu iyi üretir; kesinlik gereken yerde klasik motion tasarım daha doğru araçtır:"],
      list: [
        "Logonun kendi çizgileri hareket edecekse: harflerin tek tek çizilmesi, şeklin açılması, katmanların ayrışması.",
        "Vektör, ölçeklenebilir ya da şeffaf zeminli çıktı gerekiyorsa (Lottie, SVG, alfa kanallı video).",
        "Animasyon kusursuz bir döngü olacaksa.",
        "Hareket müziğe ya da seslendirmeye kare hassasiyetiyle oturacaksa.",
        "Marka kılavuzu rengi, boşluğu ve hareket süresini kesin tanımlıyorsa.",
        "Logoda küçük yazı, ince çizgi ya da tescilli bir işaret varsa.",
      ],
      links: [{ label: "Motion tasarım ve logo animasyonu hizmeti", href: "/tr/hizmetler/motion-tasarim" }],
    },
    {
      h2: "Sık yapılan hatalar",
      body: [],
      list: [
        "Logoyu promptta tarif edip modele çizdirmek.",
        "Son kareleri üretilen logoyla bırakmak.",
        "Logo görselini videonun oranından farklı hazırlamak; hizalama tutmaz.",
        "Küçük ve düşük çözünürlüklü bir logo dosyası yüklemek.",
        "Sonu durağan bitmeyen bir klibe sert kesmeyle logo eklemek.",
        "Web sitesi için GIF dışa aktarmak.",
        "Tek bir dosyayı her kanalda kullanmak.",
      ],
    },
  ],
  faq: [
    { q: "Logomu yükleyip “bunu canlandır” desem olmaz mı?", a: "Bir sonuç çıkar, ama logonun çizgileri ve harfleri hareket sırasında çoğu zaman kayar. Güvenli yol, hareketi modele ürettirip son karelerde gerçek vektör logoyu kurguda yerleştirmek." },
    { q: "Son kare özelliği olmayan bir modelle ne yapabilirim?", a: "Logoyu ilk kare olarak ver. Ya logoyu sabit tutup çevresini hareket ettir ya da logonun dağıldığı bir klip üretip kurguda tersten oynat." },
    { q: "Yapay zekâ ile üretilen logo animasyonu şeffaf zeminli olur mu?", a: "Video modelleri dolu kareler üretir. Şeffaf zemin gerekiyorsa animasyonu klasik motion tasarımla hazırlamak ve alfa kanallı video ya da Lottie olarak dışa aktarmak daha doğru yoldur." },
    { q: "Logo animasyonu ne kadar uzun olmalı?", a: "Kullanım yerine bağlı. Bir videonun açılışında izleyici asıl içeriği bekler, bu yüzden kısa tutmak mantıklı; logo okunacak kadar sabit kalmalı. Kesin süreyi yayınlanacağı yerde deneyerek belirle." },
  ],
};

const logoEn: Guide = {
  ...logo,
  slug: "how-to-animate-a-logo-with-ai",
  title: "How to Animate a Logo with AI Without Distorting It",
  h1: "How to animate a logo with AI",
  description:
    "Why AI distorts logos and how to avoid it: end-frame and start-frame techniques, compositing the real vector logo in an editor, formats for web and social.",
  keywords: ["animate a logo with AI", "AI logo animation", "logo reveal AI video", "end frame technique", "first and last frame video", "Lottie logo animation"],
  lead: "When you animate a logo with AI, the model does not draw the logo. It generates the motion that leads to it (dust, light, liquid, particles), and the logo itself is placed over the final frames in an editor from the real vector file. You give the logo as the last frame or the first frame, overlay the true logo on the end of the clip, and export a file for each channel.",
  sections: [
    {
      h2: "Why AI distorts logos",
      body: [
        "A video model does not hold your logo as geometry. It generates every frame as pixels from a prompt and a few reference images. Thin strokes, letter spacing, small type and exact angles drift from frame to frame, so the logo stays recognisable without staying correct. For a brand, an almost-right logo is a wrong logo.",
        "The makers' own pages either say as much or disagree with each other: Seedance's prompt guide states plainly that text in the video may be misspelled, while Kling's guide says text and logos are generated clearly and stably. Whichever model you use, checking the result frame by frame is your job.",
      ],
    },
    {
      h2: "The principle: the model makes the motion, the file supplies the logo",
      body: [
        "Split the job in two. AI produces what takes long to build by hand: dust gathering, liquid flowing, light travelling over a surface. The logo itself, the final image a viewer reads, comes from the vector file and is never generated.",
        "Before you start, export the logo from the vector as a PNG at the exact size and ratio of the video you will generate. Use the flat background colour you plan for the video, with the logo centred and clear of the edges. That image is both the frame you give the model and your alignment template in the edit.",
      ],
    },
    {
      h2: "The end-frame technique: motion arrives at the logo",
      body: ["If the model accepts a last frame, this is the cleanest route: the clip ends on the logo you supplied."],
      steps: [
        "Upload the logo image as the last frame.",
        "Leave the first frame empty, or give a separate starting image: an empty dark surface, scattered particles, a close-up of the product.",
        "Do not describe the logo in the prompt. Describe only how the shot gets there: what gathers, what the camera does, what the light is like.",
        "Ask for the last second to be completely still. The switch to the real logo happens inside that still part.",
        "Generate a few variations and compare their final frames against the original image, one laid over the other.",
      ],
      code: { lang: "text", text: LOGO_END_PROMPT },
    },
    {
      h2: "The start-frame technique: begin on the logo",
      body: [
        "If the model accepts only a first frame, give the logo as that frame. There are two uses.",
        "In the first, the logo holds still and its surroundings move: a light sweep, dust, a faint reflection. Say in the prompt that the mark stays still and unchanged, and keep the camera static.",
        "In the second, the logo scatters or dissolves and you play the clip in reverse in the edit: the scatter becomes a gathering, and the film again ends on the correct logo. It works well with dust and particles. With motion that has an obvious direction, such as poured liquid or smoke, reversing can look wrong.",
      ],
      code: { lang: "text", text: LOGO_START_PROMPT },
    },
    {
      h2: "Composite the real vector logo on the final frames",
      body: ["Whichever technique you use, the ending is made in the editor:"],
      steps: [
        "Bring the generated clip into your editing or compositing software.",
        "Put the vector logo (SVG, AI or a high-resolution PNG) on the top layer, aligned to the same position and scale as your template.",
        "Where the generated logo comes to rest, move to the real one over a few frames. Hiding the switch in a flash of light or at the busiest moment of the motion removes the seam.",
        "Hold the real logo for at least a second at the end, and add the tagline or web address here in the brand typeface.",
        "Add sound: one accent on the moment the motion lands is often enough.",
        "Check the final frames at full screen, frame by frame.",
      ],
    },
    {
      h2: "Which models accept a last frame?",
      body: ["According to the makers' own documentation at the time of writing. Features vary by plan and model version, so confirm them in your own account before you generate."],
      table: {
        caption: "First and last frame support (per the official docs)",
        rows: [
          ["Model", "First + last frame", "Note"],
          ["Veo 3.1 (Google Cloud)", "Yes", "Generation from a first and a last frame is documented"],
          ["Kling 4.0", "Yes", "First, last and middle frames; Kling 4.0 Flash has no start-and-last frames"],
          ["Luma Ray3.2", "Yes", "start_frame and end_frame, either or both"],
          ["Seedance 2.5", "Yes", "First-last-frame generation is documented"],
          ["Pika (Pikaframes)", "Yes", "A video from two to five ordered images"],
          ["Runway Gen-4.5", "First frame only", "In the API an image is given as the first frame only"],
        ],
      },
    },
    {
      h2: "Formats for web and social",
      body: ["An AI logo animation is a video: it is made of pixels and is not a vector. Where it runs decides the format."],
      table: {
        caption: "The file for each use",
        rows: [
          ["Where", "File", "Watch for"],
          ["Reels, Stories, TikTok", "MP4 (H.264), 9:16", "Instagram asks Reels for a ratio between 1.91:1 and 9:16, at least 30 fps and 720 pixels"],
          ["YouTube intro and outro", "MP4 (H.264), 16:9", "The same frame rate as the rest of the video"],
          ["Website, solid background", "A muted video file", "web.dev recommends video in place of an animated GIF"],
          ["Website, transparent background", "Two files: WebM with alpha and HEVC with alpha", "Per MDN, Safari does not support alpha transparency in VP8 or VP9; Apple documents HEVC with alpha for Safari"],
          ["A small logo motion in the interface", "Lottie or SVG", "Lottie is an open, JSON-based vector animation format. It does not come out of AI video: it is made with classic motion design"],
        ],
      },
      list: [
        "On the web, show the still logo to people who prefer reduced motion, using the prefers-reduced-motion media query.",
        "Export each format separately. Do not crop the vertical file to make the wide one.",
      ],
    },
    {
      h2: "When classic motion design is the right tool",
      body: ["AI is good at atmosphere and texture. Where precision is needed, classic motion design is the better tool:"],
      list: [
        "The logo's own lines have to move: letters drawing on one by one, a shape unfolding, layers separating.",
        "You need vector, scalable or transparent output (Lottie, SVG, video with alpha).",
        "The animation has to loop without a seam.",
        "The motion has to land on music or a voice-over to the frame.",
        "The brand guidelines fix the colour, the clear space and the timing.",
        "The logo has small type, hairlines or a registered mark.",
      ],
      links: [{ label: "Motion design and logo animation service", href: "/en/services/motion-design" }],
    },
    {
      h2: "Common mistakes",
      body: [],
      list: [
        "Describing the logo in the prompt and letting the model draw it.",
        "Leaving the generated logo on the final frames.",
        "Preparing the logo image at a different ratio from the video, so nothing lines up.",
        "Uploading a small, low-resolution logo file.",
        "Hard-cutting a logo onto a clip that never comes to rest.",
        "Exporting a GIF for the website.",
        "Using one file on every channel.",
      ],
    },
  ],
  faq: [
    { q: "Can't I just upload my logo and ask the model to animate it?", a: "You will get a result, but the logo's lines and letters usually drift while it moves. The safe route is to let the model generate the motion and place the real vector logo over the final frames in an editor." },
    { q: "What if my model has no last-frame feature?", a: "Give the logo as the first frame. Either keep it still and animate what surrounds it, or generate a clip in which the logo scatters and play it in reverse in the edit." },
    { q: "Can an AI logo animation have a transparent background?", a: "Video models produce full frames. If you need transparency, building the animation with classic motion design and exporting video with alpha or a Lottie file is the more reliable route." },
    { q: "How long should a logo animation be?", a: "It depends on where it runs. At the start of a video the viewer is waiting for the content, so short makes sense, and the logo has to hold long enough to be read. Settle the exact length by testing it in place." },
  ],
};

// ── 5. How to write a cinematic AI video prompt ────────────────────────────
// The makers' prompt formulas come from their own guides (read 2026-12-18).
// Camera movement has its own article ("ai-video-camera-moves"); this one is
// the whole prompt.
const PROMPT_BUILD = lines(
  "1. Subject",
  "An old fisherman with a grey beard and a worn navy sweater",
  "",
  "2. + Action",
  "mends a fishing net with slow, practiced hands",
  "",
  "3. + Setting",
  "on a weathered wooden pier at dawn, calm sea, light mist.",
  "",
  "4. + Camera",
  "Medium close-up at eye level, slow push in.",
  "",
  "5. + Lens",
  "50mm lens, shallow depth of field, the sea softly out of focus.",
  "",
  "6. + Light",
  "Low golden sunlight from the left, long shadows, cool blue in the shade.",
  "",
  "7. + Style",
  "Cinematic, natural film grain, muted teal and amber palette.",
  "",
  "8. + Constraints",
  "One continuous shot.",
  "",
  "FINAL PROMPT",
  "An old fisherman with a grey beard and a worn navy sweater mends a fishing",
  "net with slow, practiced hands on a weathered wooden pier at dawn, calm sea,",
  "light mist. Medium close-up at eye level, slow push in. 50mm lens, shallow",
  "depth of field, the sea softly out of focus. Low golden sunlight from the",
  "left, long shadows, cool blue in the shade. Cinematic, natural film grain,",
  "muted teal and amber palette. One continuous shot.",
  "Audio: gentle waves against the pier, distant gulls.",
  "",
  "NEGATIVE PROMPT (only where the model has the field)",
  "text, subtitles, logo, extra people",
);
const prompt = {
  ...base,
  key: "cinematic-video-prompt",
  service: "ai-art",
  work: [],
  topics: ["prompting", "ai-video", "cinematic", "camera"],
  tools: ["video-prompt", "camera-moves", "seedance-prompt", "model-compare"],
  prompts: ["cinematic", "camera-moves", "ai-video"],
  sources: [
    { label: "Google Cloud · Video generation prompt guide", url: "https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide" },
    { label: "Google DeepMind · Veo prompt guide", url: "https://deepmind.google/models/veo/prompt-guide/" },
    { label: "Runway Academy · Prompting guide", url: "https://academy.runwayml.com/guides/prompting-guide" },
    { label: "Kling AI · Text-to-video prompt guide", url: "https://kling.ai/quickstart/text-to-video-prompt-guide" },
    { label: "Kling AI · Kling 4.0 user guide", url: "https://kling.ai/quickstart/kling-4-model-user-guide" },
    { label: "BytePlus ModelArk · Dreamina-Seedance-2.5 prompt guide", url: "https://docs.byteplus.com/en/docs/ModelArk/seedance-2-5-prompt-guide" },
    { label: "Luma AI · Ray3 FAQs", url: "https://lumalabs.ai/learning-hub/ray3-faqs" },
    { label: "OpenAI Help Center · What to know about the Sora discontinuation", url: "https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation" },
  ],
} satisfies Partial<Guide>;

const promptTr: Guide = {
  ...prompt,
  slug: "sinematik-ai-video-promptu-nasil-yazilir",
  title: "Sinematik AI Video Promptu Nasıl Yazılır?",
  h1: "Sinematik AI video promptu nasıl yazılır?",
  description:
    "Sinematik AI video promptunun yapısı: özne, eylem, mekân, kamera, lens, ışık, stil ve kısıtlar. Adım adım kurulan bir örnek, kamera sözlüğü ve sık hatalar.",
  keywords: ["sinematik AI video promptu", "yapay zekâ video promptu nasıl yazılır", "video prompt yapısı", "Veo prompt", "Kling prompt", "kamera hareketi promptu"],
  lead: "Sinematik bir AI video promptu sekiz parçadan kurulur: özne, eylem, mekân, kamera, lens, ışık, stil ve kısıtlar. Her çekim için tek bir özne eylemi ve tek bir kamera hareketi yaz, “sinematik” demek yerine ışığı ve lensi somut tarif et ve promptu İngilizce, birkaç kısa cümleyle kur. Aşağıda bu yapıyı tek bir örnek üzerinde adım adım kuruyorum.",
  sections: [
    {
      h2: "Yapı: sekiz parça",
      body: [
        "“Sinematik” kelimesi tek başına modele çok az şey söyler. Bir görüntüyü sinematik yapan şeyler tarif edilebilir kararlardır: kamera nerede duruyor, hangi lensle bakıyor, ışık nereden geliyor. Prompt bu kararların listesidir.",
        "Google'ın video prompt rehberi de benzer öğeleri sayıyor: özne, eylem, sahne ya da bağlam, kamera açıları, kamera hareketleri, lens ve optik efektler, görsel stil ve atmosfer. Her promptta hepsi gerekmez; ama eksik bıraktığın kararı model senin yerine verir.",
      ],
      table: {
        caption: "Bir video promptunun parçaları",
        rows: [
          ["Parça", "Ne yazılır", "Örnek"],
          ["Özne", "Kim ya da ne; ayırt edici birkaç ayrıntı", "An old fisherman with a grey beard"],
          ["Eylem", "Tek bir hareket, şimdiki zamanda", "mends a fishing net"],
          ["Mekân", "Yer, zaman, hava", "on a wooden pier at dawn, light mist"],
          ["Kamera", "Çekim ölçeği, açı ve tek bir hareket", "Medium close-up, slow push in"],
          ["Lens", "Odak uzaklığı, alan derinliği", "50mm, shallow depth of field"],
          ["Işık", "Yön, sertlik, renk", "Low golden sunlight from the left"],
          ["Stil", "Görünüm, doku, palet", "Natural film grain, teal and amber"],
          ["Kısıtlar", "Tek çekim mi, neler olmamalı", "One continuous shot"],
        ],
      },
    },
    {
      h2: "Bir promptu adım adım kur",
      body: [
        "Aşağıdaki örnekte her adım bir öncekine tek bir karar ekliyor. Böyle kurmanın faydası şu: sonuç beklediğin gibi çıkmadığında hangi satırı değiştireceğini bilirsin. Prompt İngilizce, çünkü modellerin rehberleri ve örnekleri İngilizce yazılıyor.",
        "Önce yalnızca özne ve eylemle üret, sonra parçaları ekle. Runway de aynı şeyi öneriyor: yalın başla, ayrıntıyı denedikçe ekle.",
      ],
      code: { lang: "text", text: PROMPT_BUILD },
    },
    {
      h2: "Kamera sözlüğü",
      body: ["Kamerayı üç kararla tarif et: ne kadar yakın, hangi açıdan, nasıl hareket ediyor. Bir çekimde tek bir hareket yeter; ikisini birleştirdiğinde model çoğu zaman birini seçer ya da ikisini de yarım yapar."],
      table: {
        caption: "Promptta kullanılan temel kamera terimleri",
        rows: [
          ["Karar", "Terimler (promptta İngilizce yazılır)", "Ne anlatır"],
          ["Ölçek", "extreme close-up, close-up, medium shot, wide shot, extreme wide shot", "Öznenin kadrajı ne kadar doldurduğu"],
          ["Açı", "eye level, low angle, high angle, top-down, over-the-shoulder", "Kameranın özneye göre yüksekliği ve yönü"],
          ["Hareket", "static, push in, pull back, pan, tilt, tracking shot, orbit, crane up, handheld", "Kameranın çekim boyunca ne yaptığı"],
          ["Hız", "slow, steady, gradual", "Hareketin temposu; yazmazsan modele kalır"],
        ],
      },
      links: [{ label: "Yapay zekâ videoda kamera hareketleri", href: "/tr/rehber/yapay-zeka-video-kamera-hareketleri" }],
    },
    {
      h2: "Lens ve ışık: “sinematik” yerine ne yazmalı",
      body: ["Görüntünün karakterini en çok bu iki satır belirler. Soyut sıfatlar yerine bir görüntü yönetmeninin verdiği kararları yaz:"],
      list: [
        "Odak uzaklığı: 24mm geniş ve mekânı gösterir, 50mm doğal bakışa yakındır, 85mm portreyi sıkıştırır ve arka planı yumuşatır.",
        "Alan derinliği: shallow depth of field özneyi ayırır, deep focus mekânı da net tutar.",
        "Işığın yönü: from the left, backlit, top light. Yönü olmayan ışık düz görünür.",
        "Işığın niteliği: soft diffused light ya da hard light with sharp shadows.",
        "Günün saati: golden hour, blue hour, overcast noon. Tek kelimeyle hem rengi hem yönü verir.",
        "Palet: iki ya da üç renk adı yaz. “Güzel renkler” bir palet değildir.",
      ],
    },
    {
      h2: "Kısıtlar ve negatif prompt",
      body: [
        "İstemediğin şeyi yazmanın yolu modele göre değişir. Google'ın rehberi negatif prompt alanında “no” ya da “don't” gibi talimat dili kullanmamayı, istenmeyen şeyleri doğrudan saymayı öneriyor (örneğin “wall, frame”). Runway ise ne istemediğini değil ne görmek istediğini tarif etmeni söylüyor ve Gen-4.5'te ayrı bir negatif prompt alanı yok.",
        "Pratik kural: ana promptta olumlu yaz. “Kalabalık olmasın” yerine “an empty pier”, “kamera sallanmasın” yerine “static camera” ya da “locked-off shot”. Negatif alanı varsa kısa bir isim listesi olarak kullan.",
        "Ses üreten modellerde sesi ayrı bir cümleyle tarif et; Google bunu açıkça öneriyor. Kling, modelin kendiliğinden ekleyebildiği altyazı ve fon müziğini dışlamayı olumsuz talimatın yerinde olduğu istisna olarak sayıyor.",
      ],
    },
    {
      h2: "Promptu modele göre uyarla",
      body: ["Yapı aynı kalır, sıra ve vurgu modele göre değişir. Yapımcıların kendi rehberlerindeki formüller:"],
      table: {
        caption: "Yapımcıların önerdiği prompt yapıları",
        rows: [
          ["Model", "Rehberin önerdiği yapı"],
          ["Veo (Google)", "Özne, eylem, sahne ya da bağlam, kamera açıları, kamera hareketleri, lens ve optik efektler, görsel stil, atmosfer; ses ayrı cümlelerle"],
          ["Runway Gen-4.5", "[Camera] shot of [a subject/object] [action] in [environment]. [Supporting component descriptions]"],
          ["Kling", "Subject + Subject Movement + Scene + (Camera Language + Lighting + Atmosphere)"],
          ["Seedance 2.5", "Subject + Location + Event + Genre/Style + Camera movement"],
        ],
      },
      list: [
        "Text-to-video promptu hem görüntüyü hem hareketi anlatır. Image-to-video'da görüntü zaten karededir: Runway'in ifadesiyle prompt sahnedeki hareketi tarif etmelidir.",
        "Aynı promptu modelden modele kopyalamadan önce o modelin süre, oran ve referans özelliklerine bak.",
      ],
    },
    {
      h2: "Sık yapılan hatalar",
      body: [],
      list: [
        "“Cinematic, epic, stunning, 8K” gibi sıfatları üst üste yığmak: hiçbiri bir karar değildir.",
        "Tek bir çekime birkaç eylem ve birkaç kamera hareketi yazmak.",
        "Bütün bir hikâyeyi tek prompta sığdırmak. Her çekim ayrı bir prompttur.",
        "Işığın yönünü yazmamak.",
        "Görselden video üretirken görseli yeniden tarif etmek, hareketi unutmak.",
        "Ana prompta “no” ve “don't” ile dolu cümleler yazmak.",
        "Promptu değiştirirken birden fazla şeyi aynı anda değiştirmek: neyin işe yaradığını öğrenemezsin.",
        "Logo ve ekran yazısını promptla istemek; bunlar kurguda eklenir.",
      ],
      links: [{ label: "Yapay zekâ ile reklam filmi nasıl yapılır?", href: "/tr/rehber/yapay-zeka-ile-reklam-filmi-nasil-yapilir" }, { label: "Yapay zekâ reklam filmi hizmeti", href: "/tr/hizmetler/yapay-zeka-artist" }],
    },
  ],
  faq: [
    { q: "AI video promptu ne kadar uzun olmalı?", a: "Birkaç kısa cümle çoğu çekim için yeter. Luma, Ray3 için 2 ile 4 cümlelik net promptların en iyi sonucu verdiğini söylüyor. Uzunluktan çok, her cümlenin tek bir kararı taşıması önemli." },
    { q: "Promptu Türkçe mi, İngilizce mi yazmalıyım?", a: "İngilizce yaz. Yapımcıların rehberleri ve örnekleri İngilizce; Google da platformunda prompt dili olarak İngilizceyi listeliyor. Kamera ve ışık terimleri zaten İngilizce kullanılıyor." },
    { q: "Aynı prompt her seferinde aynı videoyu verir mi?", a: "Hayır. Aynı prompt farklı sonuçlar üretir; bu yüzden her çekimden birkaç varyasyon alıp en iyisini seçmek üretimin normal bir parçası." },
    { q: "Bu yapı Sora için de geçerli mi?", a: "OpenAI, Sora'nın web ve uygulama deneyimini 26 Nisan 2026'da, Sora API'sini 24 Eylül 2026'da kapattı. Buradaki yapı güncel video modelleri için yazıldı." },
  ],
};

const promptEn: Guide = {
  ...prompt,
  slug: "how-to-write-a-cinematic-ai-video-prompt",
  title: "How to Write a Cinematic AI Video Prompt",
  h1: "How to write a cinematic AI video prompt",
  description:
    "The structure of a cinematic AI video prompt: subject, action, setting, camera, lens, light, style and constraints. One example built step by step.",
  keywords: ["cinematic AI video prompt", "how to write an AI video prompt", "AI video prompt structure", "Veo prompt", "Kling prompt", "camera movement prompt"],
  lead: "A cinematic AI video prompt is built from eight parts: subject, action, setting, camera, lens, light, style and constraints. Write one subject action and one camera move per shot, describe the light and the lens instead of typing the word cinematic, and keep it to a few short sentences. Below, the structure is built up step by step on one example.",
  sections: [
    {
      h2: "The structure: eight parts",
      body: [
        "On its own the word “cinematic” tells a model very little. What makes a picture cinematic is a set of decisions you can describe: where the camera stands, which lens it looks through, where the light comes from. A prompt is the list of those decisions.",
        "Google's video prompt guide names similar elements: subject, action, scene or context, camera angles, camera movements, lens and optical effects, visual style and ambiance. Not every prompt needs all of them, but any decision you leave out is made for you by the model.",
      ],
      table: {
        caption: "The parts of a video prompt",
        rows: [
          ["Part", "What to write", "Example"],
          ["Subject", "Who or what, with a few telling details", "An old fisherman with a grey beard"],
          ["Action", "One movement, in the present tense", "mends a fishing net"],
          ["Setting", "Place, time, weather", "on a wooden pier at dawn, light mist"],
          ["Camera", "Shot size, angle and one move", "Medium close-up, slow push in"],
          ["Lens", "Focal length, depth of field", "50mm, shallow depth of field"],
          ["Light", "Direction, hardness, colour", "Low golden sunlight from the left"],
          ["Style", "Look, texture, palette", "Natural film grain, teal and amber"],
          ["Constraints", "One shot or several, what must not appear", "One continuous shot"],
        ],
      },
    },
    {
      h2: "Build one prompt step by step",
      body: [
        "In the example below each step adds one decision to the one before. The benefit of building it this way: when the result is not what you expected, you know which line to change.",
        "Generate with only the subject and action first, then add the parts. Runway gives the same advice: start simple and add detail as you iterate.",
      ],
      code: { lang: "text", text: PROMPT_BUILD },
    },
    {
      h2: "Camera vocabulary",
      body: ["Describe the camera with three decisions: how close, from what angle, moving how. One move per shot is enough. Combine two and the model often picks one, or does both halfway."],
      table: {
        caption: "Core camera terms for prompts",
        rows: [
          ["Decision", "Terms", "What it sets"],
          ["Size", "extreme close-up, close-up, medium shot, wide shot, extreme wide shot", "How much of the frame the subject fills"],
          ["Angle", "eye level, low angle, high angle, top-down, over-the-shoulder", "The camera's height and direction relative to the subject"],
          ["Move", "static, push in, pull back, pan, tilt, tracking shot, orbit, crane up, handheld", "What the camera does during the shot"],
          ["Speed", "slow, steady, gradual", "The tempo of the move; unnamed, the model chooses it"],
        ],
      },
      links: [{ label: "Camera movements in AI video", href: "/en/guides/ai-video-camera-movements" }],
    },
    {
      h2: "Lens and light: what to write instead of “cinematic”",
      body: ["These two lines shape the character of the picture more than any others. Replace abstract adjectives with the decisions a cinematographer makes:"],
      list: [
        "Focal length: 24mm is wide and shows the space, 50mm is close to natural sight, 85mm compresses a portrait and softens the background.",
        "Depth of field: shallow depth of field separates the subject, deep focus keeps the place sharp too.",
        "Light direction: from the left, backlit, top light. Light with no direction looks flat.",
        "Light quality: soft diffused light, or hard light with sharp shadows.",
        "Time of day: golden hour, blue hour, overcast noon. One phrase gives both colour and direction.",
        "Palette: name two or three colours. “Beautiful colours” is not a palette.",
      ],
    },
    {
      h2: "Constraints and negative prompts",
      body: [
        "How to say what you do not want depends on the model. Google's guide advises against instructive words such as “no” or “don't” in the negative prompt and recommends listing the unwanted things themselves (for example “wall, frame”). Runway tells you to describe what you want to see rather than what you don't, and Gen-4.5 has no separate negative prompt field.",
        "A practical rule: write the main prompt in positive terms. Not “no crowd” but “an empty pier”; not “no camera shake” but “static camera” or “locked-off shot”. Where a negative field exists, use it as a short list of nouns.",
        "With models that generate sound, describe the audio in a sentence of its own, as Google recommends. Kling names the exception where a negative instruction is appropriate: excluding the subtitles and background music the model may add by default.",
      ],
    },
    {
      h2: "Adapt the prompt to the model",
      body: ["The structure stays, the order and emphasis change with the model. The formulas from the makers' own guides:"],
      table: {
        caption: "Prompt structures the makers recommend",
        rows: [
          ["Model", "Structure in the maker's guide"],
          ["Veo (Google)", "Subject, action, scene or context, camera angles, camera movements, lens and optical effects, visual style, ambiance; audio in separate sentences"],
          ["Runway Gen-4.5", "[Camera] shot of [a subject/object] [action] in [environment]. [Supporting component descriptions]"],
          ["Kling", "Subject + Subject Movement + Scene + (Camera Language + Lighting + Atmosphere)"],
          ["Seedance 2.5", "Subject + Location + Event + Genre/Style + Camera movement"],
        ],
      },
      list: [
        "A text-to-video prompt describes both the picture and the motion. In image-to-video the picture is already in the frame: in Runway's words the prompt should describe the motion of the scene.",
        "Before copying a prompt from one model to another, check that model's durations, ratios and reference features.",
      ],
    },
    {
      h2: "Common mistakes",
      body: [],
      list: [
        "Stacking adjectives such as “cinematic, epic, stunning, 8K”: none of them is a decision.",
        "Writing several actions and several camera moves into one shot.",
        "Fitting a whole story into one prompt. Each shot is its own prompt.",
        "Leaving out the direction of the light.",
        "Describing the image again in image-to-video and forgetting the motion.",
        "Filling the main prompt with “no” and “don't”.",
        "Changing several things at once between attempts, so you never learn what worked.",
        "Asking for a logo or on-screen text in the prompt. Those are added in the edit.",
      ],
      links: [{ label: "How to make a commercial with AI", href: "/en/guides/how-to-make-a-commercial-with-ai" }, { label: "AI commercial production service", href: "/en/services/ai-artist" }],
    },
  ],
  faq: [
    { q: "How long should an AI video prompt be?", a: "A few short sentences are enough for most shots. Luma says Ray3 works best with clear prompts of 2 to 4 sentences. Length matters less than each sentence carrying one decision." },
    { q: "Does the same prompt give the same video every time?", a: "No. The same prompt produces different results, which is why generating a few variations per shot and keeping the best is a normal part of production." },
    { q: "Should I write prompts in English?", a: "Yes, where you can. The makers' guides and examples are in English, and Google lists English as the prompt language on its platform. Camera and lighting terms are used in English in any case." },
    { q: "Does this structure apply to Sora?", a: "OpenAI discontinued the Sora web and app experiences on April 26, 2026 and the Sora API on September 24, 2026. The structure here is written for the video models that are currently available." },
  ],
};

export const trafficGuidesB: { tr: Guide[]; en: Guide[] } = {
  tr: [commercialTr, claudeCodeTr, agentTr, logoTr, promptTr],
  en: [commercialEn, claudeCodeEn, agentEn, logoEn, promptEn],
};
