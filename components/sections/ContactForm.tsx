"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { SiteContent } from "@/content/site";
import { trackEvent } from "@/components/track/Tracker";
import { readConsent } from "@/lib/track/consent";
import { privacy, privacyPath } from "@/content/privacy";
import { WhatsAppButton } from "@/components/contact/WhatsAppButton";
import "./contact.css";

// The contact finale's form, centred on frosted glass over the returning matter.
// One frosted slab: it rises and grows into place as it scrolls into view, a light
// sweeps across it, then its parts follow in order (contact.css). Sends to
// /api/contact with the personal link and visitor from Tracker.tsx (unless the
// visitor turned statistics off).

const read = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

type Status = "idle" | "sending" | "sent" | "error" | "fast" | "reach" | "bad";

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
// One field takes either way back: an @ makes it an email, otherwise it must hold
// a phone of 7+ digits. Returned as the API's email/phone pair, or null if neither.
export function splitReach(value: string): { email: string; phone: string } | null {
  const v = value.trim();
  if (v.includes("@")) return EMAIL.test(v) ? { email: v, phone: "" } : null;
  return v.replace(/\D/g, "").length >= 7 && /^[\d+()\s.-]+$/.test(v) ? { email: "", phone: v } : null;
}
type T = SiteContent["contact"]["form"];
// `initial` preselects a topic, e.g. "Web sitesi" on the web design page.
type Props = { locale: Locale; intents: string[]; t: T; initial?: string };

function useContactForm(locale: Locale, first: string) {
  const [status, setStatus] = useState<Status>("idle");
  const [whatsapp, setWhatsapp] = useState<string | null>(null);
  const [intent, setIntent] = useState(first);
  // The thank-you pane keeps the form's height so the page doesn't jump.
  const [height, setHeight] = useState<number>();
  const opened = useRef(0);
  const form = useRef<HTMLFormElement>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { reach, ...data } = Object.fromEntries(new FormData(e.currentTarget));
    if (!String(reach ?? "").trim()) {
      setStatus("reach");
      return;
    }
    const back = splitReach(String(reach));
    if (!back) {
      setStatus("bad");
      return;
    }
    const linked = readConsent() !== "denied";
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          ...back,
          intent,
          locale,
          ref: linked ? read("ab_ref") : null,
          visitor: linked ? read("ab_visitor") : null,
          elapsed: Date.now() - opened.current,
        }),
      });
      const out = await res.json().catch(() => ({}));
      if (res.ok && out.ok) {
        setHeight(form.current?.offsetHeight);
        form.current?.reset();
        setWhatsapp(typeof out.whatsapp === "string" ? out.whatsapp : null);
        setStatus("sent");
        trackEvent("form_sent");
      } else setStatus(out.error === "fast" ? "fast" : "error");
    } catch {
      setStatus("error");
    }
  }

  const onFocus = () => {
    if (opened.current) return;
    opened.current = Date.now();
    trackEvent("form_start");
  };
  const again = () => {
    opened.current = Date.now();
    setStatus("idle");
  };
  return { status, intent, setIntent, height, form, submit, onFocus, again, whatsapp };
}

// Plays the entrance once, when a quarter of the form is on screen.
function useEntrance() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, inView };
}

const order = (i: number) => ({ "--i": i }) as React.CSSProperties;

function Honeypot() {
  // People never see this field; form-filling bots do.
  return <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-px w-px opacity-0" />;
}

function Sent({ t, height, again, whatsapp, className }: { t: T; height?: number; again: () => void; whatsapp: string | null; className: string }) {
  return (
    <div role="status" style={{ minHeight: height }} className={`${className} cf-sent flex flex-col items-center justify-center text-center`}>
      <span aria-hidden className="cf-sent-dot mb-7 block h-3 w-3 rounded-full bg-lime" />
      <p className="font-display text-4xl font-semibold tracking-[-0.04em] md:text-5xl">{t.sentTitle}</p>
      <p className="mt-4 text-bone-dim">{t.sentBody}</p>
      {whatsapp && (
        <>
          <p className="mt-8 max-w-sm text-sm text-bone-dim">{t.whatsappNote}</p>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" data-track="whatsapp" className="cf-send group mt-4">
            {t.whatsapp}
            <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
          </a>
        </>
      )}
      <button type="button" onClick={again} className="link-draw mt-10 text-sm text-bone">
        {t.again} →
      </button>
    </div>
  );
}

// The privacy notice at the point of collection (KVKK m.10).
function FormNote({ locale }: { locale: Locale }) {
  const n = privacy[locale].formNote;
  return (
    <p data-a style={order(9)} className="text-center text-xs text-bone-dim">
      {n.before}
      <Link href={privacyPath(locale)} target="_blank" className="link-draw text-bone">{n.link}</Link>
      {n.after}
    </p>
  );
}

function SendRow({ t, status, i, wide }: { t: T; status: Status; i: number; wide?: boolean }) {
  return (
    <div data-a style={order(i)} className="flex flex-col items-center gap-3">
      <button type="submit" disabled={status === "sending"} className={`cf-send group ${wide ? "w-full" : ""}`}>
        {status === "sending" ? `${t.sending}…` : t.send}
        <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
      </button>
      {(status === "error" || status === "fast" || status === "reach" || status === "bad") && (
        <p role="alert" className="text-sm text-bone-dim">
          {status === "fast" ? t.tooFast : status === "reach" ? t.needReach : status === "bad" ? t.badReach : t.error}
        </p>
      )}
    </div>
  );
}

// Topics as one row of chips that slides sideways: drag, swipe or the edge arrows.
// The row fades at whichever edge has more to show; a chosen chip slides into view.
function TopicSlider({ intents, intent, setIntent }: { intents: string[]; intent: string; setIntent: (i: string) => void }) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: false, end: false });
  const drag = useRef({ x: 0, left: 0, moved: false, id: -1 });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () =>
      setEdges({ start: el.scrollLeft > 4, end: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);

  const step = (dir: number) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.7, behavior: "smooth" });

  return (
    <div data-a style={order(1)} className="cf-slider relative" data-start={edges.start || undefined} data-end={edges.end || undefined}>
      <div
        ref={track}
        className="cf-track"
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse" || !track.current) return;
          drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false, id: e.pointerId };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (d.id !== e.pointerId || !track.current) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 4 && !d.moved) {
            d.moved = true;
            track.current.setPointerCapture(e.pointerId);
          }
          if (d.moved) track.current.scrollLeft = d.left - dx;
        }}
        onPointerUp={() => (drag.current.id = -1)}
        onPointerCancel={() => (drag.current.id = -1)}
        onClickCapture={(e) => {
          // A drag is not a choice.
          if (drag.current.moved) {
            e.preventDefault();
            e.stopPropagation();
            drag.current.moved = false;
          }
        }}
      >
        {intents.map((i) => (
          <label key={i} className="cf-slide cursor-pointer">
            <input
              type="radio"
              name="intent-choice"
              value={i}
              checked={intent === i}
              onChange={(e) => {
                setIntent(i);
                const chip = e.currentTarget.parentElement;
                const row = track.current;
                if (chip && row)
                  row.scrollTo({ left: chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
              }}
              className="peer sr-only"
            />
            <span className="cf-chip">{i}</span>
          </label>
        ))}
      </div>
      <button type="button" aria-hidden tabIndex={-1} onClick={() => step(-1)} className="cf-arrow cf-arrow-start">←</button>
      <button type="button" aria-hidden tabIndex={-1} onClick={() => step(1)} className="cf-arrow cf-arrow-end">→</button>
    </div>
  );
}

export function ContactForm({ locale, intents, t, initial }: Props) {
  const { status, intent, setIntent, height, form, submit, onFocus, again, whatsapp } = useContactForm(
    locale,
    initial && intents.includes(initial) ? initial : intents[0],
  );
  const { ref, inView } = useEntrance();
  return (
    <div ref={ref} className="cf-stage" data-in={inView || undefined}>
      {status === "sent" ? (
        <Sent t={t} height={height} again={again} whatsapp={whatsapp} className="cf-glass cf-pane p-10" />
      ) : (
        <form ref={form} onSubmit={submit} onFocus={onFocus} className="cf-glass cf-pane cf-sheen relative flex flex-col gap-5 p-6 md:p-10">
          <p data-a style={order(0)} className="cf-label text-center">{t.intent}</p>
          <TopicSlider intents={intents} intent={intent} setIntent={setIntent} />
          {/* Two fields: who (optional) and one way back; the rest folds away. */}
          <div className="mt-1 grid gap-3 sm:grid-cols-2">
            <label data-a style={order(3)} className="cf-well">
              <span className="cf-label">{t.contact}</span>
              <input name="reach" required maxLength={200} autoComplete="on" placeholder={t.contactHint} className="cf-input" />
            </label>
            <label data-a style={order(4)} className="cf-well">
              <span className="cf-label">{t.name}</span>
              <input name="name" maxLength={120} autoComplete="name" className="cf-input" />
            </label>
          </div>
          <p data-a style={order(5)} className="-mt-2 text-center text-xs text-bone-dim">{t.reach}</p>
          <details data-a style={order(6)} className="cf-more">
            <summary className="cursor-pointer text-center text-sm text-bone-dim">{t.more}</summary>
            <div className="mt-4 grid gap-3">
              <label className="cf-well">
                <span className="cf-label">{t.company}</span>
                <input name="company" maxLength={200} autoComplete="organization" className="cf-input" />
              </label>
              <label className="cf-well">
                <span className="cf-label">{t.message}</span>
                <textarea name="message" rows={4} maxLength={5000} placeholder={t.messageHint} data-lenis-prevent className="cf-input resize-none" />
              </label>
            </div>
          </details>
          <Honeypot />
          <SendRow t={t} status={status} i={8} wide />
          <p data-a style={order(9)} className="-mt-1 flex flex-wrap items-center justify-center gap-x-2 text-sm text-bone-dim">
            {t.or} <WhatsAppButton locale={locale} topic={intent} variant="link" />
          </p>
          <FormNote locale={locale} />
        </form>
      )}
    </div>
  );
}
