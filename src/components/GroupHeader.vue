<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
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
      const hay = `${entry.title.en} ${entry.title.km} ${entry.desc.en} ${entry.desc.km}`.toLowerCase()
      return hay.includes(q)
    })
    .slice(0, 8)
})

function isNavActive(item) {
  const target = lp(item.path)
  if (item.key === 'home') {
    return route.path === `/${urlLang.value}` || route.path === `/${urlLang.value}/`
  }
  if (item.key === 'about') return route.path.startsWith(`/${urlLang.value}/about`)
  if (item.key === 'business-units') return route.path.startsWith(`/${urlLang.value}/business-units`)
  if (item.key === 'experiences') {
    return (
      route.path.startsWith(`/${urlLang.value}/experiences`) ||
      route.path.startsWith(`/${urlLang.value}/dining`) ||
      route.path.startsWith(`/${urlLang.value}/venues`) ||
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

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', handleKeydown)
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <header class="ks-header" :class="{ scrolled: isScrolled }">
    <div class="ks-header-inner">
      <!-- GROUP LOGO -->
      <RouterLink :to="lp('')" class="ks-brand" :aria-label="t(globalSettings.brand.name)">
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

    <!-- MOBILE NAVIGATION (Large Touch Targets, Max 2 Levels — Brief V2, Section 4) -->
    <transition name="ks-fade">
      <div
        v-if="mobileOpen"
        class="ks-mobile-backdrop"
        @click.self="mobileOpen = false"
      >
        <div class="ks-mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div class="ks-mobile-scroll">
            <div v-for="item in mainNavigation" :key="item.key" class="ks-mobile-group">
              <div class="ks-mobile-row">
                <RouterLink
                  :to="lp(item.path)"
                  class="ks-mobile-link"
                  :class="{ active: isNavActive(item) }"
                  @click="mobileOpen = false"
                >
                  {{ t(item.label) }}
                </RouterLink>
                <button
                  v-if="item.children?.length"
                  type="button"
                  class="ks-mobile-expand"
                  :aria-expanded="mobileExpandedKey === item.key"
                  :aria-label="t(item.label)"
                  @click="mobileExpandedKey = mobileExpandedKey === item.key ? null : item.key"
                >
                  {{ mobileExpandedKey === item.key ? '−' : '+' }}
                </button>
              </div>

              <div
                v-if="item.children?.length && mobileExpandedKey === item.key"
                class="ks-mobile-children"
              >
                <template v-for="child in item.children" :key="child.path">
                  <a
                    v-if="child.externalUrl"
                    :href="child.externalUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="ks-mobile-child"
                    @click="mobileOpen = false"
                  >
                    {{ t(child.label) }} ↗
                  </a>
                  <RouterLink
                    v-else
                    :to="lp(child.path)"
                    class="ks-mobile-child"
                    @click="mobileOpen = false"
                  >
                    {{ t(child.label) }}
                  </RouterLink>
                </template>
              </div>
            </div>

            <div class="ks-mobile-cta-wrap">
              <RouterLink :to="lp('/contact/visit')" class="btn btn-burgundy ks-mobile-cta" @click="mobileOpen = false">
                {{ isKhmer ? 'រៀបចំដំណើរទស្សនកិច្ច' : 'Plan Your Visit' }}
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </transition>

    <!-- QUICK SITE SEARCH OVERLAY -->
    <transition name="ks-fade">
      <div v-if="searchOpen" class="ks-search-backdrop" @click.self="searchOpen = false">
        <div class="ks-search-modal" role="dialog" aria-modal="true" aria-label="Search Koh Slaket Group">
          <div class="ks-search-bar">
            <input
              v-model="searchQuery"
              type="search"
              autofocus
              :placeholder="
                isKhmer
                  ? 'ស្វែងរកអង្គភាពអាជីវកម្ម ភោជនីយដ្ឋាន ពិធីមង្គលការ ឬកម្មវិធី...'
                  : 'Search business units, dining, weddings, MICE, wellness, programmes...'
              "
            />
            <button type="button" class="ks-search-close" @click="searchOpen = false">✕</button>
          </div>

          <div class="ks-search-results">
            <template v-for="item in searchResults" :key="item.to">
              <a
                v-if="item.externalUrl"
                :href="item.externalUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="ks-search-item"
                @click="searchOpen = false"
              >
                <span class="ks-search-type">{{ t(item.type) }}</span>
                <strong>{{ t(item.title) }} ↗</strong>
                <p>{{ t(item.desc) }}</p>
              </a>
              <RouterLink
                v-else
                :to="lp(item.to)"
                class="ks-search-item"
                @click="searchOpen = false"
              >
                <span class="ks-search-type">{{ t(item.type) }}</span>
                <strong>{{ t(item.title) }}</strong>
                <p>{{ t(item.desc) }}</p>
              </RouterLink>
            </template>
            <p v-if="!searchResults.length" class="ks-search-empty">
              {{ isKhmer ? 'មិនមានលទ្ធផលដែលត្រូវនឹងពាក្យស្វែងរកទេ។' : 'No matching pages found.' }}
            </p>
          </div>
        </div>
      </div>
    </transition>
  </header>
</template>

<style scoped>
.ks-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 70;
  padding: 14px 20px 0;
  background-color: transparent;
  pointer-events: none;
  transition: padding 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.ks-header.scrolled {
  padding-top: 10px;
}

.ks-header-inner {
  pointer-events: auto;
  width: 100%;
  max-width: 1420px;
  margin: 0 auto;
  padding: 0 18px;
  height: 64px;
  border-radius: 18px;
  background-color: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid rgba(72, 29, 41, 0.1);
  box-shadow: 0 10px 30px rgba(38, 11, 20, 0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}

.ks-header.scrolled .ks-header-inner {
  background-color: rgba(255, 255, 255, 0.98);
  border-color: rgba(166, 124, 53, 0.25);
  box-shadow: 0 14px 38px rgba(38, 11, 20, 0.14);
}

.ks-brand {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  flex-shrink: 0;
  min-width: 0;
}

.ks-monogram {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  border-radius: 9px;
  background: linear-gradient(135deg, #481d29 0%, #632839 100%);
  color: #e2be76;
  border: 1px solid rgba(166, 124, 53, 0.65);
  display: grid;
  place-items: center;
  font-family: var(--font-display-en);
  font-size: 0.96rem;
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
  font-size: 1.02rem;
  color: #481d29;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ks-brand-short {
  display: none;
}

html[lang='km'] .ks-brand-text strong {
  font-family: var(--font-display-km);
  font-size: 0.88rem;
  font-weight: 400;
}

.ks-brand-text small {
  font-size: 0.62rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #7f5a1b;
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
  gap: 1px;
  flex-shrink: 1;
}

.ks-nav-item {
  position: relative;
}

.ks-nav-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 7px 7px;
  border-radius: 10px;
  font-size: 0.76rem;
  font-weight: 600;
  color: #3a3035;
  white-space: nowrap;
  transition: background-color 0.18s ease, color 0.18s ease;
}

html[lang='km'] .ks-nav-link {
  font-size: 0.74rem;
  padding: 7px 6px;
}

.ks-nav-ico {
  width: 13px;
  height: 13px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: #7f5a1b;
  opacity: 0.82;
  transition: opacity 0.18s ease, color 0.18s ease;
}

.ks-nav-ico svg {
  width: 13px;
  height: 13px;
}

.ks-nav-link:hover {
  color: #481d29;
  background-color: #f7f2e8;
}

.ks-nav-link:hover .ks-nav-ico {
  opacity: 1;
  color: #481d29;
}

.ks-nav-link.active {
  color: #481d29;
  background-color: #f4ead6;
}

.ks-nav-link.active .ks-nav-ico {
  opacity: 1;
  color: #481d29;
}

.ks-chev {
  width: 11px;
  height: 11px;
  opacity: 0.65;
  transition: transform 0.2s ease;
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
  background-color: #ffffff;
  border: 1px solid #e6dcc8;
  border-radius: 14px;
  padding: 10px;
  box-shadow: 0 20px 50px rgba(39, 32, 36, 0.14);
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
  background-color: #f7f2e8;
}

.ks-dd-title {
  font-size: 0.85rem;
  font-weight: 700;
  color: #481d29;
}

.ks-dd-desc {
  font-size: 0.74rem;
  color: #5c5056;
  line-height: 1.4;
}

.ks-utilities {
  display: flex;
  align-items: center;
  gap: 7px;
  flex-shrink: 0;
}

.ks-icon-btn {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid #dfd3be;
  background-color: #faf7f1;
  color: #481d29;
  display: grid;
  place-items: center;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.ks-icon-btn svg {
  width: 15px;
  height: 15px;
}

.ks-icon-btn:hover {
  background-color: #481d29;
  color: #ffffff;
  border-color: #481d29;
}

.ks-lang-switch {
  display: inline-flex;
  background-color: #f3ede1;
  border: 1px solid #dfd3be;
  border-radius: 999px;
  padding: 2px;
}

.ks-lang-btn {
  border: none;
  background: transparent;
  padding: 4px 9px;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 700;
  color: #52464c;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.ks-lang-btn.active {
  background-color: #481d29;
  color: #ffffff;
}

.ks-cta-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px 14px;
  border-radius: 999px;
  background-color: #481d29;
  color: #ffffff;
  font-size: 0.77rem;
  font-weight: 700;
  white-space: nowrap;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.ks-cta-btn:hover {
  background-color: #632839;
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
  border: 1px solid #d7c7ad;
  border-radius: 10px;
  background-color: #faf7f1;
}

.ks-mobile-toggle span {
  display: block;
  height: 2px;
  width: 100%;
  background-color: #481d29;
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
  background-color: rgba(24, 10, 15, 0.42);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  z-index: 67;
}

.ks-mobile-drawer {
  pointer-events: auto;
  position: fixed;
  top: var(--header-offset, 82px);
  left: 14px;
  right: 14px;
  bottom: max(14px, env(safe-area-inset-bottom));
  max-width: 520px;
  margin-left: auto;
  border-radius: 18px;
  background-color: #ffffff;
  z-index: 68;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  border: 1px solid #e6dcc8;
  box-shadow: 0 24px 60px rgba(38, 11, 20, 0.22);
}

.ks-mobile-scroll {
  padding: 18px 20px 36px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.ks-mobile-group {
  border-bottom: 1px solid #f0e8d9;
  padding-bottom: 6px;
}

.ks-mobile-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 48px;
}

.ks-mobile-link {
  flex: 1;
  font-size: 1rem;
  font-weight: 700;
  color: #272024;
  padding: 10px 4px;
}

.ks-mobile-link.active {
  color: #481d29;
}

.ks-mobile-expand {
  width: 44px;
  height: 44px;
  border: 1px solid #e6dcc8;
  border-radius: 10px;
  background-color: #faf7f1;
  color: #481d29;
  font-size: 1.25rem;
  font-weight: 600;
}

.ks-mobile-children {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 4px 0 10px 14px;
}

.ks-mobile-child {
  min-height: 44px;
  display: flex;
  align-items: center;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 0.92rem;
  font-weight: 500;
  color: #481d29;
  background-color: #faf7f1;
  margin-bottom: 4px;
}

.ks-mobile-cta-wrap {
  padding-top: 16px;
}

.ks-mobile-cta {
  width: 100%;
}

/* SEARCH MODAL */
.ks-search-backdrop {
  pointer-events: auto;
  position: fixed;
  inset: 0;
  background-color: rgba(39, 32, 36, 0.56);
  backdrop-filter: blur(4px);
  z-index: 90;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 96px 16px 24px;
}

.ks-search-modal {
  width: 100%;
  max-width: 640px;
  max-height: min(78vh, 80dvh);
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  border-radius: 16px;
  border: 1px solid #dfd3be;
  box-shadow: 0 28px 70px rgba(24, 9, 14, 0.3);
  overflow: hidden;
}

.ks-search-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 16px;
  border-bottom: 1px solid #ebe2d2;
}

.ks-search-bar input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 1rem;
  color: #272024;
  background: transparent;
}

.ks-search-close {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid #dfd3be;
  background: #faf7f1;
  color: #481d29;
  font-weight: 700;
}

.ks-search-results {
  max-height: 60vh;
  overflow-y: auto;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ks-search-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 11px 14px;
  border-radius: 10px;
  transition: background-color 0.16s ease;
}

.ks-search-item:hover {
  background-color: #f7f2e8;
}

.ks-search-type {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #a67c35;
}

.ks-search-item strong {
  font-size: 0.94rem;
  color: #481d29;
}

.ks-search-item p {
  font-size: 0.8rem;
  color: #5c5056;
}

.ks-search-empty {
  padding: 20px;
  text-align: center;
  color: #5c5056;
}

.ks-fade-enter-active,
.ks-fade-leave-active {
  transition: opacity 0.2s ease;
}

.ks-fade-enter-from,
.ks-fade-leave-to {
  opacity: 0;
}

@media (max-width: 1480px) {
  .ks-header-inner {
    padding: 0 14px;
    gap: 8px;
  }

  .ks-brand-text strong {
    font-size: 0.94rem;
  }

  html[lang='km'] .ks-brand-text strong {
    font-size: 0.82rem;
  }

  .ks-nav-link {
    padding: 6px 5.5px;
    font-size: 0.74rem;
    gap: 3.5px;
  }

  .ks-cta-btn {
    padding: 8px 12px;
    font-size: 0.74rem;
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
    padding: 12px 14px 0;
  }

  .ks-header-inner {
    height: 60px;
    padding: 0 14px;
    border-radius: 16px;
  }

  .ks-nav,
  .ks-cta-btn {
    display: none;
  }

  .ks-mobile-toggle {
    display: flex;
  }
}

@media (max-width: 640px) {
  .ks-header {
    padding: 10px 12px 0;
  }

  .ks-header.scrolled {
    padding-top: 8px;
  }

  .ks-header-inner {
    height: 56px;
    padding: 0 10px 0 12px;
    border-radius: 14px;
    gap: 8px;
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
    gap: 5px;
  }

  .ks-icon-btn {
    width: 34px;
    height: 34px;
  }

  .ks-lang-btn {
    padding: 4px 7px;
    font-size: 0.72rem;
  }

  .ks-mobile-toggle {
    width: 38px;
    height: 38px;
    padding: 0 9px;
  }

  .ks-mobile-drawer {
    left: 12px;
    right: 12px;
    max-width: none;
    border-radius: 16px;
  }

  .ks-mobile-scroll {
    padding: 14px 16px 28px;
  }

  .ks-search-backdrop {
    padding: 16px 12px;
  }

  .ks-search-modal {
    max-height: 84dvh;
    border-radius: 14px;
  }

  .ks-search-results {
    max-height: none;
    flex: 1;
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
    padding: 8px 10px 0;
  }

  .ks-header-inner {
    padding: 0 8px 0 10px;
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
    width: 32px;
    height: 32px;
  }

  .ks-lang-btn {
    padding: 3px 6px;
    font-size: 0.68rem;
  }

  .ks-mobile-toggle {
    width: 36px;
    height: 36px;
    padding: 0 8px;
  }
}
</style>
