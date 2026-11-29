"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { contactBase, contactPath } from "@/content/contact";
import { privacy, privacyPath } from "@/content/privacy";
import { trackEvent } from "@/components/track/Tracker";
import { splitReach } from "@/components/sections/ContactForm";
import { quickSend } from "./quickSend";
import { WhatsAppButton } from "./WhatsAppButton";
import "@/components/sections/contact.css";
import "./quick-contact.css";

// Every "start a project" button (data-track="cta_contact": hero, nav, inline
// CTAs, the corner bird) opens this sheet in place instead of the contact page:
// one field for a way back, an optional line, WhatsApp beside it, and the game.
// By 2026-11-29 stats 21 people pressed those buttons in 60 days and 5 began
// the long form. Modified clicks (new tab) still go to the page.
const copy = {
  tr: {
    title: "Projeni anlat.",
    lead: "Bir telefon ya da e-posta bırak, ben döneyim. İstersen tek cümleyle ne düşündüğünü yaz.",
    reach: "Telefon (WhatsApp) ya da e-posta",
    reachHint: "Sana nereden döneyim?",
    line: "Ne düşünüyorsun?",
    lineHint: "İsteğe bağlı, tek cümle yeter",
    send: "Gönder",
    sending: "Gönderiliyor",
    sentTitle: "Aldım.",
    sentBody: "En kısa sürede yazdığın adrese dönüyorum.",
    or: "ya da",
    game: "30 saniyede proje kartını kur",
    long: "Uzun form",
    close: "Kapat",
    badReach: "Bir telefon ya da e-posta yaz ki dönebileyim.",
    error: "Gönderilemedi. Tekrar dene ya da WhatsApp'tan yaz.",
    intent: "Hızlı iletişim",
  },
  en: {
    title: "Tell me about your project.",
    lead: "Leave a phone or an email and I'll get back to you. Add a line about what you have in mind if you like.",
    reach: "Phone (WhatsApp) or email",
    reachHint: "Where should I reply?",
    line: "What do you have in mind?",
    lineHint: "Optional, one line is enough",
    send: "Send",
    sending: "Sending",
    sentTitle: "Got it.",
    sentBody: "I'll get back to you at the address you gave.",
    or: "or",
    game: "Build your project card in 30 seconds",
    long: "Full form",
    close: "Close",
    badReach: "Add a phone or an email so I can reply.",
    error: "It didn't go through. Try again or message me on WhatsApp.",
    intent: "Quick contact",
  },
};

type Status = "idle" | "sending" | "sent" | "error" | "fast" | "badReach";

export function QuickContact({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const opened = useRef(0);
  const home = pathname === `/${locale}`;

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[data-track="cta_contact"]');
      if (!a || pathname.split("/")[2] === contactBase[locale]) return;
      e.preventDefault();
      const d = dialog.current;
      if (!d || d.open) return;
      if (status !== "sent") setStatus("idle");
      opened.current = Date.now();
      d.showModal();
      trackEvent("quick_open");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [pathname, locale, status]);

  const close = () => dialog.current?.close();

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const back = splitReach(String(data.reach ?? ""));
    if (!back) return setStatus("badReach");
    setStatus("sending");
    const out = await quickSend(
      { ...back, intent: t.intent, message: String(data.line ?? ""), website: data.website, locale },
      opened.current,
    );
    setStatus(out);
    if (out === "sent") trackEvent("quick_sent");
  }

  const message = status === "badReach" ? t.badReach : status === "error" || status === "fast" ? t.error : null;
  const note = privacy[locale].formNote;

  return (
    <dialog
      ref={dialog}
      className="qc"
      aria-label={t.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="qc-sheet cf-glass">
        <button type="button" onClick={close} className="qc-close" aria-label={t.close}>×</button>
        {status === "sent" ? (
          <div role="status" className="py-6">
            <span aria-hidden className="mb-5 block h-3 w-3 rounded-full bg-lime" />
            <p className="qc-title">{t.sentTitle}</p>
            <p className="mt-3 text-bone-dim">{t.sentBody}</p>
          </div>
        ) : (
          <>
            <p className="qc-title">{t.title}</p>
            <p className="mt-3 text-bone-dim">{t.lead}</p>
            <form onSubmit={submit} className="mt-6 grid gap-3" noValidate>
              <label className="cf-well">
                <span className="qc-label">{t.reach}</span>
                <input name="reach" maxLength={200} autoComplete="on" placeholder={t.reachHint} className="cf-input" autoFocus />
              </label>
              <label className="cf-well">
                <span className="qc-label">{t.line}</span>
                <input name="line" maxLength={300} placeholder={t.lineHint} className="cf-input" />
              </label>
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-px w-px opacity-0" />
              <button type="submit" disabled={status === "sending"} className="cf-send group w-full">
                {status === "sending" ? `${t.sending}…` : t.send}
                <span aria-hidden>↗</span>
              </button>
              {message && <p role="alert" className="text-center text-sm text-bone-dim">{message}</p>}
              <p className="text-center text-xs text-bone-dim">
                {note.before}
                <Link href={privacyPath(locale)} target="_blank" className="link-draw text-bone">{note.link}</Link>
                {note.after}
              </p>
            </form>
          </>
        )}
        <div className="qc-or"><span>{t.or}</span></div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <WhatsAppButton locale={locale} />
          <Link
            href={home ? "#proje-kur" : `/${locale}#proje-kur`}
            onClick={() => {
              close();
              if (home) {
                setTimeout(() => document.getElementById("proje-kur")?.scrollIntoView({ behavior: "smooth" }), 60);
              }
            }}
            data-track="quick_game"
            className="link-draw text-bone"
          >
            {t.game} <span aria-hidden className="text-lime">→</span>
          </Link>
        </div>
        <Link href={contactPath(locale)} onClick={close} className="qc-long">{t.long}</Link>
      </div>
    </dialog>
  );
}
