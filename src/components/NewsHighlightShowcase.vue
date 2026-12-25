<script setup>
import { computed, ref } from 'vue'
import { pressMainEvents } from '@/data/cms/pressMainEventsData'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const { isKhmer, t } = useSiteLocale()

const INITIAL_GALLERY_COUNT = 9
const showAllPhotos = ref(false)
const viewerOpen = ref(false)
const viewerIndex = ref(0)

const featuredNews = computed(
  () => pressMainEvents.find((ev) => ev.id === '21-dec-2026') || pressMainEvents[0] || null,
)

const paragraphs = computed(() => {
  const ev = featuredNews.value
  if (!ev) return []
  return isKhmer.value ? ev.paragraphs.km : ev.paragraphs.en
})

/* 2 companion highlights paired under the lead photo in the top editorial split */
const companionPhotos = computed(() => {
  const list = featuredNews.value?.photos || []
  return list.slice(1, 3).map((photo, i) => ({ photo, index: i + 1 }))
})

/* Remaining gallery photos (skipping the top 3 already showcased above) */
const remainingEntries = computed(() => {
  const list = featuredNews.value?.photos || []
  return list.slice(3).map((photo, i) => ({ photo, index: i + 3 }))
})

const visibleGalleryEntries = computed(() =>
  showAllPhotos.value
    ? remainingEntries.value
    : remainingEntries.value.slice(0, INITIAL_GALLERY_COUNT),
)

const hiddenCount = computed(() =>
  Math.max(0, remainingEntries.value.length - INITIAL_GALLERY_COUNT),
)

const viewerItems = computed(() => {
  const ev = featuredNews.value
  if (!ev) return []
  const titleText = t(ev.title)
  const eyebrowText = `${t(ev.dateLabel)}${t(ev.badge) ? ` · ${t(ev.badge)}` : ''}`
  return ev.photos.map((photo, idx) => ({
    id: photo.id,
    src: photo.src,
    alt: `${titleText} (${idx + 1})`,
    caption: titleText,
    eyebrow: eyebrowText,
  }))
})

function openPhoto(idx) {
  viewerIndex.value = idx
  viewerOpen.value = true
}
</script>

<template>
  <article v-if="featuredNews" class="nw-wrap">
    <!-- 1. CLEAN OPEN EDITORIAL PRESS MASTHEAD (NO WHITE BOX, NO CHUNKY PILLS) -->
    <header class="nw-masthead">
      <span class="eyebrow">
        {{ t(featuredNews.dateLabel) }}
        <template v-if="t(featuredNews.badge)"> · {{ t(featuredNews.badge) }}</template>
      </span>
      <h2 class="nw-title">{{ t(featuredNews.title) }}</h2>
    </header>

    <!-- 2. BALANCED 50/50 STORY & CURATED PHOTOGRAPHY SPREAD -->
    <div class="nw-story-split">
      <div class="nw-copy-col">
        <div class="nw-paragraphs">
          <p v-for="(para, pIdx) in paragraphs" :key="pIdx">
            {{ para }}
          </p>
        </div>

        <div class="nw-copy-foot">
          <button type="button" class="nw-link-secondary" @click="openPhoto(0)">
            <span>
              {{
                isKhmer
                  ? `បើកមើលរូបភាពព្រឹត្តិការណ៍ទាំង ${featuredNews.photos.length}`
                  : `Explore All ${featuredNews.photos.length} Event Photos`
              }}
            </span>
            <span class="nw-link-arrow" aria-hidden="true">↗</span>
          </button>
        </div>
      </div>

      <div v-if="featuredNews.cover" class="nw-media-col">
        <button
          type="button"
          class="nw-lead-photo"
          :aria-label="t(featuredNews.title)"
          @click="openPhoto(0)"
        >
          <img
            :src="featuredNews.cover"
            :alt="t(featuredNews.title)"
            loading="eager"
            decoding="async"
          />
          <span class="nw-hover-veil" aria-hidden="true"></span>
          <span class="nw-hover-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M15 3h6v6" />
              <path d="M9 21H3v-6" />
              <path d="M21 3l-7 7" />
              <path d="M3 21l7-7" />
            </svg>
          </span>
        </button>

        <div v-if="companionPhotos.length" class="nw-companion-row">
          <button
            v-for="entry in companionPhotos"
            :key="entry.photo.id"
            type="button"
            class="nw-companion-tile"
            :aria-label="`${t(featuredNews.title)} (${entry.index + 1})`"
            @click="openPhoto(entry.index)"
          >
            <img :src="entry.photo.src" :alt="t(featuredNews.title)" loading="eager" decoding="async" />
            <span class="nw-hover-veil" aria-hidden="true"></span>
            <span class="nw-hover-icon" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M15 3h6v6" />
                <path d="M9 21H3v-6" />
                <path d="M21 3l-7 7" />
                <path d="M3 21l7-7" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </div>

    <!-- 3. CURATED BORDERLESS EVENT GALLERY -->
    <section v-if="remainingEntries.length" class="nw-gallery-sec">
      <header class="nw-gal-head">
        <div>
          <span class="eyebrow">
            {{ isKhmer ? 'វិចិត្រសាលរូបភាពព្រឹត្តិការណ៍' : 'Event Photo Gallery' }}
          </span>
          <h3>
            {{
              isKhmer
                ? 'ទិដ្ឋភាពពិធីសំណេះសំណាលជាមួយស្ត្រីជាថ្នាក់ដឹកនាំ និងសហគ្រិនស្ត្រីកម្ពុជា'
                : 'Gathering of Female Business Leaders & Women Entrepreneurs'
            }}
          </h3>
        </div>

        <div class="nw-gal-stat">
          <span class="nw-stat-num">{{ featuredNews.photos.length }}</span>
          <span class="nw-stat-label">
            {{ isKhmer ? 'រូបភាពផ្លូវការ' : 'Official Photos' }}
          </span>
        </div>
      </header>

      <div class="nw-grid">
        <button
          v-for="entry in visibleGalleryEntries"
          :key="entry.photo.id"
          type="button"
          class="nw-tile"
          :aria-label="`${t(featuredNews.title)} (${entry.index + 1})`"
          @click="openPhoto(entry.index)"
        >
          <img :src="entry.photo.src" :alt="t(featuredNews.title)" loading="lazy" decoding="async" />
          <span class="nw-hover-veil" aria-hidden="true"></span>
          <span class="nw-hover-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M15 3h6v6" />
              <path d="M9 21H3v-6" />
              <path d="M21 3l-7 7" />
              <path d="M3 21l7-7" />
            </svg>
          </span>
        </button>
      </div>

      <div v-if="hiddenCount > 0" class="nw-expand-row">
        <button
          type="button"
          class="nw-expand-btn"
          @click="showAllPhotos = !showAllPhotos"
        >
          <template v-if="!showAllPhotos">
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
      :title="t(featuredNews.title)"
      @close="viewerOpen = false"
      @update:index="viewerIndex = $event"
    />
  </article>
</template>

<style scoped>
.nw-wrap {
  display: flex;
  flex-direction: column;
  gap: clamp(32px, 4.5vw, 48px);
}

/* 1. CLEAN PRESS MASTHEAD (NO WHITE BOX, NO PILLS) */
.nw-masthead {
  max-width: 920px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  padding-bottom: 24px;
  border-bottom: 1px solid rgba(166, 124, 53, 0.26);
}

.nw-title {
  font-family: var(--font-display-en);
  font-size: clamp(1.65rem, 2.8vw, 2.35rem);
  font-weight: 600;
  color: #481d29;
  line-height: 1.26;
  letter-spacing: -0.015em;
  margin: 0;
}

html[lang='km'] .nw-title {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.26rem, 2.15vw, 1.76rem);
  line-height: 1.62;
  letter-spacing: 0;
}

/* 2. BALANCED 50/50 STORY & PHOTOGRAPHY SPREAD */
.nw-story-split {
  display: grid;
  grid-template-columns: minmax(0, 0.96fr) minmax(0, 1.06fr);
  gap: clamp(32px, 5vw, 64px);
  align-items: start;
}

.nw-copy-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.nw-paragraphs {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.nw-paragraphs p {
  font-size: 0.96rem;
  color: #3f2b32;
  line-height: 1.92;
  text-align: justify;
  text-justify: inter-word;
  text-align-last: left;
  margin: 0;
}

html[lang='km'] .nw-paragraphs p {
  font-size: 0.95rem;
  line-height: 2;
  text-align: left;
}

.nw-copy-foot {
  padding-top: 8px;
}

.nw-link-secondary {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 2px;
  border: none;
  background: transparent;
  color: #481d29;
  font-family: inherit;
  font-size: 0.88rem;
  font-weight: 700;
  cursor: pointer;
  transition: color 0.22s ease;
}

html[lang='km'] .nw-link-secondary {
  font-size: 0.86rem;
  font-weight: 600;
}

.nw-link-secondary::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 1px;
  height: 1.5px;
  background: rgba(166, 124, 53, 0.55);
  transition: background-color 0.22s ease;
}

.nw-link-secondary:hover {
  color: #8a6424;
}

.nw-link-secondary:hover::after {
  background: #a67c35;
}

.nw-link-arrow {
  color: #a67c35;
  transition: transform 0.22s ease;
}

.nw-link-secondary:hover .nw-link-arrow {
  transform: translate(2px, -2px);
}

/* Right Photography Column (1 Lead + 2 Companion Frames Balancing the Text Height) */
.nw-media-col {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.nw-lead-photo {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  padding: 0;
  border: none;
  border-radius: 16px;
  overflow: hidden;
  background: var(--card-surface-solid, #f3e8d2);
  box-shadow: 0 20px 46px rgba(38, 11, 20, 0.14);
  cursor: pointer;
  transition:
    transform 0.34s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.34s cubic-bezier(0.22, 1, 0.36, 1);
}

.nw-lead-photo:hover {
  transform: translateY(-3px);
  box-shadow: 0 26px 54px rgba(38, 11, 20, 0.2);
}

.nw-lead-photo img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 22%;
  display: block;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

.nw-lead-photo:hover img {
  transform: scale(1.04);
}

.nw-companion-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.nw-companion-tile {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 3 / 2;
  padding: 0;
  border: none;
  border-radius: 12px;
  overflow: hidden;
  background: var(--card-surface-solid, #f3e8d2);
  box-shadow: 0 10px 26px rgba(38, 11, 20, 0.09);
  cursor: pointer;
  transition:
    transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.nw-companion-tile:hover {
  transform: translateY(-3px);
  box-shadow: 0 16px 34px rgba(38, 11, 20, 0.16);
}

.nw-companion-tile img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 22%;
  display: block;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.nw-companion-tile:hover img {
  transform: scale(1.045);
}

/* 3. BORDERLESS EVENT GALLERY */
.nw-gallery-sec {
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.nw-gal-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 18px 28px;
  flex-wrap: wrap;
  padding-bottom: 18px;
  border-bottom: 1px solid rgba(166, 124, 53, 0.28);
}

.nw-gal-head h3 {
  font-family: var(--font-display-en);
  font-size: clamp(1.3rem, 2.2vw, 1.8rem);
  font-weight: 600;
  color: #481d29;
  line-height: 1.3;
  margin: 8px 0 0;
}

html[lang='km'] .nw-gal-head h3 {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.12rem, 2vw, 1.54rem);
  line-height: 1.62;
  letter-spacing: 0;
}

.nw-gal-stat {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  padding-left: 22px;
  border-left: 1px solid rgba(166, 124, 53, 0.32);
}

.nw-stat-num {
  font-family: var(--font-display-en);
  font-size: 1.75rem;
  font-weight: 700;
  line-height: 1;
  color: #481d29;
}

.nw-stat-label {
  font-size: 0.82rem;
  font-weight: 600;
  color: #8a6424;
  white-space: nowrap;
}

.nw-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.nw-tile {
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

.nw-tile:hover {
  transform: translateY(-3px);
  box-shadow: 0 18px 38px rgba(38, 11, 20, 0.16);
}

.nw-tile img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 22%;
  display: block;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.nw-tile:hover img {
  transform: scale(1.045);
}

/* Hover-only subtle veil & expand icon */
.nw-hover-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 58%, rgba(42, 14, 24, 0.36) 100%);
  opacity: 0;
  transition: opacity 0.28s ease;
  pointer-events: none;
}

.nw-lead-photo:hover .nw-hover-veil,
.nw-lead-photo:focus-visible .nw-hover-veil,
.nw-companion-tile:hover .nw-hover-veil,
.nw-companion-tile:focus-visible .nw-hover-veil,
.nw-tile:hover .nw-hover-veil,
.nw-tile:focus-visible .nw-hover-veil {
  opacity: 1;
}

.nw-hover-icon {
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

.nw-lead-photo:hover .nw-hover-icon,
.nw-lead-photo:focus-visible .nw-hover-icon,
.nw-companion-tile:hover .nw-hover-icon,
.nw-companion-tile:focus-visible .nw-hover-icon,
.nw-tile:hover .nw-hover-icon,
.nw-tile:focus-visible .nw-hover-icon {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.nw-expand-row {
  display: flex;
  justify-content: center;
  padding-top: 6px;
}

.nw-expand-btn {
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

.nw-expand-btn:hover {
  background: #481d29;
  color: #e8ca89;
  transform: translateY(-2px);
  box-shadow: 0 14px 28px rgba(72, 29, 41, 0.22);
}

@media (max-width: 960px) {
  .nw-story-split {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .nw-media-col {
    order: -1;
  }

  .nw-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .nw-gal-stat {
    padding-left: 0;
    border-left: none;
  }
}

@media (max-width: 640px) {
  .nw-companion-row,
  .nw-grid {
    gap: 10px;
  }

  .nw-lead-photo {
    border-radius: 13px;
  }

  .nw-companion-tile,
  .nw-tile {
    border-radius: 11px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .nw-lead-photo,
  .nw-lead-photo img,
  .nw-companion-tile,
  .nw-companion-tile img,
  .nw-tile,
  .nw-tile img {
    transition: none;
  }
}
</style>
