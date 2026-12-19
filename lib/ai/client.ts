"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";

// Browser side of the optional model-backed features. The key never leaves
// the server (app/api/tools/ai/route.ts); this file only asks whether the
// feature is on and sends a task. Every tool keeps working without it.

export type AiTask = "image-to-prompt" | "polish-prompt" | "social-copy";
export type AiError = "off" | "limit" | "invalid" | "too-large" | "error";
export type AiResult = { ok: true; text: string } | { ok: false; error: AiError };
export type AiStatus = { loaded: boolean; available: boolean; tasks: AiTask[] };

let status: Promise<{ available: boolean; tasks: AiTask[] }> | null = null;

const ask = () =>
  (status ??= fetch("/api/tools/ai")
    .then((r) => (r.ok ? r.json() : { available: false, tasks: [] }))
    .then((d: { available?: boolean; tasks?: AiTask[] }) => ({ available: Boolean(d.available), tasks: d.tasks ?? [] }))
    .catch(() => ({ available: false, tasks: [] })));

// Whether the server has a model configured. False until known, so the
// model-backed button never flashes and disappears.
export function useAiStatus(): AiStatus {
  const [state, setState] = useState<AiStatus>({ loaded: false, available: false, tasks: [] });
  useEffect(() => {
    let alive = true;
    ask().then((s) => alive && setState({ loaded: true, ...s }));
    return () => {
      alive = false;
    };
  }, []);
  return state;
}

// `input`: short labelled fields. `image`: a data URL (JPEG/PNG/WebP), only for
// "image-to-prompt"; the server validates type and size again.
export async function runAi(task: AiTask, locale: Locale, input: Record<string, string>, image?: string): Promise<AiResult> {
  try {
    const res = await fetch("/api/tools/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task, locale, input, image }),
    });
    const out = (await res.json().catch(() => null)) as AiResult | null;
    if (out && typeof out === "object" && "ok" in out) return out;
    return { ok: false, error: res.status === 429 ? "limit" : res.status === 413 ? "too-large" : "error" };
  } catch {
    return { ok: false, error: "error" };
  }
}

export const aiErrorText: Record<Locale, Record<AiError, string>> = {
  tr: {
    off: "Yapay zekâ modu şu an açık değil; kural tabanlı sonuç kullanılıyor.",
    limit: "Günlük ücretsiz kullanım sınırına ulaşıldı. Yarın tekrar deneyebilirsin.",
    invalid: "Gönderilen içerik işlenemedi.",
    "too-large": "Dosya çok büyük.",
    error: "Bir şey ters gitti. Birazdan tekrar dener misin?",
  },
  en: {
    off: "The AI mode is not available right now; the rule-based result is used.",
    limit: "The free daily limit has been reached. Please try again tomorrow.",
    invalid: "That content could not be processed.",
    "too-large": "The file is too large.",
    error: "Something went wrong. Please try again in a moment.",
  },
};
