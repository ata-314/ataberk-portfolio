import { load } from "../../lib/data";
import { readRange } from "../../lib/range";
import { isSignedIn } from "@/lib/track/auth";

// Visitors of the chosen period as CSV (Excel opens it as UTF-8 thanks to the BOM).

export const dynamic = "force-dynamic";

const cell = (v: unknown) => {
  const s = v == null ? "" : String(v);
  return /[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export async function GET(request: Request) {
  if (!(await isSignedIn())) return new Response(null, { status: 401 });
  const sp = Object.fromEntries(new URL(request.url).searchParams);
  const d = await load(readRange(sp));
  const head = ["Kişi", "İlk görülme", "Son görülme", "Şehir", "Ülke", "Cihaz", "İşletim sistemi", "Tarayıcı", "Kaynak", "Oturum", "Sayfa", "Toplam saniye", "Kişiye özel link", "Ziyaretçi kimliği"];
  const rows = d.list.map((b) => {
    const first = b.visits[b.visits.length - 1];
    return [d.label(b.id, first.ref), first.created_at, b.visits[0].created_at, first.city, first.country, first.device, first.os, first.browser, b.source, b.sessions, b.visits.length, b.total, first.ref, b.id];
  });
  const csv = "﻿" + [head, ...rows].map((r) => r.map(cell).join(";")).join("\r\n");
  return new Response(csv, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="ziyaretciler-${d.r.r}.csv"`,
      "cache-control": "no-store",
    },
  });
}
