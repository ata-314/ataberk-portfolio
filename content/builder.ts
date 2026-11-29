import type { Locale } from "@/lib/i18n";

// "Build your project": the home page game (components/builder/ProjectBuilder.tsx).
// Four picks build a project card live; sending it is the last move. No prices and
// no timelines anywhere (owner's call, 2026-11-30): the card carries scope only.

export type Kind = "web" | "film" | "ai" | "brand";
export const KINDS: Kind[] = ["web", "film", "ai", "brand"];
export const SLOTS = 3;

type Copy = {
  title: string;
  lead: string;
  steps: Record<"kind" | "pieces" | "goal" | "when" | "send", [string, string]>;
  entry: string;
  kinds: Record<Kind, { name: string; line: string }>;
  pieces: Record<Kind, string[]>;
  goals: string[];
  whens: string[];
  random: string;
  reset: string;
  back: string;
  next: string;
  slot: string;
  slotsLeft: (n: number) => string;
  cardLabel: string;
  cardEmpty: string;
  goalLabel: string;
  whenLabel: string;
  reach: string;
  reachHint: string;
  name: string;
  nameHint: string;
  send: string;
  sending: string;
  sentTitle: string;
  sentBody: string;
  download: string;
  whatsapp: string;
  badReach: string;
  error: string;
  intent: string;
};

export const builder: Record<Locale, Copy> = {
  tr: {
    title: "30 saniyede projeni kur.",
    lead: "Dört seçim, bir kart. Gönderdiğinde elimde net bir özet olur, sana kapsamına göre dönerim.",
    steps: {
      kind: ["Tür.", "Ne yapıyoruz?"],
      pieces: ["Parçalar.", "Olmazsa olmaz üç şey."],
      goal: ["Hedef.", "Asıl istediğin ne?"],
      when: ["Zaman.", "Ne zaman başlıyoruz?"],
      send: ["Kart hazır.", "Kime göndereyim?"],
    },
    entry: "30 saniyede projeni kur",
    kinds: {
      web: { name: "Web sitesi", line: "Kurumsal site, proje sitesi, web uygulaması" },
      film: { name: "AI tanıtım filmi", line: "Lansman, sosyal medya, proje tanıtımı" },
      ai: { name: "AI agent", line: "Asistan, otomasyon, iş akışı" },
      brand: { name: "Marka ve tasarım", line: "Kimlik, sosyal medya, basılı işler" },
    },
    pieces: {
      web: ["3D / WebGL deneyimi", "Daire / ürün seçici", "Çok dilli", "Online satış", "Randevu / rezervasyon", "Yönetim paneli", "Blog ve SEO", "CRM / form entegrasyonu", "Sinematik animasyon"],
      film: ["Lansman filmi", "Sosyal medya serisi", "Ürün / proje tanıtımı", "AI karakter / sunucu", "Seslendirme ve müzik", "Dikey + yatay kurgu", "Mimari görünüm", "Çok dilli altyazı"],
      ai: ["WhatsApp asistanı", "Site chatbotu", "Teklif / doküman otomasyonu", "CRM entegrasyonu", "İçerik üretim hattı", "Raporlama paneli", "E-posta otomasyonu", "Müşteri hizmetleri ajanı"],
      brand: ["Logo ve kimlik", "Sosyal medya şablonları", "Sunum / katalog", "Ambalaj", "Kurumsal kılavuz", "Afiş ve reklam", "İkon ve illüstrasyon", "Web arayüzü (UI)"],
    },
    goals: ["Daha çok müşteri", "Lansman", "Marka algısı", "Zaman kazanmak"],
    whens: ["Hemen", "1-3 ay içinde", "Fikir topluyorum"],
    random: "Rastgele kur",
    reset: "Baştan",
    back: "Geri",
    next: "Devam",
    slot: "Boş parça",
    slotsLeft: (n) => `${SLOTS - n}/${SLOTS}`,
    cardLabel: "Proje kartı",
    cardEmpty: "Seçtikçe kartın oluşuyor",
    goalLabel: "Hedef",
    whenLabel: "Zaman",
    reach: "Telefon (WhatsApp) ya da e-posta",
    reachHint: "Kartı kime göndereyim?",
    name: "Adın",
    nameHint: "İsteğe bağlı",
    send: "Kartı gönder",
    sending: "Gönderiliyor",
    sentTitle: "Kart bende.",
    sentBody: "Kapsamına bakıp yazdığın adrese döneceğim. Acelen varsa WhatsApp'tan devam edelim.",
    download: "Kartı indir",
    whatsapp: "WhatsApp'tan devam et",
    badReach: "Bir telefon ya da e-posta yaz ki dönebileyim.",
    error: "Gönderilemedi. Tekrar dene ya da WhatsApp'tan yaz.",
    intent: "Proje kartı",
  },
  en: {
    title: "Build your project in 30 seconds.",
    lead: "Four picks, one card. Send it and I have a clear brief; I'll come back to you on its scope.",
    steps: {
      kind: ["Type.", "What are we making?"],
      pieces: ["Pieces.", "Three must-haves."],
      goal: ["Goal.", "What do you really want?"],
      when: ["Timing.", "When do we start?"],
      send: ["Card ready.", "Where should I send it?"],
    },
    entry: "Build your project in 30 seconds",
    kinds: {
      web: { name: "Website", line: "Company site, project site, web app" },
      film: { name: "AI brand film", line: "Launch, social, project showcase" },
      ai: { name: "AI agent", line: "Assistant, automation, workflow" },
      brand: { name: "Brand and design", line: "Identity, social, print" },
    },
    pieces: {
      web: ["3D / WebGL experience", "Unit / product picker", "Multilingual", "Online sales", "Booking", "Admin panel", "Blog and SEO", "CRM / form integration", "Cinematic motion"],
      film: ["Launch film", "Social series", "Product / project showcase", "AI character / host", "Voice-over and music", "Vertical + horizontal cuts", "Architectural views", "Multilingual subtitles"],
      ai: ["WhatsApp assistant", "Site chatbot", "Quote / document automation", "CRM integration", "Content pipeline", "Reporting dashboard", "Email automation", "Customer service agent"],
      brand: ["Logo and identity", "Social templates", "Deck / catalogue", "Packaging", "Brand guidelines", "Posters and ads", "Icons and illustration", "Web interface (UI)"],
    },
    goals: ["More clients", "A launch", "Brand perception", "Saving time"],
    whens: ["Right away", "Within 1-3 months", "Just exploring"],
    random: "Random build",
    reset: "Start over",
    back: "Back",
    next: "Next",
    slot: "Open slot",
    slotsLeft: (n) => `${SLOTS - n}/${SLOTS}`,
    cardLabel: "Project card",
    cardEmpty: "Your card builds as you pick",
    goalLabel: "Goal",
    whenLabel: "When",
    reach: "Phone (WhatsApp) or email",
    reachHint: "Where should I reply?",
    name: "Your name",
    nameHint: "Optional",
    send: "Send the card",
    sending: "Sending",
    sentTitle: "Card received.",
    sentBody: "I'll look at the scope and reply to the address you gave. In a hurry? Let's continue on WhatsApp.",
    download: "Download card",
    whatsapp: "Continue on WhatsApp",
    badReach: "Add a phone or an email so I can reply.",
    error: "It didn't go through. Try again or message me on WhatsApp.",
    intent: "Project card",
  },
};
