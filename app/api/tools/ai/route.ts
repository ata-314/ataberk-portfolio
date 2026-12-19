import { randomBytes } from "node:crypto";
import { botRequest, reserve } from "@/lib/ai/limits";
import { build } from "@/lib/ai/prompts";
import { aiConfig, availableTasks, provider } from "@/lib/ai/server";
import { MAX_IMAGE_BODY, MAX_TEXT_BODY, cleanOutput, parseBody, toLines } from "@/lib/ai/validate";

// Optional model-backed features of the free tools (browser side:
// lib/ai/client.ts). GET says whether a model is configured; POST runs one
// whitelisted task. With no key the answer is "off": nothing is ever faked.
// Images go to the provider for the one request and are not stored or logged.

export const dynamic = "force-dynamic";
export const maxDuration = 30;

type AiError = "off" | "limit" | "invalid" | "too-large" | "error";
const STATUS: Record<AiError, number> = { off: 503, limit: 429, invalid: 400, "too-large": 413, error: 502 };
const headers = { "Cache-Control": "no-store" };

const failed = (error: AiError, status = STATUS[error]) => Response.json({ ok: false, error }, { status, headers });

export function GET() {
  return Response.json({ available: aiConfig().enabled, tasks: availableTasks() }, { headers });
}

// A browser on another site sends its own Origin; ours matches the host.
function foreignOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    const host = new URL(origin).host;
    return host !== request.headers.get("host") && host !== request.headers.get("x-forwarded-host");
  } catch {
    return true;
  }
}

export async function POST(request: Request) {
  const model = provider();
  if (!model) return failed("off");
  if (botRequest(request) || foreignOrigin(request)) return failed("off", 403);
  if (!(request.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json")) return failed("invalid");

  // Size is checked on the declared length first, then on what actually arrived.
  if (Number(request.headers.get("content-length") ?? 0) > MAX_IMAGE_BODY) return failed("too-large");
  let raw: unknown;
  let size = 0;
  try {
    const text = await request.text();
    size = text.length;
    if (size > MAX_IMAGE_BODY) return failed("too-large");
    raw = JSON.parse(text);
  } catch {
    return failed("invalid");
  }
  const parsed = parseBody(raw);
  if (!parsed.ok) return failed(parsed.error);
  const body = parsed.value;
  if (!body.image && size > MAX_TEXT_BODY) return failed("too-large");

  // Counted before the model is called; "off" when the counter cannot be trusted.
  const verdict = await reserve(request, body.task);
  if (verdict !== "ok") return failed(verdict);

  try {
    const { system, user, maxTokens } = build(body, randomBytes(6).toString("hex"));
    const result = await model.generate({ system, user, maxTokens, image: body.image && { mime: body.image.mime, base64: body.image.base64 } });
    if (!result.ok) return failed(result.reason === "refused" ? "invalid" : "error", result.reason === "refused" ? 422 : 502);
    const text = body.task === "social-copy" ? toLines(result.text) : cleanOutput(result.text);
    if (!text) return failed("error");
    return Response.json({ ok: true, text }, { headers });
  } catch {
    return failed("error");
  }
}
