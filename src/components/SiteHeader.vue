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
  isScrolled.value = window.scrollY > 18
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
      <RouterLink to="/" class="brand-lockup" aria-label="Koh Slakèt Group Home">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <path d="M4 16c2.5-6 6-9 10-9 2.8 0 4.8 1.5 6 4" stroke-linecap="round" />
            <circle cx="15.5" cy="11.5" r="2" fill="currentColor" stroke="none" />
          </svg>
        </span>
        <span class="brand-text">
          <span class="wordmark">{{ brand.wordmark }}</span>
          <span class="wordmark-sub">{{ lang === 'km' ? brand.wordmarkKm : 'Group' }}</span>
        </span>
      </RouterLink>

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
          <button
            type="button"
            class="lang-btn"
            :class="{ active: lang === 'en' }"
            @click="setLanguage('en')"
          >
            EN
          </button>
        </div>

        <RouterLink to="/businesses" class="header-cta">
          {{ lang === 'km' ? 'គេហទំព័រទាំងអស់' : 'Explore Portals' }}
        </RouterLink>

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
          <RouterLink to="/businesses" class="btn btn-burgundy mobile-cta">
            {{ lang === 'km' ? 'ស្វែងយល់ពីគេហទំព័រទាំងអស់' : 'Explore All Portals' }}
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
  padding: 14px 0;
  background-color: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(14px);
  color: var(--brand-burgundy-deep);
  border-bottom: 1px solid var(--brand-border);
  transition: padding 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease;
}

.site-header.scrolled {
  padding: 10px 0;
  background-color: rgba(255, 255, 255, 0.98);
  box-shadow: 0 8px 28px rgba(38, 11, 20, 0.08);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.brand-lockup {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  padding: 2px 6px 2px 0;
  flex-shrink: 0;
}

.brand-mark {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--brand-cta) 0%, var(--brand-burgundy) 100%);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(184, 74, 39, 0.28);
}

.brand-mark svg {
  width: 19px;
  height: 19px;
}

.brand-text {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
}

.wordmark {
  font-family: var(--font-display-en);
  font-size: 1.48rem;
  font-weight: 700;
  color: var(--brand-burgundy-deep);
  letter-spacing: -0.01em;
  line-height: 1;
}

.wordmark-sub {
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--brand-gold);
}

html[lang='km'] .wordmark-sub {
  font-family: var(--font-body-km);
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.86rem;
}

.desktop-nav {
  display: flex;
  align-items: center;
  gap: 6px;
}

.nav-link {
  padding: 8px 14px;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--brand-charcoal);
  border-radius: var(--radius-pill);
  white-space: nowrap;
  transition: color 0.2s ease, background-color 0.2s ease;
}

.nav-link:hover {
  color: var(--brand-burgundy-deep);
  background-color: var(--brand-ivory);
}

.nav-link.router-link-active {
  color: var(--brand-burgundy-deep);
  background-color: var(--brand-gold-tint);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.lang-switch {
  display: inline-flex;
  align-items: center;
  padding: 3px;
  border: 1px solid var(--brand-border-strong);
  border-radius: var(--radius-pill);
  background-color: var(--brand-ivory);
}

.lang-btn {
  border: none;
  background: transparent;
  color: var(--brand-charcoal-muted);
  font-size: 0.78rem;
  font-weight: 700;
  padding: 5px 11px;
  border-radius: var(--radius-pill);
  transition: color 0.2s ease, background-color 0.2s ease;
}

.lang-btn:hover {
  color: var(--brand-burgundy-deep);
}

.lang-btn.active {
  background-color: var(--brand-burgundy-deep);
  color: #ffffff;
}

.header-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 9px 18px;
  border-radius: var(--radius-pill);
  background-color: var(--brand-burgundy-deep);
  color: #ffffff;
  font-size: 0.84rem;
  font-weight: 700;
  white-space: nowrap;
  transition: background-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}

.header-cta:hover {
  background-color: var(--brand-burgundy);
  transform: translateY(-1px);
  box-shadow: 0 8px 20px rgba(38, 11, 20, 0.22);
}

.menu-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  width: 40px;
  height: 40px;
  padding: 0 9px;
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
  transition: transform 0.25s ease;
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
  margin-top: 10px;
  padding: 16px 0 22px;
  box-shadow: 0 18px 40px rgba(38, 11, 20, 0.12);
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.mobile-link {
  padding: 12px 14px;
  border-radius: 8px;
  font-size: 0.98rem;
  font-weight: 600;
  color: var(--brand-charcoal);
}

.mobile-link:hover,
.mobile-link.router-link-active {
  background-color: var(--brand-gold-tint);
  color: var(--brand-burgundy-deep);
}

.mobile-cta {
  margin-top: 8px;
  width: 100%;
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

@media (max-width: 1040px) {
  .desktop-nav,
  .header-cta {
    display: none;
  }

  .menu-toggle {
    display: flex;
  }
}
</style>
