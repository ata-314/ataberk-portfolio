# Content guide

How content is added to ataberksoylu.com. The site has no CMS service: content
is typed TypeScript in `content/`, and a new entry gets its page, metadata,
structured data, sitemap row, search row, RSS item and related links
automatically (see `lib/hub/graph.ts`, `lib/seo/sitemaps.ts`).

## Rules that apply to everything

1. **Real facts only.** No invented prices, statistics, results, reviews,
   clients, awards, timelines or "I tested this" claims. The owner's real work
   is in `content/work.ts`, `content/films.ts` and `content/services.ts`; cite
   those and nothing else as experience.
2. **The site never shows the owner's prices.** Explain what moves a cost;
   never state what Ataberk charges.
3. **Third-party products**: features, limits, plans and model capabilities
   come from the maker's own pages, read today. Put those pages in `sources`
   and the date in `checked`. If a fact cannot be confirmed on an official
   page, leave it out. Do not copy prices that change; link the pricing page.
4. **Unverifiable personal content** (an opinion presented as the owner's
   experience, a claimed result) is not published: set `status: "draft"` and
   say why in a comment. Drafts are never built.
5. **Both languages.** Turkish and English are written separately for each
   audience, not translated word for word. English should read as native
   professional English; Turkish as natural Turkish (use "yapay zekâ", second
   person singular "sen" as the rest of the site does).
6. **Voice.** First person singular where the owner speaks ("I build",
   "kuruyorum"). Direct, concrete, no filler, no hype words ("revolutionary",
   "game-changing", "unleash", "çığır açan"). Answer first, then explain.
   Do not use em dashes in new copy; use a colon, a comma or a full stop.
7. **Metadata.** `seoTitle` ≤ 55 characters, keyword first, unique.
   `description` ≤ 160 characters, unique, says what the page gives.
8. **Slugs** are lowercase ASCII with hyphens, in the page's own language
   (`mimari-render-sinematik-video` / `architectural-render-cinematic-video`).
   A published slug never changes.
9. **Dates** are ISO (`2026-12-18`). `published` is the day it went live,
   `updated` the day of the last real change.
10. **Files, code and comments are in English.** Only the content strings are
    Turkish/English.
11. **No decoration that reads as machine-made** in any UI: no bracketed
    kickers like `[ 01 ]`, no letter-spaced mono caps eyebrows, no emoji as
    icons, no generic sparkle/robot icons.

## Topics

Every entry carries `topics` from the list in `content/hub/types.ts`
(`TOPICS`). The linking engine joins pages that share topics; rarer shared
topics weigh more. Pick 2 to 5 that really describe the entry.

## Where things live

| Content | File | Type |
|---|---|---|
| Free tools: page copy | `content/hub/tools/<key>.ts` | `ToolEntry` |
| Free tools: the tool | `components/tools/<key>/index.tsx` | client component, `{ locale }` |
| Prompt library | `content/hub/prompts/*.ts` | `PromptEntry[]` |
| AI tools directory | `content/hub/ai-tools/*.ts` | `AiToolEntry[]` |
| Comparisons | `content/hub/ai-tools/comparisons.ts` | `ComparisonEntry[]` |
| Resources | `content/hub/resources.ts` (+ files in `public/downloads/`) | `ResourceEntry[]` |
| Articles (guides) | `content/guides*.ts` | `Guide` |
| Services | `content/services.ts` | `Service` |
| Case studies | `content/work.ts`, `content/work-gallery.ts` | `WorkItem` |
| AI brand films | `content/strip.ts`, `content/films.ts` | `Film` |
| Video model facts | `content/hub/video-models.ts` | `VideoModel[]` |

## Building a tool

Read `components/tools/kit.tsx` first, and the reference tool
`components/tools/aspect-ratio/index.tsx` with its entry
`content/hub/tools/aspect-ratio.ts`.

- A tool is a client component whose default export takes `{ locale }`. Its
  texts live in a `text = { tr: {...}, en: {...} }` object in the same file.
- Build the interface only from the kit (`Workbench`, `Group`, `Field`,
  `TextInput`, `TextArea`, `Select`, `Chips`, `MultiChips`, `Slider`,
  `NumberInput`, `Switch`, `Tabs`, `Output`, `ResultList`, `CopyButton`,
  `DownloadButton`, `ShareButton`, `Btn`, `Examples`, `LocalNote`) and the
  classes in `components/tools/tools.css`. Tool-specific styles go in a
  `style.css` next to the component, imported by it, under a prefix of your
  own (`.vp-…`). Do not edit `tools.css` or `kit.tsx`.
  Colours only from the tokens (`--ink`, `--coal`, `--bone`, `--bone-dim`,
  `--lime`, `--cyan`); no new gradients, glows or icon sets.
- State comes from `useToolState(KEY, initial)`: it restores a shared link
  (`#s=`), remembers the last visit and reports `tool_view` / `tool_start`.
  Only flat values (string, number, boolean, string[]).
- Every tool has: working inputs, a real result, copy, clear (`reset`),
  regenerate where results vary (`useSeed` + `rng`), share, and example
  starters (`Examples`).
- The first render must be identical on server and client: no `Math.random()`
  or `Date.now()` during render; use the seeded `rng`.
- Results are produced by rules, templates and arithmetic in the browser. Say
  so in the entry's `engineNote`. Never present a template result as if a
  model wrote it. No tool calls a model API (owner decision, 2026-12-19).
- Touch targets ≥ 40px, inputs 16px text, full keyboard use, visible focus,
  `aria-live` on results (the kit handles these).
- Pure logic (parsers, calculators, prompt builders) is exported so tests can
  import it.

## Adding a website template

1. Write `templates/<key>.html`: one self-contained page, `{{Türkçe||English}}`
   for every text, `<!--fonts: id-->` (ids in `scripts/templates/fonts.data.mjs`)
   and `<!--kit-->` before its script. `:root` starts with `--accent: #rrggbb;`,
   every place the brand name appears is an element with `data-brand`, and
   canvases redraw on the window's `accent` event. For original visuals use compressed WebP files in
   `templates/art/` with `src="art/name.webp"`; the builder embeds them. No remote images or trackers; a
   form says that it is not connected.
2. `npm run templates -- <key>` builds both languages and their posters into
   `public/templates/<key>/`. Commit the output: the site serves it as is.
   A 3D product is modelled in Blender by `scripts/templates/model.py`
   (`blender -b --factory-startup --python scripts/templates/model.py -- templates/models .scratch/blend <Name>`):
   it bakes ambient occlusion in Cycles and writes the mesh, materials and a prefiltered studio
   panorama to `templates/models/`. A page shows it with `<!--scene: studio-->` and
   `studio(canvas, @model(Name), {tilt, roll, azimuth, drift, fill})`; the builder inlines the files.
3. Add the entry to `content/hub/templates.ts`. `accent` and `brand` must match
   the source file (`npm run content:validate` checks). Describe only what the
   page really does. The prompt contains `[BRAND NAME]` and `[ACCENT COLOR]`.

Each template is built around one idea of its own. A recoloured copy of an
existing one is not a new template. The sample pages are `noindex`; the page
about the template is what search engines list.

## Writing a prompt entry

- `prompt` is in English and ready to paste; parts the user must change are
  written as `[UPPERCASE NAME]` and listed in `variables`.
- `models` uses the makers' own product names. Only name a model the prompt's
  technique actually suits; do not claim a feature a model does not have.
- `explanation` says how the prompt is built and why each part is there (the
  Turkish version explains the English prompt). `tips` are practical.
- `media` only for a real output file. Otherwise the card shows the prompt
  itself as its picture.
- Prompts must differ in subject, technique and structure. Fifty variations of
  one prompt are worth nothing.
- No living artists' names, no brand names or logos of others, no real
  people, no copyrighted characters.

## Writing an article

`Guide` in `content/guides.ts`. Each article has: a `lead` that answers the
question directly, sections with a clear `h2`, at least one of `list`,
`steps`, `table` where it helps, a `faq` of 3 to 5 short answers, `sources`
for every technical claim about a product, `service` (key in
`content/services.ts`), `work` (slugs of real projects it cites, may be
empty), `topics`, `tools` (keys of free tools it leads to) and `prompts`
(library categories). Length follows the question: no padding.

Before writing, check the existing articles for the same search intent. If
one already answers it, extend that article instead of adding a competitor.
