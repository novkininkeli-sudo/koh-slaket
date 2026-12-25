<script setup>
import { computed, ref } from 'vue'
import { pressMainEvents } from '@/data/cms/pressMainEventsData'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const { isKhmer, t } = useSiteLocale()

const INITIAL_VISIBLE = 12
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

const visiblePhotos = computed(() => {
  const list = featuredNews.value?.photos || []
  return showAllPhotos.value ? list : list.slice(0, INITIAL_VISIBLE)
})

const hasMorePhotos = computed(
  () => (featuredNews.value?.photos?.length || 0) > INITIAL_VISIBLE,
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
    <!-- 1. FEATURED EDITORIAL SPLIT -->
    <div class="nw-hero-split">
      <div class="nw-copy">
        <div class="nw-meta-row">
          <span class="nw-date-chip">{{ t(featuredNews.dateLabel) }}</span>
          <span v-if="t(featuredNews.badge)" class="nw-cat-chip">
            {{ t(featuredNews.badge) }}
          </span>
        </div>

        <h2>{{ t(featuredNews.title) }}</h2>

        <div class="nw-paragraphs">
          <p v-for="(para, pIdx) in paragraphs" :key="pIdx">
            {{ para }}
          </p>
        </div>
      </div>

      <button
        v-if="featuredNews.cover"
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
        <div class="nw-scrim" aria-hidden="true"></div>
        <span class="nw-count-badge" aria-hidden="true">
          {{
            isKhmer
              ? `${featuredNews.photos.length} រូបភាព`
              : `${featuredNews.photos.length} Photos`
          }}
        </span>
        <span class="nw-zoom-chip" aria-hidden="true">
          {{ isKhmer ? 'ពង្រីក' : 'View' }}
        </span>
      </button>
    </div>

    <!-- 2. FULL 24-PHOTO NEWS GALLERY -->
    <section v-if="featuredNews.photos.length > 1" class="nw-gallery-sec">
      <div class="nw-gal-head">
        <div>
          <span class="nw-kicker">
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
        <span class="nw-total-pill">
          {{
            isKhmer
              ? `${featuredNews.photos.length} រូបភាព`
              : `${featuredNews.photos.length} Photos`
          }}
        </span>
      </div>

      <div class="nw-grid">
        <button
          v-for="(photo, idx) in visiblePhotos"
          :key="photo.id"
          type="button"
          class="nw-tile"
          :aria-label="`${t(featuredNews.title)} (${idx + 1})`"
          @click="openPhoto(idx)"
        >
          <img :src="photo.src" :alt="t(featuredNews.title)" loading="lazy" decoding="async" />
          <div class="nw-scrim" aria-hidden="true"></div>
          <span class="nw-zoom-chip" aria-hidden="true">
            {{ isKhmer ? 'ពង្រីក' : 'View' }}
          </span>
        </button>
      </div>

      <div v-if="hasMorePhotos" class="nw-expand-row">
        <button
          type="button"
          class="nw-expand-btn"
          @click="showAllPhotos = !showAllPhotos"
        >
          <template v-if="!showAllPhotos">
            {{
              isKhmer
                ? `បង្ហាញរូបភាពទាំងអស់ (${featuredNews.photos.length})`
                : `Show All ${featuredNews.photos.length} Photos`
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
  gap: 36px;
}

.nw-hero-split {
  display: grid;
  grid-template-columns: 1.08fr 0.95fr;
  gap: clamp(24px, 3.8vw, 48px);
  align-items: start;
  padding: clamp(22px, 3.2vw, 36px);
  border-radius: 20px;
  border: 1px solid #e6dcc8;
  background: linear-gradient(180deg, #fcfaf5 0%, #ffffff 100%);
  box-shadow: 0 14px 36px rgba(72, 29, 41, 0.06);
}

.nw-copy {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.nw-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.nw-date-chip {
  padding: 5px 12px;
  border-radius: 999px;
  background-color: #481d29;
  color: #faf6ee;
  font-size: 0.75rem;
  font-weight: 700;
}

.nw-cat-chip {
  padding: 5px 12px;
  border-radius: 999px;
  background-color: #f4ead6;
  border: 1px solid #e2cfa9;
  color: #7f5a1b;
  font-size: 0.75rem;
  font-weight: 700;
}

.nw-copy h2 {
  font-size: clamp(1.34rem, 2.3vw, 1.88rem);
  color: #481d29;
  line-height: 1.34;
  margin: 0;
}

html[lang='km'] .nw-copy h2 {
  font-size: clamp(1.18rem, 2vw, 1.56rem);
  line-height: 1.62;
}

.nw-paragraphs {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.nw-paragraphs p {
  font-size: 0.94rem;
  color: #473b40;
  line-height: 1.86;
  margin: 0;
}

html[lang='km'] .nw-paragraphs p {
  line-height: 1.98;
}

.nw-lead-photo {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  padding: 0;
  border-radius: 16px;
  border: 1px solid #e4d9c4;
  overflow: hidden;
  background-color: #f3ede2;
  cursor: pointer;
  box-shadow: 0 14px 34px rgba(72, 29, 41, 0.1);
}

.nw-lead-photo img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 22%;
  display: block;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.nw-lead-photo:hover img {
  transform: scale(1.04);
}

.nw-count-badge {
  position: absolute;
  left: 12px;
  top: 12px;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(34, 14, 21, 0.78);
  color: #f6e7c5;
  font-size: 0.74rem;
  font-weight: 700;
}

/* GALLERY */
.nw-gallery-sec {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.nw-gal-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  flex-wrap: wrap;
  padding-bottom: 14px;
  border-bottom: 1px solid #ece3d2;
}

.nw-kicker {
  display: block;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #8c6623;
  margin-bottom: 4px;
}

html[lang='km'] .nw-kicker {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.88rem;
}

.nw-gal-head h3 {
  font-size: clamp(1.26rem, 2.2vw, 1.72rem);
  color: #481d29;
  line-height: 1.32;
  margin: 0;
}

html[lang='km'] .nw-gal-head h3 {
  line-height: 1.56;
}

.nw-total-pill {
  padding: 6px 14px;
  border-radius: 999px;
  background-color: #faf6ee;
  border: 1px solid #e4d8c1;
  font-size: 0.82rem;
  font-weight: 700;
  color: #8c6623;
}

.nw-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

.nw-tile {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 3 / 2;
  padding: 0;
  border: 1px solid #e6dcc8;
  border-radius: 12px;
  overflow: hidden;
  background-color: #f3ede2;
  cursor: pointer;
  transition: transform 0.24s ease, box-shadow 0.24s ease, border-color 0.24s ease;
}

.nw-tile:hover {
  transform: translateY(-3px);
  border-color: #c8a256;
  box-shadow: 0 12px 26px rgba(72, 29, 41, 0.12);
}

.nw-tile img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  display: block;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.nw-tile:hover img {
  transform: scale(1.05);
}

.nw-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 58%, rgba(36, 13, 21, 0.38) 100%);
  opacity: 0;
  transition: opacity 0.24s ease;
  pointer-events: none;
}

.nw-lead-photo:hover .nw-scrim,
.nw-tile:hover .nw-scrim {
  opacity: 1;
}

.nw-zoom-chip {
  position: absolute;
  right: 10px;
  bottom: 10px;
  padding: 4px 11px;
  border-radius: 999px;
  background: rgba(34, 14, 21, 0.78);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 700;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.nw-lead-photo:hover .nw-zoom-chip,
.nw-tile:hover .nw-zoom-chip {
  background: #a67c35;
  color: #1f0e14;
}

.nw-expand-row {
  display: flex;
  justify-content: center;
  padding-top: 4px;
}

.nw-expand-btn {
  padding: 11px 26px;
  border-radius: 999px;
  border: 1.5px solid #481d29;
  background-color: #ffffff;
  color: #481d29;
  font-size: 0.88rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.nw-expand-btn:hover {
  background-color: #481d29;
  color: #faf6ee;
  transform: translateY(-1px);
}

@media (max-width: 1024px) {
  .nw-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 860px) {
  .nw-hero-split {
    grid-template-columns: 1fr;
    gap: 22px;
  }

  .nw-lead-photo {
    order: -1;
  }
}

@media (max-width: 640px) {
  .nw-hero-split {
    padding: 18px;
    border-radius: 16px;
  }

  .nw-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
}
</style>
