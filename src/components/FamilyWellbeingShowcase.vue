<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  allFamilyWellbeingCouples,
  founderCouple,
  roleModelCouples,
} from '@/data/cms/familyWellbeingData'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const { isKhmer, t, lp } = useSiteLocale()

const viewerOpen = ref(false)
const viewerIndex = ref(0)
const showAllCouples = ref(false)

const INITIAL_COUPLES = 12

const visibleCouples = computed(() =>
  showAllCouples.value ? roleModelCouples : roleModelCouples.slice(0, INITIAL_COUPLES),
)

const hiddenCouplesCount = computed(() =>
  Math.max(0, roleModelCouples.length - INITIAL_COUPLES),
)

function coupleFullName(item) {
  const sep = isKhmer.value ? ' និង ' : ' & '
  return `${t(item.husband)}${sep}${t(item.wife)}`
}

function coupleSubtitle(item) {
  if (item.isFounder) {
    return isKhmer.value
      ? 'ស្ថាបនិក និងអគ្គនាយក — គូព្រេងព្រឹទ្ធ (KouPrenGPret)'
      : 'Founders — KouPrenGPret Harmony Center'
  }
  const h = t(item.husbandProfession)
  const w = t(item.wifeProfession)
  if (h && w && h !== w) return `${h} · ${w}`
  return h || w || t(item.date)
}

const viewerItems = computed(() =>
  allFamilyWellbeingCouples.map((item) => ({
    id: `couple-${item.id}`,
    src: item.src,
    alt: coupleFullName(item),
    caption: `${coupleFullName(item)}${t(item.highlight) ? ` — ${t(item.highlight)}` : ''}`,
    eyebrow: item.isFounder
      ? isKhmer.value
        ? 'ស្ថាបនិក · គូព្រេងព្រឹទ្ធ'
        : 'Founders · KouPrenGPret'
      : isKhmer.value
        ? 'គូស្វាមីភរិយាគំរូ · គូព្រេងព្រឹទ្ធ'
        : 'Role Model Couple · KouPrenGPret',
  })),
)

function openCouple(item) {
  const idx = allFamilyWellbeingCouples.findIndex((c) => c.id === item.id)
  viewerIndex.value = idx >= 0 ? idx : 0
  viewerOpen.value = true
}
</script>

<template>
  <div class="fw-wrap">
    <!-- 1. EDITORIAL INTRO + BORDERLESS FOUNDER COUPLE SPOTLIGHT -->
    <section class="fw-intro-split">
      <article class="fw-intro-copy">
        <span class="eyebrow">
          {{ isKhmer ? 'គូព្រេងព្រឹទ្ធ · មជ្ឈមណ្ឌលសុខដុមរមនា' : 'KouPrenGPret · Harmony Center' }}
        </span>
        <h2 class="fw-heading">
          {{
            isKhmer
              ? 'សុខុមាលភាពគ្រួសារ និងគូស្វាមីភរិយាគំរូ'
              : 'Family Wellbeing & Role Model Couples'
          }}
        </h2>
        <p class="fw-lead">
          {{
            isKhmer
              ? 'គាំទ្រជីវិតគូដ៏រឹងមាំ អាជីពប្រកបដោយគោលដៅ និងសុខដុមរមនាគ្រួសារ តាមរយៈគូព្រេងព្រឹទ្ធ និងសុខុមាលភាព កោះស្លាកែត។'
              : 'Supporting stronger couples, purposeful careers and harmonious homes through KouPrenGPret and Koh Slaket Wellness.'
          }}
        </p>
        <p class="fw-body">
          {{
            isKhmer
              ? 'ចាប់តាំងពីខែមករា ឆ្នាំ២០២៣ មក មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា គូព្រេងព្រឹទ្ធ បានប្រមូលផ្ដុំ និងលើកតម្កើងគូស្វាមីភរិយាគំរូជាច្រើនគូ ដើម្បីចែករំលែកបទពិសោធន៍ជីវិតគូ សេចក្ដីស្រឡាញ់ ការគោរព និងតម្លៃគ្រួសារខ្មែរដ៏ល្អផូរផង់ដល់មនុស្សជំនាន់ក្រោយ។'
              : 'Since January 2023, KouPrenGPret Harmony Center has celebrated exemplary Cambodian and international couples — sharing timeless stories of mutual respect, love, leadership and enduring family harmony for future generations.'
          }}
        </p>

        <div class="fw-actions">
          <RouterLink :to="lp('/business-units/harmony-development')" class="btn fw-btn-primary">
            <span>{{ isKhmer ? 'ស្វែងយល់អំពីគូព្រេងព្រឹទ្ធ' : 'Explore Harmony Center' }}</span>
            <span class="fw-btn-arrow" aria-hidden="true">→</span>
          </RouterLink>
          <RouterLink :to="lp('/partnerships/social-impact')" class="fw-link-secondary">
            <span>{{ isKhmer ? 'សហការជាដៃគូគ្រួសារ និងសង្គម' : 'Partner on Family & Impact' }}</span>
            <span class="fw-link-arrow" aria-hidden="true">↗</span>
          </RouterLink>
        </div>
      </article>

      <div v-if="founderCouple" class="fw-founder-col">
        <button
          type="button"
          class="fw-founder-card"
          :aria-label="coupleFullName(founderCouple)"
          @click="openCouple(founderCouple)"
        >
          <div class="fw-founder-media">
            <img
              :src="founderCouple.src"
              :alt="coupleFullName(founderCouple)"
              loading="eager"
              decoding="async"
            />
            <span class="fw-hover-veil" aria-hidden="true"></span>
            <span class="fw-hover-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M15 3h6v6" />
                <path d="M9 21H3v-6" />
                <path d="M21 3l-7 7" />
                <path d="M3 21l7-7" />
              </svg>
            </span>
          </div>
          <div class="fw-founder-meta">
            <span class="fw-founder-badge">
              {{ isKhmer ? 'គូស្វាមីភរិយាស្ថាបនិក · គូព្រេងព្រឹទ្ធ' : 'Founding Couple · KouPrenGPret' }}
            </span>
            <h3 class="fw-founder-names">
              <span>{{ t(founderCouple.husband) }}</span>
              <span class="fw-amp">{{ isKhmer ? 'និង' : '&' }}</span>
              <span>{{ t(founderCouple.wife) }}</span>
            </h3>
          </div>
        </button>
      </div>
    </section>

    <!-- 2. UNIFORM BORDERLESS CHAMPAGNE-GOLD 3-COLUMN PORTRAIT GALLERY -->
    <section class="fw-gallery-sec">
      <header class="fw-gallery-head">
        <div>
          <span class="eyebrow">
            {{ isKhmer ? 'វិចិត្រសាលគូព្រេងព្រឹទ្ធ' : 'KouPrenGPret Portrait Collection' }}
          </span>
          <h3>
            {{
              isKhmer
                ? 'គូស្វាមីភរិយាគំរូក្នុងសុខដុមរមនា'
                : 'Role Model Couples in Harmony'
            }}
          </h3>
        </div>

        <div class="fw-gallery-stat">
          <span class="fw-stat-num">{{ allFamilyWellbeingCouples.length }}</span>
          <span class="fw-stat-label">
            {{ isKhmer ? 'គូស្វាមីភរិយាគំរូ' : 'Portraits' }}
          </span>
        </div>
      </header>

      <div class="fw-grid">
        <button
          v-for="couple in visibleCouples"
          :key="couple.id"
          type="button"
          class="fw-card"
          :aria-label="coupleFullName(couple)"
          @click="openCouple(couple)"
        >
          <div class="fw-card-media">
            <img
              :src="couple.src"
              :alt="coupleFullName(couple)"
              loading="lazy"
              decoding="async"
            />
            <span class="fw-hover-veil" aria-hidden="true"></span>
            <span class="fw-hover-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M15 3h6v6" />
                <path d="M9 21H3v-6" />
                <path d="M21 3l-7 7" />
                <path d="M3 21l7-7" />
              </svg>
            </span>
          </div>

          <div class="fw-card-body">
            <p class="fw-card-names">
              <span>{{ t(couple.husband) }}</span>
              <span class="fw-amp">{{ isKhmer ? 'និង' : '&' }}</span>
              <span>{{ t(couple.wife) }}</span>
            </p>
            <p v-if="coupleSubtitle(couple)" class="fw-card-sub">
              {{ coupleSubtitle(couple) }}
            </p>
          </div>
        </button>
      </div>

      <div v-if="hiddenCouplesCount > 0" class="fw-expand-row">
        <button
          type="button"
          class="fw-expand-btn"
          @click="showAllCouples = !showAllCouples"
        >
          <template v-if="!showAllCouples">
            {{
              isKhmer
                ? `បង្ហាញគូស្វាមីភរិយាបន្ថែម (+${hiddenCouplesCount})`
                : `Show ${hiddenCouplesCount} More Portraits`
            }}
          </template>
          <template v-else>
            {{ isKhmer ? 'បង្ហាញតិចវិញ' : 'Show Fewer Portraits' }}
          </template>
        </button>
      </div>
    </section>

    <BaseVerticalImageViewer
      :open="viewerOpen"
      :items="viewerItems"
      :initial-index="viewerIndex"
      :title="
        isKhmer
          ? 'គូស្វាមីភរិយាគំរូ គូព្រេងព្រឹទ្ធ'
          : 'KouPrenGPret Role Model Couples'
      "
      @close="viewerOpen = false"
      @update:index="viewerIndex = $event"
    />
  </div>
</template>

<style scoped>
.fw-wrap {
  display: flex;
  flex-direction: column;
  gap: clamp(52px, 6.5vw, 84px);
}

/* 1. EDITORIAL INTRO SPLIT */
.fw-intro-split {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: clamp(32px, 5vw, 68px);
  align-items: center;
}

.fw-intro-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}

.fw-heading {
  font-family: var(--font-display-en);
  font-size: clamp(1.7rem, 2.9vw, 2.38rem);
  font-weight: 600;
  color: #481d29;
  line-height: 1.24;
  letter-spacing: -0.015em;
  margin: 0;
}

html[lang='km'] .fw-heading {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.3rem, 2.2vw, 1.82rem);
  line-height: 1.58;
  letter-spacing: 0;
}

.fw-lead {
  font-size: 0.98rem;
  font-weight: 600;
  color: #8a6424;
  line-height: 1.74;
  margin: 0;
}

html[lang='km'] .fw-lead {
  font-size: 0.94rem;
  line-height: 1.88;
}

.fw-body {
  font-size: 0.96rem;
  color: #3f2b32;
  line-height: 1.9;
  text-align: justify;
  text-justify: inter-word;
  text-align-last: left;
  margin: 0;
}

html[lang='km'] .fw-body {
  font-size: 0.95rem;
  line-height: 1.98;
  text-align: left;
}

.fw-actions {
  margin-top: 8px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 26px;
}

.fw-btn-primary {
  min-height: 44px;
  padding: 10px 24px;
  background-color: #481d29;
  color: #f3dc9f;
  border: 1px solid rgba(226, 190, 118, 0.36);
  box-shadow: 0 10px 24px rgba(72, 29, 41, 0.18);
  font-size: 0.86rem;
}

html[lang='km'] .fw-btn-primary {
  font-size: 0.85rem;
  font-weight: 600;
}

.fw-btn-primary:hover {
  background-color: #5e2737;
  border-color: #c69a4a;
  color: #fff6e0;
  box-shadow: 0 14px 30px rgba(72, 29, 41, 0.24);
}

.fw-btn-arrow {
  transition: transform 0.22s ease;
}

.fw-btn-primary:hover .fw-btn-arrow {
  transform: translateX(3px);
}

.fw-link-secondary {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 2px;
  border: none;
  background: transparent;
  color: #481d29;
  font-size: 0.86rem;
  font-weight: 700;
  transition: color 0.22s ease;
}

html[lang='km'] .fw-link-secondary {
  font-size: 0.85rem;
  font-weight: 600;
}

.fw-link-secondary::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 1px;
  height: 1.5px;
  background: rgba(166, 124, 53, 0.55);
  transition: background-color 0.22s ease;
}

.fw-link-secondary:hover {
  color: #8a6424;
}

.fw-link-secondary:hover::after {
  background: #a67c35;
}

.fw-link-arrow {
  color: #a67c35;
  transition: transform 0.22s ease;
}

.fw-link-secondary:hover .fw-link-arrow {
  transform: translate(2px, -2px);
}

/* BORDERLESS CHAMPAGNE-GOLD FOUNDER SPOTLIGHT CARD */
.fw-founder-col {
  display: flex;
  justify-content: center;
}

.fw-founder-card {
  width: 100%;
  max-width: 360px;
  padding: 0;
  border: none;
  border-radius: 18px;
  overflow: hidden;
  background: var(--card-surface);
  box-shadow: 0 20px 48px rgba(38, 11, 20, 0.14);
  cursor: pointer;
  text-align: center;
  transition:
    transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}

.fw-founder-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 26px 56px rgba(38, 11, 20, 0.2);
}

.fw-founder-media {
  position: relative;
  width: 100%;
  overflow: hidden;
  background: #2f121a;
}

.fw-founder-media img {
  width: 100%;
  height: auto;
  display: block;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.fw-founder-card:hover .fw-founder-media img {
  transform: scale(1.03);
}

.fw-founder-meta {
  padding: 16px 20px 18px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.fw-founder-badge {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.11em;
  text-transform: uppercase;
  color: #8a6424;
}

html[lang='km'] .fw-founder-badge {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.8rem;
  font-weight: 600;
}

.fw-founder-names {
  margin: 0;
  font-family: var(--font-display-en);
  font-size: 1.12rem;
  font-weight: 600;
  color: #481d29;
  line-height: 1.4;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0 6px;
}

html[lang='km'] .fw-founder-names {
  font-family: var(--font-body-km);
  font-size: 0.96rem;
  font-weight: 700;
}

.fw-amp {
  color: #a67c35;
  font-weight: 600;
}

/* 2. UNIFORM 3-COLUMN BORDERLESS CHAMPAGNE-GOLD PORTRAIT GRID */
.fw-gallery-sec {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.fw-gallery-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 18px 28px;
  flex-wrap: wrap;
  padding-bottom: 18px;
  border-bottom: 1px solid rgba(166, 124, 53, 0.28);
}

.fw-gallery-head h3 {
  font-family: var(--font-display-en);
  font-size: clamp(1.36rem, 2.3vw, 1.9rem);
  font-weight: 600;
  color: #481d29;
  line-height: 1.3;
  margin: 8px 0 0;
}

html[lang='km'] .fw-gallery-head h3 {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.16rem, 2.1vw, 1.58rem);
  line-height: 1.62;
  letter-spacing: 0;
}

.fw-gallery-stat {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  padding-left: 22px;
  border-left: 1px solid rgba(166, 124, 53, 0.32);
}

.fw-stat-num {
  font-family: var(--font-display-en);
  font-size: 1.75rem;
  font-weight: 700;
  line-height: 1;
  color: #481d29;
}

.fw-stat-label {
  font-size: 0.82rem;
  font-weight: 600;
  color: #8a6424;
  white-space: nowrap;
}

.fw-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(18px, 2.2vw, 24px);
  align-items: stretch;
}

.fw-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 0;
  border: none;
  border-radius: 16px;
  overflow: hidden;
  background: var(--card-surface);
  box-shadow: var(--shadow-soft);
  text-align: left;
  cursor: pointer;
  transition:
    transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.fw-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-hover);
}

.fw-card-media {
  position: relative;
  width: 100%;
  aspect-ratio: 5 / 4;
  overflow: hidden;
  background: var(--card-surface-solid, #f3e8d2);
}

.fw-card-media img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 24%;
  display: block;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.fw-card:hover .fw-card-media img {
  transform: scale(1.045);
}

.fw-card-body {
  flex: 1;
  padding: 18px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.fw-card-names {
  margin: 0;
  font-family: var(--font-display-en);
  font-size: 1.08rem;
  font-weight: 600;
  color: #481d29;
  line-height: 1.38;
  display: flex;
  flex-wrap: wrap;
  gap: 0 5px;
}

html[lang='km'] .fw-card-names {
  font-family: var(--font-body-km);
  font-size: 0.94rem;
  font-weight: 700;
  line-height: 1.6;
}

.fw-card-sub {
  margin: 0;
  font-size: 0.82rem;
  color: #5e4f55;
  line-height: 1.62;
}

html[lang='km'] .fw-card-sub {
  font-size: 0.82rem;
  line-height: 1.76;
}

/* Hover-only subtle veil & expand icon */
.fw-hover-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 58%, rgba(42, 14, 24, 0.36) 100%);
  opacity: 0;
  transition: opacity 0.28s ease;
  pointer-events: none;
}

.fw-founder-card:hover .fw-hover-veil,
.fw-founder-card:focus-visible .fw-hover-veil,
.fw-card:hover .fw-hover-veil,
.fw-card:focus-visible .fw-hover-veil {
  opacity: 1;
}

.fw-hover-icon {
  position: absolute;
  right: 12px;
  bottom: 12px;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: rgba(72, 29, 41, 0.86);
  color: #e8ca89;
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  opacity: 0;
  transform: translateY(6px) scale(0.92);
  transition: opacity 0.25s ease, transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}

.fw-founder-card:hover .fw-hover-icon,
.fw-founder-card:focus-visible .fw-hover-icon,
.fw-card:hover .fw-hover-icon,
.fw-card:focus-visible .fw-hover-icon {
  opacity: 1;
  transform: translateY(0) scale(1);
}

/* Expand Button */
.fw-expand-row {
  display: flex;
  justify-content: center;
  padding-top: 6px;
}

.fw-expand-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 46px;
  padding: 12px 30px;
  border-radius: 999px;
  border: none;
  background: var(--card-surface);
  color: #481d29;
  font-size: 0.88rem;
  font-weight: 700;
  box-shadow: var(--shadow-soft);
  cursor: pointer;
  transition:
    background-color 0.24s ease,
    color 0.24s ease,
    transform 0.24s ease,
    box-shadow 0.24s ease;
}

.fw-expand-btn:hover {
  background: #481d29;
  color: #e8ca89;
  transform: translateY(-2px);
  box-shadow: 0 14px 28px rgba(72, 29, 41, 0.22);
}

@media (max-width: 960px) {
  .fw-intro-split {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .fw-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .fw-gallery-stat {
    padding-left: 0;
    border-left: none;
  }
}

@media (max-width: 640px) {
  .fw-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .fw-actions {
    width: 100%;
  }

  .fw-btn-primary {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fw-founder-card,
  .fw-founder-media img,
  .fw-card,
  .fw-card-media img {
    transition: none;
  }
}
</style>
