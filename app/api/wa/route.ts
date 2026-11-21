import { whatsappUrl } from "@/lib/whatsapp";
import { contactPath } from "@/content/contact";

// The "write on WhatsApp" buttons (components/contact/WhatsAppButton.tsx) point here,
// so the number stays on the server: a redirect to wa.me with a first line already
// written. The click itself is counted by Tracker.tsx (data-track="whatsapp").
// Without the env var the visitor lands on the contact page instead.

const TOPIC = /^[\p{L}\p{N} /&'.,-]{1,60}$/u;

export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const locale = params.get("l") === "en" ? "en" : "tr";
  const raw = params.get("t") ?? "";
  const topic = TOPIC.test(raw) ? raw : "";
  const text =
    locale === "en"
      ? `Hi Ataberk, I found you through your website${topic ? ` (${topic})` : ""}. I'd like to talk about a project.`
      : `Merhaba Ataberk, sitenden ulaşıyorum${topic ? ` (${topic})` : ""}. Bir proje hakkında konuşmak istiyorum.`;
  const target = whatsappUrl(text) ?? new URL(contactPath(locale), request.url).toString();
  return new Response(null, {
    status: 302,
    headers: { Location: target, "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" },
  });
}
