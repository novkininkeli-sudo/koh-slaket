<script setup>
import { useLanguage } from '@/composables/useLanguage'

defineProps({
  variant: {
    type: String,
    default: 'navbar',
    validator: (val) => ['navbar', 'floating', 'pill'].includes(val),
  },
})

const { lang, setLanguage } = useLanguage()
</script>

<template>
  <div
    class="base-lang"
    :class="[`variant-${variant}`, { 'is-en': lang === 'en' }]"
    role="group"
    aria-label="Language switcher"
  >
    <span v-if="variant !== 'pill'" class="base-lang-thumb" aria-hidden="true"></span>
    <button
      type="button"
      class="base-lang-btn"
      :class="{ active: lang === 'km' }"
      @click="setLanguage('km')"
    >
      ខ្មែរ
    </button>
    <button
      type="button"
      class="base-lang-btn"
      :class="{ active: lang === 'en' }"
      @click="setLanguage('en')"
    >
      EN
    </button>
  </div>
</template>

<style scoped>
/* NAVBAR VARIANT (Microsite floating glass bar) */
.base-lang.variant-navbar {
  position: relative;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  align-items: center;
  min-width: 92px;
  padding: 3px;
  border-radius: 10px;
  background-color: color-mix(in oklab, var(--site-header-text) 7%, transparent);
  border: 1px solid var(--site-header-border);
}

.variant-navbar .base-lang-thumb {
  position: absolute;
  top: 3px;
  left: 3px;
  width: calc(50% - 3px);
  height: calc(100% - 6px);
  border-radius: 7px;
  background-color: var(--site-header-text);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.14);
  transition: transform 0.34s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}

.variant-navbar.is-en .base-lang-thumb {
  transform: translateX(100%);
}

.variant-navbar .base-lang-btn {
  position: relative;
  z-index: 1;
  border: none;
  background: transparent;
  color: var(--site-header-muted);
  font-size: 0.74rem;
  font-weight: 700;
  padding: 4px 8px;
  border-radius: 7px;
  transition: color 0.24s ease;
}

.variant-navbar .base-lang-btn:hover {
  color: var(--site-header-text);
}

.variant-navbar .base-lang-btn.active {
  color: var(--site-header-bg);
}

/* FLOATING VARIANT (Home orbital portal switcher) */
.base-lang.variant-floating {
  position: relative;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  align-items: center;
  padding: 3px;
  min-width: 102px;
  border: 1px solid rgba(166, 124, 53, 0.58);
  border-radius: var(--radius-pill);
  background-color: rgba(39, 32, 36, 0.78);
  backdrop-filter: blur(12px);
  box-shadow: 0 8px 22px rgba(18, 8, 12, 0.36);
}

.variant-floating .base-lang-thumb {
  position: absolute;
  top: 3px;
  left: 3px;
  width: calc(50% - 3px);
  height: calc(100% - 6px);
  border-radius: var(--radius-pill);
  background: linear-gradient(135deg, #e2be76 0%, #a67c35 100%);
  transition: transform 0.34s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}

.variant-floating.is-en .base-lang-thumb {
  transform: translateX(100%);
}

.variant-floating .base-lang-btn {
  position: relative;
  z-index: 1;
  border: none;
  background: transparent;
  color: rgba(247, 242, 232, 0.85);
  font-size: 0.78rem;
  font-weight: 700;
  padding: 5px 10px;
  border-radius: var(--radius-pill);
  transition: color 0.24s ease;
}

.variant-floating .base-lang-btn:hover {
  color: #f7f2e8;
}

.variant-floating .base-lang-btn.active {
  color: #272024;
}

/* PILL VARIANT (Legacy group header) */
.base-lang.variant-pill {
  display: inline-flex;
  align-items: center;
  padding: 3px;
  border: 1px solid var(--brand-border-strong);
  border-radius: var(--radius-pill);
  background-color: var(--brand-ivory);
}

.variant-pill .base-lang-btn {
  border: none;
  background: transparent;
  color: var(--brand-charcoal-muted);
  font-size: 0.78rem;
  font-weight: 700;
  padding: 5px 11px;
  border-radius: var(--radius-pill);
  transition: color 0.2s ease, background-color 0.2s ease;
}

.variant-pill .base-lang-btn:hover {
  color: var(--brand-burgundy-deep);
}

.variant-pill .base-lang-btn.active {
  background-color: var(--brand-burgundy-deep);
  color: #ffffff;
}

@media (max-width: 480px) {
  .base-lang.variant-navbar {
    min-width: 82px;
  }

  .variant-navbar .base-lang-btn {
    padding: 4px 6px;
    font-size: 0.72rem;
  }
}
</style>
