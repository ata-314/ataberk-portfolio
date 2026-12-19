// AI video production calculator: arithmetic on the user's own numbers. No
// price is built into this file. The generation part multiplies what the user
// enters; the scope part turns the inputs into RELATIVE effort units with the
// weights written out below. The weights are this tool's stated assumptions
// for comparing lines with each other, not measured data and not money.

export type Basis = "generation" | "second";
export type GenInput = {
  length: number; // finished film, seconds
  shotMode: "count" | "average";
  shots: number; // when shotMode is "count"
  avgShot: number; // seconds, when shotMode is "average"
  clip: number; // seconds produced by one generation
  takes: number; // generations made per usable clip
  basis: Basis;
  rate: number; // the user's own cost per generation or per generated second
};
export type GenResult = {
  shots: number;
  avgShot: number;
  clipsPerShot: number; // generations chained to cover one shot
  keepers: number; // usable clips the film needs
  generations: number;
  seconds: number; // total generated
  cost: number;
  perFinishedSecond: number;
  wasteShare: number; // share of generated seconds that never reaches the film
};

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, Number.isFinite(n) ? n : lo));

export function generation(input: GenInput): GenResult {
  const length = clamp(input.length, 1, 3600);
  const clip = clamp(input.clip, 1, 120);
  const takes = clamp(input.takes, 1, 30);
  const shots = Math.round(input.shotMode === "count" ? clamp(input.shots, 1, 500) : clamp(Math.ceil(length / clamp(input.avgShot, 0.5, 120)), 1, 500));
  const avgShot = length / shots;
  // A shot longer than one clip needs several generations joined end to end.
  const clipsPerShot = Math.max(1, Math.ceil(avgShot / clip - 1e-9));
  const keepers = shots * clipsPerShot;
  const generations = Math.ceil(keepers * takes - 1e-9);
  const seconds = generations * clip;
  const rate = clamp(input.rate, 0, 1e9);
  const cost = input.basis === "generation" ? generations * rate : seconds * rate;
  return { shots, avgShot, clipsPerShot, keepers, generations, seconds, cost, perFinishedSecond: cost / length, wasteShare: seconds > 0 ? Math.max(0, 1 - length / seconds) : 0 };
}

// The same film at other takes-per-keeper ratios.
export function sensitivity(input: GenInput, ratios: number[] = [1, 2, 3, 4, 6, 8]) {
  const all = [...new Set([...ratios, input.takes])].sort((a, b) => a - b);
  return all.map((takes) => ({ takes, current: takes === input.takes, ...generation({ ...input, takes }) }));
}

export const LINES = ["concept", "storyboard", "sources", "generation", "edit", "sound", "music", "colour", "revisions", "versions", "voice", "languages"] as const;
export type Line = (typeof LINES)[number];

export type ScopeInput = {
  length: number;
  shots: number; // from generation()
  takes: number;
  concept: "ready" | "outline" | "none"; // how much of the idea and script exists
  sources: string[]; // "renders" | "photos" | "logo" | "footage": material to prepare
  resolution: "720p" | "1080p" | "4k";
  sound: boolean; // sound design
  music: "none" | "library" | "custom";
  voice: boolean;
  revisions: number; // rounds
  ratios: number; // delivery aspect ratios
  languages: number;
};

// Relative weights, in effort units. One unit has no fixed duration.
export const W = {
  concept: { ready: 2, outline: 6, none: 10 },
  conceptPerMinute: 4, // a longer film needs more script
  storyboardBase: 2,
  storyboardPerShot: 0.5,
  sourcePerType: 3,
  generationPerShot: 0.6, // prompting, references and running one shot once
  selectionPerExtraTake: 0.25, // reviewing each further take of a shot
  editBase: 4,
  editPerShot: 0.4,
  editPerMinute: 4,
  soundBase: 2,
  soundPerMinute: 5,
  music: { none: 0, library: 2, custom: 8 },
  colourBase: 3,
  colourPerMinute: 3,
  colour4k: 1.3, // multiplier: upscaling and checking at 4K
  revisionShare: 0.18, // each round, as a share of generation + edit + colour
  versionShare: 0.3, // each further aspect ratio, as a share of edit + colour
  voiceBase: 3,
  voicePerMinute: 4,
  languageBase: 2, // each further language: subtitles and text on screen
  languageVoiceShare: 0.8, // plus this share of the voice-over line, when there is one
} as const;

export type Scope = { lines: { key: Line; units: number; share: number }[]; total: number };

export function scope(input: ScopeInput): Scope {
  const minutes = clamp(input.length, 1, 3600) / 60;
  const shots = clamp(input.shots, 1, 500);
  const takes = clamp(input.takes, 1, 30);
  const units: Record<Line, number> = {
    concept: (W.concept[input.concept] ?? W.concept.outline) + W.conceptPerMinute * minutes,
    storyboard: W.storyboardBase + W.storyboardPerShot * shots,
    sources: W.sourcePerType * Math.min(4, new Set(input.sources).size),
    generation: shots * (W.generationPerShot + W.selectionPerExtraTake * (takes - 1)),
    edit: W.editBase + W.editPerShot * shots + W.editPerMinute * minutes,
    sound: input.sound ? W.soundBase + W.soundPerMinute * minutes : 0,
    music: W.music[input.music] ?? 0,
    colour: (W.colourBase + W.colourPerMinute * minutes) * (input.resolution === "4k" ? W.colour4k : 1),
    revisions: 0,
    versions: 0,
    voice: input.voice ? W.voiceBase + W.voicePerMinute * minutes : 0,
    languages: 0,
  };
  units.revisions = clamp(input.revisions, 0, 10) * W.revisionShare * (units.generation + units.edit + units.colour);
  units.versions = (clamp(input.ratios, 1, 6) - 1) * W.versionShare * (units.edit + units.colour);
  units.languages = (clamp(input.languages, 1, 12) - 1) * (W.languageBase + W.languageVoiceShare * units.voice);
  const total = LINES.reduce((sum, key) => sum + units[key], 0);
  return { total, lines: LINES.map((key) => ({ key, units: units[key], share: total ? units[key] / total : 0 })) };
}

// Numbers as people write them: no trailing zeros, at most `digits` decimals.
export function fmt(n: number, locale: string, digits = 2) {
  return new Intl.NumberFormat(locale === "tr" ? "tr-TR" : "en-GB", { maximumFractionDigits: digits }).format(n);
}
