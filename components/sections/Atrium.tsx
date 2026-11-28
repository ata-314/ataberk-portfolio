"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { Atrium as AtriumScene } from "@/components/gl/atrium-scene";

// The end of the home page: a dark atrium with an empty glass chamber.
// Holding the pointer down (or Enter) opens it; the room draws itself, is
// lit, and the bird flies into the chamber and becomes a sphere of beads.

const HOLD_SECONDS = 1.3;

export function Atrium({ locale }: { locale: Locale }) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [entered, setEntered] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(pointer: coarse)").matches || innerWidth < 768;
    let scene: AtriumScene | null = null;
    let disposed = false;
    let visible = false;
    let holding = false;
    let progress = 0;
    let done = false;
    let frame = 0;
    let last = 0;
    let downAt: [number, number] | null = null;

    const finish = () => {
      if (done) return;
      done = true;
      scene?.enter(reduced);
      setEntered(true);
    };
    const tick = (now: number) => {
      const delta = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      progress = holding ? progress + delta / HOLD_SECONDS : Math.max(0, progress - delta * 2);
      if (progress >= 1) finish();
      const shown = done ? 1 : Math.min(1, progress);
      if (barRef.current) barRef.current.style.transform = `scaleX(${shown})`;
      scene?.setArm(shown);
      if (!done && (holding || progress > 0)) frame = requestAnimationFrame(tick);
      else last = 0;
    };
    const startHold = () => {
      if (done || holding) return;
      holding = true;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(tick);
    };
    const endHold = () => { holding = false; };

    const ndc = (e: PointerEvent): [number, number] => {
      const r = section.getBoundingClientRect();
      return [((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2];
    };
    const onDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a, button:not([data-atrium-enter])")) return;
      downAt = [e.clientX, e.clientY];
      if (done) {
        const [x, y] = ndc(e);
        scene?.click(x, y);
      } else startHold();
    };
    const onMove = (e: PointerEvent) => {
      const [x, y] = ndc(e);
      scene?.pointer(x, y, e.pointerType === "mouse" || e.buttons > 0);
      // A touch that turns into a scroll is not a hold.
      if (downAt && Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 12) endHold();
    };
    const onUp = () => { downAt = null; endHold(); };
    const onLeave = () => { scene?.pointer(0, 0, false); onUp(); };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); finish(); }
    };
    section.addEventListener("pointerdown", onDown);
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerup", onUp);
    section.addEventListener("pointercancel", onUp);
    section.addEventListener("pointerleave", onLeave);
    const enterButton = section.querySelector<HTMLButtonElement>("[data-atrium-enter]");
    enterButton?.addEventListener("keydown", onKey);

    // The scene loads as the section comes near and only renders on screen.
    const near = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting) || scene) return;
      near.disconnect();
      void import("@/components/gl/atrium-scene")
        .then(({ createAtrium }) => createAtrium(canvas, mobile))
        .then((created) => {
          if (disposed) { created?.dispose(); return; }
          if (!created) return;
          scene = created;
          if (reduced) finish();
          if (done) scene.enter(reduced);
          scene.setArm(done ? 1 : progress);
          scene.setActive(visible);
          setReady(true);
        })
        .catch((error) => console.error("atrium unavailable:", error));
    }, { rootMargin: "800px 0px" });
    near.observe(section);
    const onScreen = new IntersectionObserver((entries) => {
      for (const e of entries) {
        visible = e.isIntersecting;
        scene?.setActive(visible);
        // Nearly all of the screen: the main stage behind may rest.
        if (e.intersectionRatio > 0.9) document.documentElement.dataset.atrium = "cover";
        else delete document.documentElement.dataset.atrium;
      }
    }, { threshold: [0, 0.5, 0.9, 0.95, 1] });
    onScreen.observe(section);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      near.disconnect();
      onScreen.disconnect();
      delete document.documentElement.dataset.atrium;
      section.removeEventListener("pointerdown", onDown);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerup", onUp);
      section.removeEventListener("pointercancel", onUp);
      section.removeEventListener("pointerleave", onLeave);
      enterButton?.removeEventListener("keydown", onKey);
      scene?.dispose();
    };
  }, []);

  const tr = locale === "tr";
  return (
    <section
      ref={sectionRef}
      aria-label={tr ? "Atrium: kuşun girdiği cam hazne" : "Atrium: the glass chamber the bird flies into"}
      className="atrium relative z-20 h-[100svh] min-h-[560px] w-full touch-pan-y overflow-hidden bg-ink select-none"
      style={{ WebkitTouchCallout: "none" }}
    >
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />
      {/* The room's foot melts into the footer's ink. */}
      <div aria-hidden className="atrium-foot pointer-events-none absolute inset-x-0 bottom-0 h-[22%]" />
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-[11%] flex flex-col items-center gap-3 transition-opacity duration-700 ${entered || !ready ? "opacity-0" : "opacity-100"}`}
      >
        <button
          type="button"
          data-atrium-enter
          tabIndex={entered ? -1 : 0}
          className="pointer-events-auto cursor-pointer text-sm text-bone-dim outline-none focus-visible:text-bone"
        >
          {tr ? "İçeri girmek için basılı tut" : "Hold to step inside"}
        </button>
        <span className="block h-px w-28 overflow-hidden bg-white/15">
          <span ref={barRef} className="block h-full w-full origin-left scale-x-0 bg-lime" />
        </span>
      </div>
    </section>
  );
}
