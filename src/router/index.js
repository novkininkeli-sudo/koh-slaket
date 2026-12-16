import { createRouter, createWebHistory } from 'vue-router'
import MicrositeView from '../views/MicrositeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    /* DEFAULT HOMEPAGE: Koh Slakèt Flagship Website */
    {
      path: '/',
      name: 'home',
      component: MicrositeView,
      props: { siteId: 'koh-slaket' },
      meta: { standalone: true },
    },
    /* 6 INDEPENDENT WEBSITES — Each with its own custom Navbar, Theme, Pages & Footer */
    {
      path: '/koh-slaket/:section?/:subpage?',
      name: 'site-koh-slaket',
      component: MicrositeView,
      props: { siteId: 'koh-slaket' },
      meta: { standalone: true },
    },
    {
      path: '/koh-slaket-wellness/:section?',
      name: 'site-koh-slaket-wellness',
      component: MicrositeView,
      props: { siteId: 'koh-slaket-wellness' },
      meta: { standalone: true },
    },
    {
      path: '/davitra-institute/:section?',
      name: 'site-davitra-institute',
      component: MicrositeView,
      props: { siteId: 'davitra-institute' },
      meta: { standalone: true },
    },
    {
      path: '/koh-slaket-studios/:section?',
      name: 'site-koh-slaket-studios',
      component: MicrositeView,
      props: { siteId: 'koh-slaket-studios' },
      meta: { standalone: true },
    },
    {
      path: '/davitra-media/:section?',
      name: 'site-davitra-media',
      component: MicrositeView,
      props: { siteId: 'davitra-media' },
      meta: { standalone: true },
    },
    {
      path: '/kouprengpret/:section?',
      name: 'site-kouprengpret',
      beforeEnter() {
        window.location.href = 'https://www.kouprengpret.com/'
        return false
      },
      component: MicrositeView,
      props: { siteId: 'koh-slaket' },
      meta: { standalone: true },
    },
    /* Legacy group pages preserved */
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/businesses',
      name: 'businesses',
      component: () => import('../views/BusinessesView.vue'),
    },
    {
      path: '/businesses/:slug',
      name: 'business-detail',
      component: () => import('../views/BusinessDetailView.vue'),
    },
    {
      path: '/stories',
      name: 'stories',
      component: () => import('../views/StoriesView.vue'),
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('../views/ContactView.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth', top: 88 }
    }
    return { top: 0, behavior: 'smooth' }
  },
})

export default router
