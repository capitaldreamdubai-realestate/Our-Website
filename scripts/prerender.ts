/**
 * After `vite build`, snapshots each sitemap URL into dist/<route>/index.html
 * so Hostinger can serve HTML without waiting for JavaScript.
 *
 * Uses installed Google Chrome when Playwright's Chromium download is absent.
 * Hostinger has no Chrome, so a missing browser skips snapshots and leaves the
 * Vite shell in dist. That shell still includes Google Tag Manager.
 * Set SKIP_PRERENDER=1 to build the SPA shell without snapshots.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { chromium, type Browser } from 'playwright'
import { preview } from 'vite'

const DIST = resolve(process.cwd(), 'dist')
const PORT = 4173
const ORIGIN = `http://127.0.0.1:${PORT}`

function pathsFromSitemap(xml: string): string[] {
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) =>
    match[1].replace(/&amp;/g, '&'),
  )
  const paths = locs.map((loc) => new URL(loc).pathname)
  const rest = paths.filter((path) => path !== '/')
  return paths.includes('/') ? [...rest, '/'] : rest
}

function outputFile(routePath: string): string {
  if (routePath === '/') return resolve(DIST, 'index.html')
  return resolve(DIST, routePath.replace(/^\//, ''), 'index.html')
}

const SHELL_TITLE = 'Capital Dreams Dubai Real Estate | UAE'
const SHELL_DESCRIPTION =
  'Capital Dreams Dubai real estate in the UAE. Homes, investments, and advisory services for buyers, sellers, and investors.'
const SHELL_CANONICAL = 'https://capitaldreamdubai.com/'
const SHELL_IMAGE = 'https://capitaldreamdubai.com/LOGO%20NO%20ICON.png'

function dropShellDuplicates(source: string): string {
  let html = source
  const drop = (pattern: RegExp, isShell: (tag: string) => boolean) => {
    const matches = [...html.matchAll(pattern)]
    if (matches.length < 2) return
    const shell = matches.filter((match) => isShell(match[0]))
    const specific = matches.filter((match) => !isShell(match[0]))
    const remove = specific.length > 0 ? shell : shell.slice(1)
    for (const match of remove) html = html.replace(match[0], '')
  }

  drop(/<title>[\s\S]*?<\/title>/g, (tag) => tag === `<title>${SHELL_TITLE}</title>`)
  drop(
    /<meta name="description" content="[^"]*">/g,
    (tag) => tag === `<meta name="description" content="${SHELL_DESCRIPTION}">`,
  )
  drop(
    /<link rel="canonical" href="[^"]*">/g,
    (tag) => tag === `<link rel="canonical" href="${SHELL_CANONICAL}">`,
  )
  drop(
    /<meta property="og:title" content="[^"]*">/g,
    (tag) => tag.includes(`content="${SHELL_TITLE}"`),
  )
  drop(
    /<meta name="twitter:title" content="[^"]*">/g,
    (tag) => tag.includes(`content="${SHELL_TITLE}"`),
  )
  drop(
    /<meta property="og:description" content="[^"]*">/g,
    (tag) => tag.includes(`content="${SHELL_DESCRIPTION}"`),
  )
  drop(
    /<meta name="twitter:description" content="[^"]*">/g,
    (tag) => tag.includes(`content="${SHELL_DESCRIPTION}"`),
  )
  drop(
    /<meta property="og:url" content="[^"]*">/g,
    (tag) => tag.includes(`content="${SHELL_CANONICAL}"`),
  )
  drop(
    /<meta property="og:image" content="[^"]*">/g,
    (tag) => tag.includes(`content="${SHELL_IMAGE}"`),
  )
  drop(
    /<meta name="twitter:image" content="[^"]*">/g,
    (tag) => tag.includes(`content="${SHELL_IMAGE}"`),
  )
  drop(/<meta property="og:type" content="[^"]*">/g, (tag) => tag.includes('content="website"'))
  drop(
    /<meta name="twitter:card" content="[^"]*">/g,
    (tag) => tag.includes('content="summary_large_image"'),
  )
  drop(
    /<meta property="og:site_name" content="[^"]*">/g,
    (tag) => tag.includes('content="Capital Dreams Dubai"'),
  )
  return html
}

/**
 * Keep the untouched Vite shell as dist/spa.html before '/' is snapshotted over
 * dist/index.html. .htaccess serves it for paths with no snapshot (new listings,
 * unknown URLs), so those never inherit the home page's title, canonical and H1.
 * The shell's home canonical and og:url are removed: the app sets the right ones.
 */
async function writeSpaFallback() {
  const shell = await readFile(resolve(DIST, 'index.html'), 'utf8')
  if (shell.includes('data-prerender-ready')) return // already a snapshot
  const html = shell
    .replace(/\s*<link rel="canonical" href="[^"]*"\s*\/?>/g, '')
    .replace(/\s*<meta property="og:url" content="[^"]*"\s*\/?>/g, '')
  await writeFile(resolve(DIST, 'spa.html'), html)
}

async function launchBrowser(): Promise<Browser | null> {
  try {
    return await chromium.launch({ channel: 'chrome', headless: true })
  } catch (chromeError) {
    try {
      return await chromium.launch({ headless: true })
    } catch (bundledError) {
      const chromeMessage = chromeError instanceof Error ? chromeError.message : String(chromeError)
      const bundledMessage = bundledError instanceof Error ? bundledError.message : String(bundledError)
      console.warn('Prerender skipped: no Chrome or Playwright browser is installed.')
      console.warn(chromeMessage)
      console.warn(bundledMessage)
      return null
    }
  }
}

async function snapshot(browser: Browser, routePath: string): Promise<'written' | 'skipped'> {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
  try {
    await page.route('**/*googletagmanager.com/**', (route) => route.abort())
    await page.route('**/*google-analytics.com/**', (route) => route.abort())
    await page.route('**/*doubleclick.net/**', (route) => route.abort())
    await page.route('**/*youtube.com/**', (route) => route.abort())
    await page.route('**/*youtu.be/**', (route) => route.abort())
    const url = routePath === '/' ? `${ORIGIN}/` : `${ORIGIN}${routePath}`
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45_000 })
    await page.waitForSelector('main[data-prerender-ready="true"] h1', {
      timeout: 25_000,
      state: 'attached',
    })
    const landed = new URL(page.url()).pathname.replace(/\/$/, '') || '/'
    const expected = routePath.replace(/\/$/, '') || '/'
    if (landed !== expected) {
      console.warn(`Skipped ${routePath} (browser landed on ${landed})`)
      return 'skipped'
    }
    let html = await page.content()
    html = dropShellDuplicates(html)
    // The GTM snippet injects its loader at the top of <head> while rendering. Keep only the
    // inline snippet, so GTM always loads after the consent defaults in index.html.
    html = html.replace(/<script async="" src="https:\/\/www\.googletagmanager\.com\/gtm\.js[^"]*"><\/script>/g, '')
    if (!/^<!doctype html>/i.test(html)) html = `<!DOCTYPE html>\n${html}`
    const file = outputFile(routePath)
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, html)
    return 'written'
  } finally {
    await page.close()
  }
}

async function removeSkippedFromSitemaps(skipped: string[]) {
  if (skipped.length === 0) return
  const skippedSet = new Set(skipped.map((path) => path.replace(/\/$/, '') || '/'))
  const files = [resolve(DIST, 'sitemap.xml'), resolve(process.cwd(), 'public/sitemap.xml')]
  for (const file of files) {
    const xml = await readFile(file, 'utf8')
    const next = xml
      .split('\n')
      .filter((line) => {
        const match = line.match(/<loc>([^<]+)<\/loc>/)
        if (!match) return true
        const path = new URL(match[1].replace(/&amp;/g, '&')).pathname.replace(/\/$/, '') || '/'
        return !skippedSet.has(path)
      })
      .join('\n')
    await writeFile(file, next)
  }
  console.log(`Removed ${skipped.length} redirected URLs from the sitemap.`)
}

async function pool<T>(items: T[], limit: number, worker: (item: T) => Promise<void>) {
  const queue = [...items]
  const runners = Array.from({ length: Math.min(limit, queue.length) }, async () => {
    while (queue.length > 0) {
      const item = queue.shift()
      if (item === undefined) return
      await worker(item)
    }
  })
  await Promise.all(runners)
}

async function main() {
  if (process.env.SKIP_PRERENDER === '1') {
    console.log('SKIP_PRERENDER=1, leaving the SPA shell.')
    return
  }

  const xml = await readFile(resolve(DIST, 'sitemap.xml'), 'utf8')
  const routes = pathsFromSitemap(xml)
  if (routes.length === 0) throw new Error('Sitemap has no URLs to prerender.')

  await writeSpaFallback()

  const browser = await launchBrowser()
  if (!browser) return

  const server = await preview({
    preview: { host: '127.0.0.1', port: PORT, strictPort: true },
  })
  const errors = new Map<string, string>()
  const redirected = new Set<string>()

  const attempt = async (routePath: string) => {
    errors.delete(routePath)
    redirected.delete(routePath)
    try {
      if ((await snapshot(browser, routePath)) === 'skipped') redirected.add(routePath)
      else console.log(`Prerendered ${routePath}`)
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      errors.set(routePath, message)
      console.error(`Failed ${routePath}: ${message}`)
    }
  }

  try {
    await pool(routes, 6, attempt)
    // A slow minute (network, busy or sleeping Mac) can time out a page or make the app redirect
    // because its data never arrived. Retry those gently before trusting the result.
    for (const limit of [3, 1]) {
      const again = [...errors.keys(), ...redirected]
      if (again.length === 0) break
      console.log(`Retrying ${again.length} route(s).`)
      await new Promise((done) => setTimeout(done, 3_000))
      await pool(again, limit, attempt)
    }
  } finally {
    await browser.close()
    await server.close()
  }
  const failures = [...errors].map(([routePath, message]) => `${routePath}: ${message}`)
  const skipped = [...redirected]

  await removeSkippedFromSitemaps(skipped)

  if (failures.length === 0) {
    await writeFile(resolve(DIST, 'prerender-ok.txt'), 'ok\n')
  }

  if (failures.length > 0) {
    console.error(`Prerender failed for ${failures.length} route(s).`)
    process.exit(1)
  }
  console.log(`Prerendered ${routes.length - skipped.length} routes.`)
}

main().catch((error: unknown) => {
  console.error(error)
  process.exit(1)
})
