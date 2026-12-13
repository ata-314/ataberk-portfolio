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
import "./audit.css";

// "Is your site bringing in clients? I'll take a look": a lower step than "tell me
// about your project" for visitors who already have a site. Two fields, sent to
// /api/contact as a message with the site in `company`; funnel steps audit_start
// and audit_sent next to the main form's.
const SITE = /^(https?:\/\/)?[\p{L}\p{N}-]+(\.[\p{L}\p{N}-]+)+([/?#]\S*)?$/u;

// One line icon per point: phone, first screen, ways to reach, search.
const ICONS = [
  <svg key="p" viewBox="0 0 24 24"><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M10.5 18.5h3" /></svg>,
  <svg key="s" viewBox="0 0 24 24"><rect x="2.5" y="4" width="19" height="16" rx="2.5" /><path d="M2.5 8.5h19M6 13h7M6 16h4" /></svg>,
  <svg key="c" viewBox="0 0 24 24"><path d="M4 5.5h16v10H9l-5 4z" /><path d="M8 10.5h8" /></svg>,
  <svg key="g" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6" /><path d="m15 15 5.5 5.5" /></svg>,
];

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
    <section data-section="audit" className={`audit-band ${className}`}>
      <div className="audit-card">
        <div className="audit-head">
          <span className="audit-badge"><i aria-hidden="true" />{t.badge}</span>
          <h2 className="audit-title">{t.title}</h2>
          <p className="audit-body">{t.body}</p>
        </div>
        <ul className="audit-points">
          {t.points.map((p, i) => (
            <li key={p.title} style={{ "--i": i } as React.CSSProperties}>
              <span className="audit-icon" aria-hidden="true">{ICONS[i % ICONS.length]}</span>
              <b>{p.title}</b>
              <span>{p.text}</span>
            </li>
          ))}
        </ul>
        {status === "sent" ? (
          <div role="status" className="audit-form audit-sent">
            <span aria-hidden className="audit-dot" />
            <div>
              <p className="font-display text-2xl font-semibold tracking-[-0.03em]">{t.sentTitle}</p>
              <p className="mt-1 text-bone-dim">{t.sentBody}</p>
            </div>
          </div>
        ) : (
          <form
            onSubmit={submit}
            onFocus={() => {
              if (opened.current) return;
              opened.current = Date.now();
              trackEvent("audit_start");
            }}
            className="audit-form"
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
            <button type="submit" disabled={status === "sending"} className="cf-send group audit-send">
              {status === "sending" ? `${t.sending}…` : t.send}
              <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
            </button>
            <div className="audit-foot">
              {message && <p role="alert" className="text-sm text-bone">{message}</p>}
              <p className="text-xs text-bone-dim">
                {note.before}
                <Link href={privacyPath(locale)} target="_blank" className="link-draw text-bone">{note.link}</Link>
                {note.after}
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
