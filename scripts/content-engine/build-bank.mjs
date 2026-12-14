/**
 * Content engine, step 3: build the article bank.
 *
 *   node scripts/content-engine/build-bank.mjs
 *
 * Merges urls.json + enriched.json + serp-sample.json into:
 *   docs/content-engine/bank.csv   one row per competitor article (what / when / signals / ranked-for)
 *   docs/content-engine/BANK.md    per-cluster benchmarks: what ranks, why, and the bar our brief must beat
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const ce = join(here, '..', '..', 'docs', 'content-engine')
const read = (f, d) => (existsSync(join(ce, 'data', f)) ? JSON.parse(readFileSync(join(ce, 'data', f), 'utf8')) : d)

const urls = read('urls.json', [])
const enriched = new Map(read('enriched.json', []).map((r) => [r.url, r]))
const serp = read('serp-sample.json', { queries: [] })

const norm = (u) => { try { const x = new URL(u); return (x.hostname.replace(/^www\./, '') + x.pathname).replace(/\/$/, '').toLowerCase() } catch { return u } }
const ranked = new Map()
const domainHits = new Map()
for (const q of serp.queries || []) {
  for (const r of q.results || []) {
    const k = norm(r.url)
    if (!ranked.has(k)) ranked.set(k, [])
    ranked.get(k).push(`${q.query} (#${r.position})`)
    const d = (r.domain || '').replace(/^www\./, '')
    domainHits.set(d, (domainHits.get(d) || 0) + 1)
  }
}

// Order matters: first match wins.
const CLUSTERS = [
  ['launches', 'New launches & upcoming projects', /new-launch|launch|upcoming|new-project|unveil|announces|pre-launch/],
  ['payment-plans', 'Payment plans & post-handover', /payment-plan|post-handover|1-percent|1%|instal|down-payment/],
  ['offplan-vs-ready', 'Off-plan vs ready / secondary', /off-?plan-vs|vs-ready|ready-vs|vs-secondary|secondary-vs/],
  ['offplan-risk-law', 'Escrow, RERA, Oqood & off-plan risk', /escrow|rera|oqood|risk|delay|cancel|law|regulat|protect|scam/],
  ['handover', 'Handover & snagging', /handover|snagging|completion/],
  ['resale-flip', 'Off-plan resale, assignment & flipping', /flip|assignment|resale|resell|before-completion/],
  ['offplan-guide', 'Buying off-plan: guides', /off-?plan|off plan/],
  ['golden-visa', 'Golden Visa & residency', /golden-visa|visa|residen/],
  ['mortgage', 'Mortgages & finance', /mortgage|loan|financ|bank/],
  ['fees-costs', 'DLD fees, costs & service charges', /dld|land-department|fee|cost|service-charge|tax|vat/],
  ['roi-yield', 'ROI, rental yields & investment returns', /roi|yield|return|rental-income|cash-flow/],
  ['market', 'Market data, prices & forecasts', /market|price|forecast|report|trend|index|transaction|q[1-4]|crash|bubble|supply/],
  ['developer', 'Developer profiles & comparisons', /emaar|damac|sobha|nakheel|meraas|aldar|binghatti|danube|ellington|azizi|omniyat|select-group|samana|deyaar|developer/],
  ['branded-luxury', 'Branded residences & luxury', /branded|luxury|penthouse|mansion|ultra/],
  ['areas', 'Area & community guides', /area|communit|neighbourhood|neighborhood|living-in|jvc|dubai-hills|creek|marina|palm|downtown|business-bay|lagoons|dubai-south|meydan|islands|jebel-ali|jlt|arjan|town-square/],
  ['other-emirates', 'Abu Dhabi, RAK, Sharjah', /abu-dhabi|ras-al-khaimah|rak|sharjah|ajman|wynn|yas|saadiyat/],
  ['buying-guide', 'Buying property: general guides', /buy|foreigner|expat|non-resident|investor|invest|guide/],
]
function cluster(text) {
  for (const [id, label, re] of CLUSTERS) if (re.test(text)) return { id, label }
  return { id: 'other', label: 'Other property topics' }
}

function inferWhy(r) {
  const why = []
  if (r.words >= 2000) why.push('long-form depth')
  else if (r.words >= 1200) why.push('solid depth')
  if (r.hasFaq) why.push('FAQ block')
  if (r.schemaTypes?.includes('FAQPage')) why.push('FAQPage schema')
  if (r.hasTable) why.push('comparison/data table')
  if (r.citesGov) why.push('cites government source')
  if ((r.h2Count || 0) >= 8) why.push('granular H2 coverage')
  if ((r.internalLinks || 0) >= 15) why.push('dense internal links')
  if ((r.images || 0) >= 6) why.push('image-rich')
  const date = r.modified || r.published || r.lastmod
  if (date && date >= '2026-06') why.push('fresh (updated H2 2026)')
  if (/202[67]/.test(r.title || '')) why.push('year in title')
  return why
}

const rows = urls.map((u) => {
  const e = enriched.get(u.url) || {}
  const r = { ...u, ...e }
  const c = cluster(`${u.url} ${e.title || ''}`.toLowerCase())
  const rk = ranked.get(norm(u.url)) || []
  return {
    cluster: c.id,
    clusterLabel: c.label,
    source: u.source,
    sourceType: u.sourceType,
    url: u.url,
    title: e.title || '',
    published: e.published || '',
    modified: e.modified || '',
    lastmod: u.lastmod || '',
    words: e.words ?? '',
    h2Count: e.h2Count ?? '',
    hasFaq: e.hasFaq ?? '',
    hasTable: e.hasTable ?? '',
    citesGov: e.citesGov ?? '',
    schema: (e.schemaTypes || []).join(' '),
    images: e.images ?? '',
    internalLinks: e.internalLinks ?? '',
    externalLinks: e.externalLinks ?? '',
    rankedFor: rk.join('; '),
    whyInferred: e.status === 200 ? inferWhy(r).join('; ') : '',
    relevance: u.relevance,
    enriched: e.status === 200,
    h2Outline: (e.h2 || []).join(' | '),
  }
})

// Pages seen ranking that the sitemap harvest missed (blocked or unlisted sitemaps).
const inBank = new Set(rows.map((r) => norm(r.url)))
const serpSeen = new Map()
for (const q of serp.queries || []) {
  for (const r of q.results || []) {
    const k = norm(r.url)
    if (inBank.has(k) || serpSeen.has(k)) continue
    serpSeen.set(k, r)
  }
}
for (const [k, r] of serpSeen) {
  const c = cluster(`${r.url} ${r.title || ''}`.toLowerCase())
  rows.push({
    cluster: c.id, clusterLabel: c.label, source: (r.domain || '').replace(/^www\./, ''), sourceType: 'serp-only',
    url: r.url, title: r.title || '', published: '', modified: '', lastmod: '', words: '', h2Count: '', hasFaq: '',
    hasTable: '', citesGov: '', schema: '', images: '', internalLinks: '', externalLinks: '',
    rankedFor: (ranked.get(k) || []).join('; '), whyInferred: '', relevance: '', enriched: false, h2Outline: '',
  })
}

const cols = Object.keys(rows[0] || {})
const esc = (v) => { const s = String(v ?? ''); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s }
writeFileSync(join(ce, 'bank.csv'), [cols.join(','), ...rows.map((r) => cols.map((c) => esc(r[c])).join(','))].join('\n'))

const median = (a) => { const s = a.filter((x) => typeof x === 'number').sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : 0 }
const pct = (a, f) => (a.length ? Math.round((100 * a.filter(f).length) / a.length) : 0)
const byCluster = new Map()
for (const r of rows) { if (!byCluster.has(r.cluster)) byCluster.set(r.cluster, []); byCluster.get(r.cluster).push(r) }

const enrichedCount = rows.filter((r) => r.enriched).length
const rankedRows = rows.filter((r) => r.rankedFor)
const out = [
  '# Article bank: what ranks for Dubai off-plan and investment searches',
  '',
  `Built ${new Date().toISOString().slice(0, 10)} · ${rows.length} competitor articles from ${new Set(rows.map((r) => r.source)).size} sources · ${enrichedCount} with on-page signals · ${rankedRows.length} seen ranking in the SERP sample (${(serp.queries || []).length} queries, ${serp.sampledOn || 'n/a'}).`,
  '',
  '> "Why" is inferred from visible signals (depth, FAQ, tables, gov citations, freshness, links). It is not backed by backlink or traffic data. Authorise Ahrefs or Search Console via `/mcp` to replace inference with measured data. Full rows: `bank.csv`.',
  '',
  '## Who shows up in search',
  '',
  '| Domain | Appearances in SERP sample |',
  '| --- | --- |',
  ...[...domainHits.entries()].sort((a, b) => b[1] - a[1]).slice(0, 25).map(([d, n]) => `| ${d} | ${n} |`),
  '',
  '## Top 3 per investor query (point-in-time sample)',
  '',
  '| Query | #1 | #2 | #3 |',
  '| --- | --- | --- | --- |',
  ...(serp.queries || []).map((q) => `| ${q.query} | ${(q.results || []).slice(0, 3).map((r) => `[${(r.domain || '').replace(/^www\./, '')}](${r.url})`).join(' | ')} |`),
  '',
  '## Clusters: the bar to beat',
  '',
  '| Cluster | Articles | 2026-dated | Seen ranking | Median words | With FAQ | With table | Cite gov |',
  '| --- | --- | --- | --- | --- | --- | --- | --- |',
]
const clusterOrder = [...byCluster.entries()].sort((a, b) => b[1].length - a[1].length)
for (const [, list] of clusterOrder) {
  const en = list.filter((r) => r.enriched)
  const dated = list.filter((r) => (r.modified || r.published || r.lastmod) >= '2026').length
  out.push(`| ${list[0].clusterLabel} | ${list.length} | ${dated} | ${list.filter((r) => r.rankedFor).length} | ${median(en.map((r) => r.words))} | ${pct(en, (r) => r.hasFaq === true)}% | ${pct(en, (r) => r.hasTable === true)}% | ${pct(en, (r) => r.citesGov === true)}% |`)
}
out.push('')
for (const [, list] of clusterOrder) {
  const top = list
    .filter((r) => r.enriched)
    .sort((a, b) => (b.rankedFor ? 1 : 0) - (a.rankedFor ? 1 : 0) || String(b.modified || b.published || b.lastmod).localeCompare(String(a.modified || a.published || a.lastmod)))
    .slice(0, 12)
  if (!top.length) continue
  out.push(`### ${list[0].clusterLabel}`, '', '| When | Source | Title | Words | Ranked for | Why (inferred) |', '| --- | --- | --- | --- | --- | --- |')
  for (const r of top) out.push(`| ${r.modified || r.published || r.lastmod || 'n/a'} | ${r.source} | [${(r.title || r.url).replace(/\|/g, '/').slice(0, 90)}](${r.url}) | ${r.words} | ${(r.rankedFor || '').split('; ').slice(0, 2).join('; ').replace(/\|/g, '/')} | ${r.whyInferred} |`)
  out.push('')
}
writeFileSync(join(ce, 'BANK.md'), out.join('\n'))
console.log(`bank.csv: ${rows.length} rows · BANK.md: ${clusterOrder.length} clusters`)
