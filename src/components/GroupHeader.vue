<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { globalSettings, mainNavigation } from '@/data/cms/globalSettings'
import { businessUnits } from '@/data/cms/businessUnits'
import { diningOutlets, venues, experienceCategories } from '@/data/cms/diningAndVenues'
import { programmes } from '@/data/cms/programmesAndPartnerships'
import { newsArticles, eventsList } from '@/data/cms/newsEventsAndEnquiries'
import { useSiteLocale } from '@/composables/useSiteLocale'

const route = useRoute()
const { urlLang, isKhmer, t, lp, switchLang } = useSiteLocale()

const isScrolled = ref(false)
const openMenuKey = ref(null)
const mobileOpen = ref(false)
const mobileExpandedKey = ref(null)
const searchOpen = ref(false)
const searchQuery = ref('')
const searchInputRef = ref(null)
const visualViewportHeight = ref('')

const quickSearchChips = [
  { key: 'resort', label: { en: 'Resort', km: 'រមណីយដ្ឋាន' }, query: { en: 'Resort', km: 'រមណីយដ្ឋាន' } },
  { key: 'dining', label: { en: 'Dining', km: 'ភោជនីយដ្ឋាន' }, query: { en: 'Dining', km: 'ភោជនីយដ្ឋាន' } },
  { key: 'wellness', label: { en: 'Wellness', km: 'សុខុមាលភាព' }, query: { en: 'Wellness', km: 'សុខុមាលភាព' } },
  { key: 'davitra', label: { en: 'Davitra Institute', km: 'វិទ្យាស្ថាន ដាវីត្រា' }, query: { en: 'Davitra', km: 'ដាវីត្រា' } },
  { key: 'wedding', label: { en: 'Weddings', km: 'ពិធីមង្គលការ' }, query: { en: 'Wedding', km: 'មង្គលការ' } },
  { key: 'studio', label: { en: 'Studio', km: 'ស្ទូឌីយោ' }, query: { en: 'Studio', km: 'ស្ទូឌីយោ' } },
]

const searchIndex = computed(() => [
  ...businessUnits.map((u) => ({
    type: { en: 'Business Unit', km: 'អង្គភាពអាជីវកម្ម' },
    title: u.name,
    desc: u.descriptor,
    to: `/business-units/${u.slug}`,
    externalUrl: u.externalUrl || null,
  })),
  ...diningOutlets.map((d) => ({
    type: { en: 'Dining Outlet', km: 'ភោជនីយដ្ឋាន' },
    title: d.name,
    desc: d.concept,
    to: `/dining/${d.slug}`,
  })),
  ...venues.map((v) => ({
    type: { en: 'Venue', km: 'ទីតាំងរៀបចំកម្មវិធី' },
    title: v.name,
    desc: v.category,
    to: `/venues/${v.slug}`,
  })),
  ...experienceCategories.map((e) => ({
    type: { en: 'Experience', km: 'បទពិសោធន៍' },
    title: e.title,
    desc: e.shortDesc,
    to: `/experiences/${e.slug}`,
  })),
  ...programmes.map((p) => ({
    type: { en: 'Programme', km: 'កម្មវិធី' },
    title: p.title,
    desc: p.unitName,
    to: `/programmes/${p.slug}`,
  })),
  ...newsArticles.map((n) => ({
    type: { en: 'News', km: 'ព័ត៌មាន' },
    title: n.title,
    desc: n.summary,
    to: `/news/${n.slug}`,
  })),
  ...eventsList.map((e) => ({
    type: { en: 'Event', km: 'ព្រឹត្តិការណ៍' },
    title: e.title,
    desc: e.summary,
    to: `/events/${e.slug}`,
  })),
])

const searchResults = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return searchIndex.value.slice(0, 6)
  return searchIndex.value
    .filter((entry) => {
      const hay = `${entry.type.en} ${entry.type.km} ${entry.title.en} ${entry.title.km} ${entry.desc.en} ${entry.desc.km}`.toLowerCase()
      return hay.includes(q)
    })
    .slice(0, 10)
})

function isChipActive(chip) {
  const q = searchQuery.value.trim().toLowerCase()
  return Boolean(q) && q === t(chip.query).toLowerCase()
}

function toggleQuickChip(chip) {
  if (isChipActive(chip)) {
    searchQuery.value = ''
    return
  }
  searchQuery.value = t(chip.query)
  if (typeof window !== 'undefined' && window.innerWidth <= 768) {
    searchInputRef.value?.blur()
  }
}

function clearSearchQuery() {
  searchQuery.value = ''
  nextTick(() => {
    searchInputRef.value?.focus({ preventScroll: true })
  })
}

function handleSearchSubmit() {
  searchInputRef.value?.blur()
}

function syncVisualViewport() {
  if (typeof window === 'undefined') return
  visualViewportHeight.value = window.visualViewport
    ? `${Math.round(window.visualViewport.height)}px`
    : ''
}

function isNavActive(item) {
  const target = lp(item.path)
  if (item.key === 'home') {
    return route.path === `/${urlLang.value}` || route.path === `/${urlLang.value}/`
  }
  if (item.key === 'about') return route.path.startsWith(`/${urlLang.value}/about`)
  if (item.key === 'business-units') return route.path.startsWith(`/${urlLang.value}/business-units`)
  if (item.key === 'weddings-events') {
    return (
      route.path.startsWith(`/${urlLang.value}/weddings-events`) ||
      route.path.startsWith(`/${urlLang.value}/venues`)
    )
  }
  if (item.key === 'experiences') {
    return (
      route.path.startsWith(`/${urlLang.value}/experiences`) ||
      route.path.startsWith(`/${urlLang.value}/dining`) ||
      route.path.startsWith(`/${urlLang.value}/programmes`)
    )
  }
  if (item.key === 'news-media') {
    return (
      route.path.startsWith(`/${urlLang.value}/news`) ||
      route.path.startsWith(`/${urlLang.value}/events`)
    )
  }
  return route.path.startsWith(target)
}

function closeAll() {
  openMenuKey.value = null
  mobileOpen.value = false
  searchOpen.value = false
}

function handleScroll() {
  isScrolled.value = window.scrollY > 18
}

function handleKeydown(e) {
  if (e.key === 'Escape') {
    closeAll()
  }
}

watch(
  () => route.fullPath,
  () => {
    closeAll()
  },
)

watch([mobileOpen, searchOpen], ([isMobile, isSearch]) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = isMobile || isSearch ? 'hidden' : ''
  }
})

watch(searchOpen, (isOpen) => {
  if (!isOpen) {
    visualViewportHeight.value = ''
    return
  }
  syncVisualViewport()
  nextTick(() => {
    searchInputRef.value?.focus({ preventScroll: true })
  })
})

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', handleKeydown)
  if (typeof window !== 'undefined' && window.visualViewport) {
    window.visualViewport.addEventListener('resize', syncVisualViewport)
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', handleKeydown)
  if (typeof window !== 'undefined' && window.visualViewport) {
    window.visualViewport.removeEventListener('resize', syncVisualViewport)
  }
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <header class="ks-header" :class="{ scrolled: isScrolled }">
    <div class="ks-header-inner">
      <!-- GROUP LOGO (returns to 6-business Landing Page) -->
      <RouterLink to="/" class="ks-brand" :aria-label="t(globalSettings.brand.name)">
        <span class="ks-monogram" aria-hidden="true">KS</span>
        <span class="ks-brand-text">
          <strong class="ks-brand-full">{{ t(globalSettings.brand.name) }}</strong>
          <strong class="ks-brand-short">{{ t(globalSettings.brand.wordmark) }}</strong>
          <small>{{ t(globalSettings.brand.tagline) }}</small>
        </span>
      </RouterLink>

      <!-- MAIN 8-ITEM NAVIGATION (Brief V2, Section 4) -->
      <nav
        class="ks-nav"
        aria-label="Main navigation"
        @mouseleave="openMenuKey = null"
      >
        <div
          v-for="item in mainNavigation"
          :key="item.key"
          class="ks-nav-item"
          :class="{ open: openMenuKey === item.key }"
          @mouseenter="openMenuKey = item.children?.length ? item.key : null"
          @focusin="openMenuKey = item.children?.length ? item.key : null"
        >
          <RouterLink
            :to="lp(item.path)"
            class="ks-nav-link"
            :class="{ active: isNavActive(item) }"
            @click="openMenuKey = null"
          >
            <span class="ks-nav-ico" aria-hidden="true">
              <!-- Home -->
              <svg v-if="item.key === 'home'" viewBox="0 0 20 20" fill="none">
                <path
                  d="M3.5 9.2 10 3.75l6.5 5.45V16a1 1 0 0 1-1 1h-3.75v-4.25h-3.5V17H4.5a1 1 0 0 1-1-1V9.2Z"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linejoin="round"
                />
              </svg>
              <!-- About -->
              <svg v-else-if="item.key === 'about'" viewBox="0 0 20 20" fill="none">
                <circle cx="8" cy="6.75" r="2.75" stroke="currentColor" stroke-width="1.55" />
                <path
                  d="M3.25 16c.5-2.6 2.3-4.1 4.75-4.1s4.25 1.5 4.75 4.1"
                  stroke="currentColor"
                  stroke-width="1.55"
                  stroke-linecap="round"
                />
                <circle cx="14.25" cy="7.75" r="1.9" stroke="currentColor" stroke-width="1.4" />
                <path
                  d="M14.1 12.1c1.5.25 2.6 1.3 2.9 3.1"
                  stroke="currentColor"
                  stroke-width="1.4"
                  stroke-linecap="round"
                />
              </svg>
              <!-- Business Units -->
              <svg v-else-if="item.key === 'business-units'" viewBox="0 0 20 20" fill="none">
                <rect x="3.25" y="3.25" width="5.5" height="5.5" rx="1.2" stroke="currentColor" stroke-width="1.55" />
                <rect x="11.25" y="3.25" width="5.5" height="5.5" rx="1.2" stroke="currentColor" stroke-width="1.55" />
                <rect x="3.25" y="11.25" width="5.5" height="5.5" rx="1.2" stroke="currentColor" stroke-width="1.55" />
                <rect x="11.25" y="11.25" width="5.5" height="5.5" rx="1.2" stroke="currentColor" stroke-width="1.55" />
              </svg>
              <!-- Experiences -->
              <svg v-else-if="item.key === 'experiences'" viewBox="0 0 20 20" fill="none">
                <path
                  d="M10 3.25 11.7 8.3l5.05 1.7-5.05 1.7L10 16.75 8.3 11.7 3.25 10l5.05-1.7L10 3.25Z"
                  stroke="currentColor"
                  stroke-width="1.55"
                  stroke-linejoin="round"
                />
              </svg>
              <!-- Impact -->
              <svg v-else-if="item.key === 'impact'" viewBox="0 0 20 20" fill="none">
                <path
                  d="M10 16.75c3.7-2 5.75-5.2 5.75-9.75-2.9.4-4.75 1.6-5.75 3.45C9 8.6 7.15 7.4 4.25 7c0 4.55 2.05 7.75 5.75 9.75Zm0 0V10"
                  stroke="currentColor"
                  stroke-width="1.55"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <!-- News & Media -->
              <svg v-else-if="item.key === 'news-media'" viewBox="0 0 20 20" fill="none">
                <rect x="3" y="4.5" width="14" height="11" rx="2" stroke="currentColor" stroke-width="1.55" />
                <path d="M6 8h4.5M6 11.25h8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
              </svg>
              <!-- Partnerships -->
              <svg v-else-if="item.key === 'partnerships'" viewBox="0 0 20 20" fill="none">
                <path
                  d="M7.5 11.5 12.5 6.5m-4.1-1.6 1.5-1.5a2.8 2.8 0 0 1 4 4l-1.5 1.5m-1.8 1.8-1.5 1.5a2.8 2.8 0 1 1-4-4l1.5-1.5"
                  stroke="currentColor"
                  stroke-width="1.55"
                  stroke-linecap="round"
                />
              </svg>
              <!-- Contact -->
              <svg v-else viewBox="0 0 20 20" fill="none">
                <path
                  d="M5.6 3.5h2.2l1.1 3-1.45 1.2a9.2 9.2 0 0 0 4.85 4.85l1.2-1.45 3 1.1v2.2a1.6 1.6 0 0 1-1.65 1.6C8.6 16.5 3.5 11.4 3.5 5.15A1.6 1.6 0 0 1 5.1 3.5h.5Z"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linejoin="round"
                />
              </svg>
            </span>
            <span>{{ t(item.label) }}</span>
            <svg
              v-if="item.children?.length"
              class="ks-chev"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 6l4 4 4-4"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </RouterLink>

          <div
            v-if="item.children?.length"
            class="ks-dropdown"
            :class="{ 'align-right': item.key === 'partnerships' || item.key === 'contact' || item.key === 'news-media' }"
          >
            <div class="ks-dropdown-panel">
              <template v-for="child in item.children" :key="child.path">
                <a
                  v-if="child.externalUrl"
                  :href="child.externalUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="ks-dd-link"
                  @click="openMenuKey = null"
                >
                  <span class="ks-dd-title">{{ t(child.label) }} ↗</span>
                  <span v-if="child.desc" class="ks-dd-desc">{{ t(child.desc) }}</span>
                </a>
                <RouterLink
                  v-else
                  :to="lp(child.path)"
                  class="ks-dd-link"
                  @click="openMenuKey = null"
                >
                  <span class="ks-dd-title">{{ t(child.label) }}</span>
                  <span v-if="child.desc" class="ks-dd-desc">{{ t(child.desc) }}</span>
                </RouterLink>
              </template>
            </div>
          </div>
        </div>
      </nav>

      <!-- PERSISTENT HEADER CONTROLS: Search + KH/EN Switcher + Plan Your Visit CTA -->
      <div class="ks-utilities">
        <button
          type="button"
          class="ks-icon-btn"
          :aria-label="isKhmer ? 'ស្វែងរក' : 'Search'"
          @click="searchOpen = true"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" stroke-linecap="round" />
          </svg>
        </button>

        <div class="ks-lang-switch" role="group" aria-label="Language switcher">
          <button
            type="button"
            class="ks-lang-btn"
            :class="{ active: urlLang === 'kh' }"
            @click="switchLang('kh')"
          >
            ខ្មែរ
          </button>
          <button
            type="button"
            class="ks-lang-btn"
            :class="{ active: urlLang === 'en' }"
            @click="switchLang('en')"
          >
            EN
          </button>
        </div>

        <RouterLink :to="lp('/contact/visit')" class="ks-cta-btn">
          {{ isKhmer ? 'រៀបចំដំណើរទស្សនកិច្ច' : 'Plan Your Visit' }}
        </RouterLink>

        <button
          type="button"
          class="ks-mobile-toggle"
          :aria-expanded="mobileOpen"
          :aria-label="isKhmer ? 'បើកម៉ឺនុយ' : 'Toggle menu'"
          @click="mobileOpen = !mobileOpen"
        >
          <span :class="{ open: mobileOpen }"></span>
          <span :class="{ open: mobileOpen }"></span>
        </button>
      </div>
    </div>

    <!-- MOBILE NAVIGATION (Luxury Editorial Full-Height Slide-Over Drawer) -->
    <Teleport to="body">
      <transition name="ks-drawer" :duration="{ enter: 560, leave: 360 }">
        <div
          v-if="mobileOpen"
          class="ks-mobile-backdrop"
          @click.self="mobileOpen = false"
        >
          <aside class="ks-mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile navigation">
            <!-- Drawer Top Brand Bar + Close -->
            <div class="ks-drawer-head">
              <RouterLink :to="lp('')" class="ks-drawer-brand" @click="mobileOpen = false">
                <span class="ks-drawer-monogram" aria-hidden="true">KS</span>
                <span class="ks-drawer-brand-text">
                  <strong>{{ t(globalSettings.brand.name) }}</strong>
                  <small>{{ t(globalSettings.brand.tagline) }}</small>
                </span>
              </RouterLink>

              <button
                type="button"
                class="ks-drawer-close"
                :aria-label="isKhmer ? 'បិទម៉ឺនុយ' : 'Close menu'"
                @click="mobileOpen = false"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" stroke-linecap="round" />
                </svg>
              </button>
            </div>

            <!-- Quick Search Bar Trigger (Top of Drawer) -->
            <div class="ks-drawer-search-wrap">
              <button
                type="button"
                class="ks-drawer-search-bar"
                @click="mobileOpen = false; searchOpen = true"
              >
                <svg class="ks-drawer-search-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-3.5-3.5" stroke-linecap="round" />
                </svg>
                <span class="ks-drawer-search-placeholder">
                  {{ isKhmer ? 'ស្វែងរកទីតាំង ភោជនីយដ្ឋាន ឬកម្មវិធី...' : 'Search units, dining, events...' }}
                </span>
                <span class="ks-drawer-search-cue" aria-hidden="true">→</span>
              </button>
            </div>

            <!-- Scrollable Editorial Menu Items -->
            <nav class="ks-drawer-nav" aria-label="Mobile menu">
              <div
                v-for="(item, idx) in mainNavigation"
                :key="item.key"
                class="ks-drawer-group"
                :class="{ 'is-open': mobileExpandedKey === item.key }"
                :style="{ '--item-delay': `${70 + idx * 32}ms` }"
              >
                <div class="ks-drawer-row">
                  <RouterLink
                    :to="lp(item.path)"
                    class="ks-drawer-link"
                    :class="{ active: isNavActive(item) }"
                    @click="mobileOpen = false"
                  >
                    <span class="ks-drawer-label">{{ t(item.label) }}</span>
                  </RouterLink>

                  <button
                    v-if="item.children?.length"
                    type="button"
                    class="ks-drawer-chevron"
                    :class="{ rotated: mobileExpandedKey === item.key }"
                    :aria-expanded="mobileExpandedKey === item.key"
                    :aria-label="t(item.label)"
                    @click="mobileExpandedKey = mobileExpandedKey === item.key ? null : item.key"
                  >
                    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
                      <path d="M5.5 7.75 10 12.25l4.5-4.5" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                  </button>
                </div>

                <div
                  v-if="item.children?.length"
                  class="ks-drawer-sub-wrap"
                  :class="{ open: mobileExpandedKey === item.key }"
                >
                  <div class="ks-drawer-sub">
                    <template v-for="child in item.children" :key="child.path">
                      <a
                        v-if="child.externalUrl"
                        :href="child.externalUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="ks-drawer-child"
                        @click="mobileOpen = false"
                      >
                        <span>{{ t(child.label) }}</span>
                        <span class="ks-drawer-child-arrow" aria-hidden="true">↗</span>
                      </a>
                      <RouterLink
                        v-else
                        :to="lp(child.path)"
                        class="ks-drawer-child"
                        @click="mobileOpen = false"
                      >
                        <span>{{ t(child.label) }}</span>
                        <span class="ks-drawer-child-arrow" aria-hidden="true">→</span>
                      </RouterLink>
                    </template>
                  </div>
                </div>
              </div>
            </nav>

            <!-- Pinned Luxury Footer -->
            <div class="ks-drawer-foot">
              <div class="ks-drawer-lang-segment" role="group" :aria-label="isKhmer ? 'ប្ដូរភាសា' : 'Language switcher'">
                <button
                  type="button"
                  class="ks-drawer-lang-opt is-kh-label"
                  :class="{ active: urlLang === 'kh' }"
                  :aria-pressed="urlLang === 'kh'"
                  @click="switchLang('kh')"
                >
                  <span class="ks-drawer-lang-dot" aria-hidden="true"></span>
                  <span>ភាសាខ្មែរ</span>
                </button>
                <button
                  type="button"
                  class="ks-drawer-lang-opt"
                  :class="{ active: urlLang === 'en' }"
                  :aria-pressed="urlLang === 'en'"
                  @click="switchLang('en')"
                >
                  <span class="ks-drawer-lang-dot" aria-hidden="true"></span>
                  <span>English</span>
                </button>
              </div>

              <RouterLink
                :to="lp('/contact/visit')"
                class="ks-drawer-cta"
                @click="mobileOpen = false"
              >
                <span>{{ isKhmer ? 'រៀបចំដំណើរទស្សនកិច្ច' : 'Plan Your Visit' }}</span>
                <span class="ks-drawer-cta-arrow" aria-hidden="true">→</span>
              </RouterLink>
            </div>
          </aside>
        </div>
      </transition>
    </Teleport>

    <!-- QUICK SITE SEARCH OVERLAY (Luxury Deep Burgundy & Antique Gold) -->
    <Teleport to="body">
      <transition name="ks-search-sheet" :duration="{ enter: 360, leave: 240 }">
        <div
          v-if="searchOpen"
          class="ks-search-backdrop"
          :style="visualViewportHeight ? { '--ks-vv-height': visualViewportHeight } : null"
          @click.self="searchOpen = false"
        >
          <div class="ks-search-modal" role="dialog" aria-modal="true" aria-label="Search Koh Slaket Group">
            <form class="ks-search-bar" @submit.prevent="handleSearchSubmit">
              <div class="ks-search-input-wrap">
                <svg class="ks-search-lead-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-3.5-3.5" stroke-linecap="round" />
                </svg>
                <input
                  ref="searchInputRef"
                  v-model="searchQuery"
                  type="search"
                  inputmode="search"
                  enterkeyhint="search"
                  autocomplete="off"
                  autocorrect="off"
                  spellcheck="false"
                  :placeholder="
                    isKhmer
                      ? 'ស្វែងរកទីតាំង ភោជនីយដ្ឋាន ឬកម្មវិធី...'
                      : 'Search units, dining, wellness, events...'
                  "
                />
                <button
                  v-if="searchQuery"
                  type="button"
                  class="ks-search-clear"
                  :aria-label="isKhmer ? 'សម្អាត' : 'Clear search'"
                  @click="clearSearchQuery"
                >
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                    <path d="M6 6l8 8M14 6l-8 8" stroke-linecap="round" />
                  </svg>
                </button>
              </div>
              <button
                type="button"
                class="ks-search-close"
                :aria-label="isKhmer ? 'បិទ' : 'Close search'"
                @click="searchOpen = false"
              >
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
                  <path d="M5 5l10 10M15 5l-10 10" stroke-linecap="round" />
                </svg>
              </button>
            </form>

            <div class="ks-search-chips" role="group" :aria-label="isKhmer ? 'ពាក្យស្វែងរករហ័ស' : 'Quick search topics'">
              <button
                v-for="chip in quickSearchChips"
                :key="chip.key"
                type="button"
                class="ks-search-chip"
                :class="{ active: isChipActive(chip) }"
                @click="toggleQuickChip(chip)"
              >
                {{ t(chip.label) }}
              </button>
            </div>

            <div class="ks-search-meta">
              <span v-if="!searchQuery.trim()">
                {{ isKhmer ? 'ទំព័រពេញនិយម' : 'Popular Destinations' }}
              </span>
              <span v-else>
                {{ isKhmer ? `លទ្ធផល ${searchResults.length}` : `${searchResults.length} results` }}
              </span>
            </div>

            <div class="ks-search-results">
              <template v-for="(item, idx) in searchResults" :key="item.to">
                <a
                  v-if="item.externalUrl"
                  :href="item.externalUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="ks-search-item"
                  :style="{ '--idx': idx }"
                  @click="searchOpen = false"
                >
                  <div class="ks-search-item-body">
                    <span class="ks-search-type">{{ t(item.type) }}</span>
                    <strong>{{ t(item.title) }}</strong>
                    <p>{{ t(item.desc) }}</p>
                  </div>
                  <span class="ks-search-arrow" aria-hidden="true">↗</span>
                </a>
                <RouterLink
                  v-else
                  :to="lp(item.to)"
                  class="ks-search-item"
                  :style="{ '--idx': idx }"
                  @click="searchOpen = false"
                >
                  <div class="ks-search-item-body">
                    <span class="ks-search-type">{{ t(item.type) }}</span>
                    <strong>{{ t(item.title) }}</strong>
                    <p>{{ t(item.desc) }}</p>
                  </div>
                  <span class="ks-search-arrow" aria-hidden="true">→</span>
                </RouterLink>
              </template>
              <p v-if="!searchResults.length" class="ks-search-empty">
                {{ isKhmer ? 'មិនមានលទ្ធផលដែលត្រូវនឹងពាក្យស្វែងរកទេ។' : 'No matching pages found.' }}
              </p>
            </div>
          </div>
        </div>
      </transition>
    </Teleport>
  </header>
</template>

<style scoped>
.ks-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 70;
  padding: 0;
  background-color: rgba(72, 29, 41, 0.96);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1.5px solid rgba(201, 161, 82, 0.5);
  box-shadow: 0 6px 24px rgba(24, 9, 14, 0.22);
  pointer-events: auto;
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}

.ks-header.scrolled {
  background-color: rgba(72, 29, 41, 0.99);
  border-bottom-color: #a67c35;
  box-shadow: 0 10px 32px rgba(20, 7, 12, 0.34);
}

.ks-header-inner {
  width: 100%;
  max-width: 1460px;
  margin: 0 auto;
  padding: 0 28px;
  height: 74px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  transition: height 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.ks-header.scrolled .ks-header-inner {
  height: 64px;
}

.ks-brand {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  flex-shrink: 0;
  min-width: 0;
}

.ks-monogram {
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  border-radius: 9px;
  background: transparent;
  color: #e2be76;
  border: 1px solid #c9a152;
  display: grid;
  place-items: center;
  font-family: var(--font-display-en);
  font-size: 0.98rem;
  font-weight: 700;
}

.ks-brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
  min-width: 0;
}

.ks-brand-text strong {
  font-family: var(--font-display-en);
  font-size: 1.06rem;
  color: #e2be76;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ks-brand-short {
  display: none;
}

html[lang='km'] .ks-brand-text strong {
  font-family: var(--font-display-km);
  font-size: 0.9rem;
  font-weight: 400;
}

.ks-brand-text small {
  font-size: 0.64rem;
  letter-spacing: 0.11em;
  text-transform: uppercase;
  color: #c9a152;
}

html[lang='km'] .ks-brand-text small {
  text-transform: none;
  letter-spacing: 0;
  font-size: 0.68rem;
}

.ks-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  flex-shrink: 1;
}

.ks-nav-item {
  position: relative;
}

.ks-nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 8px 8px;
  border-radius: 6px;
  border: none;
  font-size: 0.81rem;
  font-weight: 500;
  color: rgba(232, 202, 137, 0.86);
  white-space: nowrap;
  transition: color 0.2s ease;
}

.ks-nav-link::after {
  content: '';
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: 2px;
  height: 1.5px;
  background-color: #e2be76;
  transform: scaleX(0);
  transform-origin: center;
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}

html[lang='km'] .ks-nav-link {
  font-size: 0.82rem;
  padding: 8px 9px;
  letter-spacing: 0;
}

.ks-nav-ico {
  display: none;
}

.ks-nav-ico svg {
  width: 13px;
  height: 13px;
}

.ks-nav-link:hover,
.ks-nav-link.active {
  color: #f6e1b2;
  background-color: transparent;
}

.ks-nav-link:hover::after,
.ks-nav-link.active::after {
  transform: scaleX(1);
}

.ks-chev {
  width: 11px;
  height: 11px;
  color: #c9a152;
  opacity: 0.78;
  transition: transform 0.2s ease, color 0.2s ease;
}

.ks-nav-item.open .ks-chev {
  transform: rotate(180deg);
}

.ks-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  padding-top: 12px;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transform: translateY(6px);
  transition: opacity 0.18s ease, transform 0.18s ease, visibility 0.18s ease;
}

.ks-dropdown.align-right {
  left: auto;
  right: 0;
}

.ks-nav-item.open .ks-dropdown {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: translateY(0);
}

.ks-dropdown-panel {
  min-width: 265px;
  background: linear-gradient(170deg, #481d29 0%, #3a1520 100%);
  border: 1px solid rgba(201, 161, 82, 0.4);
  border-radius: 14px;
  padding: 10px;
  box-shadow: 0 22px 54px rgba(18, 6, 10, 0.44);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ks-dd-link {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 9px 12px;
  border-radius: 9px;
  transition: background-color 0.16s ease;
}

.ks-dd-link:hover {
  background-color: rgba(226, 190, 118, 0.12);
}

.ks-dd-title {
  font-size: 0.85rem;
  font-weight: 700;
  color: #e8ca89;
}

.ks-dd-desc {
  font-size: 0.74rem;
  color: rgba(226, 190, 118, 0.78);
  line-height: 1.4;
}

.ks-utilities {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.ks-icon-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid transparent;
  background-color: transparent;
  color: #e2be76;
  display: grid;
  place-items: center;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.ks-icon-btn svg {
  width: 16px;
  height: 16px;
}

.ks-icon-btn:hover {
  background-color: rgba(226, 190, 118, 0.14);
  color: #f6e1b2;
  border-color: rgba(226, 190, 118, 0.35);
}

.ks-lang-switch {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  background: transparent;
  border: none;
  border-left: 1px solid rgba(201, 161, 82, 0.28);
  border-right: 1px solid rgba(201, 161, 82, 0.28);
  border-radius: 0;
  padding: 0 8px;
}

.ks-lang-btn {
  border: none;
  background: transparent;
  padding: 4px 6px;
  border-radius: 0;
  border-bottom: 1.5px solid transparent;
  font-size: 0.78rem;
  font-weight: 600;
  color: rgba(226, 190, 118, 0.58);
  transition: color 0.2s ease, border-color 0.2s ease;
}

.ks-lang-btn:hover {
  color: #e8ca89;
}

.ks-lang-btn.active {
  background: transparent;
  color: #f6e1b2;
  border-bottom-color: #e2be76;
}

.ks-cta-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 9px 18px;
  border-radius: 999px;
  background: linear-gradient(135deg, #d1a554 0%, #a67c35 100%);
  border: 1px solid rgba(232, 202, 137, 0.7);
  color: #272024;
  font-size: 0.79rem;
  font-weight: 700;
  white-space: nowrap;
  transition: background 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.ks-cta-btn:hover {
  background: linear-gradient(135deg, #d6ad5e 0%, #b5893c 100%);
  border-color: #d6ad5e;
  box-shadow: 0 8px 20px rgba(166, 124, 53, 0.34);
  transform: translateY(-1px);
}

.ks-mobile-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  width: 40px;
  height: 40px;
  padding: 0 10px;
  border: 1px solid transparent;
  border-radius: 10px;
  background-color: transparent;
  transition: background-color 0.2s ease;
}

.ks-mobile-toggle:hover {
  background-color: rgba(226, 190, 118, 0.12);
}

.ks-mobile-toggle span {
  display: block;
  height: 2px;
  width: 100%;
  background-color: #e2be76;
  transition: transform 0.22s ease;
}

.ks-mobile-toggle span.open:first-child {
  transform: translateY(4px) rotate(45deg);
}

.ks-mobile-toggle span.open:last-child {
  transform: translateY(-4px) rotate(-45deg);
}

.ks-mobile-backdrop {
  pointer-events: auto;
  position: fixed;
  inset: 0;
  background-color: rgba(20, 7, 12, 0.62);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  z-index: 120;
  display: flex;
  justify-content: flex-end;
}

.ks-mobile-drawer {
  pointer-events: auto;
  width: min(88vw, 390px);
  height: 100vh;
  height: 100dvh;
  background: linear-gradient(180deg, #481d29 0%, #3a1520 100%);
  color: #e2be76;
  border-left: 1.5px solid rgba(212, 172, 94, 0.34);
  box-shadow: -24px 0 64px rgba(16, 5, 9, 0.48);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  will-change: transform;
}

.ks-drawer-head {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: max(18px, env(safe-area-inset-top)) 20px 16px 24px;
  border-bottom: 1px solid rgba(212, 172, 94, 0.22);
}

.ks-drawer-brand {
  display: flex;
  align-items: center;
  gap: 11px;
  min-width: 0;
}

.ks-drawer-monogram {
  width: 36px;
  height: 36px;
  border-radius: 9px;
  background-color: #36141e;
  border: 1.5px solid #d4ac5e;
  color: #e2be76;
  font-family: var(--font-display-en);
  font-size: 0.94rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.ks-drawer-brand-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.ks-drawer-brand-text strong {
  font-family: var(--font-display-en);
  font-size: 0.98rem;
  color: #e8ca89;
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

html[lang='km'] .ks-drawer-brand-text strong {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: 0.88rem;
  line-height: 1.4;
}

.ks-drawer-brand-text small {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(212, 172, 94, 0.78);
  margin-top: 2px;
}

.ks-drawer-close {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid rgba(212, 172, 94, 0.36);
  background-color: rgba(212, 172, 94, 0.08);
  color: #e2be76;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.ks-drawer-close svg {
  width: 18px;
  height: 18px;
}

.ks-drawer-close:hover {
  background-color: #d4ac5e;
  border-color: #d4ac5e;
  color: #36141e;
  transform: rotate(90deg);
}

.ks-drawer-search-wrap {
  flex-shrink: 0;
  padding: 14px 20px 12px;
  border-bottom: 1px solid rgba(212, 172, 94, 0.16);
}

.ks-drawer-search-bar {
  width: 100%;
  min-height: 46px;
  padding: 0 14px;
  border-radius: 12px;
  background: rgba(20, 6, 10, 0.46);
  border: 1px solid rgba(226, 190, 118, 0.34);
  display: flex;
  align-items: center;
  gap: 10px;
  text-align: left;
  color: rgba(243, 221, 176, 0.86);
  transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease, transform 0.15s ease;
}

.ks-drawer-search-bar:hover,
.ks-drawer-search-bar:active {
  border-color: rgba(226, 190, 118, 0.72);
  background: rgba(20, 6, 10, 0.62);
  color: #fbf2de;
}

.ks-drawer-search-ico {
  width: 18px;
  height: 18px;
  color: #e2be76;
  flex-shrink: 0;
}

.ks-drawer-search-placeholder {
  flex: 1;
  min-width: 0;
  font-size: 0.86rem;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

html[lang='km'] .ks-drawer-search-placeholder {
  font-size: 0.84rem;
  letter-spacing: 0;
}

.ks-drawer-search-cue {
  color: rgba(226, 190, 118, 0.72);
  font-size: 0.9rem;
  flex-shrink: 0;
}

.ks-drawer-nav {
  flex: 1;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: 12px 24px 20px;
  display: flex;
  flex-direction: column;
}

.ks-drawer-group {
  border-bottom: 1px solid rgba(212, 172, 94, 0.15);
}

.ks-drawer-group:last-child {
  border-bottom: none;
}

.ks-drawer-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 54px;
}

.ks-drawer-link {
  flex: 1;
  display: flex;
  align-items: baseline;
  gap: 14px;
  padding: 12px 0;
  color: #e2be76;
  transition: color 0.2s ease, transform 0.2s ease;
}

.ks-drawer-num {
  font-family: var(--font-display-en);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: rgba(212, 172, 94, 0.65);
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
}

.ks-drawer-label {
  font-family: var(--font-display-en);
  font-size: 1.22rem;
  font-weight: 600;
  line-height: 1.28;
  letter-spacing: -0.01em;
}

html[lang='km'] .ks-drawer-label {
  font-family: var(--font-body-km);
  font-size: 1.02rem;
  font-weight: 700;
  letter-spacing: 0;
  line-height: 1.5;
}

.ks-drawer-link:hover,
.ks-drawer-link.active {
  color: #f8e4b6;
}

.ks-drawer-link:hover {
  transform: translateX(3px);
}

.ks-drawer-link.active .ks-drawer-num {
  color: #f8e4b6;
}

.ks-drawer-chevron {
  width: 44px;
  height: 44px;
  margin-right: -10px;
  border: none;
  background: transparent;
  color: #d4ac5e;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: color 0.2s ease, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.ks-drawer-chevron svg {
  width: 19px;
  height: 19px;
}

.ks-drawer-chevron.rotated {
  color: #f8e4b6;
  transform: rotate(180deg);
}

.ks-drawer-sub-wrap {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.ks-drawer-sub-wrap.open {
  grid-template-rows: 1fr;
}

.ks-drawer-sub {
  overflow: hidden;
  display: flex;
  flex-direction: column;
  margin-left: 26px;
  border-left: 1.5px solid rgba(212, 172, 94, 0.45);
  padding-left: 16px;
}

.ks-drawer-sub-wrap.open .ks-drawer-sub {
  padding-bottom: 14px;
}

.ks-drawer-child {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 40px;
  padding: 6px 0;
  font-size: 0.92rem;
  font-weight: 500;
  color: rgba(226, 190, 118, 0.88);
  transition: color 0.18s ease, transform 0.18s ease;
}

.ks-drawer-child:hover {
  color: #fae8be;
  transform: translateX(4px);
}

.ks-drawer-child-arrow {
  font-size: 0.85rem;
  color: #d4ac5e;
  flex-shrink: 0;
}

.ks-drawer-foot {
  flex-shrink: 0;
  padding: 16px 24px max(22px, env(safe-area-inset-bottom));
  border-top: 1px solid rgba(212, 172, 94, 0.24);
  background-color: #36141e;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ks-drawer-lang-segment {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 5px;
  padding: 4px;
  border-radius: 12px;
  background: rgba(20, 6, 10, 0.5);
  border: 1px solid rgba(226, 190, 118, 0.28);
}

.ks-drawer-lang-opt {
  min-height: 42px;
  padding: 8px 10px;
  border-radius: 9px;
  border: 1px solid transparent;
  background: transparent;
  color: rgba(226, 190, 118, 0.74);
  font-size: 0.88rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
}

.ks-drawer-lang-opt.is-kh-label {
  font-family: var(--font-body-km), sans-serif;
  letter-spacing: 0;
  font-size: 0.88rem;
}

.ks-drawer-lang-opt:hover {
  color: #f6e1b2;
  background: rgba(226, 190, 118, 0.08);
}

.ks-drawer-lang-opt.active {
  background: rgba(226, 190, 118, 0.22);
  border-color: rgba(226, 190, 118, 0.68);
  color: #fff4d6;
  font-weight: 700;
  box-shadow: 0 3px 12px rgba(0, 0, 0, 0.24);
}

.ks-drawer-lang-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(226, 190, 118, 0.32);
  transition: background-color 0.2s ease, box-shadow 0.2s ease;
}

.ks-drawer-lang-opt.active .ks-drawer-lang-dot {
  background: #e8ca89;
  box-shadow: 0 0 8px rgba(232, 202, 137, 0.85);
}

.ks-drawer-cta {
  width: 100%;
  min-height: 48px;
  padding: 12px 20px;
  border-radius: 10px;
  background: linear-gradient(135deg, #d4ac5e 0%, #e4c17a 100%);
  color: #36141e;
  font-size: 0.92rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
}

.ks-drawer-cta-arrow {
  color: #36141e;
  font-size: 1.05rem;
  transition: transform 0.2s ease;
}

.ks-drawer-cta:hover {
  filter: brightness(1.05);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.28);
}

.ks-drawer-cta:hover .ks-drawer-cta-arrow {
  transform: translateX(4px);
}

/* Smooth Luxury Slide-In & Slide-Out Motion + Staggered Menu Cascade */
.ks-drawer-enter-active {
  transition: opacity 0.36s ease;
}

.ks-drawer-leave-active {
  transition: opacity 0.32s ease;
}

.ks-drawer-enter-active .ks-mobile-drawer {
  transition: transform 0.44s cubic-bezier(0.16, 1, 0.3, 1);
}

.ks-drawer-leave-active .ks-mobile-drawer {
  transition: transform 0.34s cubic-bezier(0.4, 0, 0.2, 1);
}

.ks-drawer-enter-active .ks-drawer-search-wrap {
  transition:
    opacity 0.36s cubic-bezier(0.16, 1, 0.3, 1) 45ms,
    transform 0.4s cubic-bezier(0.16, 1, 0.3, 1) 45ms;
}

.ks-drawer-enter-active .ks-drawer-group {
  transition:
    opacity 0.38s cubic-bezier(0.16, 1, 0.3, 1) var(--item-delay, 80ms),
    transform 0.42s cubic-bezier(0.16, 1, 0.3, 1) var(--item-delay, 80ms);
}

.ks-drawer-enter-active .ks-drawer-foot {
  transition:
    opacity 0.38s cubic-bezier(0.16, 1, 0.3, 1) 200ms,
    transform 0.42s cubic-bezier(0.16, 1, 0.3, 1) 200ms;
}

.ks-drawer-enter-from,
.ks-drawer-leave-to {
  opacity: 0;
}

.ks-drawer-enter-from .ks-mobile-drawer,
.ks-drawer-leave-to .ks-mobile-drawer {
  transform: translate3d(100%, 0, 0);
}

.ks-drawer-enter-from .ks-drawer-search-wrap {
  opacity: 0;
  transform: translate3d(0, 8px, 0);
}

.ks-drawer-enter-from .ks-drawer-group {
  opacity: 0;
  transform: translate3d(22px, 0, 0);
}

.ks-drawer-enter-from .ks-drawer-foot {
  opacity: 0;
  transform: translate3d(0, 14px, 0);
}

@media (prefers-reduced-motion: reduce) {
  .ks-drawer-enter-active,
  .ks-drawer-leave-active,
  .ks-drawer-enter-active .ks-mobile-drawer,
  .ks-drawer-leave-active .ks-mobile-drawer,
  .ks-drawer-enter-active .ks-drawer-search-wrap,
  .ks-drawer-enter-active .ks-drawer-group,
  .ks-drawer-enter-active .ks-drawer-foot {
    transition: none !important;
  }
}

/* SEARCH MODAL — LUXURY DEEP BURGUNDY & ANTIQUE GOLD */
.ks-search-backdrop {
  pointer-events: auto;
  position: fixed;
  inset: 0;
  color-scheme: dark;
  background-color: rgba(18, 6, 10, 0.72);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  z-index: 1001;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 88px 16px 24px;
}

.ks-search-modal {
  color-scheme: dark;
  width: 100%;
  max-width: 660px;
  max-height: min(80vh, 82dvh);
  display: flex;
  flex-direction: column;
  background: linear-gradient(168deg, #481d29 0%, #3a1520 58%, #2e1019 100%);
  border-radius: 18px;
  border: 1px solid rgba(226, 190, 118, 0.34);
  box-shadow: 0 28px 72px rgba(12, 4, 7, 0.56);
  color: #f7f2e8;
  overflow: hidden;
}

.ks-search-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  border-bottom: 1px solid rgba(226, 190, 118, 0.22);
  flex-shrink: 0;
}

.ks-search-input-wrap {
  display: contents;
}

.ks-search-lead-ico {
  width: 20px;
  height: 20px;
  color: #e2be76;
  flex-shrink: 0;
}

.ks-search-bar input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  font-size: 16px;
  line-height: 1.5;
  color: #fbf5e8;
  caret-color: #e2be76;
  color-scheme: dark;
  background: transparent;
  font-family: inherit;
}

.ks-search-bar input::placeholder {
  color: rgba(226, 190, 118, 0.62);
}

.ks-search-bar input::-webkit-search-decoration,
.ks-search-bar input::-webkit-search-cancel-button,
.ks-search-bar input::-webkit-search-results-button,
.ks-search-bar input::-webkit-search-results-decoration {
  -webkit-appearance: none;
  appearance: none;
  display: none;
}

.ks-search-clear {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: none;
  background: rgba(226, 190, 118, 0.14);
  color: #e8ca89;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  cursor: pointer;
  transition: background-color 0.18s ease, color 0.18s ease;
}

.ks-search-clear svg {
  width: 14px;
  height: 14px;
}

.ks-search-clear:hover {
  background: rgba(226, 190, 118, 0.26);
  color: #fbf5e8;
}

.ks-search-close {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid rgba(226, 190, 118, 0.35);
  background: rgba(226, 190, 118, 0.08);
  color: #e8ca89;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;
}

.ks-search-close svg {
  width: 16px;
  height: 16px;
}

.ks-search-close:hover {
  border-color: #e2be76;
  background: rgba(226, 190, 118, 0.18);
  color: #f6e1b2;
}

/* Quick-tap chips */
.ks-search-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 12px 18px;
  border-bottom: 1px solid rgba(226, 190, 118, 0.14);
  flex-shrink: 0;
}

.ks-search-chip {
  flex-shrink: 0;
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid rgba(226, 190, 118, 0.32);
  background: rgba(226, 190, 118, 0.08);
  color: #e8ca89;
  font-size: 0.78rem;
  font-weight: 500;
  line-height: 1.3;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.15s ease;
}

html[lang='km'] .ks-search-chip {
  font-size: 0.82rem;
  letter-spacing: 0;
  line-height: 1.45;
}

.ks-search-chip:hover {
  border-color: rgba(226, 190, 118, 0.65);
  background: rgba(226, 190, 118, 0.16);
  color: #f6e1b2;
}

.ks-search-chip.active {
  background: linear-gradient(135deg, #c69a4a 0%, #a67c35 100%);
  border-color: #e2be76;
  color: #272024;
  font-weight: 700;
}

.ks-search-chip:active {
  transform: scale(0.97);
}

.ks-search-meta {
  padding: 12px 20px 6px;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(226, 190, 118, 0.7);
  flex-shrink: 0;
}

html[lang='km'] .ks-search-meta {
  font-size: 0.76rem;
  letter-spacing: 0;
  text-transform: none;
}

.ks-search-results {
  max-height: 56vh;
  overflow-y: auto;
  padding: 4px 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  -webkit-overflow-scrolling: touch;
}

.ks-search-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  padding: 13px 16px;
  border-radius: 10px;
  border-bottom: 1px solid rgba(226, 190, 118, 0.12);
  text-decoration: none;
  transition: background-color 0.18s ease, border-color 0.18s ease;
}

.ks-search-item:last-child {
  border-bottom-color: transparent;
}

.ks-search-item:hover,
.ks-search-item:focus-visible {
  background-color: rgba(226, 190, 118, 0.1);
}

.ks-search-item-body {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
  flex: 1;
}

.ks-search-type {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #d4ac5e;
}

html[lang='km'] .ks-search-type {
  font-size: 0.74rem;
  letter-spacing: 0;
  text-transform: none;
}

.ks-search-item strong {
  font-size: 0.96rem;
  font-weight: 600;
  color: #f3ddb0;
  line-height: 1.4;
}

html[lang='km'] .ks-search-item strong {
  font-size: 0.94rem;
  line-height: 1.62;
  font-weight: 500;
}

.ks-search-item p {
  font-size: 0.82rem;
  color: rgba(247, 242, 232, 0.74);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin: 0;
}

html[lang='km'] .ks-search-item p {
  font-size: 0.82rem;
  line-height: 1.68;
}

.ks-search-arrow {
  color: #e2be76;
  font-size: 1rem;
  flex-shrink: 0;
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), color 0.2s ease;
}

.ks-search-item:hover .ks-search-arrow {
  transform: translateX(3px);
  color: #f6e1b2;
}

.ks-search-empty {
  padding: 28px 18px;
  text-align: center;
  color: rgba(226, 190, 118, 0.82);
  font-size: 0.9rem;
}

/* Search sheet transition */
.ks-search-sheet-enter-active,
.ks-search-sheet-leave-active {
  transition: opacity 0.26s ease;
}

.ks-search-sheet-enter-active .ks-search-modal {
  transition: transform 0.34s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.26s ease;
}

.ks-search-sheet-leave-active .ks-search-modal {
  transition: transform 0.22s cubic-bezier(0.4, 0, 1, 1), opacity 0.2s ease;
}

.ks-search-sheet-enter-from,
.ks-search-sheet-leave-to {
  opacity: 0;
}

.ks-search-sheet-enter-from .ks-search-modal,
.ks-search-sheet-leave-to .ks-search-modal {
  transform: translateY(-16px) scale(0.985);
  opacity: 0;
}

.ks-search-sheet-enter-active .ks-search-item {
  transition: opacity 0.28s ease calc(min(var(--idx, 0), 6) * 32ms),
    transform 0.32s cubic-bezier(0.22, 1, 0.36, 1) calc(min(var(--idx, 0), 6) * 32ms),
    background-color 0.18s ease;
}

.ks-search-sheet-enter-from .ks-search-item {
  opacity: 0;
  transform: translateY(8px);
}

@media (prefers-reduced-motion: reduce) {
  .ks-search-sheet-enter-active,
  .ks-search-sheet-leave-active,
  .ks-search-sheet-enter-active .ks-search-modal,
  .ks-search-sheet-leave-active .ks-search-modal,
  .ks-search-sheet-enter-active .ks-search-item {
    transition: none !important;
  }
}

@media (max-width: 1480px) {
  .ks-header-inner {
    padding: 0 20px;
    gap: 12px;
  }

  .ks-brand-text strong {
    font-size: 0.94rem;
  }

  html[lang='km'] .ks-brand-text strong {
    font-size: 0.82rem;
  }

  .ks-nav-link {
    padding: 8px 7px;
    font-size: 0.78rem;
    gap: 3.5px;
  }

  html[lang='km'] .ks-nav-link {
    padding: 8px 6.5px;
    font-size: 0.77rem;
  }

  .ks-cta-btn {
    padding: 8px 14px;
    font-size: 0.75rem;
  }
}

@media (max-width: 1380px) {
  .ks-nav-ico {
    display: none;
  }
}

@media (max-width: 1320px) {
  .ks-brand-text small {
    display: none;
  }
}

@media (max-width: 1240px) {
  .ks-header {
    padding: 0;
  }

  .ks-header-inner {
    height: 64px;
    padding: 0 18px;
    border-radius: 0;
  }

  .ks-header.scrolled .ks-header-inner {
    height: 60px;
  }

  .ks-nav,
  .ks-cta-btn {
    display: none;
  }

  .ks-mobile-toggle {
    display: flex;
  }
}

@media (max-width: 768px) {
  .ks-icon-btn {
    width: 38px;
    height: 38px;
    border: 1px solid rgba(226, 190, 118, 0.34);
    background-color: rgba(226, 190, 118, 0.09);
    color: #f0d394;
  }

  .ks-lang-switch {
    padding: 3px;
    gap: 2px;
    border: 1px solid rgba(226, 190, 118, 0.36);
    border-radius: 999px;
    background-color: rgba(22, 7, 12, 0.44);
  }

  .ks-lang-btn {
    min-height: 30px;
    min-width: 36px;
    padding: 0 9px;
    border-radius: 999px;
    border-bottom: none;
    font-size: 0.74rem;
    font-weight: 600;
    color: rgba(232, 202, 137, 0.76);
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .ks-lang-btn.active {
    background: linear-gradient(135deg, #d8b062 0%, #b5893c 100%);
    color: #2a0f17;
    font-weight: 700;
    border-bottom: none;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
  }
}

@media (max-width: 640px) {
  .ks-header {
    padding: 0;
  }

  .ks-header.scrolled {
    padding-top: 0;
  }

  .ks-header-inner {
    height: 58px;
    padding: 0 12px 0 16px;
    border-radius: 0;
    gap: 8px;
  }

  .ks-header.scrolled .ks-header-inner {
    height: 56px;
  }

  .ks-brand {
    flex: 1 1 auto;
    gap: 8px;
  }

  .ks-monogram {
    width: 32px;
    height: 32px;
    font-size: 0.86rem;
    border-radius: 8px;
  }

  .ks-brand-text strong {
    font-size: 0.9rem;
  }

  html[lang='km'] .ks-brand-text strong {
    font-size: 0.8rem;
  }

  .ks-utilities {
    gap: 7px;
  }

  .ks-icon-btn {
    width: 36px;
    height: 36px;
  }

  .ks-lang-btn {
    min-height: 28px;
    min-width: 34px;
    padding: 0 8px;
    font-size: 0.72rem;
  }

  .ks-mobile-toggle {
    width: 38px;
    height: 38px;
    padding: 0 9px;
  }

  .ks-mobile-drawer {
    width: min(92vw, 390px);
  }

  .ks-drawer-head {
    padding: max(16px, env(safe-area-inset-top)) 18px 14px 20px;
  }

  .ks-drawer-search-wrap {
    padding: 12px 18px 10px;
  }

  .ks-drawer-nav {
    padding: 10px 20px 18px;
  }

  .ks-drawer-foot {
    padding: 14px 20px max(20px, env(safe-area-inset-bottom));
  }

  .ks-search-backdrop {
    padding: 0;
    align-items: stretch;
    height: var(--ks-vv-height, 100dvh);
  }

  .ks-search-modal {
    max-width: 100%;
    height: 100%;
    max-height: 100%;
    border-radius: 0;
    border: none;
  }

  .ks-search-bar {
    gap: 10px;
    padding: max(12px, env(safe-area-inset-top)) 14px 12px;
  }

  .ks-search-input-wrap {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 46px;
    padding: 0 12px;
    border-radius: 12px;
    background: rgba(20, 6, 10, 0.5);
    border: 1px solid rgba(226, 190, 118, 0.36);
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }

  .ks-search-input-wrap:focus-within {
    border-color: #e2be76;
    box-shadow: 0 0 0 3px rgba(226, 190, 118, 0.14);
  }

  .ks-search-close {
    width: 40px;
    height: 40px;
  }

  .ks-search-chips {
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
    padding: 12px 16px;
  }

  .ks-search-chips::-webkit-scrollbar {
    display: none;
  }

  .ks-search-chip {
    min-height: 36px;
    padding: 7px 14px;
    font-size: 0.82rem;
  }

  .ks-search-results {
    max-height: none;
    flex: 1;
    padding: 8px 14px max(18px, env(safe-area-inset-bottom));
  }

  .ks-search-item:active {
    background-color: rgba(226, 190, 118, 0.16);
  }

  .ks-search-sheet-enter-from .ks-search-modal,
  .ks-search-sheet-leave-to .ks-search-modal {
    transform: translateY(18px);
    opacity: 0;
  }
}

@media (max-width: 480px) {
  .ks-brand-full {
    display: none;
  }

  .ks-brand-short {
    display: block;
    font-size: 0.95rem;
  }

  html[lang='km'] .ks-brand-short {
    font-size: 0.88rem;
  }
}

@media (max-width: 400px) {
  .ks-header {
    padding: 0;
  }

  .ks-header-inner {
    padding: 0 8px 0 12px;
    gap: 6px;
  }

  .ks-brand-short {
    font-size: 0.86rem;
  }

  html[lang='km'] .ks-brand-short {
    font-size: 0.8rem;
  }

  .ks-monogram {
    width: 30px;
    height: 30px;
    font-size: 0.8rem;
  }

  .ks-icon-btn {
    width: 34px;
    height: 34px;
  }

  .ks-lang-switch {
    padding: 2px;
  }

  .ks-lang-btn {
    min-height: 26px;
    min-width: 32px;
    padding: 0 7px;
    font-size: 0.69rem;
  }

  .ks-mobile-toggle {
    width: 36px;
    height: 36px;
    padding: 0 8px;
  }
}
</style>
