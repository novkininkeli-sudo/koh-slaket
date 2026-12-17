<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { BaseIcon, BaseLanguageSwitcher } from '@/components/base'
import SiteSearchModal from '@/components/SiteSearchModal.vue'
import { groupBrand, mainNavigation, announcementBanner } from '@/data/groupConfig'
import { useLanguage } from '@/composables/useLanguage'
import { trackEvent } from '@/utils/analytics'

const route = useRoute()
const { lang, t, localizedPath } = useLanguage()

const isScrolled = ref(false)
const mobileOpen = ref(false)
const openDropdown = ref(null)
const expandedMobileKey = ref(null)
const searchOpen = ref(false)
const bannerDismissed = ref(false)

function isActive(item) {
  const target = localizedPath(item.path)
  return route.path === target || route.path.startsWith(`${target}/`)
}

function handleScroll() {
  isScrolled.value = window.scrollY > 18
}

function closeAll() {
  openDropdown.value = null
  mobileOpen.value = false
}

function dismissBanner() {
  bannerDismissed.value = true
  try {
    window.sessionStorage.setItem(`ks_banner_${announcementBanner.id}`, '1')
  } catch {
    // Ignore storage issues
  }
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

watch(mobileOpen, (open) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = open ? 'hidden' : ''
  }
})

onMounted(() => {
  handleScroll()
  try {
    if (window.sessionStorage.getItem(`ks_banner_${announcementBanner.id}`) === '1') {
      bannerDismissed.value = true
    }
  } catch {
    // Ignore
  }
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <header class="ks-header" :class="{ scrolled: isScrolled || mobileOpen }">
    <!-- Subtle dismissible announcement banner (replaces intrusive pop-ups per Section 2) -->
    <div v-if="announcementBanner.enabled && !bannerDismissed" class="announcement-bar">
      <div class="container announcement-inner">
        <span class="announcement-badge">{{ t(announcementBanner.badge) }}</span>
        <p class="announcement-text">{{ t(announcementBanner.text) }}</p>
        <div class="announcement-actions">
          <RouterLink
            :to="localizedPath(announcementBanner.ctaPath)"
            class="announcement-cta"
            @click="trackEvent('cta_click', { location: 'announcement_banner' })"
          >
            {{ t(announcementBanner.ctaLabel) }} →
          </RouterLink>
          <button
            type="button"
            class="announcement-close"
            :aria-label="lang === 'km' ? 'បិទសេចក្តីជូនដំណឹង' : 'Dismiss announcement'"
            @click="dismissBanner"
          >
            ✕
          </button>
        </div>
      </div>
    </div>

    <div class="ks-nav-bar">
      <div class="container ks-nav-inner">
        <!-- Group Logo linked to Home -->
        <RouterLink
          :to="localizedPath('/')"
          class="brand-lockup"
          :aria-label="`${t(groupBrand.name)} — Home`"
        >
          <span class="brand-monogram" aria-hidden="true">KS</span>
          <span class="brand-text">
            <span class="wordmark">{{ t(groupBrand.shortName) }}</span>
            <span class="wordmark-sub">{{ lang === 'km' ? 'គ្រុប' : 'Group' }}</span>
          </span>
        </RouterLink>

        <!-- Desktop Main Navigation (max 1-level dropdown depth per Section 4) -->
        <nav
          class="desktop-nav"
          :aria-label="lang === 'km' ? 'ម៉ឺនុយមេ' : 'Main navigation'"
          @mouseleave="openDropdown = null"
        >
          <div
            v-for="item in mainNavigation"
            :key="item.key"
            class="nav-item"
            @mouseenter="openDropdown = item.children ? item.key : null"
            @focusin="openDropdown = item.children ? item.key : null"
          >
            <RouterLink
              :to="localizedPath(item.path)"
              class="nav-link"
              :class="{ active: isActive(item) }"
              :aria-haspopup="item.children ? 'true' : undefined"
              :aria-expanded="item.children ? String(openDropdown === item.key) : undefined"
              @click="openDropdown = null"
            >
              <span>{{ t(item.label) }}</span>
              <BaseIcon v-if="item.children" name="chevron-down" class="nav-chevron" />
            </RouterLink>

            <div v-if="item.children && openDropdown === item.key" class="nav-dropdown-wrap">
              <div class="nav-dropdown">
                <RouterLink
                  v-for="child in item.children"
                  :key="child.path"
                  :to="localizedPath(child.path)"
                  class="dropdown-link"
                  @click="openDropdown = null"
                >
                  <strong>{{ t(child.label) }}</strong>
                  <span>{{ t(child.desc) }}</span>
                </RouterLink>
              </div>
            </div>
          </div>
        </nav>

        <!-- Right utility actions: Search, Language Switcher, Persistent Plan Your Visit CTA -->
        <div class="header-actions">
          <button
            type="button"
            class="icon-btn"
            :aria-label="lang === 'km' ? 'ស្វែងរក' : 'Search'"
            :title="lang === 'km' ? 'ស្វែងរក' : 'Search'"
            @click="searchOpen = true"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" stroke-linecap="round" />
            </svg>
          </button>

          <BaseLanguageSwitcher variant="pill" />

          <RouterLink
            :to="localizedPath('/contact/visit')"
            class="header-cta"
            @click="trackEvent('cta_click', { location: 'header_plan_visit' })"
          >
            {{ lang === 'km' ? 'រៀបចំដំណើរទស្សនកិច្ច' : 'Plan Your Visit' }}
          </RouterLink>

          <button
            type="button"
            class="menu-toggle"
            :aria-expanded="mobileOpen"
            :aria-label="lang === 'km' ? 'បើកម៉ឺនុយ' : 'Toggle menu'"
            @click="mobileOpen = !mobileOpen"
          >
            <span class="bar" :class="{ open: mobileOpen }"></span>
            <span class="bar" :class="{ open: mobileOpen }"></span>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Navigation Drawer with large touch targets (>= 48px) -->
    <transition name="fade-slide">
      <div
        v-if="mobileOpen"
        class="mobile-drawer"
        role="dialog"
        aria-modal="true"
        :aria-label="lang === 'km' ? 'ម៉ឺនុយទូរស័ព្ទ' : 'Mobile navigation'"
      >
        <div class="container mobile-nav">
          <RouterLink :to="localizedPath('/')" class="mobile-link">
            {{ lang === 'km' ? 'ទំព័រដើម' : 'Home' }}
          </RouterLink>

          <div v-for="item in mainNavigation" :key="item.key" class="mobile-group">
            <div class="mobile-row">
              <RouterLink :to="localizedPath(item.path)" class="mobile-link">
                {{ t(item.label) }}
              </RouterLink>
              <button
                v-if="item.children"
                type="button"
                class="mobile-expand"
                :aria-expanded="expandedMobileKey === item.key"
                :aria-label="t(item.label)"
                @click="expandedMobileKey = expandedMobileKey === item.key ? null : item.key"
              >
                <BaseIcon
                  name="chevron-down"
                  class="nav-chevron"
                  :class="{ rotated: expandedMobileKey === item.key }"
                />
              </button>
            </div>

            <div v-if="item.children && expandedMobileKey === item.key" class="mobile-sub">
              <RouterLink
                v-for="child in item.children"
                :key="child.path"
                :to="localizedPath(child.path)"
                class="mobile-sub-link"
              >
                {{ t(child.label) }}
              </RouterLink>
            </div>
          </div>

          <div class="mobile-footer-actions">
            <RouterLink
              :to="localizedPath('/contact/visit')"
              class="btn btn-burgundy mobile-cta"
              @click="trackEvent('cta_click', { location: 'mobile_plan_visit' })"
            >
              {{ lang === 'km' ? 'រៀបចំដំណើរទស្សនកិច្ច / សាកសួរ' : 'Plan Your Visit / Make an Enquiry' }}
            </RouterLink>
          </div>
        </div>
      </div>
    </transition>

    <SiteSearchModal :open="searchOpen" @close="searchOpen = false" />
  </header>
</template>

<style scoped>
.ks-header {
  position: sticky;
  top: 0;
  z-index: 60;
  background-color: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--brand-border);
  transition: box-shadow 0.22s ease;
}

.ks-header.scrolled {
  box-shadow: 0 8px 28px rgba(38, 11, 20, 0.09);
}

.announcement-bar {
  background-color: var(--brand-burgundy-deep);
  color: #f7f2e8;
  font-size: 0.8rem;
  border-bottom: 1px solid rgba(226, 190, 118, 0.3);
}

.announcement-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 7px;
  padding-bottom: 7px;
}

.announcement-badge {
  background-color: var(--brand-gold-btn);
  color: var(--brand-burgundy-deep);
  font-weight: 700;
  font-size: 0.7rem;
  padding: 2px 9px;
  border-radius: var(--radius-pill);
  white-space: nowrap;
}

.announcement-text {
  flex: 1;
  color: rgba(247, 242, 232, 0.94);
  line-height: 1.4;
}

.announcement-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.announcement-cta {
  color: var(--brand-gold-light);
  font-weight: 700;
  white-space: nowrap;
}

.announcement-cta:hover {
  text-decoration: underline;
}

.announcement-close {
  border: none;
  background: transparent;
  color: rgba(247, 242, 232, 0.72);
  width: 28px;
  height: 28px;
  border-radius: 50%;
  font-size: 0.82rem;
}

.announcement-close:hover {
  background-color: rgba(255, 255, 255, 0.14);
  color: #ffffff;
}

.ks-nav-bar {
  padding: 12px 0;
}

.ks-nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}

.brand-lockup {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.brand-monogram {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--brand-burgundy) 0%, #260b14 100%);
  border: 1.5px solid var(--brand-gold-btn);
  color: var(--brand-gold-light);
  font-family: var(--font-display-en);
  font-weight: 700;
  font-size: 0.98rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.brand-text {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
}

.wordmark {
  font-family: var(--font-display-en);
  font-size: 1.32rem;
  font-weight: 700;
  color: var(--brand-burgundy-deep);
  line-height: 1;
}

html[lang='km'] .wordmark {
  font-family: var(--font-display-km);
  font-size: 1.15rem;
  font-weight: 400;
}

.wordmark-sub {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--brand-gold);
}

html[lang='km'] .wordmark-sub {
  font-family: var(--font-body-km);
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.8rem;
}

.desktop-nav {
  display: flex;
  align-items: center;
  gap: 2px;
}

.nav-item {
  position: relative;
}

.nav-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 8px 10px;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--brand-charcoal);
  border-radius: var(--radius-pill);
  white-space: nowrap;
  transition: color 0.18s ease, background-color 0.18s ease;
}

.nav-link:hover,
.nav-link.active {
  color: var(--brand-burgundy-deep);
  background-color: var(--brand-gold-tint);
}

.nav-chevron {
  width: 11px;
  height: 11px;
  transition: transform 0.2s ease;
}

.nav-chevron.rotated {
  transform: rotate(180deg);
}

.nav-dropdown-wrap {
  position: absolute;
  top: 100%;
  left: 0;
  padding-top: 10px;
  min-width: 310px;
  z-index: 70;
}

.nav-dropdown {
  background-color: #ffffff;
  border: 1px solid var(--brand-border);
  border-top: 3px solid var(--brand-gold-btn);
  border-radius: 12px;
  padding: 10px;
  box-shadow: 0 18px 42px rgba(38, 11, 20, 0.14);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dropdown-link {
  display: flex;
  flex-direction: column;
  padding: 9px 12px;
  border-radius: 8px;
  transition: background-color 0.15s ease;
}

.dropdown-link:hover {
  background-color: var(--brand-ivory);
}

.dropdown-link strong {
  font-size: 0.86rem;
  color: var(--brand-burgundy-deep);
}

.dropdown-link span {
  font-size: 0.76rem;
  color: var(--brand-charcoal-muted);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.icon-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid var(--brand-border-strong);
  background-color: var(--brand-ivory);
  color: var(--brand-burgundy-deep);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.18s ease, color 0.18s ease;
}

.icon-btn:hover {
  background-color: var(--brand-burgundy-deep);
  color: #ffffff;
}

.header-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 9px 16px;
  border-radius: var(--radius-pill);
  background-color: var(--brand-burgundy-deep);
  color: #ffffff;
  font-size: 0.82rem;
  font-weight: 700;
  white-space: nowrap;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.header-cta:hover {
  background-color: var(--brand-burgundy-soft);
  transform: translateY(-1px);
}

.menu-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  width: 44px;
  height: 44px;
  padding: 0 10px;
  border: 1.5px solid var(--brand-border-strong);
  border-radius: 10px;
  background: #ffffff;
  color: var(--brand-burgundy-deep);
}

.bar {
  display: block;
  height: 2px;
  width: 100%;
  background-color: currentColor;
  border-radius: 2px;
  transition: transform 0.22s ease;
}

.bar.open:first-child {
  transform: translateY(4px) rotate(45deg);
}

.bar.open:last-child {
  transform: translateY(-4px) rotate(-45deg);
}

.mobile-drawer {
  background-color: #ffffff;
  border-top: 1px solid var(--brand-border);
  max-height: calc(100vh - 76px);
  overflow-y: auto;
  padding: 14px 0 28px;
  box-shadow: 0 18px 40px rgba(38, 11, 20, 0.16);
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.mobile-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.mobile-link {
  flex: 1;
  min-height: 48px;
  display: flex;
  align-items: center;
  padding: 10px 14px;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 600;
  color: var(--brand-charcoal);
}

.mobile-link:hover,
.mobile-link.router-link-active {
  background-color: var(--brand-gold-tint);
  color: var(--brand-burgundy-deep);
}

.mobile-expand {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  border: 1px solid var(--brand-border);
  background-color: var(--brand-ivory);
  color: var(--brand-burgundy-deep);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.mobile-sub {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 6px 0 8px 18px;
}

.mobile-sub-link {
  min-height: 44px;
  display: flex;
  align-items: center;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 0.92rem;
  color: var(--brand-charcoal-muted);
  background-color: var(--brand-ivory);
}

.mobile-footer-actions {
  margin-top: 14px;
}

.mobile-cta {
  width: 100%;
  min-height: 48px;
}

.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (max-width: 1180px) {
  .desktop-nav,
  .header-cta {
    display: none;
  }

  .menu-toggle {
    display: flex;
  }
}

@media (max-width: 680px) {
  .announcement-badge {
    display: none;
  }

  .announcement-inner {
    font-size: 0.74rem;
  }

  .wordmark-sub {
    display: none;
  }
}
</style>
