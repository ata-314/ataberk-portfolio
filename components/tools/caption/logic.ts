import { buildHashtags, cleanInput, fill, pickOne, shuffled, splitList, usable, type Lang, type Random, type Slots } from "@/components/tools/social-shared";
import { AUDIENCE_LINES, CTA_LINES, GOAL_CTA, GOAL_LINES, OPENERS, TYPE_LINES, type Cta, type Goal, type Length, type PostType, type Tone } from "./data";

// Limits stated in Meta's Instagram API reference for the caption field
// (see the entry's sources): 2200 characters, 30 hashtags.
export const CAPTION_LIMIT = 2200;
export const HASHTAG_LIMIT = 30;

export type CaptionInput = {
  topic: string;
  detail: string; // the user's own sentence, used as typed
  audience: string;
  keywords: string;
  postType: PostType;
  goal: Goal;
  tone: Tone;
  cta: Cta;
  length: Length;
  hashtags: boolean;
  hashtagCount: number;
  ascii: boolean;
};

export const hashtagsOf = (caption: string) => caption.match(/#[\p{L}\p{N}_]+/gu) ?? [];
export const firstLine = (caption: string) => caption.split("\n", 1)[0];

// Rule-based captions: opener (by tone) + post-type line + the user's own
// detail + audience line + goal line + call to action, then hashtags made
// from the user's own words. `count` variants, each with a different opener.
export function buildCaptions(input: CaptionInput, lang: Lang, random: Random, count = 4): string[] {
  const topic = cleanInput(input.topic);
  if (!topic) return [];
  const slots: Slots = { topic, aud: cleanInput(input.audience, 80) };
  const line = (pool: string[]) => {
    const ok = pool.filter((t) => usable(t, slots));
    return ok.length ? fill(pickOne(ok, random), slots, lang) : "";
  };
  const detail = input.detail.replace(/\s+/g, " ").trim().slice(0, 600);
  const tags = input.hashtags ? buildHashtags(topic, splitList(input.keywords), input.hashtagCount, lang, input.ascii, HASHTAG_LIMIT).join(" ") : "";
  const ctaKey = input.cta === "auto" ? GOAL_CTA[input.goal] : input.cta;
  const openers = shuffled(OPENERS[lang][input.tone].filter((t) => usable(t, slots)), random).slice(0, count);

  return openers.map((opener) => {
    const hook = fill(opener, slots, lang);
    const cta = ctaKey === "none" ? "" : line(CTA_LINES[lang][ctaKey]);
    const type = line(TYPE_LINES[lang][input.postType]);
    const goal = line(GOAL_LINES[lang][input.goal]);
    const aud = slots.aud ? line(AUDIENCE_LINES[lang]) : "";
    const blocks: string[] =
      input.length === "short"
        ? [[hook, detail].filter(Boolean).join(" "), cta]
        : input.length === "medium"
          ? [hook, [detail || type, goal].filter(Boolean).join(" "), cta]
          : [hook, [type, detail].filter(Boolean).join(" "), [aud, goal].filter(Boolean).join(" "), cta];
    const text = [...blocks.filter(Boolean), tags].filter(Boolean).join("\n\n");
    return text.slice(0, CAPTION_LIMIT);
  });
}
