/**
 * Content engine, FAQ bank: collect the questions investors actually ask.
 *
 *   node scripts/content-engine/faq-candidates.mjs
 *
 * Pulls question-shaped H2s from enriched competitor pages (questions only,
 * never their answers), normalises and dedupes them, tags each with a cluster,
 * and merges into docs/content-engine/faq-bank.json without touching rows that
 * already have an answer. Answers are written later, in our words, with a
 * source URL for any figure (see PLAN.md).
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const ce = join(here, '..', '..', 'docs', 'content-engine')
const enriched = JSON.parse(readFileSync(join(ce, 'data', 'enriched.json'), 'utf8'))
const bankFile = join(ce, 'faq-bank.json')
const bank = existsSync(bankFile) ? JSON.parse(readFileSync(bankFile, 'utf8')) : []

const BRAND = /property finder|bayut|fäm|fam properties|allsopp|axcapital|ax capital|binayah|springfield|engel|haus & haus|dubizzle|our team|we /i
const QSTART = /^(what|how|is|are|can|do|does|should|which|why|when|where|who|will|was)\b/i
const CLUSTERS = [
  ['payment-plans', /payment plan|post-handover|instal|down payment/i],
  ['offplan-risk-law', /escrow|rera|oqood|delay|cancel|law|refund|protect/i],
  ['handover', /handover|snag/i],
  ['resale-flip', /resell|resale|flip|assign|before completion/i],
  ['golden-visa', /visa|residen/i],
  ['mortgage', /mortgage|loan|bank|financ/i],
  ['fees-costs', /dld|fee|cost|charge|tax|vat|commission/i],
  ['roi-yield', /roi|yield|return|rental income/i],
  ['offplan-guide', /off.?plan/i],
  ['market', /market|price|forecast|crash|bubble|supply|trend/i],
  ['areas', /area|community|neighbourhood|neighborhood|live in|jvc|marina|downtown|palm|hills|creek|bay|south/i],
  ['buying-guide', /buy|foreign|expat|invest/i],
]
const norm = (q) => q.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\b(the|a|an|in|of|for|to)\b/g, '').replace(/\s+/g, ' ').trim()

const seen = new Set(bank.map((r) => norm(r.question)))
let added = 0
for (const page of enriched) {
  for (let raw of page.h2 || []) {
    raw = raw.replace(/^\d+[.)]\s*/, '').trim()
    if (!QSTART.test(raw) || raw.length < 18 || raw.length > 140 || BRAND.test(raw)) continue
    const question = /\?$/.test(raw) ? raw : `${raw}?`
    const key = norm(question)
    if (seen.has(key)) {
      const row = bank.find((r) => norm(r.question) === key)
      if (row && !row.askedBy.includes(page.source)) row.askedBy.push(page.source)
      continue
    }
    seen.add(key)
    const cluster = (CLUSTERS.find(([, re]) => re.test(question)) || ['other'])[0]
    bank.push({ question, cluster, askedBy: [page.source], firstSeen: page.modified || page.published || page.lastmod || '', answer: '', sourceUrl: '', status: 'candidate', placeOn: '' })
    added++
  }
}
bank.sort((a, b) => b.askedBy.length - a.askedBy.length)
writeFileSync(bankFile, JSON.stringify(bank, null, 1))
const by = {}
for (const r of bank) by[r.cluster] = (by[r.cluster] || 0) + 1
console.log(`faq-bank.json: ${bank.length} questions (${added} new), answered: ${bank.filter((r) => r.answer).length}`)
console.log(by)
