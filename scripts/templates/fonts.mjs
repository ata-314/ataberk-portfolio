// node scripts/templates/fonts.mjs: fetches the open-licensed (OFL) fonts the
// website templates use, so the live previews never call Google. Run once when
// a template needs a new family; the files are committed.
import { mkdirSync, writeFileSync } from "node:fs";
import { FONTS } from "./fonts.data.mjs";

const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36";
const OUT = "public/templates/fonts";
mkdirSync(OUT, { recursive: true });
await Promise.all(Object.entries(FONTS).map(async ([id, f]) => {
  const css = await (await fetch(f.url, { headers: { "User-Agent": UA } })).text();
  const blocks = [...css.matchAll(/\/\* ([a-z-]+) \*\/\s*(@font-face \{[^}]+\})/g)].filter((m) => m[1] === "latin" || m[1] === "latin-ext");
  if (!blocks.length) throw new Error(`${id}: no faces`);
  let local = "";
  for (const [, subset, face] of blocks) {
    const src = face.match(/url\((https:[^)]+)\)/)[1];
    const style = /font-style: italic/.test(face) ? "-italic" : "";
    const file = `${id}${style}-${subset}.woff2`;
    writeFileSync(`${OUT}/${file}`, Buffer.from(await (await fetch(src)).arrayBuffer()));
    local += face.replace(/url\([^)]+\)/, `url(/templates/fonts/${file})`).replace(/\s+/g, " ") + "\n";
  }
  writeFileSync(`scripts/templates/faces/${id}.css`, local);
  console.log(id, blocks.length);
}));
