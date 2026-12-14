/**
 * Content engine, step 2: record the on-page signals of each harvested article.
 *
 *   node scripts/content-engine/enrich.mjs [limit=1500]
 *
 * Reads docs/content-engine/data/urls.json, fetches each page and stores ONLY
 * structural signals (title, meta description, H1/H2 outline, word count, dates,
 * schema types, FAQ presence, image and link counts). Body copy is never stored,
 * so the bank analyses why pages rank without copying them.
 * Resumable: rows already in enriched.json are skipped.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const dataDir = join(here, '..', '..', 'docs', 'content-engine', 'data')
const LIMIT = Number(process.argv[2] || 1500)
const CONCURRENCY = 8
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X) CapitalDreamsContentResearch/1.0'

const urls = JSON.parse(readFileSync(join(dataDir, 'urls.json'), 'utf8'))
const outFile = join(dataDir, 'enriched.json')
const done = existsSync(outFile) ? JSON.parse(readFileSync(outFile, 'utf8')) : []
const doneSet = new Set(done.map((d) => d.url))

const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&#39;|&#039;|&rsquo;|&lsquo;/g, "'").replace(/&quot;|&ldquo;|&rdquo;/g, '"')
    .replace(/&nbsp;/g, ' ').replace(/&ndash;|&mdash;/g, '-').replace(/&#\d+;/g, '').replace(/\s+/g, ' ').trim()
const strip = (s) => decode(s.replace(/<[^>]+>/g, ' '))
const meta = (html, re) => { const m = html.match(re); return m ? decode(m[1]) : '' }

function analyse(url, html) {
  const host = new URL(url).hostname
  const body = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<noscript[\s\S]*?<\/noscript>/gi, ' ')
  const main = (body.match(/<article[\s\S]*?<\/article>/i) || body.match(/<main[\s\S]*?<\/main>/i) || [body])[0]
  const text = strip(main)
  const h2 = [...main.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) => strip(m[1])).filter(Boolean)
  const h3n = (main.match(/<h3[\s>]/gi) || []).length
  const links = [...main.matchAll(/<a\s[^>]*href=["']([^"'#]+)["']/gi)].map((m) => m[1])
  const ext = links.filter((l) => /^https?:/.test(l) && !l.includes(host))
  const ld = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]).join(' ')
  const schemaTypes = [...new Set([...ld.matchAll(/"@type"\s*:\s*"([^"]+)"/g)].map((m) => m[1]))]
  const published =
    meta(html, /article:published_time["'][^>]*content=["']([^"']+)/i) ||
    meta(ld, /"datePublished"\s*:\s*"([^"]+)"/) || ''
  const modified =
    meta(html, /article:modified_time["'][^>]*content=["']([^"']+)/i) ||
    meta(ld, /"dateModified"\s*:\s*"([^"]+)"/) || ''
  const extDomains = [...new Set(ext.map((l) => { try { return new URL(l).hostname.replace(/^www\./, '') } catch { return '' } }).filter(Boolean))]
  return {
    title: meta(html, /<title[^>]*>([\s\S]*?)<\/title>/i),
    metaDescription: meta(html, /<meta[^>]+name=["']description["'][^>]*content=["']([^"']*)/i),
    h1: strip((main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || ['', ''])[1]),
    h2: h2.slice(0, 15),
    h2Count: h2.length,
    h3Count: h3n,
    words: text ? text.split(' ').length : 0,
    published: published.slice(0, 10),
    modified: modified.slice(0, 10),
    author: meta(ld, /"author"\s*:\s*\{[^}]*"name"\s*:\s*"([^"]+)"/) || meta(html, /<meta[^>]+name=["']author["'][^>]*content=["']([^"']*)/i),
    schemaTypes,
    hasFaq: schemaTypes.includes('FAQPage') || /frequently asked|faqs?\b/i.test(h2.join(' ')),
    hasTable: /<table[\s>]/i.test(main),
    images: (main.match(/<img[\s>]/gi) || []).length,
    internalLinks: links.length - ext.length,
    externalLinks: ext.length,
    externalDomains: extDomains.slice(0, 12),
    citesGov: extDomains.some((d) => /gov\.ae|dubailand|dld|centralbank|u\.ae|rera/.test(d)),
  }
}

async function one(row) {
  try {
    const r = await fetch(row.url, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(25000), redirect: 'follow' })
    if (!r.ok) return { ...row, status: r.status }
    return { ...row, status: 200, ...analyse(row.url, await r.text()) }
  } catch (e) {
    return { ...row, status: 0, error: String(e.name || e) }
  }
}

async function main() {
  const todo = urls.filter((u) => !doneSet.has(u.url)).slice(0, Math.max(0, LIMIT - done.length))
  console.error(`Enriching ${todo.length} (already ${done.length})`)
  let i = 0
  const worker = async () => {
    while (i < todo.length) {
      const row = todo[i++]
      done.push(await one(row))
      if (done.length % 50 === 0) {
        writeFileSync(outFile, JSON.stringify(done))
        console.error(`${done.length} done`)
      }
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker))
  writeFileSync(outFile, JSON.stringify(done))
  console.error(`Finished: ${done.length} rows, ${done.filter((d) => d.status === 200).length} fetched OK`)
}
main()
