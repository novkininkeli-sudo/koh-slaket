import { createRouter, createWebHistory } from 'vue-router'
import LandingView from '../views/v2/LandingView.vue'
import GroupHomeView from '../views/v2/GroupHomeView.vue'
import { syncRouteSeo } from '../utils/seo'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    /* Root Landing Page: Quick first-glance 6-business ecosystem hub */
    {
      path: '/',
      name: 'landing',
      component: LandingView,
      meta: { hideChrome: true },
    },
    /* Exact Language-Specific Sitemap (/en/... and /kh/...) */
    {
      path: '/:lang(en|kh)',
      name: 'group-home',
      component: GroupHomeView,
    },
    {
      path: '/:lang(en|kh)/about/:section?',
      name: 'group-about',
      component: () => import('../views/v2/GroupAboutView.vue'),
    },
    {
      path: '/:lang(en|kh)/business-units',
      name: 'business-units-index',
      component: () => import('../views/v2/BusinessUnitsIndexView.vue'),
    },
    {
      path: '/:lang(en|kh)/business-units/media-entertainment/:divisionId(song-mv|educational-funny-clip|all)',
      name: 'davitra-media-videos',
      component: () => import('../views/v2/DavitraMediaVideosView.vue'),
    },
    {
      path: '/:lang(en|kh)/business-units/:slug(lifestyle-resort|wellness|davitra-institute|media-entertainment|harmony-development)',
      name: 'business-unit-detail',
      component: () => import('../views/v2/BusinessUnitView.vue'),
    },
    {
      path: '/:lang(en|kh)/experiences/weddings',
      redirect: (to) => `/${to.params.lang}/weddings-events#pre-wedding-photography`,
    },
    {
      path: '/:lang(en|kh)/experiences/:category?',
      name: 'experiences',
      component: () => import('../views/v2/ExperiencesView.vue'),
    },
    {
      path: '/:lang(en|kh)/weddings-events',
      name: 'weddings-events',
      component: () => import('../views/v2/WeddingsEventsView.vue'),
    },
    {
      path: '/:lang(en|kh)/dining/:slug',
      name: 'dining-outlet',
      component: () => import('../views/v2/DiningOutletView.vue'),
    },
    {
      path: '/:lang(en|kh)/venues/:slug',
      name: 'venue-detail',
      component: () => import('../views/v2/VenueView.vue'),
    },
    {
      path: '/:lang(en|kh)/programmes/:slug',
      name: 'programme-detail',
      component: () => import('../views/v2/ProgrammeView.vue'),
    },
    {
      path: '/:lang(en|kh)/impact/:pillar?',
      name: 'impact',
      component: () => import('../views/v2/ImpactView.vue'),
    },
    {
      path: '/:lang(en|kh)/news-media/:tab?',
      name: 'news-media',
      component: () => import('../views/v2/NewsMediaView.vue'),
    },
    {
      path: '/:lang(en|kh)/news/:slug',
      name: 'news-detail',
      component: () => import('../views/v2/NewsEventDetailView.vue'),
      props: { kind: 'news' },
    },
    {
      path: '/:lang(en|kh)/events/:slug',
      name: 'event-detail',
      component: () => import('../views/v2/NewsEventDetailView.vue'),
      props: { kind: 'event' },
    },
    {
      path: '/:lang(en|kh)/partnerships/:sector?',
      name: 'partnerships',
      component: () => import('../views/v2/PartnershipsView.vue'),
    },
    {
      path: '/:lang(en|kh)/contact/:enquiryType?',
      name: 'group-contact',
      component: () => import('../views/v2/GroupContactView.vue'),
    },
    /* Clean Redirects from Legacy Routes */
    { path: '/koh-slaket/:rest(.*)*', redirect: '/en/business-units/lifestyle-resort' },
    { path: '/koh-slaket-wellness/:rest(.*)*', redirect: '/en/business-units/wellness' },
    { path: '/davitra-institute/:rest(.*)*', redirect: '/en/business-units/davitra-institute' },
    { path: '/davitra-media/:rest(.*)*', redirect: '/en/business-units/media-entertainment' },
    { path: '/koh-slaket-studios/:rest(.*)*', redirect: '/en/business-units/media-entertainment' },
    { path: '/about', redirect: '/en/about/our-story' },
    { path: '/businesses', redirect: '/en/business-units' },
    { path: '/contact', redirect: '/en/contact' },
    /* Branded 404 Page Not Found (preserves /en or /kh locale when present) */
    {
      path: '/:lang(en|kh)/:pathMatch(.*)*',
      name: 'not-found-localized',
      component: () => import('../views/v2/NotFoundView.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/v2/NotFoundView.vue'),
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth', top: 90 }
    return { top: 0, behavior: 'smooth' }
  },
})

router.afterEach((to) => {
  syncRouteSeo(to)
})

export default router
