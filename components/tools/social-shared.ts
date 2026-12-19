import { useCallback, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { aiErrorText, runAi, useAiStatus } from "@/lib/ai/client";

// Shared by the rule-based writing tools (caption, reels-hook, youtube-title,
// bio, seo-meta): safe slot filling for user text, seeded picking, hashtag
// normalisation and the optional model-backed mode. Everything except the
// hook at the bottom is pure, so each tool's logic.ts can be unit tested.

export type Lang = "tr" | "en";
export type Slots = Record<string, string>;
export type Random = () => number;

// ── User text ─────────────────────────────────────────────────────────────

// One line of user input, ready to be slotted: single spaces, no wrapping
// quotes, no trailing punctuation (the template supplies its own).
export function cleanInput(value: string, max = 160) {
  return value
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^["'“”‘’«»]+|["'“”‘’«»]+$/g, "")
    .replace(/[\s.,;:!?]+$/, "")
    .slice(0, max)
    .trim();
}

// Comma or line separated list → clean, unique entries.
export function splitList(value: string, max = 12) {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const part of value.split(/[,;\n]+/)) {
    const item = cleanInput(part, 80);
    const id = item.toLocaleLowerCase("tr");
    if (!item || seen.has(id)) continue;
    seen.add(id);
    out.push(item);
  }
  return out.slice(0, max);
}

// A whole positive number the user typed ("5", " 12 "), or "" when there is none.
export function cleanNumber(value: string) {
  const m = value.trim().match(/^\d{1,3}$/);
  return m && Number(m[0]) > 0 ? String(Number(m[0])) : "";
}

// Words like iPhone or eBay keep their own casing.
const mixedCase = (word: string) => /\p{Ll}\p{Lu}/u.test(word);

export function upperFirst(text: string, lang: Lang) {
  if (!text) return text;
  const word = text.split(/\s/, 1)[0];
  if (mixedCase(word)) return text;
  const first = [...text][0];
  return first.toLocaleUpperCase(lang) + text.slice(first.length);
}

// Capital letter at the start and after sentence ends and line breaks.
export function sentenceCase(text: string, lang: Lang) {
  return text.replace(/(^|[.!?]\s+|\n\s*)(\S+)/gu, (_, lead: string, word: string) => lead + upperFirst(word, lang));
}

const SMALL: Record<Lang, Set<string>> = {
  tr: new Set(["ve", "ile", "için", "ya", "da", "de", "mi", "mı", "mu", "mü", "veya", "vs"]),
  en: new Set(["a", "an", "the", "and", "or", "of", "for", "to", "in", "on", "at", "by", "with", "vs", "as"]),
};

// Title Case for a user phrase inside a title: every word capitalised except
// short joining words; words that are already upper or mixed case are kept.
export function titleCase(text: string, lang: Lang) {
  return text
    .split(" ")
    .map((word, i) => {
      if (!word || mixedCase(word) || word === word.toLocaleUpperCase(lang)) return word;
      if (i > 0 && SMALL[lang].has(word.toLocaleLowerCase(lang))) return word;
      return upperFirst(word, lang);
    })
    .join(" ");
}

// ── Templates ─────────────────────────────────────────────────────────────

const SLOT = /\{(\w+)\}/g;

// A template can be used only when every slot it names has a value, so an
// empty field never leaves a hole in a sentence.
export function usable(template: string, slots: Slots) {
  for (const m of template.matchAll(SLOT)) if (!slots[m[1]]) return false;
  return true;
}

// User text always lands in a position that needs no suffix (before
// "hakkında", "için", a colon…), so nothing here inflects it.
export function fill(template: string, slots: Slots, lang: Lang, casing: "sentence" | "none" = "sentence") {
  const text = template
    .replace(SLOT, (_, key: string) => slots[key] ?? "")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
  return casing === "sentence" ? sentenceCase(text, lang) : text;
}

export function shuffled<T>(items: readonly T[], random: Random) {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export const pickOne = <T,>(items: readonly T[], random: Random) => items[Math.floor(random() * items.length)];

export function unique(items: string[]) {
  const seen = new Set<string>();
  return items.filter((item) => {
    const id = item.toLocaleLowerCase("tr");
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}

export const wordCount = (text: string) => (text.trim() ? text.trim().split(/\s+/).length : 0);

// ── Hashtags ──────────────────────────────────────────────────────────────

const STOP: Record<Lang, Set<string>> = {
  tr: new Set(["ve", "ile", "için", "bir", "bu", "şu", "da", "de", "mi", "mı", "en", "çok", "gibi", "ama", "veya", "ya", "her", "ne", "nasıl", "olan", "hakkında", "üzerine", "kadar", "daha", "the", "and", "for"]),
  en: new Set(["the", "a", "an", "and", "or", "of", "for", "to", "in", "on", "at", "by", "with", "is", "are", "my", "your", "our", "how", "what", "why", "this", "that", "from", "about", "it", "its", "be", "as"]),
};
export const isStopWord = (word: string, lang: Lang) => STOP[lang].has(word.toLocaleLowerCase(lang)) || STOP.en.has(word.toLowerCase());

const ASCII: Record<string, string> = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" };

// "Ekşi Maya" → "#ekşimaya" (or "#eksimaya" with ascii): lowercase with the
// right rule for I/İ, letters, digits and underscore only.
export function toHashtag(phrase: string, lang: Lang, ascii = false) {
  let tag = phrase.toLocaleLowerCase(lang).replace(/[^\p{L}\p{N}_]+/gu, "");
  if (ascii) tag = tag.replace(/[çğıöşüâîû]/g, (c) => ASCII[c] ?? c).normalize("NFD").replace(/\p{M}+/gu, "");
  return tag && !/^\d+$/.test(tag) ? `#${tag}` : "";
}

// Hashtags come only from what the user typed: each keyword as one tag, then
// the topic as one tag, then the topic's own words. Nothing is looked up.
export function buildHashtags(topic: string, keywords: string[], count: number, lang: Lang, ascii = false, cap = 30) {
  const words = topic.split(" ").filter((w) => [...w].length >= 3 && !isStopWord(w, lang));
  const whole = topic.split(" ").length <= 4 ? [topic] : [];
  const tags = [...keywords, ...whole, ...words].map((p) => toHashtag(p, lang, ascii)).filter((t) => t && t.length <= 40);
  return unique(tags).slice(0, Math.max(0, Math.min(count, cap)));
}

// ── Interface text the five tools share ───────────────────────────────────

export const socialText = {
  tr: {
    output: "Çıktı", outLang: "Sonuç dili", langTr: "Türkçe", langEn: "İngilizce", copyAll: "Tümünü kopyala",
    engine: "Sonuçlar kural tabanlıdır: denenmiş metin yazarlığı kalıpları senin yazdıklarınla doldurulur, bir yapay zekâ modeli yazmaz. Bu kısım tarayıcında çalışır, yazdıkların gönderilmez. Sonuçları taslak olarak gör ve kendi sesine göre düzelt.",
    ai: "Yapay zekâ ile yaz", aiBusy: "Yazılıyor…", aiLabel: "Model tarafından yazıldı", aiSends: "Bu düğme, doldurduğun alanları modele iletmek için sunucuya gönderir.",
    need: "Başlamak için ilk alanı doldur.", more: "Daha fazla alan doldurdukça daha çok kalıp kullanılabilir.",
  },
  en: {
    output: "Output", outLang: "Result language", langTr: "Turkish", langEn: "English", copyAll: "Copy all",
    engine: "Results are rule-based: proven copywriting structures are filled with what you type. No AI model writes them. This part runs in your browser and nothing you type is sent. Treat the results as drafts and edit them into your own voice.",
    ai: "Write with AI", aiBusy: "Writing…", aiLabel: "Written by the model", aiSends: "This button sends the fields you filled to the server so the model can read them.",
    need: "Fill the first field to start.", more: "The more fields you fill, the more structures can be used.",
  },
} as const;

export const langOptions = (locale: Locale) => [
  { value: "tr" as const, label: socialText[locale].langTr },
  { value: "en" as const, label: socialText[locale].langEn },
];

// ── Optional model-backed mode ────────────────────────────────────────────

// Offered only when the server reports a configured model with the
// "social-copy" task. A failure leaves the rule-based results untouched.
export function useSocialAi(locale: Locale) {
  const status = useAiStatus();
  const [busy, setBusy] = useState(false);
  const [lines, setLines] = useState<string[]>([]);
  const [error, setError] = useState("");
  const can = status.available && status.tasks.includes("social-copy");

  const run = useCallback(
    async (input: Record<string, string>) => {
      setBusy(true);
      setError("");
      const fields = Object.fromEntries(Object.entries(input).filter(([, v]) => v.trim()));
      const out = await runAi("social-copy", locale, fields);
      setBusy(false);
      if (out.ok) {
        setLines(out.text.split("\n").map((l) => l.trim()).filter(Boolean).slice(0, 12));
      } else {
        setError(aiErrorText[locale][out.error]);
      }
    },
    [locale],
  );
  const clear = useCallback(() => {
    setLines([]);
    setError("");
  }, []);

  return { can, busy, lines, error, run, clear };
}
