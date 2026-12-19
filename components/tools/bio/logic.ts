import { cleanInput, fill, shuffled, unique, upperFirst, usable, type Lang, type Random, type Slots } from "@/components/tools/social-shared";
import { BIOS, EMOJI, NAME_FIELDS, STYLES, type Style } from "./data";

// Instagram Help Centre: "You can write a bio of up to 150 characters on your
// Instagram profile" (see the entry's sources).
export const BIO_LIMIT = 150;

export type Layout = "lines" | "dot" | "pipe";
export type BioInput = { name: string; what: string; who: string; proof: string; location: string; cta: string; keyword: string; style: Style; emoji: boolean; layout: Layout };

const JOIN: Record<Layout, string> = { lines: "\n", dot: " · ", pipe: " | " };

function slotsOf(input: BioInput): Slots {
  return {
    name: cleanInput(input.name, 40),
    what: cleanInput(input.what, 80),
    who: cleanInput(input.who, 60),
    proof: cleanInput(input.proof, 80),
    loc: cleanInput(input.location, 40),
    cta: cleanInput(input.cta, 40),
  };
}

function decorate(template: string, line: string) {
  const kind = (["cta", "loc", "proof", "who", "name"] as const).find((key) => template.includes(`{${key}}`));
  if (!kind) return line;
  // The pointing emoji replaces the arrow instead of doubling it.
  return kind === "cta" ? `${line.replace(/\s*[↓→]\s*$/, "")} ${EMOJI.cta}` : `${EMOJI[kind]} ${line}`;
}

// One structure → a bio that fits the limit, or "" when it cannot. Lines with
// an empty slot are dropped; when the text is still too long, lines are
// removed from the end (keeping the one that says what you do).
export function renderBio(lines: string[], slots: Slots, lang: Lang, emoji: boolean, layout: Layout) {
  let kept = lines.filter((l) => usable(l, slots));
  if (!kept.some((l) => l.includes("{what}"))) return "";
  const render = () =>
    kept
      .map((l) => {
        const line = upperFirst(fill(l, slots, lang, "none"), lang);
        return emoji ? decorate(l, line) : line;
      })
      .map((l) => (layout === "lines" ? l : l.replace(/\.$/, "")))
      .join(JOIN[layout]);
  let text = render();
  while (text.length > BIO_LIMIT && kept.length > 1) {
    const drop = kept.findLastIndex((l) => !l.includes("{what}"));
    if (drop < 0) break;
    kept = kept.filter((_, i) => i !== drop);
    text = render();
  }
  return text.length <= BIO_LIMIT ? text : "";
}

// `count` bios in the chosen style; other styles top the list up when sparse
// input makes several structures collapse into the same text.
export function buildBios(input: BioInput, lang: Lang, random: Random, count = 8): string[] {
  const slots = slotsOf(input);
  if (!slots.what) return [];
  const others = STYLES.filter((s) => s !== input.style).flatMap((s) => BIOS[lang][s]);
  const pool = [...shuffled(BIOS[lang][input.style], random), ...shuffled(others, random)];
  return unique(pool.map((lines) => renderBio(lines, slots, lang, input.emoji, input.layout)).filter(Boolean)).slice(0, count);
}

// Versions for the profile "name" field: the name with a keyword beside it.
export function buildNameFields(input: BioInput): string[] {
  const name = cleanInput(input.name, 40);
  const kw = cleanInput(input.keyword, 40) || cleanInput(input.what, 40);
  if (!name || !kw) return [];
  return NAME_FIELDS.map((t) => fill(t, { name, kw }, "en", "none"));
}
