---
name: seo-page-audit
description: Audits the on-page SEO basics of one web page from its raw HTML. Checks indexability, title, meta description, headings, canonical, hreflang, structured data, image alt text and link text, and reports findings with the exact tag and the fix. Use when the user asks to check, audit or review a page's SEO before or after publishing.
argument-hint: "[URL or path to an HTML file]"
allowed-tools: Read Grep
---

<!--
SEO page audit: a Claude Code skill that checks one page's on-page basics against Google's own documentation.
By Ataberk Soylu, ataberksoylu.com. 2026-12-19. Free to use and adapt.
Install: save this file as ~/.claude/skills/seo-page-audit/SKILL.md (personal)
or .claude/skills/seo-page-audit/SKILL.md (project). Run: /seo-page-audit https://example.com/page
-->

# SEO page audit

Audit this page:

$ARGUMENTS

Reply in the language the user writes in. Quote tags exactly as they appear
in the HTML.

This is an audit of one page's markup. It does not measure rankings, speed,
backlinks or content quality, and it must not claim to.

## 1. Get the raw HTML

Work from the HTML the server sends, not from a rendered summary.

- URL: fetch headers and body separately.
  - `curl -sIL "<url>"` for the status chain and response headers.
  - `curl -sL "<url>" -o page.html` in a temporary folder for the body, then
    read the file. Delete it when you finish.
- Local file: read it.
- Source code of a framework page: read the template and the metadata code,
  and say that you audited source, not output.

If the body has almost no content and a large script bundle, the page is
rendered in the browser. Say so at the top of the report: tags added by
JavaScript are not in this HTML, so your findings describe the server
response only.

If no URL or file was given, ask for one and stop.

## 2. Checks

For each check, record what you found (the exact tag or its absence), then
judge it. Mark every rule as "Google" when it comes from the sources at the
end of this file, or "Practice" when it is common good practice that Google
does not require.

### Indexability
- Final status is 200 and the URL after redirects is the one intended.
- No `noindex` in `<meta name="robots">`, `<meta name="googlebot">` or an
  `X-Robots-Tag` header, unless the page is meant to stay out of search.
  (Google)
- Fetch `/robots.txt` on the same host. If the page is disallowed there, a
  `noindex` on the page is never seen by the crawler. Report the conflict.
  (Google)

### Title
- Exactly one `<title>` in `<head>`, not empty.
- It is unique to the page, clear, concise and describes the content
  accurately. (Google)
- Report the length as information. Do not fail a title on a character
  count alone.
- Flag a title that is only the site name, or the same text on every page.

### Meta description
- One `<meta name="description">`, not empty.
- Short, unique to this page, with the page's most relevant points: one or
  two sentences. (Google)
- Remind the user that Google may build the snippet from page content
  instead. (Google)

### Headings
- One `<h1>` that says what the page is about. (Practice)
- Headings describe the sections under them, so a reader can scan the page.
  (Google)
- Do not report heading order or a "skipped level" as an SEO error. Google
  says order does not matter for Search. You may list it as an accessibility
  note.

### Canonical
- At most one `<link rel="canonical">`, and it is inside `<head>`. (Google)
- The URL is absolute. (Google recommends absolute over relative paths.)
- It points to a page that returns 200 and is not `noindex`. Fetch it to
  confirm.
- It is in the same language as this page. (Google)
- It does not disagree with a redirect or with the sitemap. (Google: do not
  give different canonical URLs through different methods.)

### hreflang (only if the page has language versions)
- Every alternate URL is fully qualified, with https. (Google)
- The page lists itself as well as the other versions. (Google)
- Return links: fetch each alternate and confirm it points back to this
  page. Without return links the annotations are ignored. (Google)
- Codes: an ISO 639-1 language, optionally followed by an ISO 3166-1 Alpha 2
  region. A region alone is not valid. (Google)
- `x-default` is optional. If present, it names the fallback page. (Google)

### Structured data
- Extract every `<script type="application/ld+json">` block and parse it. A
  block that is not valid JSON is a Fix.
- Name the types found and say whether they suit the page.
- The markup describes content a visitor can see on the page. (Google)
- Do not judge required properties from memory. Tell the user to run the
  page through Google's Rich Results Test, and say that valid markup makes a
  page eligible for a rich result but does not guarantee one. (Google)

### Images
- List `<img>` elements with no `alt` attribute.
- Alt text is short and describes the image in the context of the page.
  (Google)
- Decorative images carry an empty `alt=""`. (Practice, accessibility)
- Flag alt text that is a file name or a list of keywords.

### Links
- Link text says where the link goes. Flag "click here", "read more" and
  bare URLs used as link text. (Google)
- Links that should be crawled are `<a href>` elements with a real URL.
  (Practice)

### Do not report
- A missing keywords meta tag. Google Search does not use it. (Google)
- Word count, keyword density, or keywords in the domain. (Google)

## 3. Report

Start with one sentence: can this page be published as it is, yes or no,
and the one reason.

Then a table, most serious first:

| Level | Check | Found | Fix |
| --- | --- | --- | --- |

Levels:
- Blocker: the page cannot be indexed, or it points search engines at the
  wrong URL.
- Fix: a documented basic is missing or wrong.
- Consider: an improvement that is practice, not a rule.
- OK: checked and fine. Group these in one last row.

In "Found" quote the tag. In "Fix" write the corrected tag ready to paste.
When the fix needs wording only the owner can decide (a title, a
description), offer one suggestion built from the page's own text and mark
it as a suggestion.

End with "Not verified": everything you could not check and why (blocked
fetch, client rendering, alternates that timed out).

## Rules

- Never report a tag you did not see. If a fetch failed, say so.
- Never promise a ranking, a traffic change or a rich result.
- Keep Google's documented rules and general practice visibly apart.
- Do not change files unless the user asks for the fixes to be applied.

## Sources

Google Search Central, read on 2026-12-19. Open them when a rule is in
doubt: documentation changes.

- SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Canonical URLs: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- Localized versions (hreflang): https://developers.google.com/search/docs/specialty/international/localized-versions
- Block indexing with noindex: https://developers.google.com/search/docs/crawling-indexing/block-indexing
- Structured data introduction: https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
