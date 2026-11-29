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
    let y = 0.35 + r() * 0.65;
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
  // Fade the top so the card's words stay readable over it.
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "rgba(0,0,0,1)");
  g.addColorStop(0.5, "rgba(0,0,0,0.6)");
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

// A 1080 × 1350 PNG of the card for the visitor to keep or share.
export function exportCard(c: Card) {
  const W = 1080;
  const H = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#17171b");
  bg.addColorStop(0.45, "#0b0b0d");
  bg.addColorStop(1, "#121215");
  const art = document.createElement("canvas");
  art.width = W;
  art.height = H;
  const actx = art.getContext("2d");
  if (actx) paint(actx, W, H, c.seed, 1, 2.2);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  ctx.drawImage(art, 0, 0);
  const font = getComputedStyle(document.documentElement).getPropertyValue("--font-archivo").trim() || "sans-serif";
  ctx.textBaseline = "top";
  ctx.fillStyle = "#b9b5ac";
  ctx.font = `500 30px ${font}`;
  ctx.fillText(c.label, 72, 72);
  ctx.textAlign = "right";
  ctx.fillText(`No. ${c.number}`, W - 72, 72);
  ctx.textAlign = "left";
  ctx.fillStyle = "#f3efe7";
  ctx.font = `600 92px ${font}`;
  ctx.fillText(c.kind, 72, 170);
  ctx.font = `500 44px ${font}`;
  c.pieces.forEach((p, i) => {
    ctx.fillStyle = "#c8ff3e";
    ctx.fillText("+", 72, 320 + i * 70);
    ctx.fillStyle = "#f3efe7";
    ctx.fillText(p, 124, 320 + i * 70);
  });
  ctx.font = `500 30px ${font}`;
  ctx.fillStyle = "#b9b5ac";
  if (c.goal) ctx.fillText(`${c.goalLabel}: ${c.goal}`, 72, 560);
  if (c.when) ctx.fillText(`${c.whenLabel}: ${c.when}`, 72, 606);
  ctx.fillStyle = "#f3efe7";
  ctx.fillText("ataberksoylu.com", 72, H - 102);
  return canvas.toDataURL("image/png");
}
