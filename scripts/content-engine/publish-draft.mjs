/**
 * Content engine, publisher: put drafts that pass the quality gate on the live site.
 *
 *   node scripts/content-engine/publish-draft.mjs <slug> [<slug>...]   (oldest first)
 *     --files-only   edit the site files, then stop (no database, build, commit or push)
 *     --resume       files are already edited by --files-only: do the rest
 *
 * Order: gate -> preflight -> site files -> typecheck -> articles table -> snapshot -> commit -> push -> live check.
 * If anything fails before the push, the site files and the articles table are put back.
 * Only the paths in SITE_PATHS are committed, never the rest of the working tree.
 */
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { checkDraft } from './check-draft.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const ce = join(root, 'docs', 'content-engine')
const ARTICLES = join(root, 'src', 'data', 'articles.ts')
const DETAILS = join(root, 'src', 'data', 'articleDetails.ts')
const REGISTRY = join(ce, 'published.json')
const PILLAR = 'dubai-off-plan-buying-guide'
const SITE = 'https://capitaldreamdubai.com'
const REPO = 'https://github.com/capitaldreamdubai-realestate/Our-Website.git'
const ACCOUNT = 'capitaldreamdubai-realestate'
const SITE_PATHS = ['src/data/articles.ts', 'src/data/articleDetails.ts', 'public/images/articles', 'public/sitemap.xml', 'deploy-snapshot']
const DOC_PATHS = ['docs/content-engine/published.json', 'docs/content-engine/published']

const flags = process.argv.slice(2).filter((x) => x.startsWith('--'))
const slugs = process.argv.slice(2).filter((x) => !x.startsWith('--'))
const filesOnly = flags.includes('--files-only')
const resume = flags.includes('--resume')
if (!slugs.length || flags.some((f) => !['--files-only', '--resume'].includes(f))) {
  console.error('usage: node scripts/content-engine/publish-draft.mjs <slug> [<slug>...] [--files-only | --resume]')
  process.exit(2)
}

const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { cwd: root, encoding: 'utf8', maxBuffer: 1 << 28, ...opts })
const git = (...args) => run('git', args).trim()
const step = (m) => console.log(`\n== ${m}`)
const draftFile = (s) => join(ce, 'drafts', `${s}.json`)
const drafts = slugs.map((s) => {
  if (!/^[a-z0-9-]+$/.test(s) || !existsSync(draftFile(s))) { console.error(`No draft called ${s}`); process.exit(2) }
  return JSON.parse(readFileSync(draftFile(s), 'utf8'))
})

/** Run SQL as the Capital Dreams Supabase account and return the rows. */
function sql(text) {
  const dir = mkdtempSync(join(tmpdir(), 'cd-articles-'))
  try {
    const f = join(dir, 'q.sql')
    writeFileSync(f, text)
    const out = run('sh', ['scripts/supabase-cd.sh', 'db', 'query', '--linked', '-f', f], { stdio: ['ignore', 'pipe', 'inherit'] })
    const at = out.indexOf('{')
    return at < 0 ? [] : JSON.parse(out.slice(at)).rows || []
  } finally { rmSync(dir, { recursive: true, force: true }) }
}
const syncTable = () => sql(run('npx', ['tsx', '--tsconfig', 'tsconfig.seed.json', 'scripts/articles-to-sql.ts']))

/** Object -> TypeScript literal, indented to sit inside the data files. */
const literal = (v, pad) => JSON.stringify(v, null, 2).replace(/^(\s*)"([A-Za-z_]\w*)":/gm, '$1$2:').replace(/\n/g, `\n${pad}`)
function insertBefore(text, at, add) { return text.slice(0, at) + add + text.slice(at) }

function addArticle(d) {
  const now = new Date()
  const fmt = (month) => now.toLocaleDateString('en-GB', { day: 'numeric', month, year: 'numeric' })
  const dateLabel = `${now.getDate()} ${now.toLocaleDateString('en-US', { month: 'short' })} ${now.getFullYear()}`
  const { id, slug, title, author, image, alt, excerpt } = d.article
  const { toc, sections } = d.detail

  let a = readFileSync(ARTICLES, 'utf8')
  const open = 'export const articles: Article[] = [\n'
  if (!a.includes(open)) throw new Error('articles.ts: start of the articles array not found')
  // slug keeps single quotes: other tools look for  slug: '<slug>'
  const entry = literal({ id, slug, title, dateLabel, author, image, alt, excerpt }, '  ').replace(`slug: "${slug}"`, `slug: '${slug}'`)
  a = a.replace(open, () => `${open}  ${entry},\n`)
  writeFileSync(ARTICLES, a)

  let t = readFileSync(DETAILS, 'utf8')
  const end = t.indexOf('\n}\n\nexport function getArticleDetailModel')
  if (end < 0) throw new Error('articleDetails.ts: end of detailsBySlug not found')
  t = insertBefore(t, end + 1, `  '${slug}': ${literal({ dateLong: fmt('long'), lastUpdated: fmt('long'), toc, sections }, '  ')},\n`)

  // The pillar guide links down to every spoke through its "More off-plan guides" section.
  const start = t.indexOf(`  '${PILLAR}': {`)
  const stop = t.indexOf('\n  },\n', start)
  if (start < 0 || stop < 0) throw new Error('articleDetails.ts: pillar guide not found')
  let block = t.slice(start, stop)
  const li = `<li><a href="/articles/${slug}">${title.replace(/&/g, '&amp;').replace(/'/g, '’')}</a></li>`
  if (!block.includes("id: 'more-guides',\n")) {
    const tocEnd = block.indexOf('\n    ],\n    sections: [')
    if (tocEnd < 0 || !block.endsWith('\n    ],')) throw new Error('articleDetails.ts: pillar guide has an unexpected shape')
    block = `${block.slice(0, -'\n    ],'.length)}\n      {\n        id: 'more-guides',\n        heading: 'More off-plan guides',\n        paragraphs: [\n          '<ul></ul>',\n        ],\n      },\n    ],`
    block = insertBefore(block, tocEnd, `\n      { id: 'more-guides', label: 'More off-plan guides' },`)
  }
  const list = block.indexOf('</ul>', block.indexOf("id: 'more-guides',\n"))
  block = insertBefore(block, list, li).replace(/lastUpdated: '[^']*'/, `lastUpdated: '${fmt('long')}'`)
  writeFileSync(DETAILS, t.slice(0, start) + block + t.slice(stop))

  for (const im of d.images) {
    const out = join(root, 'public', im.publishAs)
    copyFileSync(join(ce, im.file), out)
    const width = Number((run('sips', ['-g', 'pixelWidth', out]).match(/pixelWidth: (\d+)/) || [])[1])
    if (width > 1600) run('sips', ['--resampleWidth', '1344', '-s', 'formatOptions', '78', out])
  }
}

function undoFiles() {
  git('checkout', 'HEAD', '--', 'src/data/articles.ts', 'src/data/articleDetails.ts', 'public/sitemap.xml', 'deploy-snapshot')
  git('clean', '-fdq', '--', 'deploy-snapshot')
  for (const d of drafts) for (const im of d.images) rmSync(join(root, 'public', im.publishAs), { force: true })
}

let tableSynced = false
try {
  if (!resume) {
    step('Quality gate')
    const results = await Promise.all(slugs.map((s) => checkDraft(s)))
    results.forEach((r, i) => {
      console.log(`${r.ok ? 'PASS' : 'FAIL'} ${slugs[i]}`)
      for (const m of r.fails) console.log(`  x ${m}`)
      for (const m of r.warns) console.log(`  ! ${m}`)
    })
    if (results.some((r) => !r.ok)) { console.error('\nNothing published. Failed drafts stay in docs/content-engine/drafts/.'); process.exit(1) }
  }

  step('Preflight')
  if (git('branch', '--show-current') !== 'main') { console.error('Not on main. Nothing changed.'); process.exit(1) }
  if (git('diff', '--cached', '--name-only')) { console.error('Something is already staged. Nothing changed.'); process.exit(1) }
  git('fetch', '-q', 'origin', 'main')
  if (git('rev-list', '--count', 'HEAD..origin/main') !== '0') { console.error('GitHub has newer commits. Pull first. Nothing changed.'); process.exit(1) }
  if (git('rev-list', '--count', 'origin/main..HEAD') !== '0') { console.error('There are unpushed commits. Push or review them first. Nothing changed.'); process.exit(1) }
  if (!resume) {
    const dirty = git('status', '--porcelain', '--', 'src', 'public', 'scripts/articles-to-sql.ts', 'index.html', 'package.json', 'deploy-snapshot')
    if (dirty) { console.error(`Unfinished website edits would go live too. Nothing changed:\n${dirty}`); process.exit(1) }
    for (const d of drafts) for (const im of d.images) if (existsSync(join(root, 'public', im.publishAs))) { console.error(`${im.publishAs} already exists. Nothing changed.`); process.exit(1) }
  }
  // The sync overwrites the table from articles.ts. If a row was edited in the admin since the last sync, stop.
  const stamps = sql("select slug, updated_at::text as at from public.articles where slug = any(string_to_array('" +
    [...readFileSync(ARTICLES, 'utf8').matchAll(/slug: '([a-z0-9-]+)'/g)].map((m) => m[1]).join(',') + "', ','))")
  if (new Set(stamps.map((r) => r.at)).size > 1) { console.error('An article was edited in the admin since the last sync. Copy that edit into src/data first. Nothing changed.'); process.exit(1) }
  console.log('OK')

  if (!resume) {
    step('Site files')
    for (const d of drafts) { addArticle(d); console.log(`added ${d.article.slug}`) }
  }
  step('Typecheck')
  run('npx', ['tsc', '-b'], { stdio: 'inherit' })
  if (filesOnly) { console.log('\nFiles edited. Review with git diff, then rerun with --resume.'); process.exit(0) }

  step('Articles table')
  tableSynced = true
  syncTable()

  step('Snapshot (about 5 minutes)')
  // caffeinate: a sleeping Mac makes every page time out
  run('caffeinate', ['-is', 'npm', 'run', 'snapshot'], { stdio: ['ignore', 'ignore', 'inherit'] })
  for (const d of drafts) {
    const page = join(root, 'deploy-snapshot', 'articles', d.article.slug, 'index.html')
    if (!existsSync(page) || !readFileSync(page, 'utf8').includes(`id="${d.detail.sections[1].id}"`)) throw new Error(`snapshot has no full page for ${d.article.slug}`)
  }

  step('Commit')
  const registry = existsSync(REGISTRY) ? JSON.parse(readFileSync(REGISTRY, 'utf8')) : []
  for (const d of drafts) registry.push({ slug: d.article.slug, targetQuery: d.targetQuery, cluster: d.cluster, publishedOn: new Date().toISOString().slice(0, 10) })
  writeFileSync(REGISTRY, `${JSON.stringify(registry, null, 1)}\n`)
  mkdirSync(join(ce, 'published'), { recursive: true })
  for (const s of slugs) copyFileSync(draftFile(s), join(ce, 'published', `${s}.json`))
  git('add', '--', ...SITE_PATHS, ...DOC_PATHS)
  git('-c', 'user.name=IAN', '-c', 'user.email=ian@IANs-MacBook-Pro.local', 'commit', '-q', '-m', 'Update Committed', '-m', 'Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>')
} catch (e) {
  console.error(`\nFAILED: ${e.message}\nPutting the site files${tableSynced ? ' and articles table' : ''} back.`)
  git('reset', '-q')
  undoFiles()
  if (tableSynced) {
    sql(`delete from public.articles where slug in (${slugs.map((s) => `'${s}'`).join(', ')});`)
    syncTable()
  }
  for (const s of slugs) rmSync(join(ce, 'published', `${s}.json`), { force: true })
  if (existsSync(REGISTRY)) writeFileSync(REGISTRY, `${JSON.stringify(JSON.parse(readFileSync(REGISTRY, 'utf8')).filter((r) => !slugs.includes(r.slug)), null, 1)}\n`)
  process.exit(1)
}

step('Push')
try {
  // The token goes through the environment so it never shows in a command line or an error message.
  const token = run('gh', ['auth', 'token', '--user', ACCOUNT]).trim()
  run('git', ['-c', 'credential.helper=', '-c', 'credential.helper=!f() { echo username=x-access-token; echo "password=$CD_PUSH_TOKEN"; }; f', 'push', '-q', REPO, 'main'],
    { stdio: 'inherit', env: { ...process.env, CD_PUSH_TOKEN: token, GIT_TERMINAL_PROMPT: '0' } })
} catch (e) {
  console.error(`Push failed: ${e.message}\nThe commit is saved locally. Push main by hand; do not rerun this script for these drafts.`)
  process.exit(1)
}
git('fetch', '-q', 'origin', 'main')
for (const s of slugs) renameSync(draftFile(s), join(ce, 'published', `${s}.json`))
console.log(`pushed ${git('rev-parse', '--short', 'HEAD')}`)

step('Live check (up to 9 minutes)')
const waiting = new Set(slugs)
for (let i = 0; i < 27 && waiting.size; i++) {
  await Promise.all([...waiting].map(async (s) => {
    try {
      const html = await (await fetch(`${SITE}/articles/${s}?v=${Date.now()}`, { signal: AbortSignal.timeout(15000) })).text()
      if (html.includes(`${SITE}/articles/${s}"`) && html.includes('The short answer')) { waiting.delete(s); console.log(`LIVE ${SITE}/articles/${s}`) }
    } catch { /* deploy in progress */ }
  }))
  if (waiting.size) await new Promise((r) => setTimeout(r, 20000))
}
for (const s of waiting) console.log(`NOT LIVE YET ${SITE}/articles/${s} (pushed; check Hostinger)`)
process.exit(waiting.size ? 3 : 0)
