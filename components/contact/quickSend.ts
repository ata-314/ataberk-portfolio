"use client";

import { readConsent } from "@/lib/track/consent";

// Posts one of the short forms (AuditOffer, ChecklistOffer) to /api/contact the way
// ContactForm does: with the personal link and visitor unless statistics are off,
// and how long the form was open (the API turns away sends under 3 seconds).
const read = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

export async function quickSend(body: Record<string, unknown>, openedAt: number) {
  const linked = readConsent() !== "denied";
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...body,
        ref: linked ? read("ab_ref") : null,
        visitor: linked ? read("ab_visitor") : null,
        elapsed: Date.now() - (openedAt || Date.now()),
      }),
    });
    const out = await res.json().catch(() => ({}));
    if (res.ok && out.ok) return "sent" as const;
    return out.error === "fast" ? ("fast" as const) : ("error" as const);
  } catch {
    return "error" as const;
  }
}
