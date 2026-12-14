# Capital Dreams content engine: plan

Owner: Claude (project lead) · Started 14 Dec 2026 · Status lives in `docs/content-engine/STATUS.md`

## What was asked, and what we're building instead

| Asked | Built instead | Why |
| --- | --- | --- |
| Find 1,000+ top-ranking 2026 off-plan articles | **Article bank**: 4,236 competitor editorial URLs harvested from 17 sitemaps, with on-page signals recorded for the top 1,600. A SERP sample (60 investor queries) marks which ones actually rank. | Sitemaps give the "when" (lastmod/published). The SERP sample gives the "ranked". On-page signals give the "why". |
| "Recreate those articles" | **Original articles that answer the same search intent better**, in our voice, with our inventory, sourced figures and our advice. | Rewriting competitor copy is copyright infringement and duplicate content. Google's scaled-content and site-reputation policies demote sites that do it. The bank stores structure and metadata only, never their text. |
| 3,000+ FAQs | **FAQ bank** (target 3,000, built in batches). Each answer is short, with a cited source for any figure. It's published in clusters of 5–10 on the article or off-plan project page it supports, with FAQPage schema where it's visible. | `KEYWORD-AND-PAGE-GAPS.md` rules out per-question URLs and invented DLD fees, yields or visa thresholds. 3,000 answers dumped on `/faq` would be one thin page. |
| Generate all images | Higgsfield images for each article: hero plus 1–3 explanatory visuals (payment-plan timelines, process diagrams, area mood shots). Uploaded to our own storage with written alt text. | We never generate a "photo" of a named real development as if it were real. That misleads buyers and breaks RERA advertising rules. Real project shots come from developer media kits. |
| Watch competitors and post when they post | **Watchlist** (`scripts/content-engine/watch.mjs`) diffs competitor sitemaps daily. New URLs on our topics become briefs in the queue the same day. | Speed matters for launch and news queries. It also keeps the bank current. |
| Full automation with a project lead | A **daily scheduled task** runs harvest → watch → brief → draft. It writes to `docs/content-engine/queue/`, and drafts go live after approval. | Publishing is outward-facing and irreversible in practice (indexing). Every draft gets one human yes before it goes live. |

## Blockers to fix before scaling (in order)

1. **Live site serves no prerendered HTML.** Every URL on capitaldreamdubai.com, including `/prerender-ok.txt` and `/articles/*/index.html`, returns the same 4 KB SPA shell with a generic `<title>`. The local `dist/` has full prerendered pages (54 KB for the off-plan guide), so the production deploy on Hostinger isn't uploading the prerender output. Google sees no article text. **No new article can rank until this is fixed.**
2. **Article schema is thin.** `articleJsonLd` in `src/lib/seo/site.ts` has no `datePublished`, `dateModified` or real author, and the article page has no FAQ block, sources list or related-reading links. These are the AEO/GEO signals that top competitor pages carry.
3. **Ranking data is a proxy.** Ahrefs, Similarweb and Search Console connectors are installed but not authorised. Until they are, "ranked" means "appeared in a point-in-time web search sample", and "why it ranked" is inferred from on-page signals. Authorise via `/mcp` to get real positions and traffic.

## Pipeline

1. `harvest.mjs`: competitor sitemaps → `data/urls.json` (URL, source, lastmod, topical relevance)
2. `enrich.mjs`: page signals → `data/enriched.json` (title, H2 outline, words, dates, schema, FAQ, tables, images, links, gov citations)
3. `build-bank.mjs`: merges with `data/serp-sample.json`, clusters by topic, writes `bank.csv` and `BANK.md` (what ranked, why, when)
4. `watch.mjs`: diffs today's sitemaps against `data/seen.json` → `queue/new-YYYY-MM-DD.md`
5. Brief → draft: each cluster becomes one brief. Target query, intent, which of our URLs it supports, the H2 outline that beats the top 3, required sources, 5–10 FAQs, image list and internal links. Then a draft in `src/data/articles.ts` / `articleDetails.ts` format, kept unpublished.
6. Approve → `scripts/articles-to-sql.ts` → Supabase → build (with prerender) → deploy.

## House style (from the live Dubai articles)

- Title: plain promise plus specifics ("Buying off-plan in Dubai: payment plans, escrow and handover"). No "Ultimate", no emojis, no year in every title.
- Open with "The short answer": 2–4 sentences that answer the query outright. This is the AEO block.
- Sections are numbered by decision, not by fluff. A worked AED example where money is involved.
- Every figure links to its primary source (DLD, Dubai REST, RERA, UAE Central Bank, u.ae, ICP). If no source exists, the figure doesn't go in.
- End with "Before you…": a checklist plus links to `/offplan`, `/for-sale`, a relevant developer page and `/contact-us`.
- British spelling, AED figures, "Capital Dreams" as author until named advisors are added.

## Internal linking rules

- Every article links to 1 catalogue (`/offplan` or `/for-sale`), 1–3 specific project or developer pages we actually have stock for, 2–3 sibling articles in the same cluster, and `/faq#<topic>`.
- Each cluster has one pillar (e.g. `dubai-off-plan-buying-guide`). Every spoke links up to it, and the pillar links down to every spoke.
- No two articles target the same primary query. The bank's `targetQuery` column is the cannibalisation check.

## Cadence and budget

- Higgsfield: 3,512 credits on 14 Dec 2026. Image cost per article is in `STATUS.md` once measured. Pilot first, then set a monthly cap.
- Publishing pace: about 3–5 articles a week after blocker #1 is fixed. Fast-follow news within 24h of a competitor posting on a launch or regulation change.
