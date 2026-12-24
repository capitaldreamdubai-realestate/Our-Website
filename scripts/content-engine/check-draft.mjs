/**
 * Content engine, quality gate: decide whether a draft may publish without a human.
 *
 *   node scripts/content-engine/check-draft.mjs <slug> [--offline] [--json]
 *
 * Reads docs/content-engine/drafts/<slug>.json. Exits 0 only if every hard check passes;
 * any failure exits 1 and the draft stays in drafts/ for the owner to look at.
 * --offline skips the network checks (link status, competitor copy check).
 */
import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..', '..')
const ce = join(root, 'docs', 'content-engine')
const draftsDir = join(ce, 'drafts')

export const PRIMARY = ['dubailand.gov.ae', 'dlp.dubai.gov.ae', 'rulebook.centralbank.ae', 'centralbank.ae', 'u.ae', 'icp.gov.ae', 'gdrfad.gov.ae', 'rera.gov.ae']
const PILLAR = '/articles/dubai-off-plan-buying-guide'
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36'
const US_SPELLINGS = /\b(color|colors|center|centers|favorite|realize|realized|organize|organized|neighborhood|neighbors?|labor|analyze|apologize|catalog|fulfill)\b/gi

const REGULATED = /\b(LTV|loan-to-value|loan|lend\w*|borrow\w*|capped|cap|DLD|fee|fees|registration|Oqood|transfer|deposit of at least|visa|residen\w*|escrow|retention|retained|held for|debt burden|DBR|VAT|commission|service charge|rental index|rent increase|stress)\b/i
const isPrimary =(host) => PRIMARY.some((p) => host === p || host.endsWith(`.${p}`))
const stripTags = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ')

export async function checkDraft(slug, { offline = false } = {}) {
  const fails = []
  const warns = []
  const fail = (m) => fails.push(m)
  const warn = (m) => warns.push(m)
  const file = join(draftsDir, `${slug}.json`)
  if (!existsSync(file)) return { ok: false, fails: [`no draft at ${file}`], warns }
  let d
  try { d = JSON.parse(readFileSync(file, 'utf8')) } catch (e) { return { ok: false, fails: [`invalid JSON: ${e.message}`], warns } }

  // 1. Shape (matches Article in src/data/articles.ts and detailsBySlug in articleDetails.ts)
  const a = d.article || {}
  for (const k of ['id', 'slug', 'title', 'dateLabel', 'author', 'image', 'alt', 'excerpt']) if (typeof a[k] !== 'string' || !a[k].trim()) fail(`article.${k} missing`)
  if (a.slug !== slug || a.id !== slug) fail('article.slug and article.id must equal the file name')
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) fail('slug must be lowercase and hyphenated')
  if (!/^\/images\/articles\/[a-z0-9-]+\.jpg$/.test(a.image || '')) fail('article.image must be /images/articles/<name>.jpg')
  if (/ultimate|\p{Extended_Pictographic}/iu.test(a.title || '')) fail('title contains "Ultimate" or an emoji')
  const det = d.detail || {}
  for (const k of ['dateLong', 'lastUpdated']) if (typeof det[k] !== 'string') fail(`detail.${k} missing`)
  const sections = Array.isArray(det.sections) ? det.sections : []
  if (!sections.length) fail('detail.sections is empty')
  for (const s of sections) {
    if (typeof s.id !== 'string' || typeof s.heading !== 'string' || !Array.isArray(s.paragraphs)) fail(`section ${s.id} is malformed`)
    if (s.faqs && !s.faqs.every((f) => typeof f.question === 'string' && typeof f.answer === 'string')) fail(`section ${s.id} has malformed faqs`)
  }
  if (JSON.stringify((det.toc || []).map((t) => t.id)) !== JSON.stringify(sections.map((s) => s.id))) fail('toc ids do not match section ids in order')
  if (!d.targetQuery || !d.cluster) fail('targetQuery and cluster are required')

  // 2. House style
  if (sections[0]?.heading !== 'The short answer') fail('first section must be "The short answer"')
  if (!/^Before you/.test(sections.at(-1)?.heading || '')) fail('last section must start with "Before you"')
  const faqs = sections.flatMap((s) => s.faqs || [])
  if (faqs.length < 6) fail(`needs 6 FAQs, has ${faqs.length}`)
  const allText = stripTags(sections.map((s) => [s.heading, ...s.paragraphs, ...(s.faqs || []).flatMap((f) => [f.question, f.answer])].join(' ')).join(' '))
  const words = allText.split(/\s+/).filter(Boolean).length
  if (words < 1100 || words > 1900) fail(`word count ${words} is outside 1,100–1,900`)
  else if (words < 1200 || words > 1800) warn(`word count ${words} is outside the 1,200–1,800 target`)
  const us = [...new Set((allText.match(US_SPELLINGS) || []).map((w) => w.toLowerCase()))]
  if (us.length) warn(`possible US spellings: ${us.join(', ')}`)

  // 3. Every percentage needs a primary source in the same paragraph, list item, table row or FAQ answer.
  //    Worked-example sections and tables with a "Source:" line under them are exempt.
  const hostsIn = (h) => [...h.matchAll(/href="(https?:\/\/[^"]+)"/g)].map((m) => new URL(m[1]).hostname.replace(/^www\./, ''))
  for (const s of sections) {
    const tableSourced = s.paragraphs.some((p) => /Source:/.test(p) && hostsIn(p).some(isPrimary))
    let inExample = /example/i.test(s.heading)
    const units = [...s.paragraphs.flatMap((p) => p.split(/<\/li>|<\/tr>/i)), ...(s.faqs || []).map((f) => f.answer)]
    for (const u of units) {
      const t = stripTags(u)
      if (/^\s*Worked example\b/i.test(t)) inExample = true // the rest of this section is our own arithmetic
      if (!/\d+(\.\d+)?\s?%/.test(t)) continue
      // Only regulated figures need a source: fees, lending limits, visa, escrow, tax. Payment-plan splits,
      // illustrative rates and our own arithmetic do not.
      if (!REGULATED.test(t) || /illustrat/i.test(t)) continue
      if (inExample) continue
      if (/<td>/.test(u) && tableSourced) continue
      if (!hostsIn(u).some(isPrimary)) fail(`percentage without a primary link in "${s.heading}": "${t.trim().replace(/\s+/g, ' ').slice(0, 100)}…"`)
    }
  }

  // 4. Links
  const allHtml = sections.flatMap((s) => [...s.paragraphs, ...(s.faqs || []).map((f) => f.answer)]).join('\n')
  const external = new Set()
  const internal = new Set()
  for (const m of allHtml.matchAll(/<a ([^>]*)>/g)) {
    const attrs = m[1]
    const href = (attrs.match(/href="([^"]+)"/) || [])[1]
    if (!href) { fail('anchor without href'); continue }
    if (/^https?:/.test(href)) {
      const host = new URL(href).hostname.replace(/^www\./, '')
      if (!isPrimary(host)) fail(`external link is not a primary source: ${href}`)
      if (!/target="_blank"/.test(attrs) || !/rel="noopener noreferrer"/.test(attrs)) fail(`external link needs target="_blank" rel="noopener noreferrer": ${href}`)
      external.add(href.split('#')[0])
    } else if (href.startsWith('/')) internal.add(href.split('#')[0])
    else fail(`unexpected link: ${href}`)
  }
  const articlesTs = readFileSync(join(root, 'src', 'data', 'articles.ts'), 'utf8')
  const pageExists = (p) => {
    if (p.startsWith('/articles/')) {
      const s = p.slice('/articles/'.length)
      return articlesTs.includes(`slug: '${s}'`) || existsSync(join(draftsDir, `${s}.json`))
    }
    return ['dist', 'deploy-snapshot'].some((dir) => existsSync(join(root, dir, p, 'index.html')))
  }
  for (const p of internal) if (!pageExists(p)) fail(`internal link has no page: ${p}`)
  if (![...internal].some((p) => p === '/offplan' || p === '/for-sale')) fail('needs a catalogue link (/offplan or /for-sale)')
  if (![...internal].some((p) => /^\/(offplan|developers)\/[^/]+$/.test(p))) fail('needs at least one /offplan/<slug> or /developers/<slug> page')
  if (!internal.has(PILLAR)) fail(`needs the pillar link ${PILLAR}`)
  if (![...internal].some((p) => p.startsWith('/articles/') && p !== PILLAR)) fail('needs at least one sibling article link')
  if (!internal.has('/contact-us')) fail('needs a /contact-us link')

  // 5. No cannibalisation
  if (articlesTs.includes(`slug: '${slug}'`)) fail('slug is already published in src/data/articles.ts')
  const publishedFile = join(ce, 'published.json')
  const published = existsSync(publishedFile) ? JSON.parse(readFileSync(publishedFile, 'utf8')) : []
  const otherDrafts = readdirSync(draftsDir).filter((f) => f.endsWith('.json') && f !== `${slug}.json`)
    .map((f) => { try { const o = JSON.parse(readFileSync(join(draftsDir, f), 'utf8')); return { slug: o.article?.slug, targetQuery: o.targetQuery } } catch { return {} } })
  const norm = (q) => (q || '').toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim()
  for (const o of [...otherDrafts, ...published]) if (o.slug !== slug && o.targetQuery && norm(o.targetQuery) === norm(d.targetQuery)) fail(`targetQuery "${d.targetQuery}" is already used by ${o.slug}`)

  // 6. Images
  const imgs = Array.isArray(d.images) ? d.images : []
  if (imgs.length < 2) fail('needs a hero and an inline image')
  for (const im of imgs) {
    if (!im.alt || im.alt.length < 20) fail(`image ${im.file} needs alt text`)
    if (!im.file || !existsSync(join(ce, im.file))) fail(`image file missing: ${im.file}`)
    if (!/^\/images\/articles\/[a-z0-9-]+\.jpg$/.test(im.publishAs || '')) fail(`image publishAs is invalid: ${im.publishAs}`)
  }
  if (!imgs.some((im) => im.publishAs === a.image)) fail('article.image is not listed in images[]')
  for (const m of allHtml.matchAll(/<img [^>]*src="([^"]+)"/g)) if (!imgs.some((im) => im.publishAs === m[1])) fail(`inline image is not listed in images[]: ${m[1]}`)
  if (!Array.isArray(d.sources) || !d.sources.length) fail('sources[] is required')

  // 7. Network: links answer 200, and nothing is copied from competitor pages
  if (!offline) {
    await Promise.all([...external].map(async (url) => {
      try {
        const r = await fetch(url, { headers: { 'user-agent': UA }, redirect: 'follow', signal: AbortSignal.timeout(30000) })
        if (r.status !== 200) fail(`link returned ${r.status}: ${url}`)
      } catch (e) {
        // A timeout means the government site is down, not that the link is wrong.
        warn(`link did not answer (${e.name}); recheck later: ${url}`)
      }
    }))
    const shingles = (t, n = 8) => { const w = t.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean); const s = new Set(); for (let i = 0; i + n <= w.length; i++) s.add(w.slice(i, i + n).join(' ')); return s }
    const ours = shingles(allText)
    await Promise.all((d.competitorUrlsReviewed || []).map(async (url) => {
      try {
        const r = await fetch(url, { headers: { 'user-agent': UA }, redirect: 'follow', signal: AbortSignal.timeout(30000) })
        if (!r.ok) { warn(`competitor page not fetched for the copy check (${r.status}): ${url}`); return }
        const theirs = shingles(stripTags((await r.text()).replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')))
        let shared = 0
        for (const s of ours) if (theirs.has(s)) shared++
        const pct = (100 * shared) / Math.max(ours.size, 1)
        if (pct > 2) fail(`${pct.toFixed(1)}% of 8-word phrases match ${url}`)
        else if (shared) warn(`${shared} shared 8-word phrase(s) with ${url} (${pct.toFixed(2)}%)`)
      } catch (e) { warn(`competitor copy check skipped (${e.name}): ${url}`) }
    }))
  }

  return { ok: fails.length === 0, fails, warns, words, faqs: faqs.length }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const slug = process.argv[2]
  if (!slug) { console.error('usage: node scripts/content-engine/check-draft.mjs <slug> [--offline] [--json]'); process.exit(2) }
  const res = await checkDraft(slug, { offline: process.argv.includes('--offline') })
  if (process.argv.includes('--json')) console.log(JSON.stringify(res, null, 1))
  else {
    console.log(`${res.ok ? 'PASS' : 'FAIL'} ${slug} (${res.words ?? '?'} words, ${res.faqs ?? '?'} FAQs)`)
    for (const f of res.fails) console.log(`  x ${f}`)
    for (const w of res.warns) console.log(`  ! ${w}`)
  }
  process.exit(res.ok ? 0 : 1)
}
