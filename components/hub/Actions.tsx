"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { labels } from "@/content/hub/copy";
import { useFavorites, useRecent } from "@/lib/hub/store";
import { track, type EventParams } from "@/lib/analytics";

// Small buttons shared by the detail pages: favourite, share, copy.

export function FavoriteButton({ kind, id, locale }: { kind: string; id: string; locale: Locale }) {
  const l = labels[locale];
  const fav = useFavorites(kind);
  const on = fav.has(id);
  return (
    <button type="button" className="tx-pill" aria-pressed={on} onClick={() => fav.toggle(id)}>
      <svg viewBox="0 0 24 24" aria-hidden>
        <path d="M12 3.6l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 17l-5.2 2.8 1-5.9L3.5 9.8l5.9-.8z" strokeLinejoin="round" />
      </svg>
      {on ? l.favRemove : l.favAdd}
    </button>
  );
}

// Shares this page: the system sheet on phones, the clipboard elsewhere.
export function SharePage({ locale, title, event = "prompt_share", params }: { locale: Locale; title: string; event?: string; params?: EventParams }) {
  const l = labels[locale];
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="tx-pill"
      onClick={async () => {
        const url = window.location.origin + window.location.pathname;
        track(event, params);
        if (navigator.share && matchMedia("(pointer: coarse)").matches) {
          await navigator.share({ title, url }).catch(() => {});
          return;
        }
        try {
          await navigator.clipboard.writeText(url);
          setDone(true);
          window.setTimeout(() => setDone(false), 1600);
        } catch {}
      }}
    >
      <span aria-live="polite">{done ? l.shared : l.share}</span>
    </button>
  );
}

export function CopyText({ text, locale, label, className = "tk-btn tk-btn-primary", event, params, children }: { text: string; locale: Locale; label?: string; className?: string; event?: string; params?: EventParams; children?: ReactNode }) {
  const l = labels[locale];
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={className}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          window.setTimeout(() => setDone(false), 1600);
          if (event) track(event, params);
        } catch {}
      }}
    >
      <span aria-live="polite">{done ? l.copied : (children ?? label ?? l.copy)}</span>
    </button>
  );
}

export function DownloadText({ text, filename, label, event = "prompt_download", params }: { text: string; filename: string; label: string; event?: string; params?: EventParams }) {
  return (
    <button
      type="button"
      className="tk-btn"
      onClick={() => {
        const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
        track(event, params);
      }}
    >
      {label}
    </button>
  );
}

// Records a view of a detail page once, and keeps it in "recently used".
export function ViewBeacon({ event, params, recent }: { event: string; params: EventParams; recent?: { kind: string; id: string } }) {
  const { push } = useRecent(recent?.kind ?? "none");
  useEffect(() => {
    track(event, params, JSON.stringify(params));
    if (recent) push(recent.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}

// A link that reports a named event when followed (downloads, outbound, CTAs).
export function TrackLink({ href, event, params, className, children, download, external }: { href: string; event: string; params?: EventParams; className?: string; children: ReactNode; download?: boolean | string; external?: boolean }) {
  return (
    <a href={href} className={className} download={download} onClick={() => track(event, params)} {...(external ? { target: "_blank", rel: "noopener" } : {})}>
      {children}
    </a>
  );
}
