/**
 * Content engine, watchlist: find what competitors published since the last run.
 *
 *   node scripts/content-engine/watch.mjs
 *
 * Re-harvests sources.json, compares with data/seen.json, and writes
 * docs/content-engine/queue/new-YYYY-MM-DD.md listing new on-topic URLs,
 * highest relevance first. The first run only records a baseline.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync, copyFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const ce = join(here, '..', '..', 'docs', 'content-engine')
const dataDir = join(ce, 'data')
const queueDir = join(ce, 'queue')
mkdirSync(queueDir, { recursive: true })

const seenFile = join(dataDir, 'seen.json')
const urlsFile = join(dataDir, 'urls.json')
const firstRun = !existsSync(seenFile)
const seen = new Set(firstRun ? (existsSync(urlsFile) ? JSON.parse(readFileSync(urlsFile, 'utf8')).map((u) => u.url) : []) : JSON.parse(readFileSync(seenFile, 'utf8')))

if (existsSync(urlsFile)) copyFileSync(urlsFile, join(dataDir, 'urls.prev.json'))
execFileSync(process.execPath, [join(here, 'harvest.mjs')], { stdio: ['ignore', 'ignore', 'inherit'] })
const now = JSON.parse(readFileSync(urlsFile, 'utf8'))

const fresh = now.filter((u) => !seen.has(u.url))
const today = new Date().toISOString().slice(0, 10)
for (const u of now) seen.add(u.url)
writeFileSync(seenFile, JSON.stringify([...seen]))

if (firstRun && fresh.length === 0) {
  console.log(`Baseline recorded: ${seen.size} URLs.`)
  process.exit(0)
}

const lines = [
  `# New competitor articles: ${today}`,
  '',
  `${fresh.length} new on-topic URLs since the last run. Highest relevance first. Brief only the ones that fit a Capital Dreams cluster and that we can answer better with sourced facts or our own inventory.`,
  '',
  '| Rel. | Source | lastmod | URL | Keywords |',
  '| --- | --- | --- | --- | --- |',
  ...fresh.slice(0, 200).map((u) => `| ${u.relevance} | ${u.source} | ${u.lastmod ?? ''} | ${u.url} | ${u.keywords.replace(/\|/g, ', ')} |`),
  '',
]
writeFileSync(join(queueDir, `new-${today}.md`), lines.join('\n'))
console.log(`${fresh.length} new URLs → queue/new-${today}.md`)
