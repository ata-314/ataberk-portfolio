import type { Locale } from "@/lib/i18n";
import type { AiCategory, CtaKind, L, PromptCategory, ResourceKind, ToolCategory } from "@/content/hub/types";

// Words of the platform sections: hub titles and leads, category names, the
// shared labels of their pages, and the contextual closing lines.

type Hub = { name: string; title: string; description: string; h1: string; lead: string };

export const hubs: Record<"tools" | "templates" | "prompts" | "aiTools" | "compare" | "resources" | "links", L<Hub>> = {
  tools: {
    tr: {
      name: "Araçlar",
      title: "Ücretsiz Yapay Zekâ ve Tasarım Araçları | ATABERX Tools",
      description: "Üyeliksiz, ücretsiz araçlar: AI video ve görsel prompt oluşturucu, kamera hareketi, Reels hook, SEO başlık, renk paleti, maliyet ve oran hesaplayıcılar.",
      h1: "Araçlar",
      lead: "Video, görsel, sosyal medya ve web işlerinde her gün kullandığım hesapları ve prompt kalıplarını araca çevirdim. Hepsi ücretsiz, üyelik istemiyor.",
    },
    en: {
      name: "Tools",
      title: "Free AI and Design Tools | ATABERX Tools",
      description: "Free tools, no sign-up: AI video and image prompt generators, camera moves, Reels hooks, SEO titles, colour palettes, cost and aspect ratio calculators.",
      h1: "Tools",
      lead: "The calculations and prompt patterns I use every day for video, images, social and web work, turned into tools. All free, none asks you to sign up.",
    },
  },
  templates: {
    tr: {
      name: "Web Sitesi Şablonları",
      title: "Ücretsiz Web Sitesi Şablonları (HTML, Türkçe) | ATABERX",
      description: "Gayrimenkul, restoran, portfolyo, klinik, e-ticaret ve daha fazlası için ücretsiz, Türkçe HTML site şablonları. Adını ve rengini gir, canlı dene, indir.",
      h1: "Site şablonları",
      lead: "Her biri tek bir fikir üzerine kurulu, çalışan web siteleri. Kendi adını ve rengini gir, sonucu canlı gör, tek dosya olarak indir.",
    },
    en: {
      name: "Website Templates",
      title: "Free Website Templates (HTML, No Sign-up) | ATABERX",
      description: "Free HTML website templates for real estate, restaurants, portfolios, clinics, shops and more. Enter your name and colour, try it live, download it.",
      h1: "Website templates",
      lead: "Working websites, each built around a single idea. Enter your own name and colour, see the result live and download it as one file.",
    },
  },
  prompts: {
    tr: {
      name: "Prompt Kütüphanesi",
      title: "Ücretsiz AI Prompt Kütüphanesi: Video, Görsel, Kod | ATABERX",
      description: "Sinematik AI video, mimari, gayrimenkul, ürün reklamı, kamera hareketi, web tasarımı ve Claude Code için kopyalanmaya hazır, açıklamalı promptlar.",
      h1: "Promptlar",
      lead: "Kopyalayıp kullanabileceğin promptlar: her biri hangi model için yazıldığını, hangi parçasının neden orada olduğunu ve neyi değiştirebileceğini söylüyor.",
    },
    en: {
      name: "Prompt Library",
      title: "Free AI Prompt Library: Video, Image, Code | ATABERX",
      description: "Ready-to-copy, annotated prompts for cinematic AI video, architecture, real estate, product commercials, camera moves, web design and Claude Code.",
      h1: "Prompts",
      lead: "Prompts you can copy and use. Each one says which model it was written for, why every part is there and what you can change.",
    },
  },
  aiTools: {
    tr: {
      name: "Yapay Zekâ Araçları",
      title: "Yapay Zekâ Araçları Rehberi: Video, Görsel, Kod, Otomasyon",
      description: "Video, görsel, kod, ajan ve otomasyon için yapay zekâ araçları: resmi kaynaklardan doğrulanmış özellikler, ücretsiz plan bilgisi, sınırlar ve alternatifler.",
      h1: "Yapay zekâ araçları",
      lead: "Hangi iş için hangi araç? Her sayfa resmi kaynaklardan doğrulandı; ne zaman kontrol edildiği üzerinde yazıyor. Fiyatlar sık değiştiği için rakam yerine resmi fiyat sayfasına bağlantı var.",
    },
    en: {
      name: "AI Tools",
      title: "AI Tools Directory: Video, Image, Coding, Automation",
      description: "AI tools for video, images, coding, agents and automation: features checked against official sources, free plan notes, limits and alternatives.",
      h1: "AI tools",
      lead: "Which tool for which job? Every page is checked against official sources and says when. Prices change often, so each page links the maker's pricing page instead of quoting numbers.",
    },
  },
  compare: {
    tr: {
      name: "Karşılaştırmalar",
      title: "Yapay Zekâ Araçları Karşılaştırmaları",
      description: "ChatGPT ve Claude, Kling ve Veo, Cursor ve Claude Code gibi araçların resmi kaynaklara dayanan, elle yazılmış karşılaştırmaları.",
      h1: "Karşılaştırmalar",
      lead: "İki araç arasında kalanlar için: farkları tablo halinde, hangisinin hangi işe uyduğuyla birlikte.",
    },
    en: {
      name: "Comparisons",
      title: "AI Tool Comparisons",
      description: "Hand-written comparisons of tools like ChatGPT and Claude, Kling and Veo, Cursor and Claude Code, based on official sources.",
      h1: "Comparisons",
      lead: "For when you are choosing between two tools: the differences in a table, with which one suits which job.",
    },
  },
  resources: {
    tr: {
      name: "Kaynaklar",
      title: "Ücretsiz Kaynaklar: Promptlar, Claude Skill'leri, Şablonlar",
      description: "İndirilebilir prompt paketleri, Claude Skill'leri, AI agent şablonları, kontrol listeleri ve ücretsiz araçlar. Sosyal medyada paylaştıklarımın tamamı burada.",
      h1: "Kaynaklar",
      lead: "Instagram ve YouTube'da gösterdiğim şeylerin dosyaları, şablonları ve uzun halleri burada. İndir, kopyala, kendi işinde kullan.",
    },
    en: {
      name: "Resources",
      title: "Free Resources: Prompts, Claude Skills, Templates",
      description: "Downloadable prompt packs, Claude Skills, AI agent templates, checklists and free tools. Everything I share on social media, in one place.",
      h1: "Resources",
      lead: "The files, templates and long versions of what I show on Instagram and YouTube. Download, copy and use them in your own work.",
    },
  },
  links: {
    tr: {
      name: "Bağlantılar",
      title: "Ataberk Soylu | ATABERX Bağlantılar",
      description: "Ataberk Soylu'nun (ATABERX) ücretsiz araçları, prompt kütüphanesi, kaynakları, işleri ve iletişim bağlantıları tek sayfada.",
      h1: "Ataberk Soylu",
      lead: "Creative technologist. Web siteleri, yapay zekâ filmleri ve AI agent'lar.",
    },
    en: {
      name: "Links",
      title: "Ataberk Soylu | ATABERX Links",
      description: "Free tools, the prompt library, resources, work and contact links of Ataberk Soylu (ATABERX) on one page.",
      h1: "Ataberk Soylu",
      lead: "Creative technologist. Websites, AI films and AI agents.",
    },
  },
};

export const toolCategories: Record<ToolCategory, L<string>> = {
  video: { tr: "Video", en: "Video" },
  image: { tr: "Görsel", en: "Image" },
  social: { tr: "Sosyal medya", en: "Social media" },
  seo: { tr: "SEO", en: "SEO" },
  design: { tr: "Tasarım", en: "Design" },
  planning: { tr: "Planlama", en: "Planning" },
};

export const promptCategories: Record<PromptCategory, L<string>> = {
  "ai-video": { tr: "AI Video", en: "AI Video" },
  "ai-image": { tr: "AI Görsel", en: "AI Image" },
  cinematic: { tr: "Sinematik", en: "Cinematic" },
  architecture: { tr: "Mimari", en: "Architecture" },
  "real-estate": { tr: "Gayrimenkul", en: "Real Estate" },
  automotive: { tr: "Otomotiv", en: "Automotive" },
  product: { tr: "Ürün reklamı", en: "Product Commercial" },
  fashion: { tr: "Moda", en: "Fashion" },
  "logo-animation": { tr: "Logo animasyonu", en: "Logo Animation" },
  drone: { tr: "Drone", en: "Drone" },
  "camera-moves": { tr: "Kamera hareketleri", en: "Camera Movements" },
  "social-media": { tr: "Sosyal medya", en: "Social Media" },
  "web-design": { tr: "Web tasarım", en: "Web Design" },
  "ui-ux": { tr: "UI/UX", en: "UI/UX" },
  "claude-code": { tr: "Claude Code", en: "Claude Code" },
  "ai-agents": { tr: "AI agent'lar", en: "AI Agents" },
  automation: { tr: "Otomasyon", en: "Automation" },
  "motion-design": { tr: "Motion tasarım", en: "Motion Design" },
  photography: { tr: "Fotoğraf", en: "Photography" },
  "graphic-design": { tr: "Grafik tasarım", en: "Graphic Design" },
};

export const aiCategories: Record<AiCategory, L<string>> = {
  video: { tr: "Video üretimi", en: "Video Generation" },
  image: { tr: "Görsel üretimi", en: "Image Generation" },
  coding: { tr: "Kodlama", en: "Coding" },
  agents: { tr: "AI agent'lar", en: "AI Agents" },
  automation: { tr: "Otomasyon", en: "Automation" },
  design: { tr: "Tasarım", en: "Design" },
  writing: { tr: "Yazı", en: "Writing" },
  research: { tr: "Araştırma", en: "Research" },
  productivity: { tr: "Verimlilik", en: "Productivity" },
  presentation: { tr: "Sunum", en: "Presentation" },
  audio: { tr: "Ses", en: "Audio" },
  music: { tr: "Müzik", en: "Music" },
  "3d": { tr: "3D", en: "3D" },
  marketing: { tr: "Pazarlama", en: "Marketing" },
};

export const resourceKinds: Record<ResourceKind, L<string>> = {
  "prompt-pack": { tr: "Prompt paketi", en: "Prompt pack" },
  "claude-skill": { tr: "Claude Skill", en: "Claude Skill" },
  "agent-template": { tr: "AI agent şablonu", en: "AI agent template" },
  template: { tr: "Şablon", en: "Template" },
  checklist: { tr: "Kontrol listesi", en: "Checklist" },
  code: { tr: "Kod örneği", en: "Code sample" },
  repo: { tr: "GitHub deposu", en: "GitHub repository" },
  video: { tr: "Video eğitimi", en: "Video tutorial" },
  collection: { tr: "Derleme", en: "Collection" },
};

// The closing line and the form topic for each kind of interest. `service`
// is a key of content/services.ts (it preselects the form's topic).
export const ctas: Record<CtaKind, { service?: string; line: L<string> }> = {
  film: { service: "ai-art", line: { tr: "Bu fikri profesyonel bir reklam filmine dönüştürelim.", en: "Let's turn this idea into a finished commercial." } },
  web: { service: "web-design", line: { tr: "Projene özel bir teklif hazırlayayım.", en: "Let me put together a quote for your project." } },
  agent: { service: "ai", line: { tr: "İşletmene özel bir yapay zekâ ajanı geliştirelim.", en: "Let's build an AI agent for your business." } },
  brand: { service: "graphic", line: { tr: "Markanın görsel dilini birlikte kuralım.", en: "Let's build your brand's visual language together." } },
  general: { line: { tr: "Aklındaki işi kısaca yaz; kapsamı birlikte netleştirelim.", en: "Tell me briefly what you have in mind and we'll work out the scope." } },
};

type Labels = {
  home: string; search: string; searchPlaceholder: string; all: string; featured: string; newest: string; az: string; sort: string;
  favorites: string; recent: string; noResults: string; clearFilters: string; count: (n: number) => string;
  favAdd: string; favRemove: string; share: string; shared: string; copy: string; copied: string; open: string;
  howTo: string; useCases: string; howItWorks: string; faq: string; relatedTools: string; relatedPrompts: string; relatedArticles: string;
  relatedServices: string; relatedWork: string; relatedAi: string; relatedResources: string; embed: string; embedHint: string; cite: string; citeHint: string;
  prompt: string; purpose: string; explanation: string; models: string; settings: string; variables: string; tips: string; similar: string;
  editInGenerator: string; category: string; model: string; kindVideo: string; kindImage: string; kindText: string; output: string;
  official: string; pricing: string; features: string; platforms: string; freePlan: string; pros: string; limits: string; alternatives: string;
  firstSteps: string; checked: string; sources: string; compareWith: string; comparisons: string; maker: string; free: Record<"yes" | "trial" | "no" | "unclear", string>;
  chooseIf: (name: string) => string; answer: string; table: string; published: string; updated: string; by: string; download: string; view: string;
  madeFor: string; draft: string; noSignup: string; newsletter: string;
};

export const labels: L<Labels> = {
  tr: {
    home: "Ana sayfa", search: "Ara", searchPlaceholder: "Ara…", all: "Tümü", featured: "Öne çıkanlar", newest: "En yeni", az: "A–Z", sort: "Sırala",
    favorites: "Favoriler", recent: "Son kullanılanlar", noResults: "Bu aramaya uyan bir şey yok.", clearFilters: "Filtreleri temizle", count: (n) => `${n} sonuç`,
    favAdd: "Favorilere ekle", favRemove: "Favorilerden çıkar", share: "Paylaş", shared: "Bağlantı kopyalandı", copy: "Kopyala", copied: "Kopyalandı", open: "Aç",
    howTo: "Nasıl kullanılır", useCases: "Ne için kullanılır", howItWorks: "Nasıl çalışır", faq: "Sık sorulanlar", relatedTools: "İlgili araçlar", relatedPrompts: "İlgili promptlar",
    relatedArticles: "İlgili yazılar", relatedServices: "İlgili hizmetler", relatedWork: "Gerçek işlerden", relatedAi: "İlgili yapay zekâ araçları", relatedResources: "İlgili kaynaklar",
    embed: "Sitene ekle", embedHint: "Bu aracı kendi sayfana eklemek için kodu kopyala.", cite: "Kaynak göster", citeHint: "Bu sayfayı kaynak gösterirken kullanabileceğin bağlantı.",
    prompt: "Prompt", purpose: "Ne için", explanation: "Prompt nasıl kurulu", models: "Kullanılabilecek modeller", settings: "Önerilen ayarlar", variables: "Değiştirebileceğin yerler",
    tips: "İpuçları", similar: "Benzer promptlar", editInGenerator: "Prompt oluşturucuda düzenle", category: "Kategori", model: "Model", kindVideo: "Video", kindImage: "Görsel", kindText: "Metin",
    output: "Örnek çıktı", official: "Resmi site", pricing: "Resmi fiyat sayfası", features: "Öne çıkan özellikler", platforms: "Platformlar", freePlan: "Ücretsiz plan", pros: "Güçlü yanları",
    limits: "Sınırları", alternatives: "Alternatifler", firstSteps: "İlk adımlar", checked: "Son kontrol", sources: "Kaynaklar", compareWith: "Karşılaştır", comparisons: "Karşılaştırmalar",
    maker: "Geliştiren", free: { yes: "Var", trial: "Deneme", no: "Yok", unclear: "Belirtilmemiş" }, chooseIf: (name) => `${name} şu durumda daha uygun`, answer: "Kısa cevap", table: "Karşılaştırma tablosu",
    published: "Yayınlandı", updated: "Güncellendi", by: "Yazan", download: "İndir", view: "Görüntüle", madeFor: "Şu paylaşım için hazırlandı", draft: "Taslak", noSignup: "Ücretsiz · üyelik yok",
    newsletter: "Yeni prompt ve araçlardan haberdar ol",
  },
  en: {
    home: "Home", search: "Search", searchPlaceholder: "Search…", all: "All", featured: "Featured", newest: "Newest", az: "A–Z", sort: "Sort",
    favorites: "Favourites", recent: "Recently used", noResults: "Nothing matches this search.", clearFilters: "Clear filters", count: (n) => `${n} result${n === 1 ? "" : "s"}`,
    favAdd: "Add to favourites", favRemove: "Remove from favourites", share: "Share", shared: "Link copied", copy: "Copy", copied: "Copied", open: "Open",
    howTo: "How to use it", useCases: "What it is for", howItWorks: "How it works", faq: "Questions", relatedTools: "Related tools", relatedPrompts: "Related prompts",
    relatedArticles: "Related articles", relatedServices: "Related services", relatedWork: "From real work", relatedAi: "Related AI tools", relatedResources: "Related resources",
    embed: "Embed on your site", embedHint: "Copy this code to place the tool on your own page.", cite: "Cite this page", citeHint: "A link you can use when citing this page.",
    prompt: "Prompt", purpose: "What it is for", explanation: "How the prompt is built", models: "Models it suits", settings: "Suggested settings", variables: "Parts you can change",
    tips: "Tips", similar: "Similar prompts", editInGenerator: "Edit in the prompt generator", category: "Category", model: "Model", kindVideo: "Video", kindImage: "Image", kindText: "Text",
    output: "Sample output", official: "Official site", pricing: "Official pricing page", features: "Key features", platforms: "Platforms", freePlan: "Free plan", pros: "Strengths",
    limits: "Limits", alternatives: "Alternatives", firstSteps: "First steps", checked: "Last checked", sources: "Sources", compareWith: "Compare", comparisons: "Comparisons",
    maker: "Made by", free: { yes: "Yes", trial: "Trial", no: "No", unclear: "Not stated" }, chooseIf: (name) => `Choose ${name} if`, answer: "Short answer", table: "Comparison table",
    published: "Published", updated: "Updated", by: "By", download: "Download", view: "View", madeFor: "Made for this post", draft: "Draft", noSignup: "Free · no sign-up",
    newsletter: "Hear about new prompts and tools",
  },
};

export const dateLabel = (iso: string, locale: Locale) =>
  new Date(iso).toLocaleDateString(locale === "tr" ? "tr-TR" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
