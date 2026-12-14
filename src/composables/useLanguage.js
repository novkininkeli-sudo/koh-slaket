import { ref, computed } from 'vue'
import { i18n } from '@/i18n'
import { prefersReducedMotion } from '@/utils/theme'

const isSwitching = ref(false)
let swapTimer = null
let clearTimer = null

export function useLanguage() {
  const lang = computed({
    get: () => i18n.global.locale.value,
    set: (val) => {
      if (val === 'en' || val === 'km') {
        i18n.global.locale.value = val
      }
    },
  })

  const isKhmer = computed(() => lang.value === 'km')

  function setLanguage(nextLang) {
    if (nextLang !== 'en' && nextLang !== 'km') return
    if (nextLang === lang.value) return

    const isReducedMotion = prefersReducedMotion()

    const applyLocale = () => {
      i18n.global.locale.value = nextLang
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('ks_lang', nextLang)
        document.documentElement.lang = nextLang
      }
    }

    if (isReducedMotion || typeof document === 'undefined') {
      applyLocale()
      return
    }

    // Smooth cross-fade: gently dim text -> swap locale & font metrics -> settle back in
    window.clearTimeout(swapTimer)
    window.clearTimeout(clearTimer)

    isSwitching.value = true
    document.documentElement.classList.add('lang-transitioning')

    swapTimer = window.setTimeout(() => {
      applyLocale()
      // Allow DOM & font metrics to settle one frame before fading back in smoothly
      window.requestAnimationFrame(() => {
        document.documentElement.classList.remove('lang-transitioning')
        clearTimer = window.setTimeout(() => {
          isSwitching.value = false
        }, 240)
      })
    }, 130)
  }

  function toggleLanguage() {
    setLanguage(lang.value === 'en' ? 'km' : 'en')
  }

  // Supports both bilingual objects ({ en, km }) and vue-i18n keys ('nav.hub', params)
  function t(input, params) {
    if (!input) return ''
    if (typeof input === 'string') {
      return i18n.global.te(input) ? i18n.global.t(input, params ?? {}) : input
    }
    return input[lang.value] ?? input.en ?? ''
  }

  return {
    lang,
    isKhmer,
    isSwitching,
    setLanguage,
    toggleLanguage,
    t,
  }
}
