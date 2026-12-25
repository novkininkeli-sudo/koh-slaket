<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  peopleSkillsHeroImage,
  peopleSkillsPhotos,
  peopleSkillsTraining,
} from '@/data/cms/peopleSkillsData'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const { isKhmer, t, lp } = useSiteLocale()

const viewerOpen = ref(false)
const viewerIndex = ref(0)
const galleryExpanded = ref(false)

/* Exclude hero photo (index 3) from initial grid repetition; full viewer holds all 16 */
const allGalleryEntries = computed(() =>
  peopleSkillsPhotos
    .map((photo, index) => ({ photo, index }))
    .filter((entry) => entry.index !== 3),
)

const INITIAL_COUNT = 9
const visibleEntries = computed(() =>
  galleryExpanded.value
    ? allGalleryEntries.value
    : allGalleryEntries.value.slice(0, INITIAL_COUNT),
)

const hiddenCount = computed(() =>
  Math.max(0, allGalleryEntries.value.length - INITIAL_COUNT),
)

const viewerItems = computed(() =>
  peopleSkillsPhotos.map((photo) => ({
    id: photo.id,
    src: photo.src,
    alt: t(photo.alt),
    caption: t(photo.caption),
    eyebrow: t(peopleSkillsTraining.eyebrow),
  })),
)

function openPhoto(idx) {
  viewerIndex.value = idx
  viewerOpen.value = true
}

function formatNum(idx) {
  return String(idx + 1).padStart(2, '0')
}
</script>

<template>
  <div class="ps-wrap">
    <!-- 1. BALANCED 50/50 EDITORIAL SPLIT -->
    <section class="ps-intro-split">
      <article class="ps-intro-copy">
        <span class="eyebrow">{{ t(peopleSkillsTraining.eyebrow) }}</span>
        <h2 class="ps-heading">{{ t(peopleSkillsTraining.title) }}</h2>

        <div class="ps-body-group">
          <p v-for="para in peopleSkillsTraining.introParagraphs" :key="para.en">
            {{ t(para) }}
          </p>
        </div>

        <div class="ps-actions">
          <RouterLink :to="lp('/business-units/davitra-institute')" class="btn ps-btn-primary">
            <span>{{ isKhmer ? 'ស្វែងយល់អំពីវិទ្យាស្ថាន ដាវីត្រា' : 'Explore Davitra Institute' }}</span>
            <span class="ps-btn-arrow" aria-hidden="true">→</span>
          </RouterLink>

          <button type="button" class="ps-link-secondary" @click="openPhoto(3)">
            <span>
              {{
                isKhmer
                  ? `មើលរូបភាពទាំង ${peopleSkillsPhotos.length}`
                  : `Explore All ${peopleSkillsPhotos.length} Photos`
              }}
            </span>
            <span class="ps-link-arrow" aria-hidden="true">↗</span>
          </button>
        </div>
      </article>

      <div class="ps-lead-col">
        <button
          type="button"
          class="ps-featured-media"
          :aria-label="t(peopleSkillsTraining.title)"
          @click="openPhoto(3)"
        >
          <img
            :src="peopleSkillsHeroImage"
            :alt="t(peopleSkillsTraining.title)"
            loading="eager"
            decoding="async"
          />
          <span class="ps-hover-veil" aria-hidden="true"></span>
          <span class="ps-hover-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M15 3h6v6" />
              <path d="M9 21H3v-6" />
              <path d="M21 3l-7 7" />
              <path d="M3 21l7-7" />
            </svg>
          </span>
        </button>
      </div>
    </section>

    <!-- 2. SIX CORE PILLARS (OPEN EDITORIAL NUMBERED GRID) -->
    <section class="ps-pillars-sec">
      <header class="ps-sec-head">
        <span class="eyebrow">
          {{ isKhmer ? 'កម្មវិធីបណ្ដុះបណ្ដាល' : 'Training Curriculum' }}
        </span>
        <h3>{{ t(peopleSkillsTraining.pillarsHeading) }}</h3>
      </header>

      <div class="ps-pillars-grid">
        <article
          v-for="(pillar, idx) in peopleSkillsTraining.pillars"
          :key="pillar.id"
          class="ps-pillar-item"
        >
          <span class="ps-pillar-num">{{ formatNum(idx) }}</span>
          <h4>{{ t(pillar.title) }}</h4>
          <p>{{ t(pillar.description) }}</p>
        </article>
      </div>
    </section>

    <!-- 3. CENTERED CEREMONIAL PULL-QUOTE & PHILOSOPHY BAND -->
    <section class="ps-quote-band">
      <p class="ps-phil-intro">{{ t(peopleSkillsTraining.philosophyIntro) }}</p>

      <span class="ps-quote-mark" aria-hidden="true">“</span>
      <blockquote>
        <p>{{ t(peopleSkillsTraining.quote) }}</p>
        <footer>— {{ t(peopleSkillsTraining.quoteAuthor) }}</footer>
      </blockquote>

      <div class="ps-ornament" aria-hidden="true">
        <span class="ps-orn-line"></span>
        <span class="ps-orn-diamond"></span>
        <span class="ps-orn-line"></span>
      </div>

      <p class="ps-closing-para">{{ t(peopleSkillsTraining.closingCommitment) }}</p>

      <p class="ps-closing-sig">
        <strong>{{ t(peopleSkillsTraining.closingStatement.label) }}</strong>
        {{ t(peopleSkillsTraining.closingStatement.text) }}
      </p>
    </section>

    <!-- 4. BORDERLESS TRAINING MOMENTS PHOTO GALLERY (9 INITIAL + EXPAND) -->
    <section class="ps-gallery-sec">
      <header class="ps-gallery-head">
        <div>
          <span class="eyebrow">
            {{ isKhmer ? 'វិចិត្រសាលវគ្គបណ្ដុះបណ្ដាល' : 'Training Moments' }}
          </span>
          <h3>
            {{
              isKhmer
                ? 'រូបភាពសកម្មភាពវគ្គបណ្ដុះបណ្ដាលបុគ្គលិក'
                : 'Inside the Staff Training Session'
            }}
          </h3>
        </div>

        <div class="ps-gallery-stat">
          <span class="ps-stat-num">{{ peopleSkillsPhotos.length }}</span>
          <span class="ps-stat-label">
            {{ isKhmer ? 'រូបភាពផ្លូវការ' : 'Official Photos' }}
          </span>
        </div>
      </header>

      <div class="ps-gallery-grid">
        <button
          v-for="entry in visibleEntries"
          :key="entry.photo.id"
          type="button"
          class="ps-gallery-tile"
          :aria-label="t(entry.photo.alt)"
          @click="openPhoto(entry.index)"
        >
          <img :src="entry.photo.src" :alt="t(entry.photo.alt)" loading="lazy" decoding="async" />
          <span class="ps-hover-veil" aria-hidden="true"></span>
          <span class="ps-hover-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M15 3h6v6" />
              <path d="M9 21H3v-6" />
              <path d="M21 3l-7 7" />
              <path d="M3 21l7-7" />
            </svg>
          </span>
        </button>
      </div>

      <div v-if="hiddenCount > 0" class="ps-expand-row">
        <button
          type="button"
          class="ps-expand-btn"
          @click="galleryExpanded = !galleryExpanded"
        >
          <template v-if="!galleryExpanded">
            {{
              isKhmer
                ? `បង្ហាញរូបភាពបន្ថែម (+${hiddenCount})`
                : `Show ${hiddenCount} More Photos`
            }}
          </template>
          <template v-else>
            {{ isKhmer ? 'បង្ហាញតិចវិញ' : 'Show Fewer Photos' }}
          </template>
        </button>
      </div>
    </section>

    <BaseVerticalImageViewer
      :open="viewerOpen"
      :items="viewerItems"
      :initial-index="viewerIndex"
      :title="isKhmer ? 'វគ្គបណ្ដុះបណ្ដាលបុគ្គលិកកោះស្លាកែត' : 'Koh Slaket Staff Training'"
      @close="viewerOpen = false"
      @update:index="viewerIndex = $event"
    />
  </div>
</template>

<style scoped>
.ps-wrap {
  display: flex;
  flex-direction: column;
  gap: clamp(52px, 6.5vw, 80px);
}

/* 1. BALANCED 50/50 EDITORIAL SPLIT */
.ps-intro-split {
  display: grid;
  grid-template-columns: minmax(0, 0.98fr) minmax(0, 1.06fr);
  gap: clamp(32px, 5vw, 68px);
  align-items: center;
}

.ps-intro-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}

.ps-heading {
  font-family: var(--font-display-en);
  font-size: clamp(1.7rem, 2.85vw, 2.38rem);
  font-weight: 600;
  color: #481d29;
  line-height: 1.24;
  letter-spacing: -0.015em;
  margin: 0;
}

html[lang='km'] .ps-heading {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.28rem, 2.2vw, 1.82rem);
  line-height: 1.58;
  letter-spacing: 0;
}

.ps-body-group {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 2px;
}

.ps-body-group p {
  font-size: 0.96rem;
  color: #3f2b32;
  line-height: 1.9;
  text-align: justify;
  text-justify: inter-word;
  text-align-last: left;
  margin: 0;
}

html[lang='km'] .ps-body-group p {
  font-size: 0.95rem;
  line-height: 1.98;
  text-align: left;
}

.ps-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 26px;
  margin-top: 8px;
}

.ps-btn-primary {
  min-height: 44px;
  padding: 10px 24px;
  background-color: #481d29;
  color: #f3dc9f;
  border: 1px solid rgba(226, 190, 118, 0.36);
  box-shadow: 0 10px 24px rgba(72, 29, 41, 0.18);
  font-size: 0.86rem;
}

html[lang='km'] .ps-btn-primary {
  font-size: 0.85rem;
  font-weight: 600;
}

.ps-btn-primary:hover {
  background-color: #5e2737;
  border-color: #c69a4a;
  color: #fff6e0;
  box-shadow: 0 14px 30px rgba(72, 29, 41, 0.24);
}

.ps-btn-arrow {
  transition: transform 0.22s ease;
}

.ps-btn-primary:hover .ps-btn-arrow {
  transform: translateX(3px);
}

.ps-link-secondary {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 2px;
  border: none;
  background: transparent;
  color: #481d29;
  font-family: inherit;
  font-size: 0.86rem;
  font-weight: 700;
  cursor: pointer;
  transition: color 0.22s ease;
}

html[lang='km'] .ps-link-secondary {
  font-size: 0.85rem;
  font-weight: 600;
}

.ps-link-secondary::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 1px;
  height: 1.5px;
  background: rgba(166, 124, 53, 0.55);
  transition: background-color 0.22s ease;
}

.ps-link-secondary:hover {
  color: #8a6424;
}

.ps-link-secondary:hover::after {
  background: #a67c35;
}

.ps-link-arrow {
  color: #a67c35;
  transition: transform 0.22s ease;
}

.ps-link-secondary:hover .ps-link-arrow {
  transform: translate(2px, -2px);
}

/* Lead Photo */
.ps-lead-col {
  width: 100%;
}

.ps-featured-media {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  padding: 0;
  border: none;
  border-radius: 16px;
  overflow: hidden;
  background: var(--card-surface-solid, #f3e8d2);
  box-shadow: 0 20px 48px rgba(38, 11, 20, 0.15);
  cursor: pointer;
  transition:
    transform 0.34s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.34s cubic-bezier(0.22, 1, 0.36, 1);
}

.ps-featured-media:hover {
  transform: translateY(-3px);
  box-shadow: 0 26px 56px rgba(38, 11, 20, 0.21);
}

.ps-featured-media img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  display: block;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

.ps-featured-media:hover img {
  transform: scale(1.04);
}

/* 2. SIX CORE PILLARS */
.ps-pillars-sec {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.ps-sec-head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.ps-sec-head h3,
.ps-gallery-head h3 {
  font-family: var(--font-display-en);
  font-size: clamp(1.32rem, 2.3vw, 1.85rem);
  font-weight: 600;
  color: #481d29;
  line-height: 1.3;
  margin: 0;
}

html[lang='km'] .ps-sec-head h3,
html[lang='km'] .ps-gallery-head h3 {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.14rem, 2.1vw, 1.56rem);
  line-height: 1.62;
  letter-spacing: 0;
}

.ps-pillars-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 28px 32px;
}

.ps-pillar-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 18px;
  border-top: 1.5px solid rgba(166, 124, 53, 0.34);
}

.ps-pillar-num {
  font-family: var(--font-display-en);
  font-size: 0.84rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #a67c35;
}

.ps-pillar-item h4 {
  font-family: var(--font-display-en);
  font-size: 1.12rem;
  font-weight: 600;
  color: #481d29;
  line-height: 1.35;
  margin: 0;
}

html[lang='km'] .ps-pillar-item h4 {
  font-family: var(--font-body-km);
  font-size: 0.98rem;
  font-weight: 700;
  line-height: 1.6;
}

.ps-pillar-item p {
  font-size: 0.9rem;
  color: #4a3d42;
  line-height: 1.82;
  margin: 0;
}

html[lang='km'] .ps-pillar-item p {
  line-height: 1.92;
  text-align: left;
}

/* 3. CENTERED CEREMONIAL PULL-QUOTE & PHILOSOPHY BAND */
.ps-quote-band {
  margin: 0 auto;
  max-width: 820px;
  padding: clamp(28px, 4vw, 44px) clamp(16px, 3vw, 32px);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  border-top: 1px solid rgba(166, 124, 53, 0.26);
  border-bottom: 1px solid rgba(166, 124, 53, 0.26);
}

.ps-phil-intro {
  font-size: 0.94rem;
  color: #5a4b50;
  line-height: 1.84;
  margin: 0;
}

.ps-quote-mark {
  font-family: var(--font-display-en);
  font-size: 3.1rem;
  line-height: 0.65;
  color: #a67c35;
  margin-top: 6px;
  user-select: none;
}

.ps-quote-band blockquote {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ps-quote-band blockquote p {
  margin: 0;
  font-family: var(--font-display-en);
  font-size: clamp(1.16rem, 2vw, 1.48rem);
  font-style: italic;
  font-weight: 500;
  color: #481d29;
  line-height: 1.65;
}

html[lang='km'] .ps-quote-band blockquote p {
  font-family: var(--font-body-km);
  font-style: normal;
  font-size: clamp(1rem, 1.7vw, 1.18rem);
  font-weight: 600;
  line-height: 1.92;
}

.ps-quote-band blockquote footer {
  font-size: 0.84rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: #8a6424;
}

html[lang='km'] .ps-quote-band blockquote footer {
  letter-spacing: 0;
}

.ps-ornament {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin: 4px 0;
}

.ps-orn-line {
  width: 44px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(166, 124, 53, 0.7), transparent);
}

.ps-orn-diamond {
  width: 6px;
  height: 6px;
  background: #a67c35;
  transform: rotate(45deg);
}

.ps-closing-para {
  font-size: 0.94rem;
  color: #4a3d42;
  line-height: 1.88;
  margin: 0;
}

.ps-closing-sig {
  font-size: 0.9rem;
  color: #481d29;
  line-height: 1.78;
  margin: 2px 0 0;
}

.ps-closing-sig strong {
  color: #8a6424;
  margin-right: 6px;
}

/* 4. BORDERLESS GALLERY */
.ps-gallery-sec {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.ps-gallery-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 18px 28px;
  flex-wrap: wrap;
  padding-bottom: 18px;
  border-bottom: 1px solid rgba(166, 124, 53, 0.28);
}

.ps-gallery-head h3 {
  margin-top: 8px;
}

.ps-gallery-stat {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  padding-left: 22px;
  border-left: 1px solid rgba(166, 124, 53, 0.32);
}

.ps-stat-num {
  font-family: var(--font-display-en);
  font-size: 1.75rem;
  font-weight: 700;
  line-height: 1;
  color: #481d29;
}

.ps-stat-label {
  font-size: 0.82rem;
  font-weight: 600;
  color: #8a6424;
  white-space: nowrap;
}

.ps-gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.ps-gallery-tile {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 3 / 2;
  padding: 0;
  border: none;
  border-radius: 14px;
  overflow: hidden;
  background: var(--card-surface-solid, #f3e8d2);
  box-shadow: 0 10px 26px rgba(38, 11, 20, 0.08);
  cursor: pointer;
  transition:
    transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.ps-gallery-tile:hover {
  transform: translateY(-3px);
  box-shadow: 0 18px 38px rgba(38, 11, 20, 0.16);
}

.ps-gallery-tile img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 22%;
  display: block;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.ps-gallery-tile:hover img {
  transform: scale(1.045);
}

.ps-hover-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 58%, rgba(42, 14, 24, 0.36) 100%);
  opacity: 0;
  transition: opacity 0.28s ease;
  pointer-events: none;
}

.ps-featured-media:hover .ps-hover-veil,
.ps-featured-media:focus-visible .ps-hover-veil,
.ps-gallery-tile:hover .ps-hover-veil,
.ps-gallery-tile:focus-visible .ps-hover-veil {
  opacity: 1;
}

.ps-hover-icon {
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

.ps-featured-media:hover .ps-hover-icon,
.ps-featured-media:focus-visible .ps-hover-icon,
.ps-gallery-tile:hover .ps-hover-icon,
.ps-gallery-tile:focus-visible .ps-hover-icon {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.ps-expand-row {
  display: flex;
  justify-content: center;
  padding-top: 6px;
}

.ps-expand-btn {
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

.ps-expand-btn:hover {
  background: #481d29;
  color: #e8ca89;
  transform: translateY(-2px);
  box-shadow: 0 14px 28px rgba(72, 29, 41, 0.22);
}

@media (max-width: 960px) {
  .ps-intro-split {
    grid-template-columns: 1fr;
    gap: 26px;
  }

  .ps-lead-col {
    order: -1;
  }

  .ps-pillars-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .ps-gallery-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .ps-gallery-stat {
    padding-left: 0;
    border-left: none;
  }
}

@media (max-width: 640px) {
  .ps-pillars-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .ps-gallery-grid {
    gap: 10px;
  }

  .ps-gallery-tile {
    border-radius: 11px;
  }

  .ps-actions {
    width: 100%;
  }

  .ps-btn-primary {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ps-featured-media,
  .ps-featured-media img,
  .ps-gallery-tile,
  .ps-gallery-tile img {
    transition: none;
  }
}
</style>
