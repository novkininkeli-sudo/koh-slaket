<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  khmerCultureContent,
  khmerCulturePhotos,
} from '@/data/cms/khmerCultureData'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const { isKhmer, t, lp } = useSiteLocale()

const viewerOpen = ref(false)
const viewerIndex = ref(0)
const galleryExpanded = ref(false)

const leadPhoto = computed(() => khmerCulturePhotos[0] || null)

/* Exclude lead photo (index 0) from immediate grid repetition; full viewer always holds all 22 */
const allGalleryEntries = computed(() =>
  khmerCulturePhotos
    .map((photo, index) => ({ photo, index }))
    .filter((entry) => entry.index !== 0),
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
  khmerCulturePhotos.map((photo) => ({
    id: photo.id,
    src: photo.src,
    alt: t(photo.alt),
    caption: t(photo.caption),
    eyebrow: isKhmer.value
      ? 'វប្បធម៌ខ្មែរ · អាពាហ៍ពិពាហ៍ខ្មែរ UNESCO'
      : 'Khmer Culture · UNESCO Khmer Wedding',
  })),
)

function openPhoto(idx) {
  viewerIndex.value = idx
  viewerOpen.value = true
}
</script>

<template>
  <div class="kc-wrap">
    <!-- 1. BALANCED OUR-STORY STYLE 50/50 EDITORIAL SPLIT (NO BOXED QUOTE, NO PHOTO CLUTTER) -->
    <section class="kc-intro-split">
      <article class="kc-intro-copy">
        <span class="eyebrow">{{ t(khmerCultureContent.eyebrow) }}</span>
        <h2 class="kc-heading">{{ t(khmerCultureContent.title) }}</h2>
        <p class="kc-lead">{{ t(khmerCultureContent.lead) }}</p>

        <div class="kc-body-group">
          <p v-for="para in khmerCultureContent.paragraphs" :key="para.en">
            {{ t(para) }}
          </p>
        </div>

        <div class="kc-actions">
          <RouterLink :to="lp('/partnerships/government-culture')" class="btn kc-btn-primary">
            <span>{{ isKhmer ? 'សហការជាដៃគូសង្គម និងវប្បធម៌' : 'Partner on Culture & Impact' }}</span>
            <span class="kc-btn-arrow" aria-hidden="true">→</span>
          </RouterLink>

          <button type="button" class="kc-link-secondary" @click="openPhoto(0)">
            <span>
              {{
                isKhmer
                  ? `មើលរូបភាពទាំង ${khmerCulturePhotos.length}`
                  : `Explore All ${khmerCulturePhotos.length} Photos`
              }}
            </span>
            <span class="kc-link-arrow" aria-hidden="true">↗</span>
          </button>
        </div>
      </article>

      <div v-if="leadPhoto" class="kc-lead-col">
        <button
          type="button"
          class="kc-lead-card"
          :aria-label="t(leadPhoto.alt)"
          @click="openPhoto(0)"
        >
          <img :src="leadPhoto.src" :alt="t(leadPhoto.alt)" loading="eager" decoding="async" />
          <span class="kc-hover-veil" aria-hidden="true"></span>
          <span class="kc-hover-icon" aria-hidden="true">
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

    <!-- 2. CENTERED CEREMONIAL PULL-QUOTE BAND -->
    <figure class="kc-quote-band">
      <span class="kc-quote-mark" aria-hidden="true">“</span>
      <blockquote>{{ t(khmerCultureContent.quote) }}</blockquote>
      <div class="kc-ornament" aria-hidden="true">
        <span class="kc-orn-line"></span>
        <span class="kc-orn-diamond"></span>
        <span class="kc-orn-line"></span>
      </div>
    </figure>

    <!-- 3. CURATED BORDERLESS NATURAL-ASPECT MASONRY GALLERY -->
    <section class="kc-gallery-sec">
      <header class="kc-gallery-head">
        <div>
          <span class="eyebrow">
            {{ isKhmer ? 'វិចិត្រសាលវប្បធម៌ខ្មែរ' : 'UNESCO Heritage Celebration Gallery' }}
          </span>
          <h3>
            {{
              isKhmer
                ? 'រូបភាពប្រពៃណី «អាពាហ៍ពិពាហ៍ខ្មែរ» នៅកោះស្លាកែត'
                : 'Khmer Wedding Heritage Moments at Koh Slaket'
            }}
          </h3>
        </div>

        <div class="kc-gallery-stat">
          <span class="kc-stat-num">{{ khmerCulturePhotos.length }}</span>
          <span class="kc-stat-label">
            {{ isKhmer ? 'រូបភាពផ្លូវការ' : 'Official Photos' }}
          </span>
        </div>
      </header>

      <div class="kc-masonry">
        <button
          v-for="entry in visibleEntries"
          :key="entry.photo.id"
          type="button"
          class="kc-tile"
          :aria-label="t(entry.photo.alt)"
          @click="openPhoto(entry.index)"
        >
          <img :src="entry.photo.src" :alt="t(entry.photo.alt)" loading="lazy" decoding="async" />
          <span class="kc-hover-veil" aria-hidden="true"></span>
          <span class="kc-hover-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M15 3h6v6" />
              <path d="M9 21H3v-6" />
              <path d="M21 3l-7 7" />
              <path d="M3 21l7-7" />
            </svg>
          </span>
        </button>
      </div>

      <div v-if="hiddenCount > 0" class="kc-expand-row">
        <button
          type="button"
          class="kc-expand-btn"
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
      :title="
        isKhmer
          ? 'អបអរសាទរ «អាពាហ៍ពិពាហ៍ខ្មែរ» UNESCO'
          : 'UNESCO Khmer Wedding Heritage'
      "
      @close="viewerOpen = false"
      @update:index="viewerIndex = $event"
    />
  </div>
</template>

<style scoped>
.kc-wrap {
  display: flex;
  flex-direction: column;
  gap: clamp(48px, 6vw, 76px);
}

/* 1. BALANCED 50/50 EDITORIAL SPLIT */
.kc-intro-split {
  display: grid;
  grid-template-columns: minmax(0, 0.96fr) minmax(0, 1.08fr);
  gap: clamp(32px, 5vw, 68px);
  align-items: center;
}

.kc-intro-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}

.kc-heading {
  font-family: var(--font-display-en);
  font-size: clamp(1.7rem, 2.85vw, 2.38rem);
  font-weight: 600;
  color: #481d29;
  line-height: 1.24;
  letter-spacing: -0.015em;
  margin: 0;
}

html[lang='km'] .kc-heading {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.28rem, 2.2vw, 1.8rem);
  line-height: 1.58;
  letter-spacing: 0;
}

.kc-lead {
  font-size: 0.98rem;
  font-weight: 600;
  color: #8a6424;
  line-height: 1.72;
  margin: 0;
}

html[lang='km'] .kc-lead {
  font-size: 0.94rem;
  line-height: 1.88;
}

.kc-body-group {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 2px;
}

.kc-body-group p {
  font-size: 0.96rem;
  color: #3f2b32;
  line-height: 1.9;
  text-align: justify;
  text-justify: inter-word;
  text-align-last: left;
  margin: 0;
}

html[lang='km'] .kc-body-group p {
  font-size: 0.95rem;
  line-height: 1.98;
  text-align: left;
}

.kc-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 26px;
  margin-top: 8px;
}

.kc-btn-primary {
  min-height: 44px;
  padding: 10px 24px;
  background-color: #481d29;
  color: #f3dc9f;
  border: 1px solid rgba(226, 190, 118, 0.36);
  box-shadow: 0 10px 24px rgba(72, 29, 41, 0.18);
  font-size: 0.86rem;
}

html[lang='km'] .kc-btn-primary {
  font-size: 0.85rem;
  font-weight: 600;
}

.kc-btn-primary:hover {
  background-color: #5e2737;
  border-color: #c69a4a;
  color: #fff6e0;
  box-shadow: 0 14px 30px rgba(72, 29, 41, 0.24);
}

.kc-btn-arrow {
  transition: transform 0.22s ease;
}

.kc-btn-primary:hover .kc-btn-arrow {
  transform: translateX(3px);
}

.kc-link-secondary {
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

html[lang='km'] .kc-link-secondary {
  font-size: 0.85rem;
  font-weight: 600;
}

.kc-link-secondary::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 1px;
  height: 1.5px;
  background: rgba(166, 124, 53, 0.55);
  transition: background-color 0.22s ease;
}

.kc-link-secondary:hover {
  color: #8a6424;
}

.kc-link-secondary:hover::after {
  background: #a67c35;
}

.kc-link-arrow {
  color: #a67c35;
  transition: transform 0.22s ease;
}

.kc-link-secondary:hover .kc-link-arrow {
  transform: translate(2px, -2px);
}

/* Right Lead Ceremonial Photograph */
.kc-lead-col {
  width: 100%;
}

.kc-lead-card {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 3 / 2;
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

.kc-lead-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 26px 56px rgba(38, 11, 20, 0.21);
}

.kc-lead-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

.kc-lead-card:hover img {
  transform: scale(1.04);
}

/* 2. CENTERED CEREMONIAL PULL-QUOTE BAND */
.kc-quote-band {
  margin: 0 auto;
  max-width: 820px;
  padding: clamp(24px, 3.6vw, 38px) clamp(16px, 3vw, 32px);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  border-top: 1px solid rgba(166, 124, 53, 0.26);
  border-bottom: 1px solid rgba(166, 124, 53, 0.26);
}

.kc-quote-mark {
  font-family: var(--font-display-en);
  font-size: 3.1rem;
  line-height: 0.7;
  color: #a67c35;
  user-select: none;
}

.kc-quote-band blockquote {
  margin: 0;
  font-family: var(--font-display-en);
  font-size: clamp(1.16rem, 2vw, 1.48rem);
  font-style: italic;
  font-weight: 500;
  color: #481d29;
  line-height: 1.65;
}

html[lang='km'] .kc-quote-band blockquote {
  font-family: var(--font-body-km);
  font-style: normal;
  font-size: clamp(1rem, 1.7vw, 1.18rem);
  font-weight: 600;
  line-height: 1.92;
}

.kc-ornament {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin-top: 4px;
}

.kc-orn-line {
  width: 44px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(166, 124, 53, 0.7), transparent);
}

.kc-orn-diamond {
  width: 6px;
  height: 6px;
  background: #a67c35;
  transform: rotate(45deg);
}

/* 3. CURATED BORDERLESS MASONRY GALLERY */
.kc-gallery-sec {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.kc-gallery-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 18px 28px;
  flex-wrap: wrap;
  padding-bottom: 18px;
  border-bottom: 1px solid rgba(166, 124, 53, 0.28);
}

.kc-gallery-head h3 {
  font-family: var(--font-display-en);
  font-size: clamp(1.32rem, 2.3vw, 1.85rem);
  font-weight: 600;
  color: #481d29;
  line-height: 1.3;
  margin: 8px 0 0;
}

html[lang='km'] .kc-gallery-head h3 {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.14rem, 2.1vw, 1.56rem);
  line-height: 1.62;
  letter-spacing: 0;
}

.kc-gallery-stat {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  padding-left: 22px;
  border-left: 1px solid rgba(166, 124, 53, 0.32);
}

.kc-stat-num {
  font-family: var(--font-display-en);
  font-size: 1.75rem;
  font-weight: 700;
  line-height: 1;
  color: #481d29;
}

.kc-stat-label {
  font-size: 0.82rem;
  font-weight: 600;
  color: #8a6424;
  white-space: nowrap;
}

.kc-masonry {
  columns: 3 280px;
  column-gap: 16px;
}

.kc-tile {
  position: relative;
  display: block;
  width: 100%;
  margin-bottom: 16px;
  break-inside: avoid;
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

.kc-tile:hover {
  transform: translateY(-3px);
  box-shadow: 0 18px 38px rgba(38, 11, 20, 0.16);
}

.kc-tile img {
  width: 100%;
  height: auto;
  display: block;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.kc-tile:hover img {
  transform: scale(1.04);
}

.kc-hover-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 58%, rgba(42, 14, 24, 0.36) 100%);
  opacity: 0;
  transition: opacity 0.28s ease;
  pointer-events: none;
}

.kc-lead-card:hover .kc-hover-veil,
.kc-lead-card:focus-visible .kc-hover-veil,
.kc-tile:hover .kc-hover-veil,
.kc-tile:focus-visible .kc-hover-veil {
  opacity: 1;
}

.kc-hover-icon {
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

.kc-lead-card:hover .kc-hover-icon,
.kc-lead-card:focus-visible .kc-hover-icon,
.kc-tile:hover .kc-hover-icon,
.kc-tile:focus-visible .kc-hover-icon {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.kc-expand-row {
  display: flex;
  justify-content: center;
  padding-top: 6px;
}

.kc-expand-btn {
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

.kc-expand-btn:hover {
  background: #481d29;
  color: #e8ca89;
  transform: translateY(-2px);
  box-shadow: 0 14px 28px rgba(72, 29, 41, 0.22);
}

@media (max-width: 960px) {
  .kc-intro-split {
    grid-template-columns: 1fr;
    gap: 26px;
  }

  .kc-lead-col {
    order: -1;
  }

  .kc-gallery-stat {
    padding-left: 0;
    border-left: none;
  }
}

@media (max-width: 720px) {
  .kc-masonry {
    columns: 2 150px;
    column-gap: 12px;
  }

  .kc-tile {
    margin-bottom: 12px;
    border-radius: 11px;
  }
}

@media (max-width: 640px) {
  .kc-actions {
    width: 100%;
  }

  .kc-btn-primary {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .kc-lead-card,
  .kc-lead-card img,
  .kc-tile,
  .kc-tile img {
    transition: none;
  }
}
</style>
