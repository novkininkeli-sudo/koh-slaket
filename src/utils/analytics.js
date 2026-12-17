const CONSENT_STORAGE_KEY = 'ks_cookie_consent'
const EVENT_LOG_KEY = 'ks_analytics_events'

export function getCookieConsent() {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function setCookieConsent(consent) {
  if (typeof window === 'undefined') return
  const payload = {
    essential: true,
    analytics: Boolean(consent?.analytics),
    updatedAt: new Date().toISOString(),
  }
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(payload))
  } catch {
    // Ignore storage quota errors
  }
}

export function captureCampaignParams() {
  if (typeof window === 'undefined') return {}
  const params = new URLSearchParams(window.location.search)
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'ref']
  const found = {}
  keys.forEach((key) => {
    const val = params.get(key)
    if (val) found[key] = val
  })
  if (Object.keys(found).length) {
    try {
      window.sessionStorage.setItem('ks_campaign_params', JSON.stringify(found))
    } catch {
      // Ignore storage errors
    }
  }
  try {
    const stored = window.sessionStorage.getItem('ks_campaign_params')
    return stored ? JSON.parse(stored) : found
  } catch {
    return found
  }
}

/**
 * Tracks visits, language use, calls, directions, reservations, form starts & submissions
 * per Section 10 (Analytics) and Section 13 (Measurable performance).
 */
export function trackEvent(eventName, details = {}) {
  if (typeof window === 'undefined') return

  const consent = getCookieConsent()
  if (consent && consent.analytics === false) return

  const entry = {
    event: eventName,
    page: window.location.pathname,
    language: document.documentElement.lang === 'km' ? 'kh' : 'en',
    timestamp: new Date().toISOString(),
    ...details,
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(entry)
  }
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, entry)
  }

  try {
    const existing = JSON.parse(window.sessionStorage.getItem(EVENT_LOG_KEY) || '[]')
    existing.push(entry)
    window.sessionStorage.setItem(EVENT_LOG_KEY, JSON.stringify(existing.slice(-60)))
  } catch {
    // Ignore sessionStorage restrictions
  }
}
