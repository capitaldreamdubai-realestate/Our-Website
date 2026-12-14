export const SITE_URL = 'https://capitaldreamdubai.com'

/** Temporary share image. TODO: replace with a real 1200×630 Open Graph image. */
export const DEFAULT_OG_IMAGE = `${SITE_URL}/LOGO%20NO%20ICON.png`

export const SITE_NAME = 'Capital Dreams Dubai'

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path
  const withSlash = path.startsWith('/') ? path : `/${path}`
  if (withSlash === '/') return `${SITE_URL}/`
  const encoded = withSlash
    .replace(/\/+$/, '')
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/')
  return `${SITE_URL}${encoded}`
}

export function absoluteAsset(src: string | null | undefined): string | undefined {
  const value = src?.trim()
  if (!value) return undefined
  if (/^https?:\/\//i.test(value)) return value
  return absoluteUrl(value.startsWith('/') ? value : `/${value}`)
}

export function plainText(value: string | null | undefined, max = 300): string | undefined {
  if (!value) return undefined
  const text = value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  if (!text) return undefined
  if (text.length <= max) return text
  return `${text.slice(0, max - 1).trim()}…`
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

/** Google Business Profile: CAPITAL DREAM Real Estate LLC (Maps CID). */
export const GOOGLE_BUSINESS_PROFILE_URL = 'https://maps.google.com/?cid=10251747739928503581'

export const SOCIAL_PROFILE_URLS = [
  GOOGLE_BUSINESS_PROFILE_URL,
  'https://www.facebook.com/capitaldreamdubairealestate',
  'https://www.instagram.com/capitaldreamdubai',
  'https://www.linkedin.com/company/capital-dream',
  'https://www.youtube.com/@CAPITALDREAMDUBAI',
  'https://www.tiktok.com/@capitaldreamdubai',
]

export const realEstateAgentJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: 'Capital Dreams',
  url: `${SITE_URL}/`,
  logo: DEFAULT_OG_IMAGE,
  image: DEFAULT_OG_IMAGE,
  email: 'Info@capitaldreamdubai.com',
  telephone: '+971501196521',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Rosebay Living, Office No R02, Meydan',
    addressLocality: 'Dubai',
    addressCountry: 'AE',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 25.155009, longitude: 55.2905927 },
  hasMap: GOOGLE_BUSINESS_PROFILE_URL,
  sameAs: SOCIAL_PROFILE_URLS,
  areaServed: [
    { '@type': 'City', name: 'Dubai' },
    { '@type': 'Country', name: 'United Arab Emirates' },
  ],
}

export const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  publisher: {
    '@type': 'RealEstateAgent',
    name: 'Capital Dreams',
    url: `${SITE_URL}/`,
  },
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function articleJsonLd(article: {
  title: string
  excerpt?: string | null
  slug: string
  image?: string | null
  author?: string | null
  /** Human dates such as "2 November 2026"; emitted as ISO when parseable. */
  dateLong?: string | null
  lastUpdated?: string | null
}) {
  const url = absoluteUrl(`/articles/${article.slug}`)
  const image = absoluteAsset(article.image)
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    url,
    mainEntityOfPage: url,
    author: article.author?.trim()
      ? { '@type': 'Person', name: article.author.trim() }
      : { '@type': 'Organization', name: 'Capital Dreams' },
    publisher: {
      '@type': 'Organization',
      name: 'Capital Dreams',
      logo: {
        '@type': 'ImageObject',
        url: DEFAULT_OG_IMAGE,
      },
    },
  }
  const description = plainText(article.excerpt)
  if (description) data.description = description
  if (image) data.image = image
  const published = isoDate(article.dateLong)
  const modified = isoDate(article.lastUpdated)
  if (published) data.datePublished = published
  if (modified || published) data.dateModified = modified ?? published
  return data
}

/** "2 November 2026" → "2026-11-02"; undefined if the text is not a date. */
function isoDate(value: string | null | undefined): string | undefined {
  const text = value?.trim()
  if (!text) return undefined
  const ms = Date.parse(`${text} 12:00 UTC`)
  if (Number.isNaN(ms)) return undefined
  return new Date(ms).toISOString().slice(0, 10)
}

export function realEstateListingJsonLd(input: {
  name: string
  path: string
  description?: string | null
  image?: string | null
  streetAddress?: string | null
  addressLocality?: string | null
  priceAed?: number | null
  availability?: 'https://schema.org/InStock' | 'https://schema.org/LimitedAvailability' | 'https://schema.org/SoldOut'
}) {
  const url = absoluteUrl(input.path)
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: input.name,
    url,
  }
  const description = plainText(input.description)
  if (description) data.description = description
  const image = absoluteAsset(input.image)
  if (image) data.image = image
  if (input.streetAddress?.trim() || input.addressLocality?.trim()) {
    data.address = {
      '@type': 'PostalAddress',
      ...(input.streetAddress?.trim()
        ? { streetAddress: input.streetAddress.trim() }
        : {}),
      ...(input.addressLocality?.trim()
        ? { addressLocality: input.addressLocality.trim() }
        : {}),
      addressCountry: 'AE',
    }
  }
  if (typeof input.priceAed === 'number' && input.priceAed > 0) {
    data.offers = {
      '@type': 'Offer',
      price: input.priceAed,
      priceCurrency: 'AED',
      url,
      ...(input.availability ? { availability: input.availability } : {}),
    }
  } else if (input.availability) {
    data.offers = {
      '@type': 'Offer',
      url,
      availability: input.availability,
    }
  }
  return data
}

export function faqPageJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export function floorPlanListJsonLd(
  plans: {
    name: string
    bedrooms: number
    bathrooms: number | null
    areaSqft: number
    startingPriceAed: number | null
    layoutImageUrl: string
    renderImageUrl: string
    altText: string
  }[],
  pagePath: string,
) {
  const url = absoluteUrl(pagePath)
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    numberOfItems: plans.length,
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    itemListElement: plans.map((plan, index) => {
      const images = [absoluteAsset(plan.layoutImageUrl), absoluteAsset(plan.renderImageUrl)].filter(
        (src): src is string => Boolean(src),
      )
      const item: Record<string, unknown> = {
        '@type': 'FloorPlan',
        name: plan.name,
        description: plan.altText,
        numberOfBedrooms: plan.bedrooms,
        floorSize: {
          '@type': 'QuantitativeValue',
          value: plan.areaSqft,
          unitCode: 'FTK',
        },
        image: images,
        url,
      }
      if (plan.bathrooms != null) item.numberOfBathroomsTotal = plan.bathrooms
      if (plan.startingPriceAed != null && plan.startingPriceAed > 0) {
        item.offers = {
          '@type': 'Offer',
          price: plan.startingPriceAed,
          priceCurrency: 'AED',
          url,
        }
      }
      return {
        '@type': 'ListItem',
        position: index + 1,
        item,
      }
    }),
  }
}
