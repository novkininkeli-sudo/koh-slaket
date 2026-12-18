import { computed, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'

/**
 * URL-driven bilingual composable (Brief V2, Section 5):
 * Supports /en/... and /kh/... with identical page architecture and zero-404 language switching.
 */
export function useSiteLocale() {
  const route = useRoute()
  const router = useRouter()

  const urlLang = computed(() => (route.params.lang === 'kh' ? 'kh' : 'en'))
  const contentKey = computed(() => (urlLang.value === 'kh' ? 'km' : 'en'))
  const isKhmer = computed(() => urlLang.value === 'kh')

  watchEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = contentKey.value
    }
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('ks_url_lang', urlLang.value)
    }
  })

  function t(val) {
    if (!val) return ''
    if (typeof val === 'string') return val
    return val[contentKey.value] ?? val.en ?? ''
  }

  function lp(subPath = '') {
    if (!subPath || subPath === '/') return `/${urlLang.value}`
    const normalized = subPath.startsWith('/') ? subPath : `/${subPath}`
    return `/${urlLang.value}${normalized}`
  }

  function switchLang(targetLang) {
    const next = targetLang === 'kh' ? 'kh' : 'en'
    if (next === urlLang.value) return
    const currentPath = route.path
    let nextPath = `/${next}`
    if (/^\/(en|kh)(\/|$)/.test(currentPath)) {
      nextPath = currentPath.replace(/^\/(en|kh)/, `/${next}`)
    }
    router.push({
      path: nextPath,
      query: route.query,
      hash: route.hash,
    })
  }

  return {
    urlLang,
    contentKey,
    isKhmer,
    t,
    lp,
    switchLang,
  }
}
