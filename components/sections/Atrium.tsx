"use client";

import { useEffect, useRef } from "react";
import type { Locale } from "@/lib/i18n";
import type { Orb } from "@/components/gl/atrium-orb";

// The end of the home page: over the page's own grain field the bird flies
// in and becomes a liquid sphere of beads, then keeps pouring between the
// two. The cursor parts the beads, a click ripples them.

export function Atrium({ locale }: { locale: Locale }) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(pointer: coarse)").matches || innerWidth < 768;
    let orb: Orb | null = null;
    let disposed = false;
    let visible = false;
    let shown = false;

    const ndc = (e: PointerEvent): [number, number] => {
      const r = section.getBoundingClientRect();
      return [((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2];
    };
    const onDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a, button")) return;
      const [x, y] = ndc(e);
      orb?.click(x, y);
    };
    const onMove = (e: PointerEvent) => {
      const [x, y] = ndc(e);
      orb?.pointer(x, y, e.pointerType === "mouse" || e.buttons > 0);
    };
    const onLeave = () => orb?.pointer(0, 0, false);
    section.addEventListener("pointerdown", onDown);
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);

    // Loads as the section comes near, renders only on screen, and the bird
    // flies in once a good part of the section is in view.
    const near = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting) || orb) return;
      near.disconnect();
      void import("@/components/gl/atrium-orb")
        .then(({ createOrb }) => createOrb(canvas, mobile))
        .then((created) => {
          if (disposed) { created?.dispose(); return; }
          if (!created) return;
          orb = created;
          if (reduced) orb.start(true);
          else if (shown) orb.start();
          orb.setActive(visible);
        })
        .catch((error) => console.error("atrium unavailable:", error));
    }, { rootMargin: "800px 0px" });
    near.observe(section);
    const onScreen = new IntersectionObserver((entries) => {
      for (const e of entries) {
        visible = e.isIntersecting;
        if (e.intersectionRatio > 0.4) { shown = true; orb?.start(); }
        orb?.setActive(visible);
      }
    }, { threshold: [0, 0.4] });
    onScreen.observe(section);

    return () => {
      disposed = true;
      near.disconnect();
      onScreen.disconnect();
      section.removeEventListener("pointerdown", onDown);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      orb?.dispose();
    };
  }, []);

  const tr = locale === "tr";
  return (
    <section
      ref={sectionRef}
      aria-label={tr ? "Kuş, sıvı gibi akan bir küreye dönüşüyor" : "The bird turns into a liquid sphere"}
      className="atrium relative z-20 h-[100svh] min-h-[560px] w-full touch-pan-y overflow-hidden select-none"
      style={{ WebkitTouchCallout: "none" }}
    >
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />
      {/* The page's grain field melts into the footer's ink. */}
      <div aria-hidden className="atrium-foot pointer-events-none absolute inset-x-0 bottom-0 h-[22%]" />
    </section>
  );
}
