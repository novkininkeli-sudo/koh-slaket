import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { i18n } from '@/i18n'
import { prefersReducedMotion } from '@/utils/theme'
import { trackEvent } from '@/utils/analytics'

const isSwitching = ref(false)
let swapTimer = null
let clearTimer = null

export function urlLangToLocale(urlLang) {
  return urlLang === 'kh' || urlLang === 'km' ? 'km' : 'en'
}

export function localeToUrlLang(locale) {
  return locale === 'km' || locale === 'kh' ? 'kh' : 'en'
}

export function syncLocaleFromUrl(urlLang) {
  const nextLocale = urlLangToLocale(urlLang)
  if (i18n.global.locale.value !== nextLocale) {
    i18n.global.locale.value = nextLocale
  }
  if (typeof window !== 'undefined') {
    window.localStorage.setItem('ks_lang', nextLocale)
    document.documentElement.lang = nextLocale
  }
}

export function useLanguage() {
  let route = null
  let router = null
  try {
    route = useRoute()
    router = useRouter()
  } catch {
    // Allow use outside component setup if needed
  }

  const lang = computed({
    get: () => i18n.global.locale.value,
    set: (val) => {
      if (val === 'en' || val === 'km') {
        i18n.global.locale.value = val
      }
    },
  })

  const urlLang = computed(() => localeToUrlLang(lang.value))
  const isKhmer = computed(() => lang.value === 'km')

  /**
   * Prefixes an internal path with the active `/en` or `/kh` segment.
   */
  function localizedPath(path = '/') {
    if (!path) return `/${urlLang.value}`
    if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('mailto:') || path.startsWith('tel:')) {
      return path
    }
    const stripped = path.replace(/^\/(en|kh)(?=\/|$)/, '')
    if (!stripped || stripped === '/') return `/${urlLang.value}`
    return `/${urlLang.value}${stripped.startsWith('/') ? stripped : `/${stripped}`}`
  }

  function setLanguage(nextLang) {
    const normalized = nextLang === 'kh' || nextLang === 'km' ? 'km' : 'en'
    if (normalized === lang.value) return

    const nextUrlLang = localeToUrlLang(normalized)
    const isReducedMotion = prefersReducedMotion()

    const applyLocale = () => {
      i18n.global.locale.value = normalized
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('ks_lang', normalized)
        document.documentElement.lang = normalized
      }
      trackEvent('language_switch', { from: urlLang.value, to: nextUrlLang })

      if (router && route) {
        const strippedPath = route.path.replace(/^\/(en|kh)(?=\/|$)/, '')
        const targetPath = `/${nextUrlLang}${strippedPath || ''}`
        if (targetPath !== route.path) {
          router.replace({
            path: targetPath,
            query: route.query,
            hash: route.hash,
          })
        }
      }
    }

    if (isReducedMotion || typeof document === 'undefined') {
      applyLocale()
      return
    }

    window.clearTimeout(swapTimer)
    window.clearTimeout(clearTimer)

    isSwitching.value = true
    document.documentElement.classList.add('lang-transitioning')

    swapTimer = window.setTimeout(() => {
      applyLocale()
      window.requestAnimationFrame(() => {
        document.documentElement.classList.remove('lang-transitioning')
        clearTimer = window.setTimeout(() => {
          isSwitching.value = false
        }, 220)
      })
    }, 110)
  }

  function toggleLanguage() {
    setLanguage(lang.value === 'en' ? 'km' : 'en')
  }

  function t(input, params) {
    if (!input) return ''
    if (typeof input === 'string') {
      return i18n.global.te(input) ? i18n.global.t(input, params ?? {}) : input
    }
    return input[lang.value] ?? input.en ?? ''
  }

  return {
    lang,
    urlLang,
    isKhmer,
    isSwitching,
    localizedPath,
    setLanguage,
    toggleLanguage,
    t,
  }
}
