<script setup>
import { computed, ref } from 'vue'
import { wellnessRetreatCollection } from '@/data/cms/resortExperiencesMedia'
import { useSiteLocale } from '@/composables/useSiteLocale'
import { useScrollReveal } from '@/composables/useScrollReveal'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

defineProps({
  embedded: {
    type: Boolean,
    default: false,
  },
  logo: {
    type: String,
    default: '',
  },
  logoAlt: {
    type: String,
    default: '',
  },
})

const { isKhmer, t } = useSiteLocale()
const rootRef = ref(null)
const { revealReady } = useScrollReveal(rootRef)

const viewerOpen = ref(false)
const viewerIndex = ref(0)

const viewerItems = computed(() => [
  ...wellnessRetreatCollection.packages.map((pkg) => ({
    id: pkg.id,
    src: pkg.image,
    alt: t(pkg.imageAlt),
    caption: t(pkg.title),
    eyebrow: t(wellnessRetreatCollection.title),
  })),
  ...wellnessRetreatCollection.highlightsGallery.map((photo) => ({
    id: photo.id,
    src: photo.src,
    alt: t(photo.caption),
    caption: t(photo.caption),
    eyebrow: t(wellnessRetreatCollection.title),
  })),
])

function openPhotoAt(index) {
  viewerIndex.value = index
  viewerOpen.value = true
}

function closePhoto() {
  viewerOpen.value = false
}
</script>

<template>
  <section
    id="wellness-retreats"
    ref="rootRef"
    :class="[embedded ? 'wrc-embedded' : 'section wrc-section', { 'reveal-ready': revealReady }]"
  >
    <div :class="embedded ? '' : 'container'">
      <!-- HEADER -->
      <header class="wrc-head" data-reveal>
        <img v-if="logo" :src="logo" :alt="logoAlt || t(wellnessRetreatCollection.title)" class="wrc-inline-logo" />
        <span class="wrc-eyebrow">{{ t(wellnessRetreatCollection.eyebrow) }}</span>
        <h2 class="wrc-title">{{ t(wellnessRetreatCollection.title) }}</h2>
        <p class="wrc-subtitle">{{ t(wellnessRetreatCollection.subtitle) }}</p>
        <p class="wrc-intro">{{ t(wellnessRetreatCollection.intro) }}</p>
      </header>

      <!-- 3 RETREAT PACKAGES — CLEAN ALTERNATING SPLIT (TEXT ONE SIDE, PHOTO ONE SIDE) -->
      <div class="wrc-splits">
        <article
          v-for="(pkg, idx) in wellnessRetreatCollection.packages"
          :key="pkg.id"
          class="wrc-split-row"
          :class="{ 'is-reversed': idx % 2 === 1 }"
        >
          <div
            class="wrc-split-text"
            :data-reveal="idx % 2 === 1 ? 'right' : 'left'"
            style="--reveal-delay: 90ms"
          >
            <h3>{{ t(pkg.title) }}</h3>
            <p v-if="pkg.tag" class="wrc-pkg-tag">{{ t(pkg.tag) }}</p>
            <p class="wrc-pkg-duration">{{ t(pkg.duration) }}</p>

            <ul class="wrc-pkg-list">
              <li v-for="line in pkg.highlights" :key="line.en">
                {{ t(line) }}
              </li>
            </ul>
          </div>

          <button
            type="button"
            class="wrc-split-media"
            data-reveal="media"
            :aria-label="t(pkg.imageAlt)"
            @click="openPhotoAt(idx)"
          >
            <img :src="pkg.image" :alt="t(pkg.imageAlt)" loading="lazy" decoding="async" />
          </button>
        </article>
      </div>

      <!-- 3 SANCTUARY HIGHLIGHT PHOTOS (CLEAN OPEN GRID) -->
      <div class="wrc-highlights">
        <button
          v-for="(photo, pIdx) in wellnessRetreatCollection.highlightsGallery"
          :key="photo.id"
          type="button"
          class="wrc-hl-item"
          data-reveal="media"
          :style="{ '--reveal-delay': `${pIdx * 100}ms` }"
          @click="openPhotoAt(wellnessRetreatCollection.packages.length + pIdx)"
        >
          <div class="wrc-hl-media">
            <img :src="photo.src" :alt="t(photo.caption)" loading="lazy" decoding="async" />
          </div>
          <span class="wrc-hl-caption">{{ t(photo.caption) }}</span>
        </button>
      </div>

      <!-- COMPLIMENTARY FACILITIES (CLEAN OPEN EDITORIAL STRIP) -->
      <div class="wrc-facilities" data-reveal>
        <h3>{{ isKhmer ? 'គ្រឿងបរិក្ខារ និងសកម្មភាពឥតគិតថ្លៃ' : 'Complimentary Facilities' }}</h3>
        <p class="wrc-fac-line">
          {{ wellnessRetreatCollection.complimentaryFacilities.map((fac) => t(fac)).join(' · ') }}
        </p>
        <p class="wrc-note">{{ t(wellnessRetreatCollection.note) }}</p>
      </div>
    </div>

    <!-- VERTICAL SCROLL IMAGE VIEWER -->
    <BaseVerticalImageViewer
      :open="viewerOpen"
      :items="viewerItems"
      :initial-index="viewerIndex"
      :title="t(wellnessRetreatCollection.title)"
      @close="closePhoto"
      @update:index="viewerIndex = $event"
    />
  </section>
</template>

<style scoped>
.wrc-section {
  background-color: #ffffff;
}

.wrc-embedded {
  margin-bottom: 52px;
}

.wrc-head {
  text-align: center;
  max-width: 780px;
  margin: 0 auto 64px;
}

.wrc-inline-logo {
  height: clamp(82px, 11vw, 118px);
  width: auto;
  max-width: min(86vw, 260px);
  object-fit: contain;
  margin: 0 auto 20px;
  display: block;
}

.wrc-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #8c6623;
}

.wrc-eyebrow::before,
.wrc-eyebrow::after {
  content: '';
  width: 26px;
  height: 1.5px;
  flex-shrink: 0;
  background-color: #a67c35;
}

html[lang='km'] .wrc-eyebrow {
  letter-spacing: 0.02em;
  text-transform: none;
  font-size: 0.86rem;
}

.wrc-title {
  font-size: clamp(1.75rem, 3.4vw, 2.55rem);
  color: #481d29;
  margin: 12px 0 8px;
}

.wrc-subtitle {
  font-size: clamp(1rem, 1.7vw, 1.14rem);
  font-weight: 700;
  color: #a67c35;
  margin-bottom: 14px;
}

.wrc-intro {
  font-size: 0.96rem;
  color: #4a3d42;
  line-height: 1.88;
}

/* ALTERNATING 50/50 EDITORIAL SPLIT ROWS (OCIC STYLE — ZERO CARDS) */
.wrc-splits {
  display: flex;
  flex-direction: column;
  gap: 72px;
  margin-bottom: 72px;
}

.wrc-split-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(32px, 5vw, 72px);
  align-items: center;
}

.wrc-split-row.is-reversed .wrc-split-media {
  order: -1;
}

.wrc-split-text {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.wrc-split-text h3 {
  font-size: clamp(1.45rem, 2.5vw, 1.95rem);
  color: #481d29;
  line-height: 1.28;
}

.wrc-pkg-tag {
  font-size: 0.92rem;
  font-weight: 600;
  font-style: italic;
  color: #8c6623;
}

.wrc-pkg-duration {
  font-size: 0.88rem;
  font-weight: 700;
  color: #a67c35;
  margin-bottom: 6px;
}

.wrc-pkg-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.wrc-pkg-list li {
  position: relative;
  padding-left: 16px;
  font-size: 0.95rem;
  color: #3a2e33;
  line-height: 1.78;
}

.wrc-pkg-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 11px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background-color: #a67c35;
}

.wrc-split-media {
  display: block;
  width: 100%;
  border: none;
  padding: 0;
  background-color: #f3ede2;
  overflow: hidden;
  border-radius: 4px;
  aspect-ratio: 16 / 10;
}

.wrc-split-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.wrc-split-media:hover img {
  transform: scale(1.03);
}

/* 3 HIGHLIGHT PHOTOS (CLEAN OPEN STRIP) */
.wrc-highlights {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  padding-top: 48px;
  border-top: 1px solid rgba(166, 124, 53, 0.28);
  margin-bottom: 56px;
}

.wrc-hl-item {
  border: none;
  background: transparent;
  padding: 0;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.wrc-hl-media {
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: 4px;
  background-color: #f3ede2;
}

.wrc-hl-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.45s ease;
}

.wrc-hl-item:hover .wrc-hl-media img {
  transform: scale(1.03);
}

.wrc-hl-caption {
  font-size: 0.88rem;
  font-weight: 600;
  color: #481d29;
  line-height: 1.5;
  transition: color 0.2s ease;
}

.wrc-hl-item:hover .wrc-hl-caption {
  color: #8c6623;
}

/* COMPLIMENTARY FACILITIES (CLEAN OPEN EDITORIAL FOOTER) */
.wrc-facilities {
  padding-top: 40px;
  border-top: 1px solid rgba(166, 124, 53, 0.28);
  max-width: 860px;
  margin: 0 auto;
  text-align: center;
}

.wrc-facilities h3 {
  font-size: 0.84rem;
  font-family: inherit;
  font-weight: 700;
  color: #a67c35;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  margin-bottom: 12px;
}

html[lang='km'] .wrc-facilities h3 {
  text-transform: none;
  letter-spacing: 0.01em;
  font-size: 0.94rem;
}

.wrc-fac-line {
  font-size: 0.96rem;
  color: #3a2e33;
  line-height: 1.9;
  margin-bottom: 12px;
}

.wrc-note {
  font-size: 0.84rem;
  color: #7b6650;
  font-style: italic;
}

/* LIGHTBOX */
.wrc-lightbox {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background-color: rgba(16, 8, 12, 0.94);
  backdrop-filter: blur(8px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 60px 20px 32px;
}

.wrc-lb-close {
  position: fixed;
  top: 16px;
  right: 20px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.3);
  background-color: rgba(255, 255, 255, 0.14);
  color: #ffffff;
  font-size: 1rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.wrc-lb-img {
  max-width: min(92vw, 1100px);
  max-height: 78dvh;
  object-fit: contain;
  border-radius: 6px;
}

.wrc-lb-caption {
  color: #f7f2e8;
  font-size: 0.9rem;
  font-weight: 600;
  text-align: center;
}

@media (max-width: 860px) {
  .wrc-head {
    margin-bottom: 42px;
  }

  .wrc-splits {
    gap: 48px;
    margin-bottom: 48px;
  }

  .wrc-split-row {
    grid-template-columns: 1fr;
    gap: 22px;
  }

  .wrc-split-media,
  .wrc-split-row.is-reversed .wrc-split-media {
    order: -1;
  }
}

@media (max-width: 720px) {
  .wrc-highlights {
    grid-template-columns: 1fr;
    gap: 24px;
    padding-top: 36px;
    margin-bottom: 40px;
  }
}

@media (max-width: 640px) {
  .wrc-eyebrow {
    display: inline-block;
    font-size: 0.68rem;
    letter-spacing: 0.08em;
    line-height: 1.65;
    text-wrap: balance;
  }

  .wrc-eyebrow::before,
  .wrc-eyebrow::after {
    display: none;
  }

  html[lang='km'] .wrc-eyebrow {
    font-size: 0.78rem;
    letter-spacing: 0;
    line-height: 1.72;
  }
}
</style>
