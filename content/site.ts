import type { Locale } from "@/lib/i18n";

// Site-wide copy, typed per locale. EN is written natively.
// No invented clients, awards, metrics, emails or social handles.

export type SiteContent = {
  name: string;
  title: string;
  tagline: string;
  // The hero's two role lines, split on " & "; says what a client can hire.
  roles: string;
  nav: { work: string; capabilities: string; about: string; contact: string; menu: string; close: string };
  manifesto: { line: string; sub: string };
  capabilities: {
    heading: string;
    lead: string;
    systems: { key: string; name: string; items: string[]; bridge: string }[];
  };
  aiSystems: {
    label: string;
    heading: string;
    lead: string;
    entries: { name: string; tag: string; desc: string }[];
  };
  aboutPreview: { heading: string; line: string; cta: string };
  about: {
    heading: string;
    intro: string;
    bio: string[];
    ventures: { name: string; desc: string }[];
    thesis: string;
    collaboration: { heading: string; areas: string[] };
  };
  contact: {
    heading: string;
    line: string;
    intents: string[];
    note: string;
    form: {
      intent: string;
      name: string;
      email: string;
      company: string;
      phone: string;
      message: string;
      messageHint: string;
      reach: string;
      needReach: string;
      send: string;
      sending: string;
      sentTitle: string;
      sentBody: string;
      again: string;
      error: string;
      tooFast: string;
      direct: string;
      whatsapp: string;
      whatsappNote: string;
      contact: string; // the one field: a phone (WhatsApp) or an email
      contactHint: string;
      badReach: string;
      more: string; // reveals company and message
      or: string;
    };
  };
  footer: { rights: string; built: string };
  notFound: { title: string; body: string; back: string };
  a11y: { skip: string; openCase: string };
};

const capabilitiesShared = [
  {
    key: "design",
    items: ["Creative Direction", "Art Direction", "UI/UX", "Product Design", "Brand Identity", "Visual Systems"],
  },
  {
    key: "motion",
    items: ["Motion Design", "AI Video Production", "Storyboarding", "Cinematic Advertising", "Editing", "3D Visualization"],
  },
  {
    key: "development",
    items: ["Interactive Web", "Next.js / React", "Three.js / R3F", "WebGL / GLSL", "GSAP", "Spatial Experiences"],
  },
  {
    key: "ai",
    items: ["Generative AI", "Multi-Agent Systems", "Creative Automation", "Content Intelligence", "AI-Assisted Design Systems", "Prompt & Visual Direction"],
  },
];

const tr: SiteContent = {
  name: "Ataberk",
  title: "Creative Technologist & Multi Designer",
  tagline: "Markalar için sinematik web siteleri, yapay zekâ filmleri ve AI agent'lar kuruyorum.",
  roles: "Web tasarım ve geliştirme & AI film, AI agent, marka tasarımı",
  nav: { work: "İşler", capabilities: "Yetenekler", about: "Hakkında", contact: "İletişim", menu: "Menü", close: "Kapat" },
  manifesto: {
    line: "Fikirleri akıllı görsel sistemlere dönüştürüyorum.",
    sub: "Tasarım, motion, yapay zekâ ve kod — ayrı beceriler değil, tek yaratıcı sistemin organları.",
  },
  capabilities: {
    heading: "Yetenek Sistemleri",
    lead: "Dört disiplin, tek üretim süreci. Her biri diğerini besliyor.",
    systems: [
      { ...capabilitiesShared[0], name: "Design", bridge: "Yön ve kimlik: diğer üç sistemin dilini belirler." },
      { ...capabilitiesShared[1], name: "Motion & Storytelling", bridge: "Zamanlama ve duygu: tasarımı anlatıya, AI çıktısını sinemaya çevirir." },
      { ...capabilitiesShared[2], name: "Creative Development", bridge: "Fikri çalışan deneyime döker: bu sitenin kendisi bu sistemin çıktısı." },
      { ...capabilitiesShared[3], name: "AI Systems", bridge: "Ölçek ve hafıza: diğer sistemlerin üretimini çoğaltır ve denetler." },
    ],
  },
  aiSystems: {
    label: "Sistemler",
    heading: "İşi yürüten AI sistemleri",
    lead: "İçerik ve web üretimimizi her gün bu sistemler yürütüyor. Aynılarını senin markan için de kuruyorum.",
    entries: [
      { name: "Marka hafızası", tag: "Markanı bir kez öğrenir", desc: "Logo, renk paleti, ses tonu ve kullanılmaması gereken ifadeler tek bir marka kartında toplanır. Sonraki her içerik bu kartla üretilir; markan her gönderide aynı görünür, aynı konuşur." },
      { name: "AI kreatif ekip", tag: "Brief'ten yayına hazır içeriğe", desc: "Brief dört rol arasında el değiştirir: strateji fikri kurar, art direktör görsel dili seçer, üretim içeriği çıkarır, kalite kontrol onaylar. İş tek bir modele değil, ekip gibi çalışan ajanlara dağılır." },
      { name: "Web geliştirme ajanı", tag: "Brief'ten canlı siteye", desc: "Brief'i okur, sayfaları kurar, testleri çalıştırır ve siteyi yayına alır. Her projede öğrendiğini bilgi tabanına yazar. Bu site de onun hattından çıktı." },
      { name: "Yayın öncesi kontrol", tag: "Hiçbir şey denetlenmeden çıkmaz", desc: "Her içerik yayına çıkmadan önce markanın sesine, paletine ve yasaklı ifade listesine göre taranır. Uymayan kısım işaretlenip düzeltilir; onaylanmayan hiçbir şey paylaşılmaz." },
    ],
  },

  aboutPreview: {
    heading: "Yaklaşım",
    line: "Görsel fikri sunumda bırakmıyorum; çalışan bir deneyime dönüştürüyorum.",
    cta: "Hakkında",
  },
  about: {
    heading: "Hakkında",
    intro: "Disiplinler arasında çalışıyorum — ve aralarındaki çizgileri her projede biraz daha siliyorum.",
    bio: [
      "Creative Technologist & Multi Designer olarak tasarım, motion, yapay zekâ ve web geliştirmeyi aynı üretim sürecinde birleştiriyorum. Bir işin konsepti, arayüzü, hareketi ve arkasındaki sistem — hepsi tek elden, tek dille tasarlanıyor.",
      "Yeni teknolojiyi gösteriş için değil, anlatıyı ve deneyimi güçlendirmek için kullanıyorum. Bir efekt hikâyeye hizmet etmiyorsa sahnede yeri yok.",
    ],
    ventures: [
      { name: "Oneavex", desc: "Kurucusu olduğum yaratıcı teknoloji ve dijital iletişim stüdyosu — AI video, motion ve sinematik reklam işleri." },
      { name: "ModdTeam", desc: "Geliştirdiğim çok markalı içerik zekâsı: Brand Brain, agent tabanlı üretim ve kalite kontrol sistemleri." },
    ],
    thesis: "Akademik altyapım; üretken sanat, yapay zekâ yaratıcılığı ve NFT dönüşümü üzerine tamamladığım yüksek lisans tezine dayanıyor.",
    collaboration: {
      heading: "Birlikte çalışma alanları",
      areas: ["Premium web deneyimleri", "AI içerik ve video sistemleri", "Marka ve kampanya sistemleri", "AI agent ve otomasyon sistemleri"],
    },
  },
  contact: {
    heading: "İletişim",
    line: "Daha önce var olmayan bir şeyi birlikte tasarlayalım.",
    intents: ["Web sitesi", "AI reklam filmi / video", "AI agent / otomasyon", "Marka ve grafik tasarım", "Başka bir şey"],
    note: "Fiyat kapsama göre belirleniyor: kısa bir özet, zamanlama ve hedefle başlayabiliriz.",
    form: {
      intent: "Konu",
      name: "Adın (isteğe bağlı)",
      email: "E-posta",
      company: "Şirket / web sitesi (isteğe bağlı)",
      phone: "Telefon / WhatsApp",
      message: "Mesajın (isteğe bağlı)",
      messageHint: "Ne üretmek istiyorsun, ne zamana, hangi hedefle? İki satır yeter.",
      reach: "Hangisiyle dönmemi istersen onu yaz; adın ve not isteğe bağlı.",
      needReach: "Sana nasıl ulaşayım? Bir telefon ya da e-posta yaz.",
      send: "Gönder",
      sending: "Gönderiliyor",
      sentTitle: "Mesajın ulaştı.",
      sentBody: "Okuyup e-postayla ya da telefonla dönüş yapacağım.",
      again: "Yeni mesaj",
      error: "Gönderilemedi. Tekrar dene ya da doğrudan e-posta at.",
      tooFast: "Biraz yavaş: birkaç saniye sonra tekrar dene.",
      direct: "ya da doğrudan",
      whatsapp: "WhatsApp'tan yaz",
      whatsappNote: "Beklemek istemezsen projeni WhatsApp'tan hemen konuşalım.",
      contact: "Telefon (WhatsApp) ya da e-posta",
      contactHint: "0532 … ya da ad@firma.com",
      badReach: "Bu bir telefon ya da e-posta gibi görünmüyor; tekrar bakar mısın?",
      more: "Şirket ve not ekle (isteğe bağlı)",
      or: "ya da",
    },
  },
  footer: { rights: "Tüm hakları saklıdır.", built: "Bu site, kendi geliştirdiğim web ajanının boru hattından çıktı." },
  notFound: { title: "404", body: "Bu sayfa sistemde yok — belki henüz üretilmedi.", back: "Ana sayfaya dön" },
  a11y: { skip: "İçeriğe atla", openCase: "Vaka çalışmasını aç" },
};

const en: SiteContent = {
  name: "Ataberk",
  title: "Creative Technologist & Multi Designer",
  tagline: "I build cinematic websites, AI films and AI agents for brands.",
  roles: "Web design and development & AI film, AI agents, brand design",
  nav: { work: "Work", capabilities: "Capabilities", about: "About", contact: "Contact", menu: "Menu", close: "Close" },
  manifesto: {
    line: "I turn ideas into intelligent visual systems.",
    sub: "Design, motion, AI and code — not separate skills, but organs of one creative system.",
  },
  capabilities: {
    heading: "Capability Systems",
    lead: "Four disciplines, one production process. Each one feeds the others.",
    systems: [
      { ...capabilitiesShared[0], name: "Design", bridge: "Direction and identity: sets the language the other three systems speak." },
      { ...capabilitiesShared[1], name: "Motion & Storytelling", bridge: "Timing and emotion: turns design into narrative and AI output into cinema." },
      { ...capabilitiesShared[2], name: "Creative Development", bridge: "Pours the idea into a working experience — this site is an output of this system." },
      { ...capabilitiesShared[3], name: "AI Systems", bridge: "Scale and memory: multiplies and reviews what the other systems produce." },
    ],
  },
  aiSystems: {
    label: "Systems",
    heading: "The AI systems that run the work",
    lead: "These systems run our content and web production every day. I build the same ones for your brand.",
    entries: [
      { name: "Brand memory", tag: "Learns your brand once", desc: "Logo, colour palette, tone of voice and the phrases never to use live on one brand card. Every later piece is made with that card, so your brand looks and sounds the same in every post." },
      { name: "AI creative team", tag: "From brief to ready-to-post", desc: "A brief changes hands between four roles: strategy shapes the idea, the art director sets the visual language, production makes the piece, quality control signs it off. The work is spread across agents that behave like a team, not thrown at one model." },
      { name: "Web development agent", tag: "From brief to a live site", desc: "It reads the brief, builds the pages, runs the tests and ships the site, then writes what it learned into a knowledge base. This site came out of its pipeline too." },
      { name: "Pre-publish review", tag: "Nothing ships unchecked", desc: "Before anything goes out it is checked against the brand's voice, palette and banned-phrase list. What doesn't fit is flagged and fixed; nothing unapproved is posted." },
    ],
  },

  aboutPreview: {
    heading: "Approach",
    line: "I don't leave a visual idea in a deck; I turn it into a working experience.",
    cta: "About",
  },
  about: {
    heading: "About",
    intro: "I work across disciplines — and erase the lines between them a little more with every project.",
    bio: [
      "As a Creative Technologist & Multi Designer I join design, motion, AI and web development in a single production process. A work's concept, interface, movement and the system behind it are designed by one hand, in one language.",
      "I use new technology to strengthen the story and the experience, never for show. If an effect doesn't serve the narrative, it doesn't belong on stage.",
    ],
    ventures: [
      { name: "Oneavex", desc: "The creative technology and digital communication studio I founded — AI video, motion and cinematic advertising work." },
      { name: "ModdTeam", desc: "The multi-brand content intelligence I build: Brand Brain, agent-based production and quality-control systems." },
    ],
    thesis: "My academic background is a master's thesis on generative art, AI creativity and the NFT transformation.",
    collaboration: {
      heading: "Collaboration areas",
      areas: ["Premium web experiences", "AI content and video systems", "Brand and campaign systems", "AI agents and automation"],
    },
  },
  contact: {
    heading: "Contact",
    line: "Let's create something that has never existed before.",
    intents: ["A website", "AI commercial / video", "AI agent / automation", "Brand and graphic design", "Something else"],
    note: "Pricing follows the scope: a short outline, timeline and objective is enough to start.",
    form: {
      intent: "Topic",
      name: "Your name (optional)",
      email: "Email",
      company: "Company / website (optional)",
      phone: "Phone / WhatsApp",
      message: "Your message (optional)",
      messageHint: "What do you want to make, by when, and to what end? Two lines will do.",
      reach: "Whichever way you want me to reply; name and note are optional.",
      needReach: "How should I reach you? Add an email or a phone number.",
      send: "Send",
      sending: "Sending",
      sentTitle: "Your message is in.",
      sentBody: "I'll read it and get back to you by email or phone.",
      again: "New message",
      error: "It didn't go through. Try again or email me directly.",
      tooFast: "A little too quick: try again in a few seconds.",
      direct: "or directly",
      whatsapp: "Message on WhatsApp",
      whatsappNote: "Rather not wait? Let's talk about your project on WhatsApp now.",
      contact: "Phone (WhatsApp) or email",
      contactHint: "+44 7… or you@company.com",
      badReach: "That doesn't look like a phone number or an email; could you check it?",
      more: "Add company and a note (optional)",
      or: "or",
    },
  },
  footer: { rights: "All rights reserved.", built: "This site shipped through the web agent I build." },
  notFound: { title: "404", body: "This page doesn't exist in the system — perhaps it hasn't been generated yet.", back: "Back to home" },
  a11y: { skip: "Skip to content", openCase: "Open case study" },
};

export const site: Record<Locale, SiteContent> = { tr, en };
