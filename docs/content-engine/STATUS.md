# Content engine: status

Project lead: Claude. Updated by every scheduled run. Plan: `PLAN.md`.

## Snapshot (14 Dec 2026)

| Asset | Count | File |
| --- | --- | --- |
| Competitor articles in bank | 4,861 | `bank.csv`, summary `BANK.md` |
| …with on-page signals | 1,554 | `data/enriched.json` |
| …seen ranking (60-query sample) | 465 | `data/serp-sample.json` |
| Sources watched daily | 17 sitemaps, 4,437 URLs baseline | `scripts/content-engine/sources.json` |
| FAQ questions (candidates) | 844 | `faq-bank.json` |
| FAQ answers written (sourced) | 12 (in pilot articles) | `src/data/articleDetails.ts` |
| Articles published | 2 pilots | see below |
| Higgsfield credits | ~3,508 (1 credit per image) | |

## Pilot articles (published 14 Dec 2026)

| Slug | Cluster | Images | FAQs | Links in/out |
| --- | --- | --- | --- | --- |
| `dubai-off-plan-payment-plans-explained` | Payment plans | hero + 1 inline | 6 + FAQPage schema | pillar ↔ spoke, 3 developer pages, `/offplan`, DLD, CBUAE, Law 8/2007, Law 19/2017 |
| `selling-off-plan-property-before-handover-dubai` | Resale & flipping | hero + 1 inline | 6 + FAQPage schema | pillar ↔ spoke, costs guide, `/offplan`, DLD |

Resale was picked because competitors are weakest there: 0% of 23 resale articles have an FAQ block and 0% cite a government source.

## Crawl and index fixes (14 Dec 2026)

| Problem | Fix |
| --- | --- |
| Hostinger has no Chrome, so every URL served the 4 KB SPA shell | `npm run snapshot` prerenders all sitemap URLs locally into `deploy-snapshot/` (committed). `scripts/use-snapshot.mjs` ships it as `dist/` on Hostinger. |
| Unknown URLs and new listings got the homepage HTML and canonical | `.htaccess` falls back to `spa.html` (no canonical). The app renders the page, or a new noindex "Page not found" route. |
| Retired Ibiza article 301s existed only in `netlify.toml` | Moved into `.htaccess` (Hostinger reads it), with `/new-developments`, `/off-market`, trailing-slash and www 301s. |
| 40 empty developer profiles in the sitemap | Sitemap lists only developers with listings, projects or a written profile (22 of 62). |
| Every sitemap `lastmod` was build day | Per-row `updated_at`. |
| "Emaar Properties Properties" developer titles | Title template changed. |
| Admin article save dropped FAQs and FAQPage schema | FAQ sections now survive a save. |

**Keep it fresh:** the snapshot is what Google reads. After publishing or editing listings, projects or articles, run `npm run snapshot`, then commit and push. A listing added since the last snapshot still works for visitors, but Google sees the generic shell until the next snapshot.

## Still open

1. Ahrefs and Search Console aren't authorised, so ranking data is a proxy.
2. The Supabase CLI is logged into a different account. Pilot articles go live from `src/data/articles.ts`. The `articles` table sync (`scripts/articles-to-sql.ts`) waits for `supabase login` with the Capital Dreams account.
3. CMS data: Sobha One is assigned to the developer Emaar (title shows "Sobha One by Emaar Properties").

## Review queue

Daily drafts land in `drafts/` (article JSON in `articleDetails` shape; images in `drafts/images/`, moved to `public/images/articles/` on approval) and `queue/new-YYYY-MM-DD.md` (competitor posts to answer). Nothing is published without approval.

## Known limits

- Scheduled task `capital-dreams-content-daily` runs at about 07:00 only while the Claude app is open and the Mac is awake.
- Google rarely shows FAQ rich results for commercial sites. FAQPage schema is there for AI answer engines (AEO/GEO) and structure, not for SERP snippets.
- Watchlist sources that return 0 URLs: dubizzle, Offplan-Properties.ae, Espace, Savills, The National. These need sitemap fixes.
