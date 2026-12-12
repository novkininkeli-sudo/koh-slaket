<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { brand, navigationItems } from '@/data/kohSlaket'
import { useLanguage } from '@/composables/useLanguage'

const route = useRoute()
const { lang, setLanguage, t } = useLanguage()
const isScrolled = ref(false)
const mobileOpen = ref(false)

function handleScroll() {
  isScrolled.value = window.scrollY > 24
}

watch(
  () => route.fullPath,
  () => {
    mobileOpen.value = false
  },
)

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header class="site-header" :class="{ scrolled: isScrolled || mobileOpen }">
    <div class="container header-inner">
      <!-- Approved wordmark-only variant at small header sizes (Brand Guidelines p. 6) -->
      <RouterLink to="/" class="brand-lockup" aria-label="Koh Slakèt Group Home">
        <span class="wordmark">{{ brand.wordmark }}</span>
        <span class="wordmark-sub">{{ lang === 'km' ? brand.wordmarkKm : 'Group' }}</span>
      </RouterLink>

      <!-- Exact 4 main navigation items required by Brand Guidelines p. 7 -->
      <nav class="desktop-nav" aria-label="Main navigation">
        <RouterLink
          v-for="item in navigationItems"
          :key="item.to"
          :to="item.to"
          class="nav-link"
        >
          {{ t(item.label) }}
        </RouterLink>
      </nav>

      <div class="header-actions">
        <div class="lang-switch" role="group" aria-label="Language switcher">
          <button
            type="button"
            class="lang-btn"
            :class="{ active: lang === 'km' }"
            @click="setLanguage('km')"
          >
            ខ្មែរ
          </button>
          <span class="lang-sep" aria-hidden="true">|</span>
          <button
            type="button"
            class="lang-btn"
            :class="{ active: lang === 'en' }"
            @click="setLanguage('en')"
          >
            EN
          </button>
        </div>

        <button
          type="button"
          class="menu-toggle"
          :aria-expanded="mobileOpen"
          aria-label="Toggle menu"
          @click="mobileOpen = !mobileOpen"
        >
          <span class="bar" :class="{ open: mobileOpen }"></span>
          <span class="bar" :class="{ open: mobileOpen }"></span>
        </button>
      </div>
    </div>

    <transition name="fade-slide">
      <div v-if="mobileOpen" class="mobile-drawer">
        <div class="container mobile-nav">
          <RouterLink to="/" class="mobile-link">
            {{ lang === 'km' ? 'ទំព័រដើម' : 'Home' }}
          </RouterLink>
          <RouterLink
            v-for="item in navigationItems"
            :key="item.to"
            :to="item.to"
            class="mobile-link"
          >
            {{ t(item.label) }}
          </RouterLink>
        </div>
      </div>
    </transition>
  </header>
</template>

<style scoped>
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 60;
  padding: 16px 0;
  background-color: rgba(72, 29, 41, 0.92);
  backdrop-filter: blur(12px);
  color: var(--brand-ivory);
  border-bottom: 1px solid rgba(166, 124, 53, 0.35);
  transition: padding 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease;
}

.site-header.scrolled {
  padding: 11px 0;
  background-color: rgba(72, 29, 41, 0.98);
  box-shadow: 0 8px 28px rgba(39, 32, 36, 0.24);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

/* Preserving generous clear space around the wordmark */
.brand-lockup {
  display: inline-flex;
  align-items: baseline;
  gap: 10px;
  padding: 4px 8px 4px 0;
  flex-shrink: 0;
}

.wordmark {
  font-family: var(--font-display-en);
  font-size: 1.65rem;
  font-weight: 700;
  color: var(--brand-gold-light);
  letter-spacing: 0.01em;
  line-height: 1;
}

.wordmark-sub {
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(247, 242, 232, 0.75);
}

html[lang='km'] .wordmark-sub {
  font-family: var(--font-body-km);
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.85rem;
}

.desktop-nav {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav-link {
  padding: 8px 16px;
  font-size: 0.88rem;
  font-weight: 500;
  color: rgba(247, 242, 232, 0.88);
  border-bottom: 2px solid transparent;
  transition: color 0.2s ease, border-color 0.2s ease;
}

.nav-link:hover,
.nav-link.router-link-active {
  color: var(--brand-ivory);
  border-bottom-color: var(--brand-gold);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.lang-switch {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border: 1px solid rgba(166, 124, 53, 0.55);
  border-radius: 4px;
  background-color: rgba(54, 20, 30, 0.55);
}

.lang-btn {
  border: none;
  background: transparent;
  color: rgba(247, 242, 232, 0.68);
  font-size: 0.78rem;
  font-weight: 600;
  padding: 2px 5px;
  transition: color 0.2s ease;
}

.lang-btn.active,
.lang-btn:hover {
  color: var(--brand-gold-light);
}

.lang-sep {
  color: rgba(166, 124, 53, 0.45);
  font-size: 0.75rem;
}

.menu-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  width: 38px;
  height: 38px;
  padding: 0 9px;
  border: 1px solid rgba(166, 124, 53, 0.65);
  border-radius: 4px;
  background: transparent;
  color: var(--brand-ivory);
}

.bar {
  display: block;
  height: 1.5px;
  width: 100%;
  background-color: currentColor;
  transition: transform 0.25s ease;
}

.bar.open:first-child {
  transform: translateY(3.75px) rotate(45deg);
}

.bar.open:last-child {
  transform: translateY(-3.75px) rotate(-45deg);
}

.mobile-drawer {
  background-color: var(--brand-burgundy-deep);
  border-top: 1px solid rgba(166, 124, 53, 0.35);
  margin-top: 11px;
  padding: 14px 0 22px;
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.mobile-link {
  padding: 12px 14px;
  border-radius: 4px;
  font-size: 0.96rem;
  color: var(--brand-ivory);
}

.mobile-link:hover,
.mobile-link.router-link-active {
  background-color: rgba(166, 124, 53, 0.16);
  color: var(--brand-gold-light);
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

@media (max-width: 860px) {
  .desktop-nav {
    display: none;
  }

  .menu-toggle {
    display: flex;
  }
}
</style>
