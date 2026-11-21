"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { auditOffer } from "@/content/contact";
import { site } from "@/content/site";
import { privacy, privacyPath } from "@/content/privacy";
import { trackEvent } from "@/components/track/Tracker";
import { splitReach } from "@/components/sections/ContactForm";
import { quickSend } from "./quickSend";
import "@/components/sections/contact.css";
import "./offers.css";

// "Is your site bringing in clients? I'll take a look": a lower step than "tell me
// about your project" for visitors who already have a site. Two fields, sent to
// /api/contact as a message with the site in `company`; funnel steps audit_start
// and audit_sent next to the main form's.
const SITE = /^(https?:\/\/)?[\p{L}\p{N}-]+(\.[\p{L}\p{N}-]+)+([/?#]\S*)?$/u;

type Status = "idle" | "sending" | "sent" | "error" | "fast" | "badSite" | "badReach";

export function AuditOffer({ locale, className = "" }: { locale: Locale; className?: string }) {
  const t = auditOffer[locale];
  const [status, setStatus] = useState<Status>("idle");
  const opened = useRef(0);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const url = String(data.site ?? "").trim();
    if (!SITE.test(url)) return setStatus("badSite");
    const back = splitReach(String(data.reach ?? ""));
    if (!back) return setStatus("badReach");
    setStatus("sending");
    const out = await quickSend({ ...back, company: url, intent: t.intent, website: data.website, locale }, opened.current);
    setStatus(out);
    if (out === "sent") trackEvent("audit_sent");
  }

  const note = privacy[locale].formNote;
  const message =
    status === "badSite" ? t.badSite
    : status === "badReach" ? t.badReach
    : status === "fast" ? site[locale].contact.form.tooFast
    : status === "error" ? t.error
    : null;

  return (
    <section data-section="audit" className={`offer-band ${className}`}>
      <div className="offer-inner">
        <div>
          <h2 className="offer-title">{t.title}</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-bone-dim">{t.body}</p>
          <ul className="offer-points mt-7">
            {t.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
        {status === "sent" ? (
          <div role="status" className="cf-glass offer-form items-center justify-center text-center">
            <span aria-hidden className="mb-5 block h-3 w-3 rounded-full bg-lime" />
            <p className="font-display text-3xl font-semibold tracking-[-0.03em]">{t.sentTitle}</p>
            <p className="mt-3 text-bone-dim">{t.sentBody}</p>
          </div>
        ) : (
          <form
            onSubmit={submit}
            onFocus={() => {
              if (opened.current) return;
              opened.current = Date.now();
              trackEvent("audit_start");
            }}
            className="cf-glass offer-form"
            noValidate
          >
            <label className="cf-well">
              <span className="cf-label">{t.site}</span>
              <input name="site" maxLength={200} inputMode="url" autoComplete="url" placeholder={t.siteHint} className="cf-input" />
            </label>
            <label className="cf-well">
              <span className="cf-label">{t.reach}</span>
              <input name="reach" maxLength={200} autoComplete="on" placeholder={t.reachHint} className="cf-input" />
            </label>
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-px w-px opacity-0" />
            <button type="submit" disabled={status === "sending"} className="cf-send group w-full">
              {status === "sending" ? `${t.sending}…` : t.send}
              <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
            </button>
            {message && (
              <p role="alert" className="text-center text-sm text-bone-dim">
                {message}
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
