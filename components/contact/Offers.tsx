import type { Locale } from "@/lib/i18n";
import { checklistCount } from "@/content/checklist";
import { AuditOffer } from "./AuditOffer";
import { ChecklistOffer } from "./ChecklistOffer";

// Which short offer sits above a page's closing form, by the service the page is
// about: the launch checklist for real estate, the free site review for web work.
const WEB = new Set(["web-design", "web-dev", "ux"]);

export function OfferFor({ locale, serviceKey }: { locale: Locale; serviceKey?: string }) {
  if (serviceKey === "real-estate") return <ChecklistOffer locale={locale} count={checklistCount(locale)} />;
  if (serviceKey && WEB.has(serviceKey)) return <AuditOffer locale={locale} />;
  return null;
}
