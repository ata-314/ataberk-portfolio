"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { trackEvent } from "@/components/track/Tracker";
import { BuilderGame } from "./BuilderGame";
import "./dialog.css";

// The project game as a popup, opened from anywhere with a click on
// [data-open-builder] (the card on the first screen, the quick contact sheet).
// A fresh game each time it is opened after a send.
export function GameDialog({ locale }: { locale: Locale }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [round, setRound] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-open-builder]");
      if (!el) return;
      e.preventDefault();
      const d = dialog.current;
      if (!d || d.open) return;
      document.querySelectorAll<HTMLDialogElement>("dialog[open]").forEach((x) => x.close());
      setOpen(true);
      d.showModal();
      trackEvent("builder_open", { from: el.getAttribute("data-open-builder") ?? "" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <dialog
      ref={dialog}
      className="gd"
      aria-label={locale === "tr" ? "Projeni kur" : "Build your project"}
      onClose={() => {
        setOpen(false);
        setRound((r) => r + 1);
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) dialog.current?.close();
      }}
    >
      <div className="gd-sheet">
        <button type="button" onClick={() => dialog.current?.close()} className="gd-close" aria-label={locale === "tr" ? "Kapat" : "Close"}>×</button>
        {open && <BuilderGame key={round} locale={locale} where="popup" />}
      </div>
    </dialog>
  );
}
