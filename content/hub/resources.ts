import type { Locale } from "@/lib/i18n";
import { live, type ResourceEntry } from "@/content/hub/types";
import { sectionPath, pairAlternates } from "@/lib/hub/sections";

// Resources: free files and reading pages, each a real thing. A download
// button only exists where `download.file` points at a file in /public/downloads.
const all: ResourceEntry[] = [
  {
    key: "shot-list",
    kind: "template",
    cta: "film",
    slug: { tr: "cekim-plani-sablonu", en: "shot-list-template" },
    title: { tr: "Video çekim planı şablonu", en: "Video shot list template" },
    seoTitle: { tr: "Çekim planı şablonu indir (CSV)", en: "Free shot list template (CSV)" },
    description: {
      tr: "Kamera, ışık, ses ve devamlılık notlarını plan plan kaydet. İki örnek çekim içeren Türkçe ve İngilizce CSV dosyasını indir.",
      en: "Download a bilingual CSV shot list with two worked examples and columns for timing, camera direction, light, sound and continuity.",
    },
    lead: {
      tr: "Beş saniyelik bir avlu sahnesini iki plana bölen örneği kendi çekimine uyarla.",
      en: "Adapt a five-second courtyard sequence to your own shoot. The file includes two example shots and three blank rows.",
    },
    topics: ["camera", "ai-video", "cinematic"],
    published: "2026-12-18",
    updated: "2026-12-18",
    status: "published",
    download: { file: "/downloads/shot-list.csv", format: "CSV", name: "shot-list.csv" },
    body: {
      tr: [
        {
          h2: "İki planı birbirine bağla",
          body: [
            "CSV dosyasını virgülle ayrılmış olarak aç. İlk satırda kamera üç saniye boyunca avluya yaklaşır. İkinci plan üçüncü saniyede kapıya keser ve iki saniye sürer.",
          ],
          list: [
            "Örnekleri kendi planlarınla değiştir.",
            "Her başlangıca önceki planın süresini ekleyerek sıradaki başlangıcı bul.",
            "Kesmede değişmemesi gereken bir ayrıntıyı iki planda da işaretle.",
          ],
        },
      ],
      en: [
        {
          h2: "Match the cut",
          body: [
            "Open the CSV with a comma delimiter. A three-second push into the courtyard cuts to a two-second shot of the door. The next shot starts at five seconds.",
          ],
          list: [
            "Replace the sample rows with your own shots.",
            "Add each duration to its start time to find the next start.",
            "Note a detail that should survive the cut in both rows.",
          ],
        },
      ],
    },
  },
  {
    key: "workflow-tests",
    kind: "checklist",
    cta: "agent",
    slug: { tr: "otomasyon-test-listesi", en: "automation-test-checklist" },
    title: { tr: "Otomasyon test listesi", en: "Automation test checklist" },
    seoTitle: { tr: "Otomasyon test listesi indir", en: "Download an automation test checklist" },
    description: {
      tr: "Tekrarlanan kayıt, eksik alan ve kesinti dahil altı senaryoyu dene. Beklenen ve gözlenen sonuçları Markdown tablosunda karşılaştır.",
      en: "Test six workflow cases including duplicate records, missing fields and outages. Record expected and observed results in a Markdown table.",
    },
    lead: {
      tr: "Bir form kaydını iki kez gönderdiğinde iki bildirim gidiyor mu? Gerçek alıcılara ulaşmadan önce bunu ve beş başka durumu dene.",
      en: "Would a repeated form submission trigger a second notification? Check this and five other cases before connecting real recipients.",
    },
    topics: ["automation", "ai-agents"],
    published: "2026-12-18",
    updated: "2026-12-18",
    status: "published",
    download: { file: "/downloads/workflow-tests.md", format: "Markdown", name: "workflow-tests.md" },
    body: {
      tr: [
        {
          h2: "Aynı kaydı iki kez dene",
          body: [
            "Canlı gönderimi kapat. Deneme ortamında A kimlikli örnek bir kayıt oluştur ve aynı kimlikle yeniden gönder. Hedefteki kayıtları say.",
          ],
          list: [
            "İkinci bir kayıt varsa hangi adımın tekrarlandığını yaz.",
            "Düzeltmeden sonra iki denemeyi de baştan çalıştır.",
            "Kesinti testinden sonra bekleyen işleri kontrol et.",
          ],
        },
      ],
      en: [
        {
          h2: "Replay a single event",
          body: [
            "Disable live delivery. In a sandbox, submit a sample record with ID A, replay that ID and count the records at the destination.",
          ],
          list: [
            "If two appear, record which step ran twice.",
            "After the fix, rerun both cases from a clean test state.",
            "Check pending items after the outage test.",
          ],
        },
      ],
    },
  },
];

export const resources = live(all);

export const resourcePath = (locale: Locale, r?: ResourceEntry) => sectionPath("resources", locale, r?.slug[locale]);
export const getResource = (locale: Locale, slug: string) => resources.find((r) => r.slug[locale] === slug);
export const resourceAlternates = (r: ResourceEntry) => pairAlternates(resourcePath("tr", r), resourcePath("en", r));
