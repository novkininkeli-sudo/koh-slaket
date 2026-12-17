import { createRouter, createWebHistory } from 'vue-router'
import { syncLocaleFromUrl, localeToUrlLang } from '@/composables/useLanguage'
import { captureCampaignParams, trackEvent } from '@/utils/analytics'
import HomeView from '@/views/HomeView.vue'

function getPreferredUrlLang() {
  if (typeof window !== 'undefined') {
    const stored = window.localStorage.getItem('ks_lang')
    if (stored === 'km' || stored === 'kh') return 'kh'
  }
  return 'en'
}

const legacyRestaurantMap = {
  'the-shore-cafe': 'the-shore-cafe',
  'the-shore-cafe-food': 'the-shore-cafe',
  'the-shore-cafe-drinks': 'the-shore-cafe',
  'lotuspond-restaurant': 'lotus-pond',
  lertek: 'lertek',
  bokleak: 'bok-leak',
  'kampingpouy-ler': 'kamping-pouy-ler',
  'kampingpouy-krom': 'kamping-pouy-krom',
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    /* Root redirects to preferred language URL (/en or /kh) per Section 10 */
    {
      path: '/',
      redirect: () => `/${getPreferredUrlLang()}`,
    },

    /* =====================================================================
       BILINGUAL PRIMARY ROUTES: /:lang(en|kh)/...
       Strictly aligned with Section 4 Sitemap & Section 10 URL Structure
       ===================================================================== */
    {
      path: '/:lang(en|kh)',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/:lang(en|kh)/about',
      name: 'about',
      component: () => import('@/views/AboutView.vue'),
    },
    {
      path: '/:lang(en|kh)/divisions',
      name: 'divisions',
      component: () => import('@/views/DivisionsView.vue'),
    },
    {
      path: '/:lang(en|kh)/divisions/:slug',
      name: 'division-detail',
      component: () => import('@/views/DivisionDetailView.vue'),
    },
    {
      path: '/:lang(en|kh)/experiences',
      name: 'experiences',
      component: () => import('@/views/ExperiencesView.vue'),
    },
    {
      path: '/:lang(en|kh)/experiences/:slug',
      name: 'experience-detail',
      component: () => import('@/views/ExperienceDetailView.vue'),
    },
    /* Section 10 Recommended URL Structure aliases for events & restaurants */
    {
      path: '/:lang(en|kh)/events/weddings',
      name: 'events-weddings',
      component: () => import('@/views/ExperienceDetailView.vue'),
      props: { forcedSlug: 'weddings' },
    },
    {
      path: '/:lang(en|kh)/events/mice',
      name: 'events-mice',
      component: () => import('@/views/ExperienceDetailView.vue'),
      props: { forcedSlug: 'mice' },
    },
    {
      path: '/:lang(en|kh)/restaurants/:slug',
      name: 'restaurant-detail',
      component: () => import('@/views/RestaurantDetailView.vue'),
    },
    {
      path: '/:lang(en|kh)/destinations',
      redirect: (to) => `/${to.params.lang}/destinations/lifestyle-resort`,
    },
    {
      path: '/:lang(en|kh)/destinations/lifestyle-resort',
      name: 'destination-resort',
      component: () => import('@/views/DestinationView.vue'),
    },
    {
      path: '/:lang(en|kh)/impact',
      name: 'impact',
      component: () => import('@/views/ImpactView.vue'),
    },
    {
      path: '/:lang(en|kh)/news',
      name: 'news',
      component: () => import('@/views/NewsView.vue'),
    },
    {
      path: '/:lang(en|kh)/news/:slug',
      name: 'news-detail',
      component: () => import('@/views/NewsDetailView.vue'),
    },
    {
      path: '/:lang(en|kh)/partnerships',
      name: 'partnerships',
      component: () => import('@/views/PartnershipsView.vue'),
    },
    {
      path: '/:lang(en|kh)/contact',
      name: 'contact',
      component: () => import('@/views/ContactView.vue'),
    },
    {
      path: '/:lang(en|kh)/contact/:enquiryType',
      name: 'contact-type',
      component: () => import('@/views/ContactView.vue'),
    },
    {
      path: '/:lang(en|kh)/privacy',
      name: 'privacy',
      component: () => import('@/views/LegalView.vue'),
      props: { docType: 'privacy' },
    },
    {
      path: '/:lang(en|kh)/terms',
      name: 'terms',
      component: () => import('@/views/LegalView.vue'),
      props: { docType: 'terms' },
    },

    /* =====================================================================
       LEGACY ROUTE REDIRECTS (preserve old bookmarks cleanly)
       ===================================================================== */
    {
      path: '/kouprengpret/:section?',
      name: 'legacy-kouprengpret',
      beforeEnter() {
        window.location.href = 'https://www.kouprengpret.com/'
        return false
      },
      component: HomeView,
    },
    {
      path: '/koh-slaket/fb/:venue',
      redirect: (to) => {
        const lang = getPreferredUrlLang()
        const mapped = legacyRestaurantMap[String(to.params.venue)] || 'lotus-pond'
        return `/${lang}/restaurants/${mapped}`
      },
    },
    {
      path: '/koh-slaket/fb',
      redirect: () => `/${getPreferredUrlLang()}/experiences/dining`,
    },
    {
      path: '/koh-slaket/mice',
      redirect: () => `/${getPreferredUrlLang()}/experiences/mice`,
    },
    {
      path: '/koh-slaket/recreation',
      redirect: () => `/${getPreferredUrlLang()}/experiences/recreation`,
    },
    {
      path: '/koh-slaket/arts-culture',
      redirect: () => `/${getPreferredUrlLang()}/experiences/cultural`,
    },
    {
      path: '/koh-slaket/visit',
      redirect: () => `/${getPreferredUrlLang()}/contact/visit`,
    },
    {
      path: '/koh-slaket/:section?/:subpage?',
      redirect: () => `/${getPreferredUrlLang()}/destinations/lifestyle-resort`,
    },
    {
      path: '/koh-slaket-wellness/:section?',
      redirect: () => `/${getPreferredUrlLang()}/divisions/wellness`,
    },
    {
      path: '/davitra-institute/:section?',
      redirect: () => `/${getPreferredUrlLang()}/divisions/davitra-institute`,
    },
    {
      path: '/koh-slaket-studios/:section?',
      redirect: () => `/${getPreferredUrlLang()}/divisions/media-entertainment`,
    },
    {
      path: '/davitra-media/:section?',
      redirect: () => `/${getPreferredUrlLang()}/divisions/media-entertainment`,
    },
    {
      path: '/about',
      redirect: () => `/${getPreferredUrlLang()}/about`,
    },
    {
      path: '/businesses',
      redirect: () => `/${getPreferredUrlLang()}/divisions`,
    },
    {
      path: '/businesses/:slug',
      redirect: (to) => {
        const lang = getPreferredUrlLang()
        const slugMap = {
          'koh-slaket-lifestyle-resort': 'lifestyle-resort',
          'koh-slaket-wellness': 'wellness',
          'davitra-institute': 'davitra-institute',
          'koh-slaket-studios': 'media-entertainment',
          'davitra-media': 'media-entertainment',
          'kouprengpret-harmony-development-center': 'harmony-development',
        }
        return `/${lang}/divisions/${slugMap[String(to.params.slug)] || 'lifestyle-resort'}`
      },
    },
    {
      path: '/stories',
      redirect: () => `/${getPreferredUrlLang()}/news`,
    },
    {
      path: '/contact',
      redirect: (to) => ({
        path: `/${getPreferredUrlLang()}/contact`,
        query: to.query,
      }),
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: () => `/${localeToUrlLang(getPreferredUrlLang())}`,
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth', top: 96 }
    }
    return { top: 0, behavior: 'smooth' }
  },
})

router.beforeEach((to) => {
  if (to.params.lang === 'en' || to.params.lang === 'kh') {
    syncLocaleFromUrl(to.params.lang)
  }
})

router.afterEach((to) => {
  captureCampaignParams()
  trackEvent('page_view', {
    routeName: String(to.name || ''),
    path: to.fullPath,
  })
})

export default router
