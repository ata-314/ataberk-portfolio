// The downloaded copy of a website template: the built page with the visitor's
// colour and name written into it and its fonts taken from Google Fonts, so
// one file works anywhere. Pure, so the tests can run it.

export const HEX = /^#[0-9a-f]{6}$/i;
export const BRAND_MAX = 28;

const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function templateFile(html: string, o: { accent: string; brand: string; defaultBrand: string; source: string }) {
  const brand = escapeHtml(o.brand.trim().slice(0, BRAND_MAX) || o.defaultBrand);
  let out = html
    .replace(/<style data-fonts="([^"]+)">[\s\S]*?<\/style>/, (_, url: string) =>
      `<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="stylesheet" href="${url}">`)
    .replace(/(<[^>]*\sdata-brand>)[^<]*/g, (_, tag: string) => tag + brand)
    .replace(/<title>([^<]*)<\/title>/, (_, title: string) => `<title>${title.split(o.defaultBrand).join(brand)}</title>`)
    .replace(/^<!doctype html>/i, (doc) => `${doc}\n<!-- Template by Ataberk Soylu, ${o.source} -->`);
  if (HEX.test(o.accent)) out = out.replace(/--accent: #[0-9a-f]{6};/i, () => `--accent: ${o.accent.toLowerCase()};`);
  return out;
}

export const templatePrompt = (prompt: string, o: { accent: string; brand: string }) =>
  prompt.split("[BRAND NAME]").join(o.brand.trim().slice(0, BRAND_MAX)).split("[ACCENT COLOR]").join(o.accent);
