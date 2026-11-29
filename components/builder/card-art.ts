// The project card's matter: grains drawn along a flow field seeded by the
// picks, so every combination gets its own pattern, in the site's palette.
// The more of the card is filled, the denser and brighter the field.

export function seedOf(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}

function rng(seed: number) {
  let s = seed || 1;
  return () => {
    s = (Math.imul(s ^ (s >>> 15), 1 | s) + 0x6d2b79f5) >>> 0;
    return ((s ^ (s >>> 14)) >>> 0) / 4294967296;
  };
}

function paint(ctx: CanvasRenderingContext2D, w: number, h: number, seed: number, fill: number, scale: number) {
  const r = rng(seed);
  // Transparent ground: the card's graphite shows through (the PNG export
  // fills it first).
  ctx.clearRect(0, 0, w, h);
  const a = 1.2 + r() * 2.4;
  const b = 1.2 + r() * 2.4;
  const p = r() * Math.PI * 2;
  const field = (x: number, y: number) => Math.sin(x * a + Math.cos(y * b + p) * 1.6) + Math.cos(y * a * 0.7 - x * b * 0.5 + p);
  const strands = Math.round((70 + 420 * fill) * scale);
  for (let i = 0; i < strands; i++) {
    let x = r();
    let y = r();
    const lime = r() < 0.25 + 0.55 * fill;
    ctx.fillStyle = lime ? "rgba(200,255,62," : "rgba(243,239,231,";
    const steps = 30 + Math.round(r() * 50);
    for (let s = 0; s < steps; s++) {
      const ang = field(x * 3, y * 3) * Math.PI;
      x += Math.cos(ang) * 0.006;
      y += Math.sin(ang) * 0.006;
      if (x < 0 || x > 1 || y < 0 || y > 1) break;
      const alpha = (0.15 + 0.6 * fill) * (1 - s / steps) * (0.4 + 0.6 * y);
      ctx.fillStyle = `${lime ? "rgba(200,255,62," : "rgba(243,239,231,"}${alpha.toFixed(3)})`;
      const d = (lime ? 1.6 : 1.1) * scale;
      ctx.fillRect(x * w, y * h, d, d);
    }
  }
  // Thin the field towards the left, where the card's words sit.
  const g = ctx.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0, "rgba(0,0,0,0.85)");
  g.addColorStop(0.55, "rgba(0,0,0,0.45)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.globalCompositeOperation = "destination-out";
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = "source-over";
}

export function drawField(canvas: HTMLCanvasElement, seed: number, fill: number) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.round(canvas.clientWidth * dpr);
  const h = Math.round(canvas.clientHeight * dpr);
  if (!w || !h) return;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) paint(ctx, w, h, seed, fill, dpr);
}

type Card = {
  seed: number; number: string; label: string; kind: string; pieces: string[];
  goal: string | null; when: string | null; goalLabel: string; whenLabel: string;
};

// A 1586 × 1000 PNG of the card (same layout as HoloCard, foil caught
// mid-sweep) for the visitor to keep or share.
export function exportCard(c: Card) {
  const W = 1586;
  const H = 1000;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#17171b");
  bg.addColorStop(0.5, "#0a0a0c");
  bg.addColorStop(1, "#111114");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  const art = document.createElement("canvas");
  art.width = W;
  art.height = H;
  const actx = art.getContext("2d");
  if (actx) paint(actx, W, H, c.seed, 1, 2.4);
  ctx.globalAlpha = 0.85;
  ctx.drawImage(art, 0, 0);
  ctx.globalAlpha = 1;
  // A band of pastel foil across the middle.
  const foil = ctx.createLinearGradient(W * 0.25, 0, W * 0.75, H);
  ["#ffb3d900", "#c7b8ff55", "#9fe8ff66", "#b8ffd966", "#ecff9a55", "#ffd9b300"].forEach((col, i, all) => foil.addColorStop(i / (all.length - 1), col));
  ctx.globalCompositeOperation = "screen";
  ctx.fillStyle = foil;
  ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = "source-over";
  // The chip.
  const chip = ctx.createLinearGradient(100, 95, 274, 229);
  ["#e9e4ff", "#a9f1ff", "#d6ffd9", "#fff0b8", "#ffc9e6"].forEach((col, i) => chip.addColorStop(i / 4, col));
  ctx.fillStyle = chip;
  ctx.beginPath();
  ctx.roundRect(100, 95, 174, 134, 26);
  ctx.fill();
  const font = "-apple-system, BlinkMacSystemFont, 'Inter', 'Helvetica Neue', sans-serif";
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "right";
  ctx.fillStyle = "rgba(245,243,238,0.62)";
  ctx.font = `500 48px ${font}`;
  ctx.fillText(`№ ${c.number}`, W - 100, 180);
  ctx.textAlign = "left";
  ctx.font = `500 42px ${font}`;
  ctx.fillText(c.label, 100, 470);
  ctx.fillStyle = "#f5f3ee";
  ctx.font = `700 128px ${font}`;
  ctx.fillText(c.kind, 96, 590);
  ctx.font = `500 50px ${font}`;
  c.pieces.forEach((p, i) => {
    const y = 680 + i * 78;
    ctx.fillStyle = "rgba(255,255,255,0.14)";
    ctx.fillRect(100, y - 52, W - 200, 2);
    ctx.fillStyle = "#c8ff3e";
    ctx.beginPath();
    ctx.arc(118, y - 16, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f5f3ee";
    ctx.fillText(p, 150, y);
  });
  ctx.font = `600 40px ${font}`;
  ctx.fillStyle = "#f5f3ee";
  ctx.fillText([c.goal, c.when].filter(Boolean).join("  ·  "), 100, H - 70);
  return canvas.toDataURL("image/png");
}
