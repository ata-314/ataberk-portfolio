// Validation of what the browser sends to /api/tools/ai and of what the model
// sends back. Pure functions with no imports, so tests can load this file
// directly (tests/ai/validate.test.mjs).

export const TASKS = ["image-to-prompt", "polish-prompt", "social-copy"] as const;
export type Task = (typeof TASKS)[number];
export type Fail = "invalid" | "too-large";

export const MAX_FIELD = 2000; // characters per input field
export const MAX_PROMPT = 6000; // the "prompt" field of polish-prompt
export const MAX_FIELDS = 16;
export const MAX_IMAGE_BYTES = 4 * 1024 * 1024; // decoded
export const MAX_TEXT_BODY = 64 * 1024; // characters, requests without an image
// Base64 of 4 MB plus the JSON around it.
export const MAX_IMAGE_BODY = Math.ceil((MAX_IMAGE_BYTES * 4) / 3) + MAX_TEXT_BODY;
export const MAX_OUTPUT = 8000; // characters returned to the browser

export const SOCIAL_TOOLS = ["caption", "reels-hook", "youtube-title", "bio"] as const;
export type SocialTool = (typeof SOCIAL_TOOLS)[number];

export type ImageMime = "image/jpeg" | "image/png" | "image/webp";
export type ParsedImage = { mime: ImageMime; base64: string; bytes: number };
export type ParsedBody = { task: Task; locale: "tr" | "en"; input: Record<string, string>; image?: ParsedImage };
export type Parsed<T> = { ok: true; value: T } | { ok: false; error: Fail };

const fail = (error: Fail) => ({ ok: false as const, error });
const KEY = /^[a-zA-Z][a-zA-Z0-9_-]{0,31}$/;
const DATA_URL = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/]+={0,2})$/;

function decodeBase64(text: string): Uint8Array | null {
  try {
    const bin = atob(text);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  } catch {
    return null;
  }
}

const starts = (bytes: Uint8Array, sig: number[], at = 0) => sig.every((b, i) => bytes[at + i] === b);

// The type a file really is, from its first bytes.
export function sniffImage(bytes: Uint8Array): ImageMime | null {
  if (bytes.length >= 3 && starts(bytes, [0xff, 0xd8, 0xff])) return "image/jpeg";
  if (bytes.length >= 8 && starts(bytes, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return "image/png";
  if (bytes.length >= 12 && starts(bytes, [0x52, 0x49, 0x46, 0x46]) && starts(bytes, [0x57, 0x45, 0x42, 0x50], 8)) return "image/webp";
  return null;
}

// Only data:image/(jpeg|png|webp);base64, at most 4 MB decoded, and the bytes
// must be the type the URL declares.
export function parseImage(value: unknown): Parsed<ParsedImage> {
  if (typeof value !== "string") return fail("invalid");
  if (value.length > MAX_IMAGE_BODY) return fail("too-large");
  const m = value.match(DATA_URL);
  if (!m || m[2].length % 4 !== 0) return fail("invalid");
  const base64 = m[2];
  const padding = base64.endsWith("==") ? 2 : base64.endsWith("=") ? 1 : 0;
  const size = (base64.length / 4) * 3 - padding;
  if (size > MAX_IMAGE_BYTES) return fail("too-large");
  const bytes = decodeBase64(base64);
  if (!bytes || bytes.length !== size) return fail("invalid");
  if (sniffImage(bytes) !== m[1]) return fail("invalid");
  return { ok: true, value: { mime: m[1] as ImageMime, base64, bytes: size } };
}

// Control characters (tab and newline kept) and the invisible direction
// overrides that can hide text from a reader.
const UNSAFE = /[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g;

export function cleanField(value: string, max: number) {
  return value.replace(/\r\n?/g, "\n").replace(UNSAFE, "").trim().slice(0, max);
}

// The request body after JSON.parse. Unknown top-level keys are rejected.
export function parseBody(raw: unknown): Parsed<ParsedBody> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return fail("invalid");
  const body = raw as Record<string, unknown>;
  for (const key of Object.keys(body)) if (!["task", "locale", "input", "image"].includes(key)) return fail("invalid");

  const task = body.task;
  if (typeof task !== "string" || !(TASKS as readonly string[]).includes(task)) return fail("invalid");
  const locale = body.locale === "en" ? "en" : body.locale === "tr" ? "tr" : null;
  if (!locale) return fail("invalid");

  const rawInput = body.input ?? {};
  if (typeof rawInput !== "object" || rawInput === null || Array.isArray(rawInput)) return fail("invalid");
  const entries = Object.entries(rawInput as Record<string, unknown>);
  if (entries.length > MAX_FIELDS) return fail("invalid");
  const input: Record<string, string> = {};
  for (const [key, value] of entries) {
    if (!KEY.test(key) || typeof value !== "string") return fail("invalid");
    const text = cleanField(value, key === "prompt" ? MAX_PROMPT : MAX_FIELD);
    if (text) input[key] = text;
  }

  const out: ParsedBody = { task: task as Task, locale, input };
  if (task === "image-to-prompt") {
    const image = parseImage(body.image);
    if (!image.ok) return image;
    out.image = image.value;
  } else {
    // An image has no business on the text tasks.
    if (body.image !== undefined && body.image !== null) return fail("invalid");
    if (task === "polish-prompt" && !input.prompt) return fail("invalid");
    if (task === "social-copy") {
      if (!(SOCIAL_TOOLS as readonly string[]).includes(input.tool ?? "")) return fail("invalid");
      // Something to ground the copy in, besides the tool name and language.
      if (!Object.keys(input).some((k) => k !== "tool" && k !== "language")) return fail("invalid");
    }
  }
  return { ok: true, value: out };
}

// Model output as plain text: no control characters, capped.
export function cleanOutput(text: string, max = MAX_OUTPUT) {
  return text
    .replace(/\r\n?/g, "\n")
    .replace(UNSAFE, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, max);
}

// One option per line, without list markers or quotes, at most `max` lines.
export function toLines(text: string, max = 10) {
  return cleanOutput(text)
    .split("\n")
    .map((line) => line.replace(/^\s*(?:[-*•]|\d{1,2}[.)])\s+/, "").replace(/^["“](.*)["”]$/, "$1").trim())
    .filter(Boolean)
    .slice(0, max)
    .join("\n");
}

// A positive whole number from an env value, or the default.
export function limitFrom(value: string | undefined, fallback: number) {
  const n = Number(value);
  return Number.isInteger(n) && n >= 0 ? n : fallback;
}
