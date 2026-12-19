import type { ImageMime, Task } from "./validate";
import { TASKS } from "./validate";

// Server side of the optional model-backed features. One provider interface
// and one implementation (the Anthropic Messages API over fetch). The key is
// read from the environment here and nowhere else; it is never sent to the
// browser and upstream error bodies are never passed on.
//
// Env: ANTHROPIC_API_KEY (required for the feature to exist), AI_MODEL
// (optional, a current Claude model id), AI_TOOLS ("off" disables everything).

export type GenerateInput = {
  system: string;
  user: string;
  image?: { mime: ImageMime; base64: string };
  maxTokens: number;
};
// "refused": the provider declined the content. "failed": anything else.
export type GenerateResult = { ok: true; text: string } | { ok: false; reason: "refused" | "failed" };

export interface Provider {
  name: string;
  generate(input: GenerateInput): Promise<GenerateResult>;
}

// The current small, fast Claude model. No date suffix: the id is complete.
export const DEFAULT_MODEL = "claude-haiku-5-5";
export const MAX_TOKENS_CAP = 3000; // hard ceiling per request, whatever a task asks for
export const TIMEOUT_MS = 25_000;

const ENDPOINT = "https://api.anthropic.com/v1/messages";
const API_VERSION = "2026-10-21";
const MODEL_ID = /^claude-[a-z0-9-]{3,60}$/;

export function aiConfig() {
  const key = process.env.ANTHROPIC_API_KEY?.trim() ?? "";
  const enabled = Boolean(key) && process.env.AI_TOOLS?.trim().toLowerCase() !== "off";
  const asked = process.env.AI_MODEL?.trim() ?? "";
  return { enabled, key, model: MODEL_ID.test(asked) ? asked : DEFAULT_MODEL };
}

export const availableTasks = (): Task[] => (aiConfig().enabled ? [...TASKS] : []);

type Block = { type: string; text?: string };
type MessageResponse = { content?: Block[]; stop_reason?: string };

function anthropic(key: string, model: string): Provider {
  return {
    name: "anthropic",
    async generate({ system, user, image, maxTokens }) {
      const content: unknown[] = [];
      if (image) content.push({ type: "image", source: { type: "base64", media_type: image.mime, data: image.base64 } });
      content.push({ type: "text", text: user });

      const body: Record<string, unknown> = {
        model,
        max_tokens: Math.min(MAX_TOKENS_CAP, Math.max(256, Math.floor(maxTokens))),
        system,
        messages: [{ role: "user", content }],
      };
      // Thinking is adaptive on current models and shares max_tokens; low
      // effort keeps it short for these small rewriting tasks. The two 4.5
      // models that can still be named do not accept the parameter.
      if (!/-4-5$/.test(model)) body.output_config = { effort: "low" };

      const abort = new AbortController();
      const timer = setTimeout(() => abort.abort(), TIMEOUT_MS);
      try {
        const res = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": API_VERSION },
          body: JSON.stringify(body),
          signal: abort.signal,
          cache: "no-store",
        });
        if (!res.ok) {
          // Status only: the upstream body may quote the request and is not logged.
          console.error(`[ai] provider responded ${res.status}`);
          return { ok: false, reason: "failed" };
        }
        const data = (await res.json()) as MessageResponse;
        if (data.stop_reason === "refusal") return { ok: false, reason: "refused" };
        // Read blocks by type: a response can begin with thinking blocks.
        const text = (data.content ?? [])
          .filter((b) => b.type === "text" && typeof b.text === "string")
          .map((b) => b.text)
          .join("\n")
          .trim();
        return text ? { ok: true, text } : { ok: false, reason: "failed" };
      } catch (e) {
        console.error(`[ai] request failed: ${e instanceof Error ? e.name : "unknown"}`);
        return { ok: false, reason: "failed" };
      } finally {
        clearTimeout(timer);
      }
    },
  };
}

// The configured provider, or null when the feature is off.
export function provider(): Provider | null {
  const { enabled, key, model } = aiConfig();
  return enabled ? anthropic(key, model) : null;
}
