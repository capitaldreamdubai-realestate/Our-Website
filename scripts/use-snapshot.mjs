/**
 * Last build step. If this machine could not prerender (Hostinger has no Chrome),
 * replace dist/ with the committed deploy-snapshot/ so every indexable URL is
 * served as real HTML. A local build that did prerender is left untouched.
 */
import { cpSync, existsSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'

const dist = resolve('dist')
const snap = resolve('deploy-snapshot')
if (existsSync(resolve(dist, 'prerender-ok.txt'))) {
  console.log('Prerender ran in this build; deploy-snapshot not used.')
} else if (existsSync(resolve(snap, 'prerender-ok.txt'))) {
  rmSync(dist, { recursive: true, force: true })
  cpSync(snap, dist, { recursive: true })
  console.log('No browser for prerender: shipped the committed deploy-snapshot/ as dist/.')
} else {
  console.warn('No prerender and no deploy-snapshot/: shipping the SPA shell only.')
}
