<script setup>
import { computed, ref, watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import kohSlaketHubLogo from '@/assets/images/koh-slaket-hub-logo.webp'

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
    line1: { en: 'Koh Slaket', km: 'កោះស្លាកែត' },
    line2: { en: 'Studios', km: 'ស្ទូឌីយោ' },
    to: '/business-units/media-entertainment',
    x2: 500,
    y2: 100,
  },
  {
    id: 'resort',
    slot: 'top-right',
    line1: { en: 'Koh Slaket', km: 'កោះស្លាកែត' },
    line2: { en: 'Lifestyle Resort', km: 'រមណីយដ្ឋាន' },
    to: '/business-units/lifestyle-resort',
    x2: 810,
    y2: 229,
  },
  {
    id: 'wellness',
    slot: 'bottom-right',
    line1: { en: 'Koh Slaket', km: 'កោះស្លាកែត' },
    line2: { en: 'Wellness', km: 'វែលណេស' },
    to: '/business-units/wellness',
    x2: 810,
    y2: 511,
  },
  {
    id: 'institute',
    slot: 'bottom',
    line1: { en: 'Davitra', km: 'វិទ្យាស្ថាន' },
    line2: { en: 'Institute', km: 'ដាវីត្រា' },
    to: '/business-units/davitra-institute',
    x2: 500,
    y2: 640,
  },
  {
    id: 'media',
    slot: 'bottom-left',
    line1: { en: 'Davitra', km: 'ដាវីត្រា' },
    line2: { en: 'Media', km: 'មីឌា' },
    to: '/business-units/media-entertainment',
    x2: 190,
    y2: 511,
  },
  {
    id: 'harmony',
    slot: 'top-left',
    line1: { en: 'KouPrenGPret', km: 'គូព្រេងព្រឹទ្ធ' },
    line2: { en: 'Harmony Center', km: 'មជ្ឈមណ្ឌលសុខដុមរមនា' },
    to: '/business-units/harmony-development',
    x2: 190,
    y2: 229,
  },
]
</script>

<template>
  <div class="ks-landing-page">
    <!-- TOP BAR -->
    <header class="ks-landing-topbar">
      <RouterLink :to="lp('/')" class="ks-landing-mark" aria-label="Koh Slaket">
        <span class="ks-mark-badge">KS</span>
      </RouterLink>

      <div class="ks-landing-actions">
        <div class="ks-lang-pill" role="group" :aria-label="isKhmer ? 'ជ្រើសរើសភាសា' : 'Language'">
          <button
            type="button"
            class="ks-lang-btn"
            :class="{ active: isKhmer }"
            @click="setLang('kh')"
          >
            ខ្មែរ
          </button>
          <button
            type="button"
            class="ks-lang-btn"
            :class="{ active: !isKhmer }"
            @click="setLang('en')"
          >
            EN
          </button>
        </div>

        <RouterLink :to="lp('/')" class="ks-enter-btn">
          <span>{{ isKhmer ? 'ចូលគេហទំព័រ' : 'Explore Website' }}</span>
          <span aria-hidden="true">→</span>
        </RouterLink>
      </div>
    </header>

    <!-- MAIN ECOSYSTEM DIAGRAM FRAME -->
    <section class="ks-landing-stage" :aria-label="isKhmer ? 'អាជីវកម្មទាំង ៦ របស់កោះស្លាកែត' : 'Koh Slaket Six Businesses Overview'">
      <div class="ks-diagram-frame">
        <!-- DESKTOP & TABLET RADIAL HUB-AND-SPOKE DIAGRAM (EXACT PICTURE LAYOUT) -->
        <div class="ks-radial-canvas">
          <!-- Gold connecting spokes -->
          <svg
            class="ks-spokes-svg"
            viewBox="0 0 1000 740"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line
              v-for="biz in businesses"
              :key="`spoke-${biz.id}`"
              x1="500"
              y1="370"
              :x2="biz.x2"
              :y2="biz.y2"
              class="ks-spoke-line"
              :class="{ 'is-highlighted': hoveredId === biz.id }"
            />
          </svg>

          <!-- Center Hub Circle (Koh Slakèt Harmony in Life Emblem) -->
          <RouterLink
            :to="lp('/')"
            class="ks-hub-circle"
            :aria-label="isKhmer ? 'ចូលទៅកាន់ទំព័រដើម កោះស្លាកែត' : 'Enter Koh Slaket main website'"
            @mouseenter="hoveredId = 'hub'"
            @mouseleave="hoveredId = null"
          >
            <img
              :src="kohSlaketHubLogo"
              :alt="isKhmer ? 'កោះស្លាកែត — Harmony in Life' : 'Koh Slakèt — Harmony in Life'"
              class="ks-hub-logo-img"
              decoding="async"
            />
          </RouterLink>

          <!-- 6 Surrounding Business Nodes -->
          <RouterLink
            v-for="biz in businesses"
            :key="biz.id"
            :to="lp(biz.to)"
            class="ks-node-card"
            :class="`slot-${biz.slot}`"
            @mouseenter="hoveredId = biz.id"
            @mouseleave="hoveredId = null"
          >
            <strong class="ks-node-line1">{{ isKhmer ? biz.line1.km : biz.line1.en }}</strong>
            <span class="ks-node-line2">{{ isKhmer ? biz.line2.km : biz.line2.en }}</span>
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

          <div class="ks-mobile-stem" aria-hidden="true"></div>

          <div class="ks-mobile-grid">
            <RouterLink
              v-for="biz in businesses"
              :key="`m-${biz.id}`"
              :to="lp(biz.to)"
              class="ks-mobile-node"
            >
              <strong class="ks-node-line1">{{ isKhmer ? biz.line1.km : biz.line1.en }}</strong>
              <span class="ks-node-line2">{{ isKhmer ? biz.line2.km : biz.line2.en }}</span>
            </RouterLink>
          </div>
        </div>
      </div>

      <!-- SUBTLE BOTTOM HINT & FULL WEBSITE LINK -->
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
/* Official Koh Slakèt Brand Guidelines Palette (Page 6) — Exact 80 / 10 / 5 / 5 Balance:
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
  padding: clamp(14px, 2.2vw, 24px) clamp(14px, 3vw, 36px);
  overflow-x: hidden;
}

/* TOP BAR */
.ks-landing-topbar {
  width: 100%;
  max-width: 1120px;
  margin: 0 auto 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.ks-landing-mark {
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  white-space: nowrap;
  flex-shrink: 0;
}

.ks-mark-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 42px;
  height: 38px;
  padding: 0 11px;
  border-radius: 11px;
  background-color: #481d29;
  border: 1.5px solid rgba(247, 242, 232, 0.58);
  color: #f7f2e8;
  font-family: var(--font-display-en);
  font-size: 0.98rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  box-shadow: 0 6px 18px rgba(39, 32, 36, 0.28);
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.ks-landing-mark:hover .ks-mark-badge {
  transform: translateY(-1px);
  border-color: #f7f2e8;
  box-shadow: 0 10px 22px rgba(39, 32, 36, 0.36);
}

.ks-landing-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.ks-lang-pill {
  display: inline-flex;
  padding: 3px;
  border-radius: 999px;
  background: rgba(247, 242, 232, 0.26);
  border: 1px solid rgba(39, 32, 36, 0.34);
  backdrop-filter: blur(6px);
  flex-shrink: 0;
}

.ks-lang-btn {
  padding: 5px 11px;
  border-radius: 999px;
  border: none;
  background: transparent;
  color: #272024;
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.ks-lang-btn.active {
  background: #481d29;
  color: #f7f2e8;
}

.ks-enter-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: 999px;
  border: 1.5px solid rgba(247, 242, 232, 0.5);
  background: #481d29;
  color: #f7f2e8;
  font-size: 0.82rem;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  flex-shrink: 0;
  box-shadow: 0 8px 22px rgba(39, 32, 36, 0.28);
  transition: background-color 0.22s ease, border-color 0.22s ease, color 0.22s ease, transform 0.22s ease, box-shadow 0.22s ease;
}

.ks-enter-btn:hover {
  background: #5b2434;
  border-color: #f7f2e8;
  color: #ffffff;
  transform: translateY(-1px);
  box-shadow: 0 12px 26px rgba(39, 32, 36, 0.36);
}

/* MAIN STAGE */
.ks-landing-stage {
  flex: 1;
  width: 100%;
  max-width: 1040px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

/* 80% ANTIQUE GOLD CEREMONIAL DOUBLE-FRAMED STAGE */
.ks-diagram-frame {
  position: relative;
  width: 100%;
  border-radius: 32px;
  border: 1.5px solid rgba(247, 242, 232, 0.52);
  background:
    radial-gradient(
      circle at 50% 48%,
      rgba(210, 170, 96, 0.48) 0%,
      rgba(166, 124, 53, 0.72) 56%,
      rgba(140, 102, 38, 0.8) 100%
    );
  box-shadow:
    0 24px 64px rgba(39, 32, 36, 0.24),
    inset 0 0 0 9px rgba(166, 124, 53, 0.36),
    inset 0 0 0 10.5px rgba(247, 242, 232, 0.38);
  padding: clamp(24px, 3vw, 40px);
}

/* RADIAL DESKTOP / TABLET CANVAS */
.ks-radial-canvas {
  position: relative;
  width: 100%;
  max-width: 920px;
  aspect-ratio: 1000 / 740;
  margin: 0 auto;
}

.ks-spokes-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.ks-spoke-line {
  stroke: #f7f2e8;
  stroke-width: 4.2;
  stroke-linecap: round;
  filter: drop-shadow(0 2px 4px rgba(39, 32, 36, 0.24));
  transition: stroke 0.25s ease, stroke-width 0.25s ease;
}

.ks-spoke-line.is-highlighted {
  stroke: #481d29;
  stroke-width: 6.2;
}

/* CENTER HUB CIRCLE (KOH SLAKET SUNSET EMBLEM WITH DEEP BURGUNDY + WARM IVORY + CHARCOAL DEPTH) */
.ks-hub-circle {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: clamp(202px, 30%, 286px);
  aspect-ratio: 1 / 1;
  border-radius: 50%;
  overflow: hidden;
  padding: 0;
  background: #272024;
  border: 3.5px solid #481d29;
  box-shadow:
    0 20px 52px rgba(39, 32, 36, 0.36),
    0 0 0 5.5px rgba(247, 242, 232, 0.78),
    0 0 0 8px rgba(39, 32, 36, 0.22),
    0 0 42px rgba(247, 242, 232, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  z-index: 3;
  transition:
    transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.3s ease,
    box-shadow 0.3s ease;
}

.ks-hub-circle:hover {
  transform: translate(-50%, -50%) scale(1.045);
  border-color: #5b2434;
  box-shadow:
    0 24px 60px rgba(39, 32, 36, 0.46),
    0 0 0 6.5px #f7f2e8,
    0 0 0 10px rgba(72, 29, 41, 0.3),
    0 0 54px rgba(247, 242, 232, 0.45);
}

.ks-hub-logo-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transform: scale(1.025);
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.ks-hub-circle:hover .ks-hub-logo-img {
  transform: scale(1.055);
}

/* 6 BUSINESS NODES (10% WARM IVORY #F7F2E8 CARDS + 5% DEEP BURGUNDY & 5% CHARCOAL TYPOGRAPHY) */
.ks-node-card {
  position: absolute;
  transform: translate(-50%, -50%);
  width: clamp(172px, 25%, 238px);
  min-height: clamp(80px, 13%, 102px);
  padding: 13px 16px;
  border-radius: 17px;
  background: #f7f2e8;
  border: 1.8px solid rgba(39, 32, 36, 0.24);
  box-shadow:
    0 12px 28px rgba(39, 32, 36, 0.22),
    inset 0 1px 0 rgba(255, 255, 255, 0.92);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  text-decoration: none;
  z-index: 2;
  transition:
    transform 0.26s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.26s ease,
    box-shadow 0.26s ease,
    background-color 0.26s ease;
}

.ks-node-card:hover {
  transform: translate(-50%, -50%) translateY(-4px) scale(1.03);
  border-color: #481d29;
  background: #ffffff;
  box-shadow:
    0 18px 40px rgba(39, 32, 36, 0.3),
    0 0 0 3.5px rgba(247, 242, 232, 0.62);
}

.ks-node-line1 {
  color: #481d29;
  font-size: clamp(0.95rem, 1.52vw, 1.22rem);
  font-weight: 800;
  line-height: 1.25;
}

.ks-node-line2 {
  color: #272024;
  font-size: clamp(0.86rem, 1.36vw, 1.08rem);
  font-weight: 600;
  line-height: 1.32;
  margin-top: 2px;
}

html[lang='km'] .ks-node-line1,
html[lang='km'] .ks-node-line2 {
  line-height: 1.48;
}

/* EXACT 6-SPOKE POSITIONS MATCHING THE PICTURE */
.slot-top {
  left: 50%;
  top: 13.5%;
}

.slot-top-right {
  left: 81%;
  top: 31%;
}

.slot-bottom-right {
  left: 81%;
  top: 69%;
}

.slot-bottom {
  left: 50%;
  top: 86.5%;
}

.slot-bottom-left {
  left: 19%;
  top: 69%;
}

.slot-top-left {
  left: 19%;
  top: 31%;
}

/* MOBILE VIEW (HIDDEN ON DESKTOP) */
.ks-mobile-ecosystem {
  display: none;
}

/* FOOTER HINT (CHARCOAL ON ANTIQUE GOLD FOR HIGH-CONTRAST 5% CHARCOAL BALANCE) */
.ks-landing-footer {
  text-align: center;
}

.ks-landing-hint {
  margin: 0;
  color: #272024;
  font-size: 0.84rem;
  font-weight: 600;
  line-height: 1.55;
  opacity: 0.88;
}

/* RESPONSIVE TABLET ADJUSTMENT */
@media (max-width: 860px) {
  .ks-radial-canvas {
    aspect-ratio: 1000 / 820;
  }

  .ks-node-card {
    width: clamp(146px, 27%, 206px);
    padding: 10px 12px;
    border-radius: 15px;
  }

  .slot-top-left,
  .slot-bottom-left {
    left: 17%;
  }

  .slot-top-right,
  .slot-bottom-right {
    left: 83%;
  }
}

/* MOBILE PHONES: ULTRA-CLEAN FIRST-GLANCE HUB + 6-BUSINESS GRID */
@media (max-width: 680px) {
  .ks-landing-page {
    padding: 14px 12px 22px;
  }

  .ks-diagram-frame {
    border-radius: 24px;
    padding: 24px 16px 20px;
    box-shadow:
      0 18px 46px rgba(39, 32, 36, 0.24),
      inset 0 0 0 6px rgba(166, 124, 53, 0.36),
      inset 0 0 0 7.5px rgba(247, 242, 232, 0.36);
  }

  .ks-radial-canvas {
    display: none;
  }

  .ks-mobile-ecosystem {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
  }

  .ks-mobile-hub {
    width: 196px;
    height: 196px;
    border-radius: 50%;
    overflow: hidden;
    padding: 0;
    background: #272024;
    border: 3.5px solid #481d29;
    box-shadow:
      0 16px 40px rgba(39, 32, 36, 0.36),
      0 0 0 5px rgba(247, 242, 232, 0.78),
      0 0 0 7px rgba(39, 32, 36, 0.2),
      0 0 32px rgba(247, 242, 232, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
  }

  .ks-mobile-stem {
    width: 3px;
    height: 22px;
    background: linear-gradient(180deg, #f7f2e8 0%, rgba(247, 242, 232, 0.45) 100%);
  }

  .ks-mobile-grid {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 11px;
  }

  .ks-mobile-node {
    min-height: 80px;
    padding: 12px 10px;
    border-radius: 15px;
    background: #f7f2e8;
    border: 1.5px solid rgba(39, 32, 36, 0.24);
    box-shadow: 0 10px 24px rgba(39, 32, 36, 0.2);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    text-decoration: none;
  }

  .ks-mobile-node .ks-node-line1 {
    font-size: 0.9rem;
  }

  .ks-mobile-node .ks-node-line2 {
    font-size: 0.8rem;
  }

  .ks-landing-topbar {
    gap: 8px;
  }

  .ks-mark-badge {
    min-width: 38px;
    height: 34px;
    font-size: 0.9rem;
  }

  .ks-landing-actions {
    gap: 7px;
  }

  .ks-lang-btn {
    padding: 5px 9px;
    font-size: 0.74rem;
  }

  .ks-enter-btn {
    padding: 7px 12px;
    font-size: 0.74rem;
    gap: 5px;
  }
}
</style>
