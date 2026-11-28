import provinces from "@/content/stats/turkey-paths.json";

// The sequential colour scale shared by maps and heat grids (server and client).

const SEQ = ["var(--seq-1)", "var(--seq-2)", "var(--seq-3)", "var(--seq-4)", "var(--seq-5)"];
// square-root scale, so a place with a few visitors still shows next to the biggest
export const seq = (v: number, max: number) => (v <= 0 || max <= 0 ? "var(--seq-0)" : SEQ[Math.min(4, Math.floor(Math.sqrt(v / max) * 4.999))]);
export const seqStep = (v: number, max: number) => (v <= 0 || max <= 0 ? -1 : Math.min(4, Math.floor(Math.sqrt(v / max) * 4.999)));

export function Ramp({ low = "Az", high = "Çok" }: { low?: string; high?: string }) {
  return <div className="ramp">{low}<span>{SEQ.map((c) => <i key={c} style={{ background: c }} />)}</span>{high}</div>;
}

const NAMES = new Map((provinces as { id: string; name: string }[]).map((p) => [p.id.slice(3), p.name]));
export const provinceName = (code: string) => NAMES.get(code.padStart(2, "0")) ?? code;
