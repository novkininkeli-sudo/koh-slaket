<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { micrositeList } from '@/data/microsites'
import { useLanguage } from '@/composables/useLanguage'

const props = defineProps({
  site: {
    type: Object,
    required: true,
  },
})

const route = useRoute()
const { lang, setLanguage, t } = useLanguage()
const mobileOpen = ref(false)
const isScrolled = ref(false)

const navRef = ref(null)
const navLinkEls = ref([])
const activeIndicator = ref({ left: 0, width: 0, ready: false })
const hoverIndicator = ref({ left: 0, width: 0, visible: false })

const siblingSites = computed(() => micrositeList.filter((s) => s.id !== props.site.id))

const themeVars = computed(() => {
  const th = props.site.theme
  return {
    '--site-primary': th.primary,
    '--site-primary-deep': th.primaryDeep,
    '--site-accent': th.accent,
    '--site-accent-soft': th.accentSoft,
    '--site-accent-on-dark': th.accentOnDark,
    '--site-cta-bg': th.ctaBg,
    '--site-cta-ink': th.ctaInk,
    '--site-header-bg': th.headerBg,
    '--site-header-text': th.headerText,
    '--site-header-muted': th.headerMuted,
    '--site-header-border': th.headerBorder,
    '--site-page-bg': th.pageBg,
    '--site-card-bg': th.cardBg,
    '--site-alt-bg': th.altBg,
    '--site-ink': th.ink,
    '--site-ink-muted': th.inkMuted,
    '--site-border': th.border,
    '--site-eyebrow': th.eyebrow,
  }
})

function isNavActive(item) {
  const target = `${props.site.basePath}${item.path}`
  if (item.path === '') {
    return route.path === props.site.basePath || route.path === `${props.site.basePath}/`
  }
  return route.path === target
}

function setNavLinkRef(el, idx) {
  if (el) {
    navLinkEls.value[idx] = el.$el || el
  }
}

function measureActiveNav() {
  const activeIdx = props.site.nav.findIndex((item) => isNavActive(item))
  const el = navLinkEls.value[activeIdx]
  if (!el) {
    activeIndicator.value = { ...activeIndicator.value, ready: false }
    return
  }
  activeIndicator.value = {
    left: el.offsetLeft,
    width: el.offsetWidth,
    ready: true,
  }
}

function handleNavHover(idx) {
  const el = navLinkEls.value[idx]
  if (!el) return
  hoverIndicator.value = {
    left: el.offsetLeft,
    width: el.offsetWidth,
    visible: true,
  }
}

function handleNavLeave() {
  hoverIndicator.value = { ...hoverIndicator.value, visible: false }
}

function handleScroll() {
  isScrolled.value = window.scrollY > 24
}

watch(
  () => [route.fullPath, lang.value, props.site.id],
  async () => {
    mobileOpen.value = false
    await nextTick()
    measureActiveNav()
  },
)

onMounted(async () => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('resize', measureActiveNav, { passive: true })
  await nextTick()
  measureActiveNav()
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => measureActiveNav())
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', measureActiveNav)
})
</script>

<template>
  <div class="microsite-shell" :class="{ 'is-dark-site': site.theme.isDark }" :style="themeVars">
    <!-- MODERN FLOATING GLASS PER-WEBSITE NAVBAR WITH FLUID SLIDING MOTION -->
    <header class="ms-header-wrap" :class="{ scrolled: isScrolled }">
      <div class="ms-navbar">
        <!-- LEFT: BRAND LOGO + MINIMAL HUB SWITCHER -->
        <div class="ms-brand-area">
          <RouterLink :to="site.basePath" class="ms-brand">
            <img
              v-if="site.logo"
              :src="site.logo"
              :alt="t(site.name)"
              class="ms-brand-logo"
              :class="`logo-${site.id}`"
            />
            <span v-else class="ms-brand-monogram" aria-hidden="true">KS</span>
            <span v-if="site.id !== 'davitra-media' && site.id !== 'kouprengpret'" class="ms-brand-copy">
              <strong>{{ t(site.name) }}</strong>
              <small>{{ t(site.subBrand) }}</small>
            </span>
          </RouterLink>

          <span class="ms-brand-sep" aria-hidden="true"></span>

          <RouterLink
            to="/"
            class="hub-switcher"
            :title="lang === 'km' ? 'ត្រឡប់ទៅផ្ទាំងគេហទំព័រទាំង ៥' : 'All Koh Slakèt Websites'"
          >
            <svg class="hub-grid-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <rect x="1.5" y="1.5" width="5" height="5" rx="1.4" />
              <rect x="9.5" y="1.5" width="5" height="5" rx="1.4" />
              <rect x="1.5" y="9.5" width="5" height="5" rx="1.4" />
              <rect x="9.5" y="9.5" width="5" height="5" rx="1.4" />
            </svg>
            <span>{{ lang === 'km' ? 'ទំព័រកណ្តាល' : 'Hub' }}</span>
          </RouterLink>
        </div>

        <!-- CENTER: FLUID SLIDING-PILL + GLOW-BAR NAVIGATION -->
        <nav
          ref="navRef"
          class="ms-nav"
          :aria-label="`${t(site.name)} navigation`"
          @mouseleave="handleNavLeave"
        >
          <!-- Smooth magnetic hover ghost pill -->
          <span
            class="nav-hover-pill"
            :class="{ visible: hoverIndicator.visible }"
            :style="{
              transform: `translate3d(${hoverIndicator.left}px, 0, 0)`,
              width: `${hoverIndicator.width}px`,
            }"
            aria-hidden="true"
          ></span>

          <!-- Smooth spring active sliding pill -->
          <span
            class="nav-active-pill"
            :class="{ ready: activeIndicator.ready }"
            :style="{
              transform: `translate3d(${activeIndicator.left}px, 0, 0)`,
              width: `${activeIndicator.width}px`,
            }"
            aria-hidden="true"
          ></span>

          <!-- Smooth spring active bottom accent bar -->
          <span
            class="nav-active-bar"
            :class="{ ready: activeIndicator.ready }"
            :style="{
              transform: `translate3d(${activeIndicator.left + 12}px, 0, 0)`,
              width: `${Math.max(activeIndicator.width - 24, 0)}px`,
            }"
            aria-hidden="true"
          ></span>

          <RouterLink
            v-for="(item, idx) in site.nav"
            :key="item.key"
            :ref="(el) => setNavLinkRef(el, idx)"
            :to="`${site.basePath}${item.path}`"
            class="ms-nav-link"
            :class="{ active: isNavActive(item) }"
            @mouseenter="handleNavHover(idx)"
            @focus="handleNavHover(idx)"
          >
            <span>{{ t(item.label) }}</span>
          </RouterLink>
        </nav>

        <!-- RIGHT: SLEEK UTILITY CLUSTER -->
        <div class="ms-actions">
          <div class="ms-lang" role="group" aria-label="Language switcher">
            <button
              type="button"
              class="ms-lang-btn"
              :class="{ active: lang === 'km' }"
              @click="setLanguage('km')"
            >
              ខ្មែរ
            </button>
            <button
              type="button"
              class="ms-lang-btn"
              :class="{ active: lang === 'en' }"
              @click="setLanguage('en')"
            >
              EN
            </button>
          </div>

          <RouterLink :to="site.ctaButton.to" class="ms-cta">
            <span>{{ t(site.ctaButton.label) }}</span>
            <svg class="ms-cta-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M3.5 8h9M8.5 3.5L13 8l-4.5 4.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </RouterLink>

          <button
            type="button"
            class="ms-menu-toggle"
            :aria-expanded="mobileOpen"
            aria-label="Toggle menu"
            @click="mobileOpen = !mobileOpen"
          >
            <span class="ms-bar" :class="{ open: mobileOpen }"></span>
            <span class="ms-bar" :class="{ open: mobileOpen }"></span>
          </button>
        </div>
      </div>

      <!-- MOBILE GLASS DRAWER -->
      <transition name="drawer-fade">
        <div v-if="mobileOpen" class="ms-mobile-drawer">
          <div class="ms-mobile-links">
            <RouterLink
              v-for="item in site.nav"
              :key="item.key"
              :to="`${site.basePath}${item.path}`"
              class="ms-mobile-link"
              :class="{ active: isNavActive(item) }"
            >
              {{ t(item.label) }}
            </RouterLink>
            <RouterLink :to="site.ctaButton.to" class="ms-cta ms-mobile-cta">
              {{ t(site.ctaButton.label) }} →
            </RouterLink>
            <RouterLink to="/" class="ms-mobile-hub">
              ← {{ lang === 'km' ? 'ត្រឡប់ទៅផ្ទាំងគេហទំព័រទាំង ៥' : 'Back to All 5 Websites Hub' }}
            </RouterLink>
          </div>
        </div>
      </transition>
    </header>

    <!-- DEDICATED WEBSITE PAGE CONTENT -->
    <main class="ms-main">
      <slot />
    </main>

    <!-- DEDICATED PER-WEBSITE FOOTER -->
    <footer class="ms-footer">
      <div class="container ms-footer-grid">
        <div class="ms-footer-brand">
          <div class="ms-footer-logo-wrap" :class="{ 'light-badge': site.logo && site.logoSurface === 'light' }">
            <img v-if="site.logo" :src="site.logo" :alt="t(site.name)" class="ms-footer-logo" />
            <strong v-else class="ms-footer-wordmark">{{ t(site.name) }}</strong>
          </div>
          <p class="ms-footer-tagline">{{ t(site.tagline) }}</p>
          <p class="ms-footer-domain">{{ site.domain }}</p>
        </div>

        <div class="ms-footer-col">
          <h4>{{ t(site.name) }}</h4>
          <ul>
            <li v-for="item in site.nav" :key="item.key">
              <RouterLink :to="`${site.basePath}${item.path}`">{{ t(item.label) }}</RouterLink>
            </li>
          </ul>
        </div>

        <div class="ms-footer-col">
          <h4>{{ lang === 'km' ? 'គេហទំព័រផ្សេងទៀតក្នុងក្រុម កោះស្លាកែត' : 'Other Koh Slakèt Websites' }}</h4>
          <ul>
            <li v-for="other in siblingSites" :key="other.id">
              <a
                v-if="other.externalUrl"
                :href="other.externalUrl"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ t(other.name) }} ↗
              </a>
              <RouterLink v-else :to="other.basePath">
                {{ t(other.name) }} →
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/" class="footer-hub-link">
                ✦ {{ lang === 'km' ? 'ត្រឡប់ទៅទំព័រដើម (Orbit Hub)' : 'Return to Orbital Hub' }}
              </RouterLink>
            </li>
          </ul>
        </div>
      </div>

      <div class="ms-footer-bottom">
        <div class="container ms-footer-bottom-inner">
          <span>© {{ new Date().getFullYear() }} {{ t(site.name) }}</span>
          <span>
            {{
              lang === 'km'
                ? 'ផ្នែកមួយនៃក្រុមអាជីវកម្ម កោះស្លាកែត'
                : 'Part of Koh Slakèt Group'
            }}
          </span>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.microsite-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--site-page-bg);
  color: var(--site-ink);
}

/* ==========================================================================
   MODERN FLOATING GLASS NAVBAR WITH FLUID SLIDING MOTION
   ========================================================================== */
.ms-header-wrap {
  position: fixed;
  top: 14px;
  left: 0;
  right: 0;
  z-index: 60;
  padding: 0 20px;
  pointer-events: none;
  transition: top 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.ms-header-wrap.scrolled {
  top: 10px;
}

.ms-navbar {
  pointer-events: auto;
  max-width: 1200px;
  margin: 0 auto;
  height: 62px;
  padding: 0 14px 0 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  border-radius: 16px;
  background-color: var(--site-header-bg);
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  color: var(--site-header-text);
  border: 1px solid var(--site-header-border);
  box-shadow:
    0 12px 34px rgba(0, 0, 0, 0.14),
    inset 0 1px 0 rgba(255, 255, 255, 0.18);
  transition: box-shadow 0.3s ease, border-color 0.3s ease;
}

.ms-header-wrap.scrolled .ms-navbar {
  box-shadow:
    0 16px 42px rgba(0, 0, 0, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

.ms-brand-area {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
}

.ms-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  transition: opacity 0.2s ease;
}

.ms-brand:hover {
  opacity: 0.88;
}

.ms-brand-logo {
  height: 36px;
  width: auto;
  max-width: 136px;
  object-fit: contain;
}

.ms-brand-logo.logo-davitra-media {
  height: 28px;
}

.ms-brand-logo.logo-kouprengpret {
  height: 34px;
}

.ms-brand-monogram {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: linear-gradient(135deg, #f2cc78 0%, #c88d2c 100%);
  color: #260b14;
  font-family: var(--font-display-en);
  font-weight: 700;
  font-size: 0.9rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.ms-brand-copy {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.ms-brand-copy strong {
  font-size: 0.96rem;
  font-weight: 800;
  letter-spacing: -0.015em;
  color: var(--site-header-text);
  white-space: nowrap;
}

.ms-brand-copy small {
  font-size: 0.69rem;
  font-weight: 600;
  color: var(--site-header-muted);
  white-space: nowrap;
}

.ms-brand-sep {
  width: 1px;
  height: 20px;
  background-color: var(--site-header-border);
  flex-shrink: 0;
}

.hub-switcher {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 9px;
  border-radius: 8px;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--site-header-muted);
  white-space: nowrap;
  transition: color 0.2s ease, background-color 0.2s ease, transform 0.2s ease;
}

.hub-switcher:hover {
  color: var(--site-header-text);
  background-color: color-mix(in oklab, var(--site-header-text) 9%, transparent);
  transform: translateY(-1px);
}

.hub-grid-icon {
  width: 13px;
  height: 13px;
  opacity: 0.85;
}

/* CENTER NAVIGATION — SPRING-SLIDING MAGNETIC PILL & ACCENT BAR */
.ms-nav {
  position: relative;
  display: flex;
  align-items: center;
  gap: 4px;
  height: 100%;
}

.nav-hover-pill {
  position: absolute;
  top: 50%;
  left: 0;
  height: 36px;
  margin-top: -18px;
  border-radius: 10px;
  background-color: color-mix(in oklab, var(--site-header-text) 7%, transparent);
  opacity: 0;
  pointer-events: none;
  z-index: 0;
  transition:
    transform 0.34s cubic-bezier(0.22, 1, 0.36, 1),
    width 0.34s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.2s ease;
  will-change: transform, width;
}

.nav-hover-pill.visible {
  opacity: 1;
}

.nav-active-pill {
  position: absolute;
  top: 50%;
  left: 0;
  height: 36px;
  margin-top: -18px;
  border-radius: 10px;
  background-color: color-mix(in oklab, var(--site-cta-bg) 12%, transparent);
  opacity: 0;
  pointer-events: none;
  z-index: 1;
  transition:
    transform 0.44s cubic-bezier(0.22, 1, 0.36, 1),
    width 0.44s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.22s ease;
  will-change: transform, width;
}

.nav-active-pill.ready {
  opacity: 1;
}

.nav-active-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 2.5px;
  border-radius: 3px 3px 0 0;
  background-color: var(--site-cta-bg);
  box-shadow: 0 -2px 10px color-mix(in oklab, var(--site-cta-bg) 45%, transparent);
  opacity: 0;
  pointer-events: none;
  z-index: 2;
  transition:
    transform 0.44s cubic-bezier(0.22, 1, 0.36, 1),
    width 0.44s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.22s ease;
  will-change: transform, width;
}

.nav-active-bar.ready {
  opacity: 1;
}

.ms-nav-link {
  position: relative;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  height: 36px;
  padding: 0 14px;
  border-radius: 10px;
  font-size: 0.87rem;
  font-weight: 600;
  letter-spacing: -0.005em;
  color: var(--site-header-muted);
  white-space: nowrap;
  transition: color 0.22s ease, transform 0.16s ease;
}

.ms-nav-link:hover {
  color: var(--site-header-text);
}

.ms-nav-link:active {
  transform: scale(0.96);
}

.ms-nav-link.active {
  color: var(--site-header-text);
  font-weight: 700;
}

/* RIGHT ACTIONS — SLEEK SEGMENTED LANG + CRISP ROUNDED-RECT CTA */
.ms-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.ms-lang {
  display: inline-flex;
  align-items: center;
  padding: 3px;
  border-radius: 10px;
  background-color: color-mix(in oklab, var(--site-header-text) 7%, transparent);
  border: 1px solid var(--site-header-border);
}

.ms-lang-btn {
  border: none;
  background: transparent;
  color: var(--site-header-muted);
  font-size: 0.74rem;
  font-weight: 700;
  padding: 4px 9px;
  border-radius: 7px;
  transition: color 0.2s ease, background-color 0.2s ease, transform 0.16s ease;
}

.ms-lang-btn:hover {
  color: var(--site-header-text);
}

.ms-lang-btn:active {
  transform: scale(0.94);
}

.ms-lang-btn.active {
  background-color: var(--site-header-text);
  color: var(--site-header-bg);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.14);
}

.ms-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 9px 16px;
  border-radius: 10px;
  background-color: var(--site-cta-bg);
  color: var(--site-cta-ink);
  font-size: 0.83rem;
  font-weight: 700;
  letter-spacing: -0.005em;
  white-space: nowrap;
  box-shadow:
    0 4px 14px rgba(0, 0, 0, 0.14),
    inset 0 1px 0 rgba(255, 255, 255, 0.22);
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.22s ease, filter 0.2s ease;
}

.ms-cta:hover {
  transform: translateY(-1.5px);
  filter: brightness(1.06);
  box-shadow:
    0 8px 20px rgba(0, 0, 0, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.25);
}

.ms-cta:active {
  transform: scale(0.97);
}

.ms-cta-arrow {
  width: 14px;
  height: 14px;
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

.ms-cta:hover .ms-cta-arrow {
  transform: translateX(3px);
}

.ms-menu-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 36px;
  height: 36px;
  padding: 0 8px;
  border-radius: 10px;
  border: 1px solid var(--site-header-border);
  background: transparent;
  color: var(--site-header-text);
}

.ms-bar {
  display: block;
  height: 1.75px;
  width: 100%;
  background-color: currentColor;
  border-radius: 2px;
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.ms-bar.open:first-child {
  transform: translateY(3.4px) rotate(45deg);
}

.ms-bar.open:last-child {
  transform: translateY(-3.4px) rotate(-45deg);
}

.ms-mobile-drawer {
  pointer-events: auto;
  max-width: 1200px;
  margin: 8px auto 0;
  padding: 14px;
  border-radius: 16px;
  background-color: var(--site-header-bg);
  backdrop-filter: blur(18px);
  border: 1px solid var(--site-header-border);
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.24);
}

.ms-mobile-links {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ms-mobile-link {
  padding: 10px 14px;
  border-radius: 10px;
  font-size: 0.94rem;
  font-weight: 600;
  color: var(--site-header-text);
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.ms-mobile-link.active {
  background-color: color-mix(in oklab, var(--site-cta-bg) 16%, transparent);
  color: var(--site-header-text);
}

.ms-mobile-cta {
  margin-top: 8px;
  width: 100%;
}

.ms-mobile-hub {
  margin-top: 6px;
  padding: 8px 14px;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--site-header-muted);
}

.drawer-fade-enter-active,
.drawer-fade-leave-active {
  transition: opacity 0.24s cubic-bezier(0.22, 1, 0.36, 1), transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}

.drawer-fade-enter-from,
.drawer-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(0.98);
}

.ms-main {
  flex: 1;
}

/* ==========================================================================
   DEDICATED PER-SITE FOOTER
   ========================================================================== */
.ms-footer {
  background-color: var(--site-primary-deep);
  color: #ffffff;
  border-top: 3px solid var(--site-accent-soft);
  padding-top: 56px;
}

.ms-footer-grid {
  display: grid;
  grid-template-columns: 1.3fr 0.9fr 1.1fr;
  gap: 40px;
  padding-bottom: 44px;
}

.ms-footer-logo-wrap {
  display: inline-flex;
  align-items: center;
  margin-bottom: 14px;
}

.ms-footer-logo-wrap.light-badge {
  background-color: #ffffff;
  padding: 8px 14px;
  border-radius: 10px;
}

.ms-footer-logo {
  max-height: 46px;
  max-width: 170px;
  width: auto;
  object-fit: contain;
}

.ms-footer-wordmark {
  font-family: var(--font-display-en);
  font-size: 1.8rem;
  color: var(--site-accent-on-dark);
}

.ms-footer-tagline {
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 6px;
}

.ms-footer-domain {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--site-accent-on-dark);
}

.ms-footer-col h4 {
  font-family: var(--font-body-en);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--site-accent-on-dark);
  margin-bottom: 14px;
}

html[lang='km'] .ms-footer-col h4 {
  font-family: var(--font-body-km);
  text-transform: none;
  letter-spacing: 0;
  font-size: 0.9rem;
}

.ms-footer-col ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.ms-footer-col a {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.9);
  transition: color 0.2s ease;
}

.ms-footer-col a:hover {
  color: var(--site-accent-on-dark);
}

.footer-hub-link {
  color: var(--site-accent-on-dark) !important;
  font-weight: 700;
}

.ms-footer-bottom {
  background-color: rgba(0, 0, 0, 0.26);
  border-top: 1px solid rgba(255, 255, 255, 0.14);
  padding: 16px 0;
  font-size: 0.82rem;
  color: rgba(255, 255, 255, 0.84);
}

.ms-footer-bottom-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

@media (prefers-reduced-motion: reduce) {
  .nav-hover-pill,
  .nav-active-pill,
  .nav-active-bar {
    transition: none;
  }
}

@media (max-width: 1080px) {
  .ms-nav,
  .ms-cta:not(.ms-mobile-cta) {
    display: none;
  }

  .ms-menu-toggle {
    display: flex;
  }
}

@media (max-width: 820px) {
  .ms-header-wrap {
    padding: 0 12px;
    top: 10px;
  }

  .ms-brand-sep,
  .hub-switcher span,
  .ms-brand-copy small {
    display: none;
  }

  .ms-footer-grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}
</style>
