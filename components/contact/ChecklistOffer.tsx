"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { checklistOffer } from "@/content/checklist";
import { site } from "@/content/site";
import { privacy, privacyPath } from "@/content/privacy";
import { trackEvent } from "@/components/track/Tracker";
import { quickSend } from "./quickSend";
import "@/components/sections/contact.css";
import "./offers.css";

// The launch-site checklist by email, on the real estate service page and guides:
// one field, kind "checklist" on /api/contact, which mails the list to the visitor
// and the request to the owner. Funnel steps checklist_start / checklist_sent.
type Status = "idle" | "sending" | "sent" | "error" | "fast";

export function ChecklistOffer({ locale, count, className = "" }: { locale: Locale; count: number; className?: string }) {
  const t = checklistOffer[locale];
  const [status, setStatus] = useState<Status>("idle");
  const opened = useRef(0);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending");
    const out = await quickSend({ kind: "checklist", email: String(data.email ?? "").trim(), website: data.website, locale }, opened.current);
    setStatus(out);
    if (out === "sent") trackEvent("checklist_sent");
  }

  const note = privacy[locale].formNote;
  return (
    <section data-section="checklist" className={`offer-band ${className}`}>
      <div className="offer-inner">
        <div>
          <p className="offer-count font-display">
            <span className="text-lime">{count}</span> {t.count}
          </p>
          <h2 className="offer-title mt-3">{t.title}</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-bone-dim">{t.body}</p>
        </div>
        {status === "sent" ? (
          <div role="status" className="cf-glass offer-form items-center justify-center text-center">
            <span aria-hidden className="mb-5 block h-3 w-3 rounded-full bg-lime" />
            <p className="text-bone">{t.sent}</p>
          </div>
        ) : (
          <form
            onSubmit={submit}
            onFocus={() => {
              if (opened.current) return;
              opened.current = Date.now();
              trackEvent("checklist_start");
            }}
            className="cf-glass offer-form"
          >
            <label className="cf-well">
              <span className="cf-label">{t.email}</span>
              <input name="email" type="email" required maxLength={200} autoComplete="email" className="cf-input" />
            </label>
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-px w-px opacity-0" />
            <button type="submit" disabled={status === "sending"} className="cf-send group w-full">
              {status === "sending" ? `${t.sending}…` : t.send}
              <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">↓</span>
            </button>
            {(status === "error" || status === "fast") && (
              <p role="alert" className="text-center text-sm text-bone-dim">
                {status === "fast" ? site[locale].contact.form.tooFast : t.error}
              </p>
            )}
            <p className="text-center text-xs text-bone-dim">
              {note.before}
              <Link href={privacyPath(locale)} target="_blank" className="link-draw text-bone">{note.link}</Link>
              {note.after}
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
