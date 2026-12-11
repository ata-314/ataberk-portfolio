// Copy and hypothesis of the running A/B test on the home page entrance (hero). The variant is picked before
// first paint by the inline head script in app/[locale]/layout.tsx (lib/track/ab.ts),
// kept per browser, and sent with every page view, click and action (Tracker.tsx), so
// /stats/ab can compare the two and /stats/haritalar can split its maps by variant.
//
// A = the tagline and CTA the site already had. B = a buyer-first question with a
// lower-commitment CTA; same destination, so the two are directly comparable.
// A always comes from content/site.ts and content/contact.ts, so it can't drift.
// To start a new test: change AB_ID in lib/track/ab.ts (old rows keep the old id and drop out of the
// results), the start date and the copy.

import { AB_ID } from "@/lib/track/ab";
import { site } from "./site";
import { contactPage } from "./contact";

export const heroTest = {
  id: AB_ID,
  since: "2026-12-11T00:00:00Z",
  hypothesis:
    "Ziyaretçinin ihtiyacını soru olarak soran giriş ve daha düşük taahhütlü buton, hero'dan iletişime geçişi artırır.",
  variants: {
    tr: {
      a: { tagline: site.tr.tagline, cta: contactPage.tr.cta },
      b: { tagline: "Markan için sinematik bir web sitesi, AI film ya da AI agent mı lazım?", cta: "Fikrini anlat" },
    },
    en: {
      a: { tagline: site.en.tagline, cta: contactPage.en.cta },
      b: { tagline: "Need a cinematic website, an AI film or an AI agent for your brand?", cta: "Tell me your idea" },
    },
  },
} as const;

export type Variant = "a" | "b";
