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

// Lead spotlight photo: 06.webp (index 5 — formal delegation portrait with Governor)
const LEAD_INDEX = 5
const leadPhoto = computed(() => mondulkiriPhotos[LEAD_INDEX] || mondulkiriPhotos[0] || null)

// 2 big featured highlights: 01.webp (index 0 — warm welcome) + 16.webp (index 15 — Bousra Waterfall)
const FEATURED_INDICES = [0, 15]
const featuredPhotos = computed(() =>
  FEATURED_INDICES.map((i) => ({ photo: mondulkiriPhotos[i], index: i })).filter(
    (entry) => Boolean(entry.photo),
  ),
)

// Remaining 15 photos (excluding the 2 big highlights — keeps lead photo in the clean 3x5 gallery too, or show all 15 non-featured)
const gridPhotos = computed(() =>
  mondulkiriPhotos
    .map((photo, index) => ({ photo, index }))
    .filter((entry) => !FEATURED_INDICES.includes(entry.index)),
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
    <!-- 1. EXECUTIVE DELEGATION SPOTLIGHT SPLIT -->
    <section class="mk-hero-split">
      <div class="mk-copy">
        <span class="mk-eyebrow">{{ t(mondulkiriVisitContent.eyebrow) }}</span>
        <h2>{{ t(mondulkiriVisitContent.title) }}</h2>
        <p class="mk-lead">{{ t(mondulkiriVisitContent.lead) }}</p>
        <p
          v-for="para in mondulkiriVisitContent.paragraphs"
          :key="para.en"
          class="mk-para"
        >
          {{ t(para) }}
        </p>

        <div class="mk-tags">
          <span
            v-for="tag in mondulkiriVisitContent.highlights"
            :key="tag.en"
            class="mk-tag"
          >
            {{ t(tag) }}
          </span>
        </div>

        <div class="mk-actions">
          <RouterLink :to="lp('/contact/mice')" class="mk-btn-primary">
            {{ isKhmer ? 'រៀបចំកម្មវិធី MICE ឬគណៈប្រតិភូ' : 'Plan a MICE or Delegation Event' }} →
          </RouterLink>
        </div>
      </div>

      <button
        v-if="leadPhoto"
        type="button"
        class="mk-lead-card"
        :aria-label="t(leadPhoto.alt)"
        @click="openPhoto(LEAD_INDEX)"
      >
        <div class="mk-lead-frame">
          <img :src="leadPhoto.src" :alt="t(leadPhoto.alt)" loading="eager" decoding="async" />
          <div class="mk-scrim" aria-hidden="true"></div>
          <span class="mk-count-badge" aria-hidden="true">
            {{
              isKhmer
                ? `${mondulkiriPhotos.length} រូបភាពផ្លូវការ`
                : `${mondulkiriPhotos.length} Official Photos`
            }}
          </span>
          <span class="mk-zoom-chip" aria-hidden="true">
            {{ isKhmer ? 'ពង្រីក' : 'View' }}
          </span>
        </div>
      </button>
    </section>

    <!-- 2. CURATED 17-PHOTO GALLERY (2 LARGE HIGHLIGHTS + 15 BALANCED 3x5 GRID) -->
    <section class="mk-gallery-sec">
      <div class="mk-gallery-head">
        <div>
          <span class="mk-kicker">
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
        <span class="mk-count-pill">
          {{
            isKhmer
              ? `${mondulkiriPhotos.length} រូបភាព`
              : `${mondulkiriPhotos.length} Photos`
          }}
        </span>
      </div>

      <!-- Top 2 Featured Wide Frames -->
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
          <div class="mk-scrim" aria-hidden="true"></div>
          <span class="mk-zoom-chip" aria-hidden="true">
            {{ isKhmer ? 'ពង្រីក' : 'View' }}
          </span>
        </button>
      </div>

      <!-- Remaining 15 Photos (3x5 Balanced Desktop Grid) -->
      <div class="mk-grid">
        <button
          v-for="entry in gridPhotos"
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
          <div class="mk-scrim" aria-hidden="true"></div>
          <span class="mk-zoom-chip" aria-hidden="true">
            {{ isKhmer ? 'ពង្រីក' : 'View' }}
          </span>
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
  gap: 44px;
}

/* 1. HERO SPLIT */
.mk-hero-split {
  display: grid;
  grid-template-columns: 1.08fr 0.96fr;
  gap: clamp(24px, 4vw, 52px);
  align-items: center;
  padding: clamp(22px, 3vw, 36px);
  border-radius: 20px;
  border: 1px solid #e6dcc8;
  background: linear-gradient(180deg, #fcfaf5 0%, #ffffff 100%);
  box-shadow: 0 14px 36px rgba(72, 29, 41, 0.06);
}

.mk-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.mk-eyebrow {
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: #8c6623;
}

html[lang='km'] .mk-eyebrow {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.86rem;
}

.mk-copy h2 {
  font-size: clamp(1.42rem, 2.6vw, 2.08rem);
  color: #481d29;
  line-height: 1.28;
  margin: 0;
}

html[lang='km'] .mk-copy h2 {
  font-size: clamp(1.24rem, 2.1vw, 1.72rem);
  line-height: 1.56;
}

.mk-lead {
  font-weight: 700;
  font-size: 0.96rem;
  color: #7f5a1b;
  line-height: 1.76;
  margin: 0;
}

.mk-para {
  font-size: 0.94rem;
  color: #4a3d42;
  line-height: 1.88;
  margin: 0;
}

html[lang='km'] .mk-para {
  line-height: 1.98;
}

.mk-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 4px;
}

.mk-tag {
  padding: 5px 12px;
  border-radius: 999px;
  background-color: #f4ead6;
  border: 1px solid #e2cfa9;
  color: #7f5a1b;
  font-size: 0.76rem;
  font-weight: 700;
}

.mk-actions {
  margin-top: 8px;
}

.mk-btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 11px 22px;
  border-radius: 999px;
  background-color: #481d29;
  color: #faf6ee;
  font-size: 0.86rem;
  font-weight: 700;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.mk-btn-primary:hover {
  background-color: #63293a;
  transform: translateY(-1px);
}

/* LEAD PHOTO */
.mk-lead-card {
  display: block;
  width: 100%;
  padding: 0;
  border: 1px solid #e4d9c4;
  border-radius: 16px;
  overflow: hidden;
  background-color: #f3ede2;
  cursor: pointer;
  box-shadow: 0 16px 36px rgba(72, 29, 41, 0.1);
  transition: transform 0.26s ease, box-shadow 0.26s ease, border-color 0.26s ease;
}

.mk-lead-card:hover {
  transform: translateY(-3px);
  border-color: #c8a256;
  box-shadow: 0 22px 44px rgba(72, 29, 41, 0.15);
}

.mk-lead-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 2;
  overflow: hidden;
}

.mk-lead-frame img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 22%;
  display: block;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.mk-lead-card:hover .mk-lead-frame img {
  transform: scale(1.045);
}

.mk-count-badge {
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

/* 2. GALLERY */
.mk-gallery-sec {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.mk-gallery-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  flex-wrap: wrap;
  padding-bottom: 14px;
  border-bottom: 1px solid #ece3d2;
}

.mk-kicker {
  display: block;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #8c6623;
  margin-bottom: 4px;
}

html[lang='km'] .mk-kicker {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.88rem;
}

.mk-gallery-head h3 {
  font-size: clamp(1.3rem, 2.3vw, 1.82rem);
  color: #481d29;
  line-height: 1.32;
  margin: 0;
}

html[lang='km'] .mk-gallery-head h3 {
  line-height: 1.54;
}

.mk-count-pill {
  padding: 6px 14px;
  border-radius: 999px;
  background-color: #faf6ee;
  border: 1px solid #e4d8c1;
  font-size: 0.82rem;
  font-weight: 700;
  color: #8c6623;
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
  border: 1px solid #e6dcc8;
  border-radius: 14px;
  overflow: hidden;
  background-color: #f3ede2;
  cursor: pointer;
  transition: transform 0.24s ease, box-shadow 0.24s ease, border-color 0.24s ease;
}

.mk-tile:hover {
  transform: translateY(-3px);
  border-color: #c8a256;
  box-shadow: 0 12px 28px rgba(72, 29, 41, 0.12);
}

.mk-tile img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  display: block;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.mk-tile:hover img {
  transform: scale(1.05);
}

.mk-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 58%, rgba(36, 13, 21, 0.38) 100%);
  opacity: 0;
  transition: opacity 0.24s ease;
  pointer-events: none;
}

.mk-lead-card:hover .mk-scrim,
.mk-tile:hover .mk-scrim {
  opacity: 1;
}

.mk-zoom-chip {
  position: absolute;
  right: 10px;
  bottom: 10px;
  padding: 5px 11px;
  border-radius: 999px;
  background: rgba(34, 14, 21, 0.78);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 700;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.mk-lead-card:hover .mk-zoom-chip,
.mk-tile:hover .mk-zoom-chip {
  background: #a67c35;
  color: #1f0e14;
}

@media (max-width: 980px) {
  .mk-hero-split {
    grid-template-columns: 1fr;
    gap: 22px;
  }

  .mk-lead-card {
    order: -1;
  }

  .mk-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .mk-hero-split {
    padding: 18px;
    border-radius: 16px;
  }

  .mk-featured-row {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .mk-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .mk-tile {
    border-radius: 10px;
  }
}
</style>
