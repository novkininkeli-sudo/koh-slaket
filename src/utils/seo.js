import { SITE_URL, groupBrand, contactInfo } from '@/data/groupConfig'

function upsertMeta(selector, attrs) {
  if (typeof document === 'undefined') return
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    document.head.appendChild(el)
  }
  Object.entries(attrs).forEach(([k, v]) => {
    if (v !== undefined && v !== null) el.setAttribute(k, String(v))
  })
}

function upsertLink(selector, attrs) {
  if (typeof document === 'undefined') return
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('link')
    document.head.appendChild(el)
  }
  Object.entries(attrs).forEach(([k, v]) => {
    if (v !== undefined && v !== null) el.setAttribute(k, String(v))
  })
}

function setJsonLd(id, data) {
  if (typeof document === 'undefined') return
  const existing = document.getElementById(id)
  if (!data) {
    if (existing) existing.remove()
    return
  }
  const script = existing || document.createElement('script')
  script.id = id
  script.type = 'application/ld+json'
  script.textContent = JSON.stringify(data)
  if (!existing) {
    document.head.appendChild(script)
  }
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Koh Slaket Group',
    url: SITE_URL,
    description: groupBrand.officialDescriptor.en,
    founders: [
      { '@type': 'Person', name: 'Pich Chetra' },
      { '@type': 'Person', name: 'Chan Davy' },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'National Road 1, Phum Dey Eth Koh Phos, Khum Dey Eth',
      addressLocality: 'Kien Svay District',
      addressRegion: 'Kandal Province',
      addressCountry: 'KH',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+855-16-818-424',
        contactType: 'customer service',
        availableLanguage: ['English', 'Khmer'],
      },
    ],
    sameAs: [contactInfo.facebookUrl, contactInfo.youtubeUrl, contactInfo.kouprengpretUrl],
  }
}

export function buildLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Resort',
    name: 'Koh Slaket Lifestyle Resort',
    url: `${SITE_URL}/en/destinations/lifestyle-resort`,
    image: `${SITE_URL}/images/hero-koh-slaket.jpg`,
    description: groupBrand.destinationStatement.en,
    telephone: '+855-16-818-424',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'National Road 1, Phum Dey Eth Koh Phos, Khum Dey Eth',
      addressLocality: 'Kien Svay District',
      addressRegion: 'Kandal Province',
      addressCountry: 'KH',
    },
    openingHours: 'Mo-Su 08:00-19:00',
    parentOrganization: {
      '@type': 'Organization',
      name: 'Koh Slaket Group',
    },
  }
}

/**
 * Updates per-page SEO, social metadata (OG/Twitter), canonical, hreflang alternates, and JSON-LD schema.
 */
export function applyPageSeo({
  title,
  description,
  path = '/en',
  lang = 'en',
  image = '/images/hero-koh-slaket.jpg',
  schema = null,
}) {
  if (typeof document === 'undefined') return

  const cleanTitle = title ? `${title} | Koh Slaket Group` : 'Koh Slaket Group'
  const cleanDescription =
    description ||
    (lang === 'km' ? groupBrand.officialDescriptor.km : groupBrand.officialDescriptor.en)

  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  const pathWithoutLang = normalizedPath.replace(/^\/(en|kh)(?=\/|$)/, '') || ''
  const canonicalPath = `/${lang === 'km' ? 'kh' : 'en'}${pathWithoutLang}`
  const canonicalUrl = `${SITE_URL}${canonicalPath}`
  const enUrl = `${SITE_URL}/en${pathWithoutLang}`
  const khUrl = `${SITE_URL}/kh${pathWithoutLang}`
  const absoluteImage = image.startsWith('http') ? image : `${SITE_URL}${image}`

  document.title = cleanTitle
  document.documentElement.lang = lang === 'km' ? 'km' : 'en'

  upsertMeta('meta[name="description"]', { name: 'description', content: cleanDescription })
  upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' })
  upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: 'Koh Slaket Group' })
  upsertMeta('meta[property="og:title"]', { property: 'og:title', content: cleanTitle })
  upsertMeta('meta[property="og:description"]', { property: 'og:description', content: cleanDescription })
  upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl })
  upsertMeta('meta[property="og:image"]', { property: 'og:image', content: absoluteImage })
  upsertMeta('meta[property="og:locale"]', {
    property: 'og:locale',
    content: lang === 'km' ? 'km_KH' : 'en_US',
  })

  upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' })
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: cleanTitle })
  upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: cleanDescription })
  upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: absoluteImage })

  upsertLink('link[rel="canonical"]', { rel: 'canonical', href: canonicalUrl })
  upsertLink('link[rel="alternate"][hreflang="en"]', { rel: 'alternate', hreflang: 'en', href: enUrl })
  upsertLink('link[rel="alternate"][hreflang="km"]', { rel: 'alternate', hreflang: 'km', href: khUrl })
  upsertLink('link[rel="alternate"][hreflang="x-default"]', {
    rel: 'alternate',
    hreflang: 'x-default',
    href: enUrl,
  })

  setJsonLd('ks-schema-org', buildOrganizationSchema())
  setJsonLd('ks-schema-page', schema)
}
