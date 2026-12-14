/**
 * Saves a fully prerendered build as deploy-snapshot/ so Hostinger can serve it.
 *
 *   npm run snapshot        (build with Chrome locally, then commit deploy-snapshot/ and push)
 *
 * Hostinger builds from GitHub but has no Chrome, so its own prerender step is
 * skipped. scripts/use-snapshot.mjs then ships this snapshot instead of the bare
 * SPA shell. Refresh it whenever content changes that Google should see.
 */
import { cpSync, existsSync, rmSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'

const dist = resolve('dist')
const out = resolve('deploy-snapshot')
if (!existsSync(resolve(dist, 'prerender-ok.txt'))) {
  console.error('dist/prerender-ok.txt missing: the prerender did not complete. Snapshot not saved.')
  process.exit(1)
}
rmSync(out, { recursive: true, force: true })
cpSync(dist, out, { recursive: true })
console.log(`Saved deploy-snapshot/ (${readdirSync(out).length} top-level entries). Commit and push it.`)
