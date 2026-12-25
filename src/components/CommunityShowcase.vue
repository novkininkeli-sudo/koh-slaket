<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { communityPhotos } from '@/data/cms/communityData'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const { isKhmer, t, lp } = useSiteLocale()

const viewerOpen = ref(false)
const viewerIndex = ref(0)

const leadPhoto = computed(() => communityPhotos[0] || null)
/* 7 remaining photos laid out as 3 featured (span 4) + 4 companion (span 3) = zero orphans */
const topGalleryEntries = computed(() =>
  communityPhotos.slice(1, 4).map((photo, i) => ({ photo, index: i + 1 })),
)
const bottomGalleryEntries = computed(() =>
  communityPhotos.slice(4).map((photo, i) => ({ photo, index: i + 4 })),
)

const viewerItems = computed(() =>
  communityPhotos.map((photo) => ({
    id: photo.id,
    src: photo.src,
    alt: t(photo.caption),
    caption: t(photo.caption),
    eyebrow: isKhmer.value ? 'សហគមន៍ · កោះស្លាកែត' : 'Community · Koh Slaket',
  })),
)

function openPhoto(idx) {
  viewerIndex.value = idx
  viewerOpen.value = true
}
</script>

<template>
  <div class="cm-wrap">
    <!-- 1. BALANCED 50/50 OUR-STORY EDITORIAL SPLIT -->
    <section class="cm-intro-split">
      <article class="cm-intro-copy">
        <span class="eyebrow">
          {{ isKhmer ? 'សហគមន៍ និងសហគ្រិនភាពក្នុងស្រុក' : 'Community & Local Enterprise' }}
        </span>
        <h2 class="cm-heading">
          {{
            isKhmer
              ? 'ការជួបជុំសហគមន៍ ផលិតផលខ្មែរ និងការរីកចម្រើនរួមគ្នា'
              : 'Community Gatherings, Local Artisans & Shared Growth'
          }}
        </h2>
        <p class="cm-lead">
          {{
            isKhmer
              ? 'លើកទឹកចិត្តអំពើល្អក្នុងសង្គម និងបង្កើតទីកន្លែងជួបជុំដ៏កក់ក្តៅនៅស្រុកកៀនស្វាយ និងទូទាំងប្រទេស។'
              : 'Recognising positive social actions and creating welcoming public gathering places in Kien Svay and beyond.'
          }}
        </p>
        <p class="cm-body">
          {{
            isKhmer
              ? 'យើងសហការជាមួយកសិករ សិប្បករ សហគ្រិនក្នុងស្រុក សាលារៀន និងសហគមន៍មូលដ្ឋាន តាមរយៈផ្សារសហគមន៍ ការតាំងបង្ហាញផលិតផលខ្មែរ និងកម្មវិធីជួបជុំប្រកបដោយភាពកក់ក្ដៅ ដើម្បីឱ្យការរីកចម្រើនរបស់កោះស្លាកែតផ្ដល់ប្រយោជន៍ផ្ទាល់ដល់គ្រួសារក្នុងខេត្តកណ្តាល។'
              : 'We partner with local farmers, artisans, Cambodian entrepreneurs, schools and community organisations through open-air markets, local product showcases and welcoming gatherings so the growth of Koh Slaket directly benefits surrounding families in Kandal province.'
          }}
        </p>

        <div class="cm-actions">
          <RouterLink :to="lp('/partnerships/government-culture')" class="btn cm-btn-primary">
            <span>{{ isKhmer ? 'សហការជាដៃគូសហគមន៍ និងវប្បធម៌' : 'Partner on Community & Culture' }}</span>
            <span class="cm-btn-arrow" aria-hidden="true">→</span>
          </RouterLink>

          <button type="button" class="cm-link-secondary" @click="openPhoto(0)">
            <span>
              {{
                isKhmer
                  ? `មើលរូបភាពទាំង ${communityPhotos.length}`
                  : `Explore All ${communityPhotos.length} Photos`
              }}
            </span>
            <span class="cm-link-arrow" aria-hidden="true">↗</span>
          </button>
        </div>
      </article>

      <div v-if="leadPhoto" class="cm-lead-col">
        <button
          type="button"
          class="cm-lead-card"
          :aria-label="t(leadPhoto.caption)"
          @click="openPhoto(0)"
        >
          <img :src="leadPhoto.src" :alt="t(leadPhoto.caption)" loading="eager" decoding="async" />
          <span class="cm-hover-veil" aria-hidden="true"></span>
          <span class="cm-hover-icon" aria-hidden="true">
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

    <!-- 2. BORDERLESS CHAMPAGNE-GOLD COMMUNITY GALLERY -->
    <section class="cm-gallery-sec">
      <header class="cm-gallery-head">
        <div>
          <span class="eyebrow">
            {{ isKhmer ? 'វិចិត្រសាលសហគមន៍' : 'Community Moments' }}
          </span>
          <h3>
            {{
              isKhmer
                ? 'ផ្សារសហគមន៍ សិប្បករ និងការជួបជុំនៅកោះស្លាកែត'
                : 'Local Markets, Crafts & Gatherings at Koh Slaket'
            }}
          </h3>
        </div>

        <div class="cm-gallery-stat">
          <span class="cm-stat-num">{{ communityPhotos.length }}</span>
          <span class="cm-stat-label">
            {{ isKhmer ? 'រូបភាពផ្លូវការ' : 'Official Photos' }}
          </span>
        </div>
      </header>

      <!-- Top 3 Larger Champagne-Gold Cards -->
      <div class="cm-grid-3">
        <button
          v-for="entry in topGalleryEntries"
          :key="entry.photo.id"
          type="button"
          class="cm-card"
          :aria-label="t(entry.photo.caption)"
          @click="openPhoto(entry.index)"
        >
          <div class="cm-frame">
            <img :src="entry.photo.src" :alt="t(entry.photo.caption)" loading="lazy" decoding="async" />
            <span class="cm-hover-veil" aria-hidden="true"></span>
            <span class="cm-hover-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M15 3h6v6" />
                <path d="M9 21H3v-6" />
                <path d="M21 3l-7 7" />
                <path d="M3 21l7-7" />
              </svg>
            </span>
          </div>
          <p class="cm-caption">{{ t(entry.photo.caption) }}</p>
        </button>
      </div>

      <!-- Bottom 4 Companion Cards (Full Row, Zero Orphans) -->
      <div v-if="bottomGalleryEntries.length" class="cm-grid-4">
        <button
          v-for="entry in bottomGalleryEntries"
          :key="entry.photo.id"
          type="button"
          class="cm-card"
          :aria-label="t(entry.photo.caption)"
          @click="openPhoto(entry.index)"
        >
          <div class="cm-frame">
            <img :src="entry.photo.src" :alt="t(entry.photo.caption)" loading="lazy" decoding="async" />
            <span class="cm-hover-veil" aria-hidden="true"></span>
            <span class="cm-hover-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M15 3h6v6" />
                <path d="M9 21H3v-6" />
                <path d="M21 3l-7 7" />
                <path d="M3 21l7-7" />
              </svg>
            </span>
          </div>
          <p class="cm-caption">{{ t(entry.photo.caption) }}</p>
        </button>
      </div>
    </section>

    <BaseVerticalImageViewer
      :open="viewerOpen"
      :items="viewerItems"
      :initial-index="viewerIndex"
      :title="isKhmer ? 'សកម្មភាពសហគមន៍ កោះស្លាកែត' : 'Koh Slaket Community'"
      @close="viewerOpen = false"
      @update:index="viewerIndex = $event"
    />
  </div>
</template>

<style scoped>
.cm-wrap {
  display: flex;
  flex-direction: column;
  gap: clamp(52px, 6.5vw, 80px);
}

/* 1. BALANCED 50/50 EDITORIAL SPLIT */
.cm-intro-split {
  display: grid;
  grid-template-columns: minmax(0, 0.98fr) minmax(0, 1.06fr);
  gap: clamp(32px, 5vw, 68px);
  align-items: center;
}

.cm-intro-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}

.cm-heading {
  font-family: var(--font-display-en);
  font-size: clamp(1.7rem, 2.85vw, 2.38rem);
  font-weight: 600;
  color: #481d29;
  line-height: 1.24;
  letter-spacing: -0.015em;
  margin: 0;
}

html[lang='km'] .cm-heading {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.28rem, 2.2vw, 1.82rem);
  line-height: 1.58;
  letter-spacing: 0;
}

.cm-lead {
  font-size: 0.98rem;
  font-weight: 600;
  color: #8a6424;
  line-height: 1.74;
  margin: 0;
}

html[lang='km'] .cm-lead {
  font-size: 0.94rem;
  line-height: 1.88;
}

.cm-body {
  font-size: 0.96rem;
  color: #3f2b32;
  line-height: 1.9;
  text-align: justify;
  text-justify: inter-word;
  text-align-last: left;
  margin: 0;
}

html[lang='km'] .cm-body {
  font-size: 0.95rem;
  line-height: 1.98;
  text-align: left;
}

.cm-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 26px;
  margin-top: 8px;
}

.cm-btn-primary {
  min-height: 44px;
  padding: 10px 24px;
  background-color: #481d29;
  color: #f3dc9f;
  border: 1px solid rgba(226, 190, 118, 0.36);
  box-shadow: 0 10px 24px rgba(72, 29, 41, 0.18);
  font-size: 0.86rem;
}

html[lang='km'] .cm-btn-primary {
  font-size: 0.85rem;
  font-weight: 600;
}

.cm-btn-primary:hover {
  background-color: #5e2737;
  border-color: #c69a4a;
  color: #fff6e0;
  box-shadow: 0 14px 30px rgba(72, 29, 41, 0.24);
}

.cm-btn-arrow {
  transition: transform 0.22s ease;
}

.cm-btn-primary:hover .cm-btn-arrow {
  transform: translateX(3px);
}

.cm-link-secondary {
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

html[lang='km'] .cm-link-secondary {
  font-size: 0.85rem;
  font-weight: 600;
}

.cm-link-secondary::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 1px;
  height: 1.5px;
  background: rgba(166, 124, 53, 0.55);
  transition: background-color 0.22s ease;
}

.cm-link-secondary:hover {
  color: #8a6424;
}

.cm-link-secondary:hover::after {
  background: #a67c35;
}

.cm-link-arrow {
  color: #a67c35;
  transition: transform 0.22s ease;
}

.cm-link-secondary:hover .cm-link-arrow {
  transform: translate(2px, -2px);
}

/* Lead Photo */
.cm-lead-col {
  width: 100%;
}

.cm-lead-card {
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

.cm-lead-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 26px 56px rgba(38, 11, 20, 0.21);
}

.cm-lead-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

.cm-lead-card:hover img {
  transform: scale(1.04);
}

/* 2. GALLERY */
.cm-gallery-sec {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.cm-gallery-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 18px 28px;
  flex-wrap: wrap;
  padding-bottom: 18px;
  border-bottom: 1px solid rgba(166, 124, 53, 0.28);
}

.cm-gallery-head h3 {
  font-family: var(--font-display-en);
  font-size: clamp(1.32rem, 2.3vw, 1.85rem);
  font-weight: 600;
  color: #481d29;
  line-height: 1.3;
  margin: 8px 0 0;
}

html[lang='km'] .cm-gallery-head h3 {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.14rem, 2.1vw, 1.56rem);
  line-height: 1.62;
  letter-spacing: 0;
}

.cm-gallery-stat {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  padding-left: 22px;
  border-left: 1px solid rgba(166, 124, 53, 0.32);
}

.cm-stat-num {
  font-family: var(--font-display-en);
  font-size: 1.75rem;
  font-weight: 700;
  line-height: 1;
  color: #481d29;
}

.cm-stat-label {
  font-size: 0.82rem;
  font-weight: 600;
  color: #8a6424;
  white-space: nowrap;
}

.cm-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.cm-grid-4 {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.cm-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 0;
  border: none;
  border-radius: 14px;
  overflow: hidden;
  background: var(--card-surface);
  box-shadow: var(--shadow-soft);
  text-align: left;
  cursor: pointer;
  transition:
    transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.cm-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-hover);
}

.cm-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 2;
  overflow: hidden;
  background: var(--card-surface-solid, #f3e8d2);
}

.cm-frame img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 22%;
  display: block;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.cm-card:hover .cm-frame img {
  transform: scale(1.045);
}

.cm-caption {
  margin: 0;
  padding: 13px 16px 15px;
  font-size: 0.84rem;
  font-weight: 600;
  color: #481d29;
  line-height: 1.56;
}

html[lang='km'] .cm-caption {
  font-size: 0.84rem;
  line-height: 1.74;
}

.cm-hover-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 58%, rgba(42, 14, 24, 0.36) 100%);
  opacity: 0;
  transition: opacity 0.28s ease;
  pointer-events: none;
}

.cm-lead-card:hover .cm-hover-veil,
.cm-lead-card:focus-visible .cm-hover-veil,
.cm-card:hover .cm-hover-veil,
.cm-card:focus-visible .cm-hover-veil {
  opacity: 1;
}

.cm-hover-icon {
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

.cm-lead-card:hover .cm-hover-icon,
.cm-lead-card:focus-visible .cm-hover-icon,
.cm-card:hover .cm-hover-icon,
.cm-card:focus-visible .cm-hover-icon {
  opacity: 1;
  transform: translateY(0) scale(1);
}

@media (max-width: 960px) {
  .cm-intro-split {
    grid-template-columns: 1fr;
    gap: 26px;
  }

  .cm-lead-col {
    order: -1;
  }

  .cm-grid-3,
  .cm-grid-4 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .cm-gallery-stat {
    padding-left: 0;
    border-left: none;
  }
}

@media (max-width: 640px) {
  .cm-grid-3,
  .cm-grid-4 {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .cm-actions {
    width: 100%;
  }

  .cm-btn-primary {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cm-lead-card,
  .cm-lead-card img,
  .cm-card,
  .cm-frame img {
    transition: none;
  }
}
</style>
