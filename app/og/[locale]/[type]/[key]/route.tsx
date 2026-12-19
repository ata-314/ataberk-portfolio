import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { nodes, type NodeType } from "@/lib/hub/graph";
import { typeLabel } from "@/components/hub/parts";
import { hubs } from "@/content/hub/copy";
import { filmHub } from "@/content/film-notes";

// The share image of every platform page (/og/<locale>/<type>/<key>): the
// page's own title on the site's matter, drawn once at build time.
export const dynamic = "force-static";
export const dynamicParams = false;

const HUBS: Record<string, keyof typeof hubs> = { tools: "tools", templates: "templates", prompts: "prompts", "ai-tools": "aiTools", compare: "compare", resources: "resources", links: "links" };
const OG_TYPES: NodeType[] = ["tool", "prompt", "ai-tool", "comparison", "resource", "template", "film", "article", "work"];

export function generateStaticParams() {
  return locales.flatMap((locale) => [
    ...[...Object.keys(HUBS), "films"].map((key) => ({ locale, type: "hub", key })),
    ...nodes(locale).filter((n) => OG_TYPES.includes(n.type)).map((n) => ({ locale, type: n.type, key: n.key })),
  ]);
}

const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));

export async function GET(_: Request, { params }: { params: Promise<{ locale: string; type: string; key: string }> }) {
  const { locale: raw, type, key } = await params;
  const locale: Locale = isLocale(raw) ? raw : "tr";
  let title: string;
  let label: string;
  let note = "";
  if (type === "hub" && key === "films") {
    title = filmHub[locale].h1;
    label = "ATABERX";
    note = filmHub[locale].lead;
  } else if (type === "hub" && HUBS[key]) {
    const h = hubs[HUBS[key]][locale];
    title = h.name;
    label = "ATABERX";
    note = h.lead;
  } else {
    const node = nodes(locale).find((n) => n.type === type && n.key === key);
    if (!node) return new Response("Not found", { status: 404 });
    title = node.title;
    label = node.category ?? typeLabel(node.type, locale);
    note = type === "ai-tool" ? node.description : "";
  }
  const poster = type === "template" ? `data:image/jpeg;base64,${(await readFile(join(process.cwd(), "public/templates", key, `${locale}.jpg`))).toString("base64")}` : null;
  const size = poster ? 70 : title.length > 64 ? 60 : title.length > 40 ? 74 : title.length > 22 ? 92 : 124;
  const [b, bx, r, rx] = await Promise.all([font("archivo-latin-700.ttf"), font("archivo-latin-ext-700.ttf"), font("archivo-latin-400.ttf"), font("archivo-latin-ext-400.ttf")]);

  return new ImageResponse(
    (
      <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", background: "#0a0a0b", color: "#f3efe7", padding: "64px 72px", fontFamily: "Archivo" }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", background: "radial-gradient(circle at 86% 10%, rgba(200,255,62,.2), transparent 34%), radial-gradient(circle at 6% 86%, rgba(138,230,255,.09), transparent 36%)" }} />
        {poster ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={poster} alt="" width={800} height={500} style={{ position: "absolute", left: 590, top: 112, borderRadius: 22 }} />
        ) : null}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 26 }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", width: 14, height: 14, borderRadius: 14, background: "#c8ff3e", marginRight: 16 }} />
            <div style={{ display: "flex", color: "#c8ff3e" }}>{label}</div>
          </div>
          <div style={{ display: "flex", color: "#b9b5ac" }}>ataberksoylu.com</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: size, fontWeight: 700, lineHeight: 1, letterSpacing: -size / 22, maxWidth: poster ? 480 : 1040 }}>{title}</div>
          {note ? (
            <div style={{ display: "flex", marginTop: 26, fontSize: 28, lineHeight: 1.35, color: "#b9b5ac", maxWidth: 900 }}>
              {note.length > 120 ? `${note.slice(0, 117)}…` : note}
            </div>
          ) : null}
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", fontSize: 26 }}>
          <div style={{ display: "flex", fontWeight: 700, fontSize: 34, letterSpacing: -1 }}>Ataberk Soylu</div>
          {poster ? null : <div style={{ display: "flex", color: "#b9b5ac" }}>Creative Technologist · İstanbul</div>}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Archivo", data: b, weight: 700, style: "normal" },
        { name: "Archivo", data: bx, weight: 700, style: "normal" },
        { name: "Archivo", data: r, weight: 400, style: "normal" },
        { name: "Archivo", data: rx, weight: 400, style: "normal" },
      ],
    },
  );
}
