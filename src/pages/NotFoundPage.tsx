import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'

/**
 * Catch-all for unknown paths. Hostinger serves the SPA shell with HTTP 200 for
 * any path it has no file for, so the page must carry noindex to keep those
 * URLs out of Google as soft 404s.
 */
export function NotFoundPage() {
  return (
    <main
      className="w-full min-w-0 rounded-2xl bg-[#FAF7F2] px-4 py-12 text-[#6B3B34] sm:px-8 sm:py-16"
      aria-label="Page not found"
    >
      <Seo
        title="Page not found | Capital Dreams UAE"
        description="This page does not exist. Browse Dubai properties, off-plan projects and guides from Capital Dreams."
        noIndex
      />
      <h1 className="type-heading-founders font-display font-medium leading-tight tracking-[0.02em]">
        Page not found
      </h1>
      <p className="mt-4 max-w-xl font-sans text-[length:var(--brand-font-body-lg)] leading-relaxed">
        The page you were looking for has moved or no longer exists.
      </p>
      <ul className="mt-8 flex flex-wrap gap-3">
        {[
          ['/offplan', 'Off-plan projects'],
          ['/for-sale', 'Properties for sale'],
          ['/articles', 'Guides'],
          ['/contact-us', 'Contact us'],
        ].map(([to, label]) => (
          <li key={to}>
            <Link
              to={to}
              className="type-button font-display inline-block rounded-xl border border-[#6B3B34]/35 px-5 py-2.5 font-medium transition hover:bg-[#6B3B34]/5"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
