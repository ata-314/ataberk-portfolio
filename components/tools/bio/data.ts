import type { Lang } from "@/components/tools/social-shared";

// Bio structures as lists of lines. Slots: {name}, {what} (what you do),
// {who} (who it is for), {proof} (only what the user typed), {loc}, {cta}.
// A line whose slot is empty is dropped, so a bio never has a hole.

export const STYLES = ["clean", "playful", "professional", "minimal"] as const;
export type Style = (typeof STYLES)[number];

export const BIOS: Record<Lang, Record<Style, string[][]>> = {
  tr: {
    clean: [
      ["{what}", "{who} için", "{proof}", "{loc}", "{cta} ↓"],
      ["{name} · {what}", "{who} için çalışıyorum", "{loc}", "{cta} ↓"],
      ["{what}", "{proof}", "Kimin için: {who}", "{cta}: aşağıdaki bağlantı"],
      ["{what} · {loc}", "{who} için", "{cta} ↓"],
      ["Ne yapıyorum: {what}", "Kimin için: {who}", "Nerede: {loc}", "{cta} ↓"],
      ["{what}", "{loc} merkezli", "{proof}", "{cta} ↓"],
      ["{who} için {what}", "{proof}", "{cta}: aşağıdaki bağlantı"],
      ["{name}", "{what}", "{who} için", "{cta} ↓"],
      ["{what}", "{who} için", "{loc}"],
      ["{what} | {loc}", "{proof}", "{cta} ↓"],
    ],
    playful: [
      ["{what}, ama keyifli hâli", "{who} için", "{cta} ↓"],
      ["Burada: {what}", "Bolca deneme, az laf", "{cta} ↓"],
      ["Merhaba, ben {name}", "{what}", "{who} için buradayım", "{cta} ↓"],
      ["{what}, hem de severek", "{who} için", "{cta} ↓"],
      ["Gündem: {what}", "Davetliler: {who}", "{loc}", "{cta} ↓"],
      ["{what} + iyi sohbet", "{loc}", "{cta} ↓"],
      ["Kısaca: {what}", "Uzun hâli: aşağıdaki bağlantı", "{who} için"],
      ["{name} burada", "{what}", "{proof}", "Yaz, konuşalım: {cta}"],
      ["Bütün gün {what}", "{loc}", "{cta} ↓"],
      ["Şu sıralar: {what}", "En çok {who} için", "{cta} ↓"],
    ],
    professional: [
      ["{name} | {what}", "{who} için çözümler", "{proof}", "{cta} ↓"],
      ["{what}", "Çalıştığım kitle: {who}", "{loc}", "{cta} ↓"],
      ["Alan: {what}", "{who} için", "{proof}", "İletişim: {cta}"],
      ["Uzmanlık: {what}", "Kitle: {who}", "Konum: {loc}", "{cta} ↓"],
      ["{what}", "{proof}", "{loc}", "İletişim: {cta}"],
      ["{name}", "{what} · {loc}", "{who} ile çalışıyorum", "{cta} ↓"],
      ["{who} için {what}", "{proof}", "Ayrıntılar: {cta}"],
      ["{what}", "{who} için profesyonel destek", "{cta} ↓"],
      ["{name} · {what}", "{loc} merkezli", "İş birlikleri: {cta}"],
      ["{what}", "Hizmet verdiğim kitle: {who}", "{proof}", "{cta} ↓"],
    ],
    minimal: [
      ["{what}"],
      ["{what} · {loc}"],
      ["{what}", "{cta} ↓"],
      ["{name} · {what}"],
      ["{what} / {who} için"],
      ["{what}.", "{loc}."],
      ["{what} → {cta}"],
      ["{who} için {what}"],
      ["{what}", "{loc}", "{cta}"],
      ["{name}", "{what}"],
    ],
  },
  en: {
    clean: [
      ["{what}", "For {who}", "{proof}", "{loc}", "{cta} ↓"],
      ["{name} · {what}", "Working with {who}", "{loc}", "{cta} ↓"],
      ["{what}", "{proof}", "For: {who}", "{cta}: link below"],
      ["{what} · {loc}", "For {who}", "{cta} ↓"],
      ["What: {what}", "Who for: {who}", "Where: {loc}", "{cta} ↓"],
      ["{what}", "Based in {loc}", "{proof}", "{cta} ↓"],
      ["{what} for {who}", "{proof}", "{cta}: link below"],
      ["{name}", "{what}", "For {who}", "{cta} ↓"],
      ["{what}", "For {who}", "{loc}"],
      ["{what} | {loc}", "{proof}", "{cta} ↓"],
    ],
    playful: [
      ["{what}, the fun version", "For {who}", "{cta} ↓"],
      ["Here for: {what}", "More doing, less talking", "{cta} ↓"],
      ["Hi, I am {name}", "{what}", "Here for {who}", "{cta} ↓"],
      ["{what}, and happy about it", "For {who}", "{cta} ↓"],
      ["On the agenda: {what}", "Guest list: {who}", "{loc}", "{cta} ↓"],
      ["{what} + good conversation", "{loc}", "{cta} ↓"],
      ["Short version: {what}", "Long version: link below", "For {who}"],
      ["{name} here", "{what}", "{proof}", "Say hi: {cta}"],
      ["{what}, all day", "{loc}", "{cta} ↓"],
      ["Currently: {what}", "Mostly for {who}", "{cta} ↓"],
    ],
    professional: [
      ["{name} | {what}", "Solutions for {who}", "{proof}", "{cta} ↓"],
      ["{what}", "Clients: {who}", "{loc}", "{cta} ↓"],
      ["Field: {what}", "For {who}", "{proof}", "Contact: {cta}"],
      ["Focus: {what}", "Audience: {who}", "Location: {loc}", "{cta} ↓"],
      ["{what}", "{proof}", "{loc}", "Contact: {cta}"],
      ["{name}", "{what} · {loc}", "Working with {who}", "{cta} ↓"],
      ["{what} for {who}", "{proof}", "Details: {cta}"],
      ["{what}", "Professional support for {who}", "{cta} ↓"],
      ["{name} · {what}", "Based in {loc}", "Enquiries: {cta}"],
      ["{what}", "Serving {who}", "{proof}", "{cta} ↓"],
    ],
    minimal: [
      ["{what}"],
      ["{what} · {loc}"],
      ["{what}", "{cta} ↓"],
      ["{name} · {what}"],
      ["{what} / for {who}"],
      ["{what}.", "{loc}."],
      ["{what} → {cta}"],
      ["{what} for {who}"],
      ["{what}", "{loc}", "{cta}"],
      ["{name}", "{what}"],
    ],
  },
};

// Used only when the user turns emoji on. Chosen by what a line carries.
export const EMOJI = { name: "👋", who: "🤝", proof: "⭐", loc: "📍", cta: "👇" } as const;

// Name-field patterns: {name} with a searchable keyword next to it.
export const NAME_FIELDS = ["{name} | {kw}", "{name} · {kw}", "{kw} | {name}", "{name} ({kw})"];
