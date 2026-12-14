/**
 * Writes public/sitemap.xml for https://capitaldreamdubai.com.
 * Static public routes always ship. Published property, article, developer,
 * off-plan, and team URLs are added when Supabase env is available.
 */
import { config } from 'dotenv'
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { articles as staticArticles } from '../src/data/articles'

config({ path: resolve(process.cwd(), '.env') })

const SITE_URL = 'https://capitaldreamdubai.com'

const STATIC_PATHS = [
  '/',
  '/all-properties',
  '/offplan',
  '/for-rent',
  '/for-sale',
  '/sold-properties',
  '/rented-properties',
  '/deals',
  '/developers',
  '/about',
  '/team',
  '/experiences',
  '/tours',
  '/contact-us',
  '/testimonials',
  '/articles',
  '/faq',
  '/privacy-policy',
  '/terms',
  '/cookies',
]

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function locFor(path: string): string {
  if (path === '/') return `${SITE_URL}/`
  const encoded = path
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/')
  return `${SITE_URL}${encoded}`
}

type Entry = { path: string; lastmod?: string }

const day = (value: unknown): string | undefined =>
  typeof value === 'string' && value.length >= 10 ? value.slice(0, 10) : undefined

async function publishedRows(
  supabase: SupabaseClient,
  table: string,
  columns: string,
): Promise<Record<string, unknown>[]> {
  const pageSize = 1000
  const rows: Record<string, unknown>[] = []
  for (let from = 0; ; from += pageSize) {
    const { data, error } = await supabase
      .from(table)
      .select(columns)
      .eq('published', true)
      .range(from, from + pageSize - 1)
    if (error) throw new Error(`${table}: ${error.message}`)
    const page = (data ?? []) as unknown as Record<string, unknown>[]
    rows.push(...page)
    if (page.length < pageSize) break
  }
  return rows
}

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

async function propertyEntries(supabase: SupabaseClient) {
  let rows: Record<string, unknown>[]
  try {
    rows = await publishedRows(supabase, 'properties', 'id, developer_id, availability_status, updated_at')
  } catch (error) {
    if (!/availability_status/i.test(String(error))) throw error
    rows = await publishedRows(supabase, 'properties', 'id, developer_id, updated_at')
  }
  return rows.filter((r) => r.availability_status !== 'withdrawn' && str(r.id))
}

async function optional<T>(label: string, run: () => Promise<T[]>): Promise<T[]> {
  try {
    return await run()
  } catch (error) {
    console.warn(`${label} omitted from sitemap (${error instanceof Error ? error.message : String(error)}).`)
    return []
  }
}

async function dynamicEntries(supabase: SupabaseClient): Promise<Entry[]> {
  const [properties, articles, developers, projects, team, tours] = await Promise.all([
    propertyEntries(supabase),
    publishedRows(supabase, 'articles', 'slug, updated_at'),
    publishedRows(supabase, 'property_developers', 'id, slug, description_html, updated_at'),
    publishedRows(supabase, 'offplan_projects', 'slug, developer_id, updated_at'),
    publishedRows(supabase, 'salespeople', 'slug, updated_at'),
    optional('360 tours', () => publishedRows(supabase, 'virtual_tours', 'slug, updated_at')),
  ])

  // Developers with no stock and no written profile redirect to /developers in the app,
  // so they must not be submitted as indexable pages.
  const stocked = new Set([...properties, ...projects].map((r) => str(r.developer_id)).filter(Boolean))
  const liveDevelopers = developers.filter(
    (d) => stocked.has(str(d.id)) || str(d.description_html).replace(/<[^>]+>/g, '').trim().length > 0,
  )

  // Articles in src/data/articles.ts are live before the table sync runs.
  const dbArticleSlugs = new Set(articles.map((a) => str(a.slug)))
  const fileArticles: Entry[] = staticArticles
    .filter((a) => !dbArticleSlugs.has(a.slug))
    .map((a) => ({ path: `/articles/${a.slug}`, lastmod: day(new Date(`${a.dateLabel} 12:00 UTC`).toISOString()) }))

  const map = (rows: Record<string, unknown>[], key: string, prefix: string): Entry[] =>
    rows.filter((r) => str(r[key])).map((r) => ({ path: `${prefix}${str(r[key])}`, lastmod: day(r.updated_at) }))

  console.log(`Developers: ${liveDevelopers.length} of ${developers.length} have stock or a profile.`)
  return [
    ...map(properties, 'id', '/properties/'),
    ...map(articles, 'slug', '/articles/'),
    ...fileArticles,
    ...map(liveDevelopers, 'slug', '/developers/'),
    ...map(projects, 'slug', '/offplan/'),
    ...map(team, 'slug', '/team/'),
    ...map(tours, 'slug', '/tours/'),
  ]
}

function writeSitemap(entries: Entry[]) {
  const today = new Date().toISOString().slice(0, 10)
  const unique = [...new Map(entries.map((e) => [e.path, e])).values()]
  const body = unique
    .map(
      (e) =>
        `  <url><loc>${xmlEscape(locFor(e.path))}</loc><lastmod>${e.lastmod ?? today}</lastmod></url>`,
    )
    .join('\n')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`
  writeFileSync(resolve(process.cwd(), 'public/sitemap.xml'), xml)
  console.log(`Wrote public/sitemap.xml (${unique.length} URLs)`)
}

async function main() {
  const url = process.env.VITE_SUPABASE_URL?.trim()
  const anon = process.env.VITE_SUPABASE_ANON_KEY?.trim()
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  const key = anon || serviceKey

  if (!url || !url.startsWith('http') || !key) {
    console.warn('Supabase env missing. Sitemap will list static routes only.')
    writeSitemap(STATIC_PATHS.map((path) => ({ path })))
    return
  }

  const supabase = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  })

  try {
    const extra = await dynamicEntries(supabase)
    writeSitemap([...STATIC_PATHS.map((path) => ({ path })), ...extra])
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    console.warn(`Could not read published URLs (${message}). Sitemap will list static routes only.`)
    writeSitemap(STATIC_PATHS.map((path) => ({ path })))
  }
}

main().catch((error: unknown) => {
  console.error(error)
  process.exit(1)
})
