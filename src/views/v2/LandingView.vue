<script setup>
import { computed, ref, watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import kohSlaketHubLogo from '@/assets/images/koh-slaket-hub-logo.webp'
import logoStudios from '@/assets/images/landing-logos/studios.webp'
import logoResort from '@/assets/images/landing-logos/resort.webp'
import logoWellness from '@/assets/images/landing-logos/wellness.webp'
import logoInstitute from '@/assets/images/landing-logos/institute.webp'
import logoMedia from '@/assets/images/landing-logos/media.webp'
import logoHarmony from '@/assets/images/landing-logos/harmony.webp'

function getInitialLang() {
  if (typeof window !== 'undefined') {
    const saved = window.localStorage.getItem('ks_url_lang')
    if (saved === 'kh' || saved === 'en') return saved
  }
  return 'en'
}

const lang = ref(getInitialLang())
const isKhmer = computed(() => lang.value === 'kh')
const hoveredId = ref(null)

function setLang(next) {
  lang.value = next === 'kh' ? 'kh' : 'en'
  if (typeof window !== 'undefined') {
    window.localStorage.setItem('ks_url_lang', lang.value)
  }
}

function lp(path = '') {
  if (!path || path === '/') return `/${lang.value}`
  return `/${lang.value}${path.startsWith('/') ? path : `/${path}`}`
}

watchEffect(() => {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = isKhmer.value ? 'km' : 'en'
    document.title = isKhmer.value
      ? 'កោះស្លាកែត — ការដឹកនាំម៉ាកយីហោ និងអាជីវកម្មទាំង ៦'
      : 'Koh Slaket — Brand Leadership & Six Businesses'
  }
})

const businesses = [
  {
    id: 'studios',
    slot: 'top',
    mobileOrder: 1,
    logo: logoStudios,
    logoKind: 'circle',
    line1: { en: 'Koh Slaket', km: 'កោះស្លាកែត' },
    line2: { en: 'Studios', km: 'ស្ទូឌីយោ' },
    to: '/business-units/media-entertainment?brand=koh-slaket-studios',
    x2: 500,
    y2: 77,
    delay: '80ms',
  },
  {
    id: 'resort',
    slot: 'top-right',
    mobileOrder: 2,
    logo: logoResort,
    logoKind: 'circle',
    line1: { en: 'Koh Slaket', km: 'កោះស្លាកែត' },
    line2: { en: 'Lifestyle Resort', km: 'រមណីយដ្ឋាន' },
    to: '/business-units/lifestyle-resort',
    x2: 820,
    y2: 192,
    delay: '140ms',
  },
  {
    id: 'wellness',
    slot: 'bottom-right',
    mobileOrder: 5,
    logo: logoWellness,
    logoKind: 'wide',
    line1: { en: 'Koh Slaket', km: 'កោះស្លាកែត' },
    line2: { en: 'Wellness', km: 'សុខុមាលភាព' },
    to: '/business-units/wellness',
    x2: 820,
    y2: 448,
    delay: '200ms',
  },
  {
    id: 'institute',
    slot: 'bottom',
    mobileOrder: 3,
    logo: logoInstitute,
    logoKind: 'emblem',
    line1: { en: 'Davitra', km: 'ដាវីត្រា' },
    line2: { en: 'Institute', km: 'វិទ្យាស្ថាន' },
    to: '/business-units/davitra-institute',
    x2: 500,
    y2: 563,
    delay: '260ms',
  },
  {
    id: 'media',
    slot: 'bottom-left',
    mobileOrder: 6,
    logo: logoMedia,
    logoKind: 'wide',
    line1: { en: 'Davitra', km: 'ដាវីត្រា' },
    line2: { en: 'Media', km: 'ចម្រៀង' },
    to: '/business-units/media-entertainment?brand=davitra-media',
    x2: 180,
    y2: 448,
    delay: '320ms',
  },
  {
    id: 'harmony',
    slot: 'top-left',
    mobileOrder: 4,
    logo: logoHarmony,
    logoKind: 'emblem',
    line1: { en: 'KouPrenGPret', km: 'គូព្រេងព្រឹទ្ធ' },
    line2: { en: 'Harmony Center', km: 'មជ្ឈមណ្ឌលសុខដុមរមនា' },
    to: '/business-units/harmony-development',
    x2: 180,
    y2: 192,
    delay: '380ms',
  },
]

const mobileBusinesses = [...businesses].sort((a, b) => a.mobileOrder - b.mobileOrder)

const isBusinessHovered = computed(
  () => Boolean(hoveredId.value) && hoveredId.value !== 'hub',
)
</script>

<template>
  <div class="ks-landing-page">
    <!-- TOP BAR -->
    <header class="ks-landing-topbar">
      <RouterLink :to="lp('/')" class="ks-landing-mark" aria-label="Koh Slaket">
        <span class="ks-mark-badge">KS</span>
        <span class="ks-mark-text">
          <strong>{{ isKhmer ? 'កោះស្លាកែត' : 'Koh Slaket' }}</strong>
          <small>{{ isKhmer ? 'សុខដុមរមនាក្នុងជីវិត' : 'HARMONY IN LIFE' }}</small>
        </span>
      </RouterLink>

      <div class="ks-landing-actions">
        <div class="ks-lang-pill" role="group" :aria-label="isKhmer ? 'ជ្រើសរើសភាសា' : 'Language'">
          <button
            type="button"
            class="ks-lang-btn is-kh-label"
            :class="{ active: isKhmer }"
            :aria-pressed="isKhmer"
            @click="setLang('kh')"
          >
            ខ្មែរ
          </button>
          <button
            type="button"
            class="ks-lang-btn"
            :class="{ active: !isKhmer }"
            :aria-pressed="!isKhmer"
            @click="setLang('en')"
          >
            EN
          </button>
        </div>

        <RouterLink :to="lp('/')" class="ks-enter-btn">
          <span>{{ isKhmer ? 'ចូលគេហទំព័រ' : 'Explore Website' }}</span>
          <span class="ks-enter-arrow" aria-hidden="true">→</span>
        </RouterLink>
      </div>
    </header>

    <!-- OPEN CELESTIAL RADIAL ECOSYSTEM -->
    <section
      class="ks-landing-stage"
      :aria-label="isKhmer ? 'អាជីវកម្មទាំង ៦ របស់កោះស្លាកែត' : 'Koh Slaket Six Businesses Overview'"
    >
      <!-- DESKTOP & TABLET CONSTELLATION -->
      <div class="ks-radial-canvas" :class="{ 'has-focus': isBusinessHovered }">
        <svg
          class="ks-spokes-svg"
          viewBox="0 0 1000 640"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <!-- Delicate concentric orbital hairlines -->
          <circle cx="500" cy="320" r="142" class="ks-orbit-inner" />
          <circle cx="500" cy="320" r="252" class="ks-orbit-outer" />

          <!-- Architectural connecting spokes -->
          <line
            v-for="biz in businesses"
            :key="`spoke-${biz.id}`"
            x1="500"
            y1="320"
            :x2="biz.x2"
            :y2="biz.y2"
            class="ks-spoke-line"
            :class="{
              'is-highlighted': hoveredId === biz.id,
              'is-dimmed': isBusinessHovered && hoveredId !== biz.id,
            }"
          />

          <!-- Small terminal pin dots -->
          <circle
            v-for="biz in businesses"
            :key="`pin-${biz.id}`"
            :cx="biz.x2"
            :cy="biz.y2"
            r="3.5"
            class="ks-spoke-pin"
            :class="{ 'is-highlighted': hoveredId === biz.id }"
          />
        </svg>

        <!-- Center Hub Medallion (Koh Slakèt Harmony in Life Emblem) -->
        <RouterLink
          :to="lp('/')"
          class="ks-hub-circle"
          :class="{ 'is-active': hoveredId === 'hub' }"
          :aria-label="isKhmer ? 'ចូលទៅកាន់ទំព័រដើម កោះស្លាកែត' : 'Enter Koh Slaket main website'"
          @mouseenter="hoveredId = 'hub'"
          @mouseleave="hoveredId = null"
          @focus="hoveredId = 'hub'"
          @blur="hoveredId = null"
        >
          <img
            :src="kohSlaketHubLogo"
            :alt="isKhmer ? 'កោះស្លាកែត — Harmony in Life' : 'Koh Slakèt — Harmony in Life'"
            class="ks-hub-logo-img"
            decoding="async"
          />
          <span class="ks-hub-hover-pill" aria-hidden="true">
            {{ isKhmer ? 'ចូលគេហទំព័រ' : 'Enter Website' }} →
          </span>
        </RouterLink>

        <!-- 6 Surrounding Warm Ivory & Champagne-Gold Editorial Plaques -->
        <RouterLink
          v-for="biz in businesses"
          :key="biz.id"
          :to="lp(biz.to)"
          class="ks-node-card"
          :class="[
            `slot-${biz.slot}`,
            {
              'is-highlighted': hoveredId === biz.id,
              'is-dimmed': isBusinessHovered && hoveredId !== biz.id,
            },
          ]"
          :style="{ '--node-delay': biz.delay }"
          @mouseenter="hoveredId = biz.id"
          @mouseleave="hoveredId = null"
          @focus="hoveredId = biz.id"
          @blur="hoveredId = null"
        >
          <span class="ks-node-logo-wrap" :class="`is-${biz.logoKind}`">
            <img
              :src="biz.logo"
              :alt="`${biz.line1.en} ${biz.line2.en}`"
              class="ks-node-logo-img"
              decoding="async"
            />
          </span>
          <strong class="ks-node-line1">{{ isKhmer ? biz.line1.km : biz.line1.en }}</strong>
          <span class="ks-node-line2">{{ isKhmer ? biz.line2.km : biz.line2.en }}</span>
          <span class="ks-node-arrow" aria-hidden="true">→</span>
        </RouterLink>
      </div>

      <!-- MOBILE PHONE COMPACT FIRST-GLANCE VIEW -->
      <div class="ks-mobile-ecosystem">
        <RouterLink
          :to="lp('/')"
          class="ks-mobile-hub"
          :aria-label="isKhmer ? 'ចូលទៅកាន់ទំព័រដើម កោះស្លាកែត' : 'Enter Koh Slaket main website'"
        >
          <img
            :src="kohSlaketHubLogo"
            :alt="isKhmer ? 'កោះស្លាកែត — Harmony in Life' : 'Koh Slakèt — Harmony in Life'"
            class="ks-hub-logo-img"
            decoding="async"
          />
        </RouterLink>

        <div class="ks-mobile-grid">
          <RouterLink
            v-for="(biz, idx) in mobileBusinesses"
            :key="`m-${biz.id}`"
            :to="lp(biz.to)"
            class="ks-mobile-node"
            :style="{ '--node-delay': `${80 + idx * 55}ms` }"
          >
            <span class="ks-node-logo-wrap" :class="`is-${biz.logoKind}`">
              <img
                :src="biz.logo"
                :alt="`${biz.line1.en} ${biz.line2.en}`"
                class="ks-node-logo-img"
                decoding="async"
              />
            </span>
            <strong class="ks-node-line1">{{ isKhmer ? biz.line1.km : biz.line1.en }}</strong>
            <span class="ks-node-line2">{{ isKhmer ? biz.line2.km : biz.line2.en }}</span>
          </RouterLink>
        </div>
      </div>

      <!-- REFINED BOTTOM HINT -->
      <div class="ks-landing-footer">
        <p class="ks-landing-hint">
          {{
            isKhmer
              ? 'ចុចលើអាជីវកម្មណាមួយដើម្បីចូលមើលផ្ទាល់ ឬចុចលើ កោះស្លាកែត ដើម្បីចូលគេហទំព័រពេញ'
              : 'Select any business to explore directly, or click Koh Slaket to enter the full website.'
          }}
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Official Koh Slakèt Brand Guidelines Palette — Exact 80 / 10 / 5 / 5 Balance:
 * 80% Antique Gold (#A67C35) | 10% Warm Ivory (#F7F2E8)
 * 5% Charcoal (#272024) | 5% Deep Burgundy (#481D29)
 */
.ks-landing-page {
  min-height: 100dvh;
  background:
    radial-gradient(circle at 50% 44%, #c39a50 0%, #b0853c 36%, #a67c35 68%, #936c2b 100%);
  color: #f7f2e8;
  display: flex;
  flex-direction: column;
  padding: clamp(16px, 2.2vw, 26px) clamp(18px, 3.2vw, 42px) clamp(18px, 2.2vw, 26px);
  overflow-x: hidden;
}

/* TOP BAR */
.ks-landing-topbar {
  width: 100%;
  max-width: 1180px;
  margin: 0 auto 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.ks-landing-mark {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  white-space: nowrap;
  flex-shrink: 0;
}

.ks-mark-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 11px;
  background-color: #481d29;
  border: 1.5px solid rgba(247, 242, 232, 0.56);
  color: #f3d99d;
  font-family: var(--font-display-en);
  font-size: 0.96rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  box-shadow: 0 8px 20px rgba(42, 22, 12, 0.24);
  transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
}

.ks-landing-mark:hover .ks-mark-badge {
  transform: translateY(-1px);
  border-color: #f7f2e8;
  box-shadow: 0 12px 24px rgba(42, 22, 12, 0.32);
}

.ks-mark-text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.ks-mark-text strong {
  font-family: var(--font-display-en);
  font-size: 1.08rem;
  font-weight: 700;
  color: #2c141c;
  letter-spacing: 0.01em;
}

html[lang='km'] .ks-mark-text strong {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: 0.94rem;
  line-height: 1.4;
}

.ks-mark-text small {
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(44, 20, 28, 0.78);
  margin-top: 2px;
}

html[lang='km'] .ks-mark-text small {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.7rem;
}

.ks-landing-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.ks-lang-pill {
  height: 40px;
  display: inline-flex;
  align-items: center;
  padding: 3px;
  border-radius: 999px;
  background: rgba(247, 242, 232, 0.32);
  border: 1px solid rgba(72, 29, 41, 0.28);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  flex-shrink: 0;
}

.ks-lang-btn {
  height: 100%;
  min-width: 40px;
  padding: 0 12px;
  border-radius: 999px;
  border: none;
  background: transparent;
  color: #2c141c;
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.ks-lang-btn.is-kh-label {
  font-family: var(--font-body-km), sans-serif;
  letter-spacing: 0;
}

.ks-lang-btn.active {
  background: #481d29;
  color: #f7f2e8;
}

.ks-enter-btn {
  height: 40px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0 18px;
  border-radius: 999px;
  border: 1px solid rgba(247, 242, 232, 0.44);
  background: #481d29;
  color: #f7f2e8;
  font-size: 0.82rem;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  flex-shrink: 0;
  box-shadow: 0 10px 24px rgba(42, 22, 12, 0.24);
  transition: background-color 0.22s ease, border-color 0.22s ease, color 0.22s ease, transform 0.22s ease, box-shadow 0.22s ease;
}

.ks-enter-arrow {
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

.ks-enter-btn:hover {
  background: #5b2434;
  border-color: rgba(247, 242, 232, 0.78);
  color: #fff8eb;
  transform: translateY(-1px);
  box-shadow: 0 14px 28px rgba(42, 22, 12, 0.32);
}

.ks-enter-btn:hover .ks-enter-arrow {
  transform: translateX(3px);
}

/* MAIN OPEN STAGE */
.ks-landing-stage {
  flex: 1;
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: clamp(12px, 2vw, 22px);
}

/* OPEN CELESTIAL RADIAL CONSTELLATION */
.ks-radial-canvas {
  position: relative;
  width: 100%;
  max-width: 980px;
  aspect-ratio: 1000 / 640;
  margin: 0 auto;
}

.ks-spokes-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.ks-orbit-inner {
  fill: none;
  stroke: rgba(247, 242, 232, 0.36);
  stroke-width: 1;
}

.ks-orbit-outer {
  fill: none;
  stroke: rgba(247, 242, 232, 0.3);
  stroke-width: 1.1;
  stroke-dasharray: 4 7;
}

.ks-spoke-line {
  stroke: rgba(247, 242, 232, 0.72);
  stroke-width: 1.75;
  stroke-linecap: round;
  transition: stroke 0.25s ease, stroke-width 0.25s ease, opacity 0.25s ease;
}

.ks-spoke-line.is-dimmed {
  opacity: 0.38;
}

.ks-spoke-line.is-highlighted {
  stroke: #481d29;
  stroke-width: 2.6;
  opacity: 1;
}

.ks-spoke-pin {
  fill: #f7f2e8;
  transition: fill 0.25s ease, r 0.25s ease;
}

.ks-spoke-pin.is-highlighted {
  fill: #481d29;
}

/* CENTER HUB MEDALLION */
.ks-hub-circle {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: clamp(206px, 26%, 268px);
  aspect-ratio: 1 / 1;
  border-radius: 50%;
  overflow: hidden;
  padding: 0;
  background: #272024;
  border: 3px solid #481d29;
  box-shadow:
    0 22px 50px rgba(42, 22, 12, 0.34),
    0 0 0 5px rgba(247, 242, 232, 0.85),
    0 0 0 6.5px rgba(72, 29, 41, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  z-index: 3;
  animation: ksHubIn 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
  transition:
    transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.3s ease,
    box-shadow 0.3s ease;
}

.ks-hub-circle:hover,
.ks-hub-circle.is-active {
  transform: translate(-50%, -50%) scale(1.045);
  border-color: #5b2434;
  box-shadow:
    0 28px 60px rgba(42, 22, 12, 0.42),
    0 0 0 6px #f7f2e8,
    0 0 0 8px rgba(72, 29, 41, 0.45);
}

.ks-hub-logo-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transform: scale(1.02);
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.ks-hub-circle:hover .ks-hub-logo-img,
.ks-hub-circle.is-active .ks-hub-logo-img {
  transform: scale(1.06);
}

.ks-hub-hover-pill {
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translate(-50%, 8px);
  padding: 5px 14px;
  border-radius: 999px;
  background: rgba(72, 29, 41, 0.92);
  border: 1px solid rgba(232, 202, 137, 0.72);
  color: #f8e9c6;
  font-size: 0.72rem;
  font-weight: 700;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  box-shadow: 0 8px 20px rgba(18, 6, 10, 0.38);
  transition: opacity 0.24s ease, transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}

.ks-hub-circle:hover .ks-hub-hover-pill,
.ks-hub-circle.is-active .ks-hub-hover-pill {
  opacity: 1;
  transform: translate(-50%, 0);
}

/* 6 BUSINESS EDITORIAL PLAQUES (WARM IVORY / CHAMPAGNE-GOLD — ZERO STARK #FFFFFF) */
.ks-node-card {
  position: absolute;
  transform: translate(-50%, -50%);
  width: clamp(192px, 24.4%, 248px);
  min-height: clamp(104px, 16.5%, 118px);
  padding: 11px 16px 12px;
  border-radius: 16px;
  background: linear-gradient(165deg, rgba(251, 247, 239, 0.96) 0%, rgba(241, 229, 206, 0.93) 100%);
  border: 1px solid rgba(72, 29, 41, 0.18);
  box-shadow:
    0 14px 32px rgba(42, 22, 12, 0.18),
    inset 0 1px 0 rgba(255, 250, 240, 0.85);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  text-decoration: none;
  overflow: hidden;
  z-index: 2;
  animation: ksNodeIn 0.65s cubic-bezier(0.22, 1, 0.36, 1) var(--node-delay, 120ms) both;
  transition:
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.24s ease,
    box-shadow 0.24s ease,
    background 0.24s ease,
    opacity 0.24s ease;
}

.ks-node-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 18%;
  right: 18%;
  height: 2px;
  border-radius: 0 0 4px 4px;
  background: linear-gradient(90deg, transparent 0%, #c69a4a 50%, transparent 100%);
  opacity: 0.72;
  transition: opacity 0.24s ease, left 0.24s ease, right 0.24s ease;
}

.ks-node-card.is-dimmed {
  opacity: 0.8;
}

.ks-node-card:hover,
.ks-node-card.is-highlighted {
  transform: translate(-50%, -50%) translateY(-4px) scale(1.03);
  border-color: #481d29;
  background: linear-gradient(165deg, #fdfaf3 0%, #f6ead2 100%);
  box-shadow:
    0 20px 44px rgba(42, 22, 12, 0.28),
    0 0 0 3px rgba(247, 242, 232, 0.56);
  opacity: 1;
}

.ks-node-card:hover::before,
.ks-node-card.is-highlighted::before {
  opacity: 1;
  left: 10%;
  right: 10%;
}

.ks-node-logo-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 44px;
  margin-bottom: 6px;
  flex-shrink: 0;
}

.ks-node-logo-wrap.is-circle .ks-node-logo-img {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow:
    0 4px 10px rgba(72, 29, 41, 0.2),
    0 0 0 1.5px rgba(166, 124, 53, 0.42);
}

.ks-node-logo-wrap.is-emblem .ks-node-logo-img {
  max-height: 44px;
  max-width: 54px;
  width: auto;
  height: auto;
  object-fit: contain;
  filter: drop-shadow(0 2px 5px rgba(72, 29, 41, 0.14));
}

.ks-node-logo-wrap.is-wide .ks-node-logo-img {
  max-height: 36px;
  max-width: 122px;
  width: auto;
  height: auto;
  object-fit: contain;
  filter: drop-shadow(0 1px 4px rgba(72, 29, 41, 0.1));
}

.ks-node-logo-img {
  display: block;
  transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
}

.ks-node-card:hover .ks-node-logo-img,
.ks-node-card.is-highlighted .ks-node-logo-img {
  transform: scale(1.06);
}

.ks-node-line1 {
  font-family: var(--font-display-en);
  color: #481d29;
  font-size: clamp(0.98rem, 1.45vw, 1.18rem);
  font-weight: 700;
  line-height: 1.22;
}

html[lang='km'] .ks-node-line1 {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(0.84rem, 1.22vw, 0.96rem);
  line-height: 1.5;
}

.ks-node-line2 {
  color: #3a2e33;
  font-size: clamp(0.8rem, 1.1vw, 0.9rem);
  font-weight: 600;
  line-height: 1.32;
  margin-top: 2px;
}

html[lang='km'] .ks-node-line2 {
  font-family: var(--font-body-km);
  font-size: clamp(0.76rem, 1vw, 0.86rem);
  line-height: 1.5;
}

.ks-node-arrow {
  position: absolute;
  right: 12px;
  bottom: 9px;
  font-size: 0.8rem;
  font-weight: 700;
  color: #8a6424;
  opacity: 0;
  transform: translateX(-5px);
  transition: opacity 0.22s ease, transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

.ks-node-card:hover .ks-node-arrow,
.ks-node-card.is-highlighted .ks-node-arrow {
  opacity: 1;
  transform: translateX(0);
}

/* EXACT 6-SPOKE SYMMETRIC POSITIONS MATCHING viewBox="0 0 1000 640" */
.slot-top {
  left: 50%;
  top: 12%;
}

.slot-top-right {
  left: 82%;
  top: 30%;
}

.slot-bottom-right {
  left: 82%;
  top: 70%;
}

.slot-bottom {
  left: 50%;
  top: 88%;
}

.slot-bottom-left {
  left: 18%;
  top: 70%;
}

.slot-top-left {
  left: 18%;
  top: 30%;
}

/* MOBILE VIEW (HIDDEN ON DESKTOP) */
.ks-mobile-ecosystem {
  display: none;
}

/* REFINED BOTTOM HINT */
.ks-landing-footer {
  text-align: center;
  padding-top: 2px;
}

.ks-landing-hint {
  display: inline-block;
  margin: 0;
  padding: 6px 18px;
  border-radius: 999px;
  background: rgba(247, 242, 232, 0.24);
  border: 1px solid rgba(72, 29, 41, 0.16);
  color: #2c141c;
  font-size: 0.82rem;
  font-weight: 600;
  line-height: 1.5;
}

html[lang='km'] .ks-landing-hint {
  font-size: 0.8rem;
  line-height: 1.65;
}

/* STAGGERED ENTRANCE MOTION */
@keyframes ksHubIn {
  from {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.9);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
}

@keyframes ksNodeIn {
  from {
    opacity: 0;
    transform: translate(-50%, -50%) translateY(12px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -50%) translateY(0) scale(1);
  }
}

@keyframes ksMobileIn {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* RESPONSIVE TABLET ADJUSTMENT */
@media (max-width: 900px) {
  .ks-radial-canvas {
    aspect-ratio: 1000 / 720;
  }

  .ks-node-card {
    width: clamp(160px, 26%, 212px);
    padding: 11px 14px 12px;
    border-radius: 14px;
  }

  .slot-top-left,
  .slot-bottom-left {
    left: 16.5%;
  }

  .slot-top-right,
  .slot-bottom-right {
    left: 83.5%;
  }
}

/* MOBILE PHONES: AIRY HUB + 2-COLUMN CHAMPAGNE PLAQUES */
@media (max-width: 720px) {
  .ks-landing-page {
    padding: 16px 20px 26px;
  }

  .ks-mark-text small {
    display: none;
  }

  .ks-radial-canvas {
    display: none;
  }

  .ks-mobile-ecosystem {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 18px;
    width: 100%;
    padding: 4px 0 4px;
  }

  .ks-mobile-hub {
    width: 150px;
    height: 150px;
    border-radius: 50%;
    overflow: hidden;
    padding: 0;
    background: #272024;
    border: 3px solid #481d29;
    box-shadow:
      0 18px 42px rgba(42, 22, 12, 0.34),
      0 0 0 5px rgba(247, 242, 232, 0.85),
      0 0 0 6.5px rgba(72, 29, 41, 0.35);
    display: flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    animation: ksMobileIn 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .ks-mobile-grid {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 11px;
  }

  .ks-mobile-node {
    position: relative;
    min-height: 108px;
    padding: 11px 10px 12px;
    border-radius: 15px;
    background: linear-gradient(165deg, rgba(251, 247, 239, 0.96) 0%, rgba(241, 229, 206, 0.93) 100%);
    border: 1px solid rgba(72, 29, 41, 0.18);
    box-shadow:
      0 10px 24px rgba(42, 22, 12, 0.18),
      inset 0 1px 0 rgba(255, 250, 240, 0.85);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    text-decoration: none;
    overflow: hidden;
    animation: ksMobileIn 0.55s cubic-bezier(0.22, 1, 0.36, 1) var(--node-delay, 100ms) both;
  }

  .ks-mobile-node .ks-node-logo-wrap {
    height: 40px;
    margin-bottom: 6px;
  }

  .ks-mobile-node .ks-node-logo-wrap.is-circle .ks-node-logo-img {
    width: 40px;
    height: 40px;
  }

  .ks-mobile-node .ks-node-logo-wrap.is-emblem .ks-node-logo-img {
    max-height: 40px;
    max-width: 48px;
  }

  .ks-mobile-node .ks-node-logo-wrap.is-wide .ks-node-logo-img {
    max-height: 34px;
    max-width: 112px;
  }

  .ks-mobile-node::before {
    content: '';
    position: absolute;
    top: 0;
    left: 20%;
    right: 20%;
    height: 2px;
    background: linear-gradient(90deg, transparent 0%, #c69a4a 50%, transparent 100%);
    opacity: 0.78;
  }

  .ks-mobile-node:active {
    transform: scale(0.98);
  }

  .ks-mobile-node .ks-node-line1 {
    font-size: 0.92rem;
  }

  html[lang='km'] .ks-mobile-node .ks-node-line1 {
    font-size: 0.8rem;
  }

  .ks-mobile-node .ks-node-line2 {
    font-size: 0.78rem;
  }

  .ks-landing-topbar {
    gap: 8px;
    margin-bottom: 14px;
  }

  .ks-landing-mark {
    gap: 8px;
  }

  .ks-mark-badge {
    width: 36px;
    height: 36px;
    font-size: 0.88rem;
  }

  .ks-mark-text strong {
    font-size: 0.92rem;
  }

  .ks-landing-actions {
    gap: 7px;
  }

  .ks-lang-pill {
    height: 36px;
  }

  .ks-lang-btn {
    min-width: 34px;
    padding: 0 9px;
    font-size: 0.72rem;
  }

  .ks-enter-btn {
    height: 36px;
    padding: 0 12px;
    font-size: 0.72rem;
    gap: 5px;
  }

  .ks-landing-hint {
    padding: 8px 14px;
    border-radius: 14px;
    font-size: 0.76rem;
  }
}

@media (max-width: 440px) {
  .ks-mark-text {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ks-hub-circle,
  .ks-node-card,
  .ks-mobile-hub,
  .ks-mobile-node {
    animation: none !important;
  }
}
</style>
