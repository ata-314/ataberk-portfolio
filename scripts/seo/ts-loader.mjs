// Lets plain Node run the project's TypeScript modules (it strips types on its
// own): resolves the "@/…" alias, missing extensions and index files, and
// turns stylesheet imports into empty modules. Use: node --import ./scripts/seo/ts-loader.mjs
import { registerHooks } from "node:module";
import { existsSync, statSync } from "node:fs";
import { dirname, join, resolve as abs } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = abs(dirname(fileURLToPath(import.meta.url)), "../..");
const file = (p) => existsSync(p) && statSync(p).isFile();

registerHooks({
  resolve(specifier, context, next) {
    let path = null;
    if (specifier.startsWith("@/")) path = join(root, specifier.slice(2));
    else if (specifier.startsWith(".") && context.parentURL?.startsWith("file:")) path = abs(dirname(fileURLToPath(context.parentURL)), specifier);
    if (path?.endsWith(".css")) return { url: "data:text/javascript,", shortCircuit: true };
    if (path && !path.includes("node_modules")) {
      const hit = [path, `${path}.ts`, `${path}.tsx`, join(path, "index.ts"), join(path, "index.tsx")].find(file);
      if (hit) return { url: pathToFileURL(hit).href, shortCircuit: true, ...(hit.endsWith(".json") ? { importAttributes: { type: "json" } } : {}) };
    }
    return next(specifier, context);
  },
});
