/**
 * Content engine, step 1: harvest editorial URLs from competitor sitemaps.
 *
 *   node scripts/content-engine/harvest.mjs            # writes docs/content-engine/data/urls.json
 *
 * Walks each sitemap index from sources.json, keeps editorial URLs that match
 * pathInclude, scores topical relevance to Dubai off-plan / investment search,
 * and records lastmod as the "published/updated" date. Stores URLs and dates
 * only, never competitor copy.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..', '..')
const outDir = join(root, 'docs', 'content-engine', 'data')
const { sources, topicKeywords } = JSON.parse(readFileSync(join(here, 'sources.json'), 'utf8'))
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X) CapitalDreamsContentResearch/1.0'
const MAX_CHILD_SITEMAPS = 60

async function get(url) {
  try {
    const r = await fetch(url, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(25000), redirect: 'follow' })
    if (!r.ok) return null
    return await r.text()
  } catch {
    return null
  }
}

function blocks(xml, tag) {
  const re = new RegExp(`<${tag}[\\s>][\\s\\S]*?</${tag}>`, 'g')
  return xml.match(re) || []
}
function field(block, tag) {
  const m = block.match(new RegExp(`<${tag}>\\s*(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?\\s*</${tag}>`))
  return m ? m[1].trim() : ''
}

export function relevance(url) {
  const s = url.toLowerCase()
  let score = 0
  const hits = []
  for (const k of topicKeywords) {
    if (s.includes(k)) {
      hits.push(k)
      score += /off-?plan|off plan|payment-plan|handover|escrow|oqood|launch/.test(k) ? 5 : /invest|roi|yield|golden|dld|mortgage/.test(k) ? 3 : 1
    }
  }
  if (/dubai|uae|abu-dhabi/.test(s)) score += 1
  return { score, hits }
}

async function walk(source) {
  const seen = new Set()
  const urls = []
  const queue = [source.sitemap]
  let children = 0
  while (queue.length && children <= MAX_CHILD_SITEMAPS) {
    const sm = queue.shift()
    if (seen.has(sm)) continue
    seen.add(sm)
    const xml = await get(sm)
    if (!xml) continue
    children++
    for (const b of blocks(xml, 'sitemap')) {
      const loc = field(b, 'loc')
      // Skip obvious non-editorial child sitemaps (listings, agents, images).
      if (loc && !/listing|propert(y|ies)-for|agent|image|video|tag|author|categor/i.test(loc)) queue.push(loc)
    }
    for (const b of blocks(xml, 'url')) {
      const loc = field(b, 'loc')
      if (!loc) continue
      const path = (() => { try { return new URL(loc).pathname.toLowerCase() } catch { return '' } })()
      if (!source.pathInclude.some((p) => path.includes(p))) continue
      if (path.split('/').filter(Boolean).length < 2) continue // index pages
      urls.push({ url: loc, lastmod: field(b, 'lastmod').slice(0, 10) || null })
    }
  }
  return urls
}

async function main() {
  mkdirSync(outDir, { recursive: true })
  const all = []
  for (const s of sources) {
    const found = await walk(s)
    let kept = 0
    for (const u of found) {
      const r = relevance(u.url)
      if (r.score < 2) continue
      kept++
      all.push({ ...u, source: s.name, sourceType: s.type, relevance: r.score, keywords: r.hits.join('|') })
    }
    console.error(`${s.name}: ${found.length} editorial URLs, ${kept} relevant`)
  }
  const dedup = [...new Map(all.map((x) => [x.url, x])).values()]
  dedup.sort((a, b) => b.relevance - a.relevance || String(b.lastmod).localeCompare(String(a.lastmod)))
  writeFileSync(join(outDir, 'urls.json'), JSON.stringify(dedup, null, 1))
  console.error(`Total relevant: ${dedup.length}`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main()
