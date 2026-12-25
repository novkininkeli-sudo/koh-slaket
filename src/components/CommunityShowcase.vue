<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { communityPhotos } from '@/data/cms/communityData'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const { isKhmer, t, lp } = useSiteLocale()

const viewerOpen = ref(false)
const viewerIndex = ref(0)

const featuredPhotos = computed(() => communityPhotos.slice(0, 2))
const gridPhotos = computed(() => communityPhotos.slice(2))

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
    <!-- 1. CLEAN EDITORIAL INTRO -->
    <section class="cm-intro">
      <div class="cm-intro-copy">
        <span class="eyebrow">
          {{ isKhmer ? 'សហគមន៍ និងសហគ្រិនភាពក្នុងស្រុក' : 'Community & Local Enterprise' }}
        </span>
        <h2>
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
          <RouterLink :to="lp('/partnerships/government-culture')" class="cm-link">
            {{ isKhmer ? 'សហការជាដៃគូសហគមន៍ និងវប្បធម៌' : 'Partner on Community & Culture' }} →
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 2. CURATED 3:2 GALLERY (2 FEATURED + 6 GRID = ZERO CROPPING, ZERO ORPHANS) -->
    <section class="cm-gallery-sec">
      <div class="cm-gallery-head">
        <div>
          <span class="cm-kicker">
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
        <span class="cm-photo-count">
          {{
            isKhmer
              ? `${communityPhotos.length} រូបភាព`
              : `${communityPhotos.length} Photos`
          }}
        </span>
      </div>

      <!-- Top 2 Featured Highlight Frames -->
      <div class="cm-featured-row">
        <button
          v-for="(photo, idx) in featuredPhotos"
          :key="photo.id"
          type="button"
          class="cm-tile cm-tile-featured"
          :aria-label="t(photo.caption)"
          @click="openPhoto(idx)"
        >
          <div class="cm-frame">
            <img :src="photo.src" :alt="t(photo.caption)" loading="eager" decoding="async" />
            <div class="cm-scrim" aria-hidden="true"></div>
            <span class="cm-zoom-chip" aria-hidden="true">
              {{ isKhmer ? 'ពង្រីក' : 'View' }}
            </span>
          </div>
          <p class="cm-caption">{{ t(photo.caption) }}</p>
        </button>
      </div>

      <!-- 6-Photo Balanced Grid (3x2 desktop, 2x3 tablet/mobile) -->
      <div class="cm-grid">
        <button
          v-for="(photo, idx) in gridPhotos"
          :key="photo.id"
          type="button"
          class="cm-tile"
          :aria-label="t(photo.caption)"
          @click="openPhoto(idx + 2)"
        >
          <div class="cm-frame">
            <img :src="photo.src" :alt="t(photo.caption)" loading="lazy" decoding="async" />
            <div class="cm-scrim" aria-hidden="true"></div>
            <span class="cm-zoom-chip" aria-hidden="true">
              {{ isKhmer ? 'ពង្រីក' : 'View' }}
            </span>
          </div>
          <p class="cm-caption">{{ t(photo.caption) }}</p>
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
  gap: 52px;
}

.cm-intro {
  max-width: 820px;
}

.cm-intro-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.cm-intro-copy h2 {
  font-size: clamp(1.5rem, 2.8vw, 2.25rem);
  color: #481d29;
  line-height: 1.28;
}

html[lang='km'] .cm-intro-copy h2 {
  font-size: clamp(1.3rem, 2.3vw, 1.85rem);
  line-height: 1.54;
}

.cm-lead {
  font-weight: 700;
  font-size: 0.98rem;
  color: #7f5a1b;
  line-height: 1.78;
}

.cm-body {
  font-size: 0.96rem;
  color: #4a3d42;
  line-height: 1.9;
}

html[lang='km'] .cm-body {
  line-height: 2;
}

.cm-actions {
  margin-top: 6px;
}

.cm-link {
  font-size: 0.88rem;
  font-weight: 700;
  color: #481d29;
  transition: color 0.2s ease;
}

.cm-link:hover {
  color: #8c6623;
}

/* GALLERY */
.cm-gallery-sec {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.cm-gallery-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  flex-wrap: wrap;
  padding-bottom: 14px;
  border-bottom: 1px solid #ece3d2;
}

.cm-kicker {
  display: block;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #8c6623;
  margin-bottom: 4px;
}

html[lang='km'] .cm-kicker {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.88rem;
}

.cm-gallery-head h3 {
  font-size: clamp(1.35rem, 2.4vw, 1.9rem);
  color: #481d29;
  line-height: 1.32;
}

html[lang='km'] .cm-gallery-head h3 {
  line-height: 1.54;
}

.cm-photo-count {
  padding: 6px 14px;
  border-radius: 999px;
  background-color: #faf6ee;
  border: 1px solid #e4d8c1;
  font-size: 0.82rem;
  font-weight: 700;
  color: #8c6623;
}

.cm-featured-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.cm-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.cm-tile {
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 0;
  border-radius: 16px;
  border: 1px solid #e8dfd0;
  background-color: #ffffff;
  overflow: hidden;
  text-align: left;
  cursor: pointer;
  box-shadow: 0 6px 20px rgba(72, 29, 41, 0.05);
  transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
}

.cm-tile:hover {
  transform: translateY(-4px);
  border-color: #c8a256;
  box-shadow: 0 16px 34px rgba(72, 29, 41, 0.12);
}

.cm-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 2;
  overflow: hidden;
  background-color: #f3ede2;
}

.cm-frame img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  display: block;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.cm-tile:hover .cm-frame img {
  transform: scale(1.045);
}

.cm-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 58%, rgba(36, 13, 21, 0.4) 100%);
  opacity: 0;
  transition: opacity 0.28s ease;
  pointer-events: none;
}

.cm-tile:hover .cm-scrim {
  opacity: 1;
}

.cm-zoom-chip {
  position: absolute;
  right: 12px;
  bottom: 12px;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(34, 14, 21, 0.78);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 700;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.cm-tile:hover .cm-zoom-chip {
  background: #a67c35;
  color: #1f0e14;
}

.cm-caption {
  padding: 13px 16px 15px;
  font-size: 0.87rem;
  color: #4a3d42;
  line-height: 1.62;
  background-color: #ffffff;
}

html[lang='km'] .cm-caption {
  line-height: 1.82;
}

@media (max-width: 980px) {
  .cm-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }
}

@media (max-width: 680px) {
  .cm-wrap {
    gap: 38px;
  }

  .cm-featured-row,
  .cm-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }
}
</style>
