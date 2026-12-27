<script setup>
import { computed, ref, watchEffect } from 'vue'
import { RouterLink } from 'vue-router'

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
    line1: { en: 'KouPrenGPret,', km: 'គូព្រេងព្រឹទ្ធ' },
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
      <RouterLink :to="lp('/')" class="ks-landing-mark">
        <span class="ks-mark-dot" aria-hidden="true"></span>
        <span>{{ isKhmer ? 'កោះស្លាកែត' : 'KOH SLAKET' }}</span>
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

          <!-- Center Hub Circle -->
          <RouterLink
            :to="lp('/')"
            class="ks-hub-circle"
            :aria-label="isKhmer ? 'ចូលទៅកាន់ទំព័រដើម កោះស្លាកែត' : 'Enter Koh Slaket main website'"
            @mouseenter="hoveredId = 'hub'"
            @mouseleave="hoveredId = null"
          >
            <span class="ks-hub-title">
              {{ isKhmer ? 'កោះស្លាកែត' : 'KOH SLAKET' }}
            </span>
            <span class="ks-hub-sub">
              {{ isKhmer ? 'ការដឹកនាំម៉ាកយីហោ' : 'Brand Leadership' }}
            </span>
            <span class="ks-hub-cta">
              {{ isKhmer ? 'ចូលគេហទំព័រ →' : 'Enter Website →' }}
            </span>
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
          <RouterLink :to="lp('/')" class="ks-mobile-hub">
            <span class="ks-hub-title">
              {{ isKhmer ? 'កោះស្លាកែត' : 'KOH SLAKET' }}
            </span>
            <span class="ks-hub-sub">
              {{ isKhmer ? 'ការដឹកនាំម៉ាកយីហោ' : 'Brand Leadership' }}
            </span>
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
.ks-landing-page {
  min-height: 100dvh;
  background:
    radial-gradient(circle at 50% 48%, rgba(6, 78, 59, 0.28) 0%, rgba(5, 18, 14, 0.94) 52%, #050706 100%);
  color: #f4f8f5;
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
  gap: 10px;
  color: #eef7f2;
  font-size: 0.92rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-decoration: none;
}

html[lang='km'] .ks-landing-mark {
  letter-spacing: 0.02em;
  font-size: 1rem;
}

.ks-mark-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: linear-gradient(135deg, #e7ba61, #b9832c);
  box-shadow: 0 0 12px rgba(231, 186, 97, 0.65);
}

.ks-landing-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.ks-lang-pill {
  display: inline-flex;
  padding: 3px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.14);
}

.ks-lang-btn {
  padding: 5px 11px;
  border-radius: 999px;
  border: none;
  background: transparent;
  color: rgba(238, 247, 242, 0.72);
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.ks-lang-btn.active {
  background: #065f46;
  color: #ffffff;
}

.ks-enter-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid rgba(224, 169, 79, 0.58);
  background: rgba(224, 169, 79, 0.14);
  color: #f3d28e;
  font-size: 0.82rem;
  font-weight: 700;
  text-decoration: none;
  transition: background-color 0.22s ease, border-color 0.22s ease, color 0.22s ease, transform 0.22s ease;
}

.ks-enter-btn:hover {
  background: #e0a94f;
  border-color: #e0a94f;
  color: #061812;
  transform: translateY(-1px);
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

.ks-diagram-frame {
  width: 100%;
  border-radius: 34px;
  border: 1px solid rgba(235, 248, 241, 0.14);
  background: radial-gradient(circle at 50% 50%, rgba(7, 48, 36, 0.22) 0%, rgba(4, 7, 6, 0.92) 70%);
  box-shadow:
    0 28px 80px rgba(0, 0, 0, 0.62),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
  padding: clamp(18px, 2.6vw, 34px);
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
  stroke: #dca34a;
  stroke-width: 4.5;
  stroke-linecap: round;
  opacity: 0.88;
  transition: stroke 0.25s ease, stroke-width 0.25s ease, opacity 0.25s ease;
}

.ks-spoke-line.is-highlighted {
  stroke: #f6ce7c;
  stroke-width: 6.5;
  opacity: 1;
}

/* CENTER HUB CIRCLE (MATCHING DEEP EMERALD GREEN IN PICTURE) */
.ks-hub-circle {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: clamp(190px, 28%, 272px);
  aspect-ratio: 1 / 1;
  border-radius: 50%;
  background: radial-gradient(circle at 38% 30%, #076347 0%, #034934 62%, #023727 100%);
  border: 2px solid rgba(220, 163, 74, 0.34);
  box-shadow:
    0 18px 46px rgba(0, 0, 0, 0.55),
    0 0 0 8px rgba(3, 73, 52, 0.22);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 20px;
  text-decoration: none;
  z-index: 3;
  transition:
    transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.3s ease,
    box-shadow 0.3s ease;
}

.ks-hub-circle:hover {
  transform: translate(-50%, -50%) scale(1.045);
  border-color: rgba(246, 206, 124, 0.82);
  box-shadow:
    0 24px 60px rgba(0, 0, 0, 0.65),
    0 0 0 12px rgba(220, 163, 74, 0.16);
}

.ks-hub-title {
  color: #ffffff;
  font-size: clamp(1.2rem, 2.3vw, 1.88rem);
  font-weight: 800;
  letter-spacing: 0.04em;
  line-height: 1.15;
}

html[lang='km'] .ks-hub-title {
  letter-spacing: 0;
  line-height: 1.4;
}

.ks-hub-sub {
  margin-top: 8px;
  color: #d7eee3;
  font-size: clamp(0.84rem, 1.3vw, 1.06rem);
  font-weight: 500;
  line-height: 1.35;
}

.ks-hub-cta {
  margin-top: 12px;
  padding: 4px 12px;
  border-radius: 999px;
  background: rgba(220, 163, 74, 0.18);
  border: 1px solid rgba(246, 206, 124, 0.45);
  color: #f6ce7c;
  font-size: 0.72rem;
  font-weight: 700;
  opacity: 0.92;
  transition: background-color 0.22s ease, color 0.22s ease;
}

.ks-hub-circle:hover .ks-hub-cta {
  background: #e0a94f;
  color: #061812;
}

/* 6 BUSINESS NODES (SOFT MINT-CREAM CARDS WITH DEEP GREEN TEXT) */
.ks-node-card {
  position: absolute;
  transform: translate(-50%, -50%);
  width: clamp(176px, 26%, 248px);
  min-height: clamp(82px, 13.5%, 106px);
  padding: 14px 16px;
  border-radius: 18px;
  background: linear-gradient(180deg, #effaf4 0%, #e5f5ec 100%);
  border: 2px solid rgba(173, 214, 193, 0.75);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.42);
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
    background 0.26s ease;
}

.ks-node-card:hover {
  transform: translate(-50%, -50%) translateY(-4px) scale(1.03);
  border-color: #e0a94f;
  background: linear-gradient(180deg, #ffffff 0%, #eefaf3 100%);
  box-shadow:
    0 18px 40px rgba(0, 0, 0, 0.56),
    0 0 0 4px rgba(224, 169, 79, 0.22);
}

.ks-node-line1 {
  color: #063d2c;
  font-size: clamp(0.95rem, 1.55vw, 1.24rem);
  font-weight: 800;
  line-height: 1.25;
}

.ks-node-line2 {
  color: #0e4b38;
  font-size: clamp(0.88rem, 1.4vw, 1.12rem);
  font-weight: 500;
  line-height: 1.3;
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

/* FOOTER HINT */
.ks-landing-footer {
  text-align: center;
}

.ks-landing-hint {
  margin: 0;
  color: rgba(215, 238, 227, 0.72);
  font-size: 0.84rem;
  line-height: 1.55;
}

/* RESPONSIVE TABLET ADJUSTMENT */
@media (max-width: 860px) {
  .ks-radial-canvas {
    aspect-ratio: 1000 / 820;
  }

  .ks-node-card {
    width: clamp(148px, 28%, 210px);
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
    padding: 22px 14px 20px;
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
    width: 176px;
    height: 176px;
    border-radius: 50%;
    background: radial-gradient(circle at 38% 30%, #076347 0%, #034934 62%, #023727 100%);
    border: 2px solid rgba(220, 163, 74, 0.45);
    box-shadow:
      0 14px 36px rgba(0, 0, 0, 0.5),
      0 0 0 7px rgba(3, 73, 52, 0.22);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 16px;
    text-decoration: none;
  }

  .ks-mobile-hub .ks-hub-title {
    font-size: 1.24rem;
  }

  .ks-mobile-hub .ks-hub-sub {
    font-size: 0.82rem;
    margin-top: 6px;
  }

  .ks-mobile-stem {
    width: 3px;
    height: 22px;
    background: linear-gradient(180deg, #dca34a 0%, rgba(220, 163, 74, 0.35) 100%);
  }

  .ks-mobile-grid {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 11px;
  }

  .ks-mobile-node {
    min-height: 82px;
    padding: 12px 10px;
    border-radius: 15px;
    background: linear-gradient(180deg, #effaf4 0%, #e5f5ec 100%);
    border: 1.5px solid rgba(220, 163, 74, 0.5);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.36);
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

  .ks-enter-btn {
    padding: 7px 12px;
    font-size: 0.76rem;
  }
}
</style>
