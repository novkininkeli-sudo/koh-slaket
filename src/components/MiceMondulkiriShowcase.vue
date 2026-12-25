<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  mondulkiriPhotos,
  mondulkiriVisitContent,
} from '@/data/cms/miceMondulkiriData'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const { isKhmer, t, lp } = useSiteLocale()

const viewerOpen = ref(false)
const viewerIndex = ref(0)
const galleryExpanded = ref(false)

// Lead spotlight photo: 06.webp (index 5 — formal delegation portrait with Governor)
const LEAD_INDEX = 5
const leadPhoto = computed(() => mondulkiriPhotos[LEAD_INDEX] || mondulkiriPhotos[0] || null)

// 2 wide highlights: 01.webp (index 0 — warm welcome) + 16.webp (index 15 — Bousra Waterfall)
const FEATURED_INDICES = [0, 15]
const featuredPhotos = computed(() =>
  FEATURED_INDICES.map((i) => ({ photo: mondulkiriPhotos[i], index: i })).filter(
    (entry) => Boolean(entry.photo),
  ),
)

// Remaining photos (excluding the 2 wide highlights and lead photo so none repeat immediately)
const allGridPhotos = computed(() =>
  mondulkiriPhotos
    .map((photo, index) => ({ photo, index }))
    .filter((entry) => !FEATURED_INDICES.includes(entry.index) && entry.index !== LEAD_INDEX),
)

const INITIAL_GRID_COUNT = 6
const visibleGridPhotos = computed(() =>
  galleryExpanded.value ? allGridPhotos.value : allGridPhotos.value.slice(0, INITIAL_GRID_COUNT),
)

const hiddenGridCount = computed(() =>
  Math.max(0, allGridPhotos.value.length - INITIAL_GRID_COUNT),
)

const viewerItems = computed(() =>
  mondulkiriPhotos.map((photo) => ({
    id: photo.id,
    src: photo.src,
    alt: t(photo.alt),
    caption: t(photo.caption),
    eyebrow: isKhmer.value
      ? 'ទស្សនកិច្ចគួរសម · ខេត្តមណ្ឌលគិរី'
      : 'Courtesy Visit · Mondulkiri Province',
  })),
)

function openPhoto(idx) {
  viewerIndex.value = idx
  viewerOpen.value = true
}
</script>

<template>
  <div class="mk-wrap">
    <!-- 1. OUR STORY STYLE 50/50 OPEN EDITORIAL SPLIT (ZERO WHITE CARD, ZERO PHOTO CLUTTER) -->
    <div class="mk-story-split">
      <article class="mk-story-text-col">
        <span class="eyebrow">{{ t(mondulkiriVisitContent.eyebrow) }}</span>
        <h2 class="mk-story-heading">{{ t(mondulkiriVisitContent.title) }}</h2>
        <p class="mk-story-lead">{{ t(mondulkiriVisitContent.lead) }}</p>

        <div class="mk-story-body">
          <p v-for="para in mondulkiriVisitContent.paragraphs" :key="para.en">
            {{ t(para) }}
          </p>
        </div>

        <ul class="mk-highlights" aria-label="Mission highlights">
          <li v-for="tag in mondulkiriVisitContent.highlights" :key="tag.en">
            {{ t(tag) }}
          </li>
        </ul>

        <div class="mk-story-actions">
          <RouterLink :to="lp('/contact/mice')" class="btn mk-btn-primary">
            <span>
              {{ isKhmer ? 'រៀបចំកម្មវិធី MICE ឬគណៈប្រតិភូ' : 'Plan a MICE or Delegation Event' }}
            </span>
            <span class="mk-btn-arrow" aria-hidden="true">→</span>
          </RouterLink>

          <button type="button" class="mk-link-secondary" @click="openPhoto(0)">
            <span>
              {{
                isKhmer
                  ? `មើលកម្រងរូបភាពទាំង ${mondulkiriPhotos.length}`
                  : `Explore All ${mondulkiriPhotos.length} Photos`
              }}
            </span>
            <span class="mk-link-arrow" aria-hidden="true">↗</span>
          </button>
        </div>
      </article>

      <div v-if="leadPhoto" class="mk-story-media-col">
        <button
          type="button"
          class="mk-story-photo"
          :aria-label="t(leadPhoto.alt)"
          @click="openPhoto(LEAD_INDEX)"
        >
          <img :src="leadPhoto.src" :alt="t(leadPhoto.alt)" loading="eager" decoding="async" />
          <span class="mk-hover-veil" aria-hidden="true"></span>
          <span class="mk-hover-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M15 3h6v6" />
              <path d="M9 21H3v-6" />
              <path d="M21 3l-7 7" />
              <path d="M3 21l7-7" />
            </svg>
          </span>
        </button>
      </div>
    </div>

    <!-- 2. CURATED DELEGATION GALLERY -->
    <section class="mk-gallery-sec">
      <header class="mk-gallery-head">
        <div>
          <span class="eyebrow">
            {{ isKhmer ? 'វិចិត្រសាលដំណើរទស្សនកិច្ចផ្លូវការ' : 'Official Delegation Gallery' }}
          </span>
          <h3>
            {{
              isKhmer
                ? 'ទិដ្ឋភាពជំនួបផ្លូវការ និងដំណើរកម្សាន្តគណៈប្រតិភូនៅខេត្តមណ្ឌលគិរី'
                : 'Protocol Meeting & Highland Delegation Moments'
            }}
          </h3>
        </div>

        <div class="mk-gallery-stat">
          <span class="mk-stat-num">{{ mondulkiriPhotos.length }}</span>
          <span class="mk-stat-label">
            {{ isKhmer ? 'រូបភាពផ្លូវការ' : 'Official Photos' }}
          </span>
        </div>
      </header>

      <!-- Top 2 Wide Editorial Highlights -->
      <div class="mk-featured-row">
        <button
          v-for="entry in featuredPhotos"
          :key="entry.photo.id"
          type="button"
          class="mk-tile mk-tile-featured"
          :aria-label="t(entry.photo.alt)"
          @click="openPhoto(entry.index)"
        >
          <img
            :src="entry.photo.src"
            :alt="t(entry.photo.alt)"
            loading="lazy"
            decoding="async"
          />
          <span class="mk-hover-veil" aria-hidden="true"></span>
          <span class="mk-hover-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M15 3h6v6" />
              <path d="M9 21H3v-6" />
              <path d="M21 3l-7 7" />
              <path d="M3 21l7-7" />
            </svg>
          </span>
        </button>
      </div>

      <!-- Clean 3-Column Photo Grid (6 initial + expand for rest) -->
      <div class="mk-grid">
        <button
          v-for="entry in visibleGridPhotos"
          :key="entry.photo.id"
          type="button"
          class="mk-tile"
          :aria-label="t(entry.photo.alt)"
          @click="openPhoto(entry.index)"
        >
          <img
            :src="entry.photo.src"
            :alt="t(entry.photo.alt)"
            loading="lazy"
            decoding="async"
          />
          <span class="mk-hover-veil" aria-hidden="true"></span>
          <span class="mk-hover-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M15 3h6v6" />
              <path d="M9 21H3v-6" />
              <path d="M21 3l-7 7" />
              <path d="M3 21l7-7" />
            </svg>
          </span>
        </button>
      </div>

      <div v-if="hiddenGridCount > 0" class="mk-expand-row">
        <button
          type="button"
          class="mk-expand-btn"
          @click="galleryExpanded = !galleryExpanded"
        >
          <template v-if="!galleryExpanded">
            {{
              isKhmer
                ? `បង្ហាញរូបភាពបន្ថែម (+${hiddenGridCount})`
                : `Show ${hiddenGridCount} More Photos`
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
      :title="t(mondulkiriVisitContent.title)"
      @close="viewerOpen = false"
      @update:index="viewerIndex = $event"
    />
  </div>
</template>

<style scoped>
.mk-wrap {
  display: flex;
  flex-direction: column;
  gap: clamp(52px, 6.5vw, 84px);
}

/* 1. OUR STORY STYLE 50/50 OPEN EDITORIAL SPLIT */
.mk-story-split {
  display: grid;
  grid-template-columns: minmax(0, 0.96fr) minmax(0, 1.08fr);
  gap: clamp(32px, 5vw, 68px);
  align-items: center;
}

.mk-story-text-col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  gap: 14px;
}

.mk-story-heading {
  font-family: var(--font-display-en);
  font-size: clamp(1.7rem, 2.8vw, 2.35rem);
  font-weight: 600;
  color: #481d29;
  line-height: 1.24;
  letter-spacing: -0.015em;
  margin: 0;
}

html[lang='km'] .mk-story-heading {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.28rem, 2.15vw, 1.76rem);
  line-height: 1.58;
  letter-spacing: 0;
}

.mk-story-lead {
  font-size: 0.98rem;
  font-weight: 600;
  color: #8a6424;
  line-height: 1.72;
  margin: 0;
}

html[lang='km'] .mk-story-lead {
  font-size: 0.94rem;
  line-height: 1.88;
}

.mk-story-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 2px;
}

.mk-story-body p {
  font-size: 0.96rem;
  color: #3f2b32;
  line-height: 1.9;
  text-align: justify;
  text-justify: inter-word;
  text-align-last: left;
  margin: 0;
}

html[lang='km'] .mk-story-body p {
  font-size: 0.95rem;
  line-height: 1.98;
  text-align: left;
}

.mk-highlights {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 20px;
  width: 100%;
  margin: 4px 0 0;
  padding: 14px 0 0;
  border-top: 1px solid rgba(166, 124, 53, 0.26);
}

.mk-highlights li {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.83rem;
  font-weight: 600;
  color: #7f5a1b;
}

.mk-highlights li::before {
  content: '';
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #a67c35;
  flex-shrink: 0;
}

.mk-story-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 26px;
  margin-top: 6px;
}

.mk-btn-primary {
  min-height: 44px;
  padding: 10px 24px;
  background-color: #481d29;
  color: #f3dc9f;
  border: 1px solid rgba(226, 190, 118, 0.36);
  box-shadow: 0 10px 24px rgba(72, 29, 41, 0.18);
  font-size: 0.86rem;
}

html[lang='km'] .mk-btn-primary {
  font-size: 0.85rem;
  font-weight: 600;
}

.mk-btn-primary:hover {
  background-color: #5e2737;
  border-color: #c69a4a;
  color: #fff6e0;
  box-shadow: 0 14px 30px rgba(72, 29, 41, 0.24);
}

.mk-btn-arrow {
  transition: transform 0.22s ease;
}

.mk-btn-primary:hover .mk-btn-arrow {
  transform: translateX(3px);
}

.mk-link-secondary {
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

html[lang='km'] .mk-link-secondary {
  font-size: 0.85rem;
  font-weight: 600;
}

.mk-link-secondary::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 1px;
  height: 1.5px;
  background: rgba(166, 124, 53, 0.55);
  transition: background-color 0.22s ease;
}

.mk-link-secondary:hover {
  color: #8a6424;
}

.mk-link-secondary:hover::after {
  background: #a67c35;
}

.mk-link-arrow {
  color: #a67c35;
  transition: transform 0.22s ease;
}

.mk-link-secondary:hover .mk-link-arrow {
  transform: translate(2px, -2px);
}

/* Right Column: Clean Large Borderless Photo (Matches Our Story Photo Proportions) */
.mk-story-media-col {
  width: 100%;
}

.mk-story-photo {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 3 / 2;
  padding: 0;
  border: none;
  border-radius: 14px;
  overflow: hidden;
  background: var(--card-surface-solid, #f3e8d2);
  box-shadow: 0 18px 44px rgba(38, 11, 20, 0.14);
  cursor: pointer;
  transition:
    transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}

.mk-story-photo:hover {
  transform: translateY(-2px);
  box-shadow: 0 24px 52px rgba(38, 11, 20, 0.2);
}

.mk-story-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 22%;
  display: block;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

.mk-story-photo:hover img {
  transform: scale(1.04);
}

/* 2. CURATED DELEGATION GALLERY */
.mk-gallery-sec {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.mk-gallery-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 18px 28px;
  flex-wrap: wrap;
  padding-bottom: 18px;
  border-bottom: 1px solid rgba(166, 124, 53, 0.28);
}

.mk-gallery-head h3 {
  font-family: var(--font-display-en);
  font-size: clamp(1.3rem, 2.2vw, 1.8rem);
  font-weight: 600;
  color: #481d29;
  line-height: 1.3;
  margin: 8px 0 0;
}

html[lang='km'] .mk-gallery-head h3 {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.12rem, 2vw, 1.54rem);
  line-height: 1.62;
  letter-spacing: 0;
}

.mk-gallery-stat {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  padding-left: 22px;
  border-left: 1px solid rgba(166, 124, 53, 0.32);
}

.mk-stat-num {
  font-family: var(--font-display-en);
  font-size: 1.75rem;
  font-weight: 700;
  line-height: 1;
  color: #481d29;
}

.mk-stat-label {
  font-size: 0.82rem;
  font-weight: 600;
  color: #8a6424;
  white-space: nowrap;
}

.mk-featured-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.mk-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.mk-tile {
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

.mk-tile:hover {
  transform: translateY(-3px);
  box-shadow: 0 18px 38px rgba(38, 11, 20, 0.16);
}

.mk-tile img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 22%;
  display: block;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.mk-tile:hover img {
  transform: scale(1.045);
}

.mk-hover-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 58%, rgba(42, 14, 24, 0.36) 100%);
  opacity: 0;
  transition: opacity 0.28s ease;
  pointer-events: none;
}

.mk-story-photo:hover .mk-hover-veil,
.mk-story-photo:focus-visible .mk-hover-veil,
.mk-tile:hover .mk-hover-veil,
.mk-tile:focus-visible .mk-hover-veil {
  opacity: 1;
}

.mk-hover-icon {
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

.mk-story-photo:hover .mk-hover-icon,
.mk-story-photo:focus-visible .mk-hover-icon,
.mk-tile:hover .mk-hover-icon,
.mk-tile:focus-visible .mk-hover-icon {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.mk-expand-row {
  display: flex;
  justify-content: center;
  padding-top: 8px;
}

.mk-expand-btn {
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

.mk-expand-btn:hover {
  background: #481d29;
  color: #e8ca89;
  transform: translateY(-2px);
  box-shadow: 0 14px 28px rgba(72, 29, 41, 0.22);
}

@media (max-width: 960px) {
  .mk-story-split {
    grid-template-columns: 1fr;
    gap: 26px;
  }

  .mk-story-media-col {
    order: -1;
  }

  .mk-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .mk-gallery-stat {
    padding-left: 0;
    border-left: none;
  }
}

@media (max-width: 640px) {
  .mk-featured-row {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .mk-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .mk-tile {
    border-radius: 11px;
  }

  .mk-story-actions {
    width: 100%;
  }

  .mk-btn-primary {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .mk-story-photo,
  .mk-story-photo img,
  .mk-tile,
  .mk-tile img {
    transition: none;
  }
}
</style>
