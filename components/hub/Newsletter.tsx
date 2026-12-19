"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { privacyPath } from "@/content/privacy";
import { track } from "@/lib/analytics";

// Optional sign-up for news of new prompts, tools and resources. The address
// goes to /api/subscribe, which stores a pending request until the
// visitor confirms by email. The success line is shown only when the server says the
// confirmation mail really went out.

const text = {
  tr: {
    title: "Yeni prompt ve araçlardan haberdar ol",
    body: "Kütüphaneye yeni bir prompt, araç ya da kaynak eklendiğinde kısa bir e-posta. Reklam yok; tek tıkla çıkarsın.",
    placeholder: "E-posta adresin", button: "Abone ol", sending: "Gönderiliyor…",
    ok: "Onay bağlantısını e-postana gönderdim. Aboneliğin, bağlantıya tıkladığında başlar.",
    invalid: "Geçerli bir e-posta adresi yaz.", limit: "Çok fazla deneme oldu, biraz sonra tekrar dene.",
    off: "E-posta üyeliği şu an açık değil. Yenilikleri Instagram'dan takip edebilirsin.",
    error: "Gönderilemedi. Birazdan tekrar dener misin?",
    consent: "Abone olarak e-posta adresinin bu amaçla işlenmesini kabul edersin.", privacy: "Gizlilik",
  },
  en: {
    title: "Hear about new prompts and tools",
    body: "A short email when a new prompt, tool or resource is added. No ads, and one click unsubscribes.",
    placeholder: "Your email address", button: "Subscribe", sending: "Sending…",
    ok: "I've sent a confirmation link to your inbox. Your subscription starts when you open it.",
    invalid: "Please enter a valid email address.", limit: "Too many attempts, please try again later.",
    off: "Email sign-up is not open right now. You can follow updates on Instagram.",
    error: "That didn't go through. Please try again in a moment.",
    consent: "By subscribing you agree to your email address being used for this purpose.", privacy: "Privacy",
  },
} as const;

type State = "idle" | "sending" | "ok" | "invalid" | "limit" | "off" | "error";

export function Newsletter({ locale, source }: { locale: Locale; source: string }) {
  const t = text[locale];
  const [state, setState] = useState<State>("idle");
  const opened = useRef(0);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    if (!/^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/.test(email)) return setState("invalid");
    setState("sending");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, locale, source, website: data.get("website"), elapsed: Date.now() - opened.current }),
      });
      const out = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && out.ok) {
        setState("ok");
        track("newsletter_signup", { source });
        form.reset();
      } else setState(out.error === "invalid" ? "invalid" : out.error === "limit" || out.error === "fast" ? "limit" : out.error === "off" ? "off" : "error");
    } catch {
      setState("error");
    }
  }

  const message = state === "idle" || state === "sending" ? "" : t[state];
  return (
    <section className="nx" aria-labelledby="nx-title">
      <div>
        <h2 id="nx-title">{t.title}</h2>
        <p>{t.body}</p>
      </div>
      <form onSubmit={submit} noValidate onFocus={() => (opened.current ||= Date.now())}>
        <label className="sr-only" htmlFor="nx-email">{t.placeholder}</label>
        <input id="nx-email" name="email" type="email" required autoComplete="email" inputMode="email" placeholder={t.placeholder} maxLength={200} aria-describedby="nx-msg" />
        {/* Left empty by people; filled by form-filling bots. */}
        <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden className="sr-only" />
        <button type="submit" className="tk-btn tk-btn-primary" disabled={state === "sending"}>
          {state === "sending" ? t.sending : t.button}
        </button>
        <p id="nx-msg" className="nx-msg" role="status" data-state={state === "ok" ? "ok" : message ? "error" : undefined}>
          {message || (
            <>
              {t.consent} <Link href={privacyPath(locale)} className="link-draw text-bone">{t.privacy}</Link>
            </>
          )}
        </p>
      </form>
    </section>
  );
}

export function SubscriptionNotice({ locale }: { locale: Locale }) {
  const status = useSearchParams().get("sub");
  const tr = locale === "tr";
  const message =
    status === "confirm" ? (tr ? "E-posta adresin doğrulandı. Aboneliğin başladı." : "Email confirmed. Your subscription is active.") :
    status === "unsubscribe" ? (tr ? "Aboneliğin sona erdi." : "You have unsubscribed.") :
    status === "invalid" ? (tr ? "Bu bağlantı geçersiz. Yeni bir bağlantı için tekrar kaydolabilirsin." : "This link is invalid. Sign up again to request a new link.") : null;
  return message ? <p role="status" className="mb-8 text-bone">{message}</p> : null;
}
