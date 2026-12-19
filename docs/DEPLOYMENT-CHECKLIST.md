# Publishing the growth platform

1. Confirm the linked Vercel project is `ataberk-portfolio`. Record the current production deployment ID with `vercel inspect www.ataberksoylu.com`.
2. Check the source tree for drafts, local screenshots, caches, environment files and client source media. The release snapshot needs app, assets, components, content, lib, public, package manifests, proxy.ts, tsconfig.json, postcss.config.mjs, next.config.ts and vercel.json. Keep the project link in .vercel locally.
3. Run `npm run lint`, `npm run typecheck` and `npm run build`. Start the build on an unused loopback port and run `node scripts/seo/hub-check.mjs http://127.0.0.1:3379` with that port. Compare home and navigation with the local baseline using scripts/seo/shots.mjs.
4. The database needs migrations through 010. Verify tool_usage and subscribers exist. Confirm SMTP availability without sending messages to visitors. For an authorized test mailbox, exercise opt-in, cancellation and replay of the original confirmation URL.
5. Keep optional model calls off unless a working model, API version, provider key and usage limits have been validated. GET /api/tools/ai should report available=false in rules-only mode.
6. Run `vercel deploy --prod --skip-domain` from the release snapshot. Check READY, the expected project, tool pages, downloads and the sitemap before promotion. Promote the verified deployment with `vercel promote <deployment-url> --yes`.
7. Verify both locales, canonical URLs, apex redirect, robots.txt, sitemap index and child maps, downloads, a generated OG image and a deliberate 404. A successful deployment does not establish search indexing.
8. For a regression, promote the recorded previous deployment. Keep additive database tables intact. Check the public aliases again.

## Checks added on 19 December 2026

Before publishing, also run `npm test`, `npm run content:validate`, and against the running build `npm run seo:audit` and `npm run test:e2e` with `BASE` set to its address. After publishing, run `npm run indexnow` and submit the sitemap index in Search Console.
