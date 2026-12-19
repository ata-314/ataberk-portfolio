import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import type { Topic } from "@/content/hub/types";
import { labels } from "@/content/hub/copy";
import { related, type Node, type NodeType } from "@/lib/hub/graph";
import { ldJson } from "@/lib/ld";
import { CodeRain } from "@/components/sections/CodeRain";
import "@/components/page/subpage.css";
import "./hub.css";

// Server-rendered parts shared by the platform sections.

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(data) }} />;
}

export type Crumb = { label: string; href?: string };

export function Crumbs({ items, className = "hx-crumbs" }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      {items.map((c, i) => (
        <span key={c.label}>
          {i > 0 && <span aria-hidden> / </span>}
          {c.href ? (
            <Link href={c.href} className="link-draw hover:text-bone">{c.label}</Link>
          ) : (
            <span aria-current="page" className="text-bone">{c.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

// A hub's opening: the trail, the wide title, the lead and a row of counts
// that double as jump links.
export function HubMast({ crumbs, title, lead, counts, children }: { crumbs: Crumb[]; title: string; lead: string; counts?: { n: number | string; label: string; href?: string }[]; children?: ReactNode }) {
  return (
    <header className="hx-mast" data-long={title.length > 12 || undefined}>
      <CodeRain className="hx-rain" />
      <div className="hx-mast-inner">
        <Crumbs items={crumbs} />
        <h1>{title}</h1>
        <p className="hx-lead">{lead}</p>
        {counts && (
          <div className="hx-counts">
            {counts.map((c) =>
              c.href ? (
                <Link key={c.label} href={c.href}><b>{c.n}</b>{c.label}</Link>
              ) : (
                <span key={c.label}><b>{c.n}</b>{c.label}</span>
              ),
            )}
          </div>
        )}
        {children}
      </div>
    </header>
  );
}

export function NodeCards({ items, locale }: { items: Node[]; locale: Locale }) {
  return (
    <ul className="rx-cards">
      {items.map((n, i) => (
        <li key={`${n.type}-${n.key}`} data-rise style={{ ["--rd" as string]: `${(i % 3) * 0.06}s` }}>
          <Link href={n.href} className="sub-card rx-card" data-track="related_click" data-track-type={n.type}>
            <span>{n.category ?? typeLabel(n.type, locale)}</span>
            <h3>{n.title}</h3>
            <p>{n.description}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

const TYPE_LABELS: Record<NodeType, [string, string]> = {
  article: ["Yazı", "Article"],
  tool: ["Araç", "Tool"],
  prompt: ["Prompt", "Prompt"],
  "ai-tool": ["Yapay zekâ aracı", "AI tool"],
  comparison: ["Karşılaştırma", "Comparison"],
  resource: ["Kaynak", "Resource"],
  template: ["Site şablonu", "Website template"],
  service: ["Hizmet", "Service"],
  work: ["İş", "Work"],
  film: ["Film", "Film"],
};
export const typeLabel = (type: NodeType, locale: Locale) => TYPE_LABELS[type][locale === "tr" ? 0 : 1];

export type RelatedSpec = { types: NodeType[]; heading: string; limit?: number; prefer?: string[]; rows?: boolean };

// The way on from a page: a few of the closest pages of each kind asked for,
// chosen by shared topics (lib/hub/graph.ts). Sections with nothing close
// are left out rather than padded.
export function Related({ locale, self, specs }: { locale: Locale; self: { type?: NodeType; key?: string; topics: Topic[] }; specs: RelatedSpec[] }) {
  const blocks = specs
    .map((spec) => ({ spec, items: related(locale, self, spec.types, spec.limit ?? 3, { prefer: spec.prefer }) }))
    .filter((b) => b.items.length > 0);
  if (!blocks.length) return null;
  return (
    <div className="rx">
      {blocks.map(({ spec, items }) => (
        <section key={spec.heading}>
          <h2 className="hx-h2">{spec.heading}</h2>
          {spec.rows ? (
            <ul className="sub-links mt-6">
              {items.map((n) => (
                <li key={`${n.type}-${n.key}`}>
                  <Link href={n.href}>
                    <span>{n.title}</span>
                    <span aria-hidden>→</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-8">
              <NodeCards items={items} locale={locale} />
            </div>
          )}
        </section>
      ))}
    </div>
  );
}

export const homeCrumb = (locale: Locale): Crumb => ({ label: labels[locale].home, href: `/${locale}` });
