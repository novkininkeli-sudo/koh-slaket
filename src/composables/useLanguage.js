import { ref, computed } from 'vue'

const stored = typeof window !== 'undefined' ? window.localStorage.getItem('ks_lang') : null
const currentLang = ref(stored === 'km' || stored === 'en' ? stored : 'en')

export function useLanguage() {
  const isKhmer = computed(() => currentLang.value === 'km')

  function setLanguage(lang) {
    if (lang !== 'en' && lang !== 'km') return
    currentLang.value = lang
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('ks_lang', lang)
      document.documentElement.lang = lang === 'km' ? 'km' : 'en'
    }
  }

  function toggleLanguage() {
    setLanguage(currentLang.value === 'en' ? 'km' : 'en')
  }

  function t(bilingualObj) {
    if (!bilingualObj) return ''
    if (typeof bilingualObj === 'string') return bilingualObj
    return bilingualObj[currentLang.value] ?? bilingualObj.en ?? ''
  }

  return {
    lang: currentLang,
    isKhmer,
    setLanguage,
    toggleLanguage,
    t,
  }
}
