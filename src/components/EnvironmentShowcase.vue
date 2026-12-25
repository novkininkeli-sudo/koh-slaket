<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { environmentPhotos } from '@/data/cms/environmentData'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const { isKhmer, t, lp } = useSiteLocale()

const viewerOpen = ref(false)
const viewerIndex = ref(0)

const leadPhoto = computed(() => environmentPhotos[0] || null)
const galleryPhotos = computed(() => environmentPhotos.slice(1))

const viewerItems = computed(() =>
  environmentPhotos.map((photo) => ({
    id: photo.id,
    src: photo.src,
    alt: t(photo.caption),
    caption: t(photo.caption),
    eyebrow: isKhmer.value ? 'បរិស្ថាន · កោះស្លាកែត' : 'Environment · Koh Slaket',
  })),
)

function openPhoto(idx) {
  viewerIndex.value = idx
  viewerOpen.value = true
}
</script>

<template>
  <div class="env-wrap">
    <!-- 1. EDITORIAL INTRO SPLIT + LEAD NATURE FEATURE -->
    <section class="env-intro-split">
      <div class="env-intro-copy">
        <span class="eyebrow">
          {{ isKhmer ? 'បរិស្ថាន និងការថែរក្សាធម្មជាតិ' : 'Environment & Natural Stewardship' }}
        </span>
        <h2>
          {{
            isKhmer
              ? 'ធម្មជាតិបៃតង ផ្ទៃទឹក និងស្ថាបត្យកម្មជិតស្និទ្ធធម្មជាតិ'
              : 'Green Canopy, Living Waterways & Natural Architecture'
          }}
        </h2>
        <p class="env-lead">
          {{
            isKhmer
              ? 'ថែរក្សាផ្ទៃដីធម្មជាតិ ១០០,០០០ ម៉ែត្រការ៉េ ផ្ទៃទឹក ស្រះឈូក ដើមឈើបៃតង និងស្ថាបត្យកម្មឈើជិតស្និទ្ធធម្មជាតិ។'
              : 'Stewarding 100,000 m² of waterways, lotus ponds, shaded trees and low-rise natural timber architecture.'
          }}
        </p>
        <p class="env-body">
          {{
            isKhmer
              ? 'ការរចនាទីតាំងរបស់កោះស្លាកែតផ្ដោតលើគម្របបៃតង ខ្យល់អាកាសធម្មជាតិ សួនទឹកបើកទូលាយ និងការគ្រប់គ្រងបរិស្ថានប្រកបដោយការទទួលខុសត្រូវ ដើម្បីរក្សាភាពស្ងប់ស្ងាត់ ត្រជាក់ស្រួល និងជីវចម្រុះសម្រាប់ភ្ញៀវគ្រប់ជំនាន់។'
              : 'Our site design prioritises lush green canopy, natural ventilation, open water gardens and responsible environmental stewardship across every venue — creating a cool, restorative sanctuary for present and future generations.'
          }}
        </p>

        <div class="env-actions">
          <RouterLink :to="lp('/partnerships/government-culture')" class="env-link">
            {{ isKhmer ? 'សហការជាដៃគូបរិស្ថាន និងវប្បធម៌' : 'Partner on Culture & Impact' }} →
          </RouterLink>
        </div>
      </div>

      <button
        v-if="leadPhoto"
        type="button"
        class="env-lead-card"
        :aria-label="t(leadPhoto.caption)"
        @click="openPhoto(0)"
      >
        <div class="env-lead-frame">
          <img :src="leadPhoto.src" :alt="t(leadPhoto.caption)" loading="eager" decoding="async" />
          <div class="env-scrim" aria-hidden="true"></div>
          <span class="env-zoom-chip" aria-hidden="true">
            {{ isKhmer ? 'ពង្រីក' : 'View' }}
          </span>
        </div>
      </button>
    </section>

    <!-- 2. BALANCED 6-PHOTO GALLERY (3x2 DESKTOP, 2x3 TABLET, ZERO CROPPING) -->
    <section class="env-gallery-sec">
      <div class="env-gallery-head">
        <div>
          <span class="env-kicker">
            {{ isKhmer ? 'វិចិត្រសាលធម្មជាតិ' : 'Natural Sanctuary Gallery' }}
          </span>
          <h3>
            {{
              isKhmer
                ? 'ទិដ្ឋភាពបៃតង និងផ្ទៃទឹកជុំវិញកោះស្លាកែត'
                : 'Greenery, Trails & Waterways Across Koh Slaket'
            }}
          </h3>
        </div>
        <span class="env-photo-count">
          {{
            isKhmer
              ? `${environmentPhotos.length} រូបភាព`
              : `${environmentPhotos.length} Photos`
          }}
        </span>
      </div>

      <div class="env-grid">
        <button
          v-for="(photo, idx) in galleryPhotos"
          :key="photo.id"
          type="button"
          class="env-tile"
          :aria-label="t(photo.caption)"
          @click="openPhoto(idx + 1)"
        >
          <div class="env-frame">
            <img :src="photo.src" :alt="t(photo.caption)" loading="lazy" decoding="async" />
            <div class="env-scrim" aria-hidden="true"></div>
            <span class="env-zoom-chip" aria-hidden="true">
              {{ isKhmer ? 'ពង្រីក' : 'View' }}
            </span>
          </div>
          <p class="env-caption">{{ t(photo.caption) }}</p>
        </button>
      </div>
    </section>

    <BaseVerticalImageViewer
      :open="viewerOpen"
      :items="viewerItems"
      :initial-index="viewerIndex"
      :title="isKhmer ? 'បរិស្ថាន និងធម្មជាតិ កោះស្លាកែត' : 'Koh Slaket Environment'"
      @close="viewerOpen = false"
      @update:index="viewerIndex = $event"
    />
  </div>
</template>

<style scoped>
.env-wrap {
  display: flex;
  flex-direction: column;
  gap: 56px;
}

/* 1. INTRO SPLIT */
.env-intro-split {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: clamp(28px, 4.4vw, 60px);
  align-items: center;
}

.env-intro-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.env-intro-copy h2 {
  font-size: clamp(1.5rem, 2.8vw, 2.25rem);
  color: #481d29;
  line-height: 1.28;
}

html[lang='km'] .env-intro-copy h2 {
  font-size: clamp(1.3rem, 2.3vw, 1.85rem);
  line-height: 1.54;
}

.env-lead {
  font-weight: 700;
  font-size: 0.98rem;
  color: #7f5a1b;
  line-height: 1.78;
}

.env-body {
  font-size: 0.96rem;
  color: #4a3d42;
  line-height: 1.9;
}

html[lang='km'] .env-body {
  line-height: 2;
}

.env-actions {
  margin-top: 6px;
}

.env-link {
  font-size: 0.88rem;
  font-weight: 700;
  color: #481d29;
  transition: color 0.2s ease;
}

.env-link:hover {
  color: #8c6623;
}

.env-lead-card {
  display: block;
  width: 100%;
  padding: 0;
  border: 1px solid #e6dcc8;
  border-radius: 16px;
  overflow: hidden;
  background-color: #f3ede2;
  cursor: pointer;
  box-shadow: 0 16px 38px rgba(72, 29, 41, 0.09);
  transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
}

.env-lead-card:hover {
  transform: translateY(-3px);
  border-color: #c8a256;
  box-shadow: 0 22px 46px rgba(72, 29, 41, 0.14);
}

.env-lead-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
}

.env-lead-frame img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.env-lead-card:hover .env-lead-frame img {
  transform: scale(1.04);
}

/* 2. GALLERY */
.env-gallery-sec {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.env-gallery-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  flex-wrap: wrap;
  padding-bottom: 14px;
  border-bottom: 1px solid #ece3d2;
}

.env-kicker {
  display: block;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #8c6623;
  margin-bottom: 4px;
}

html[lang='km'] .env-kicker {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.88rem;
}

.env-gallery-head h3 {
  font-size: clamp(1.35rem, 2.4vw, 1.9rem);
  color: #481d29;
  line-height: 1.32;
}

html[lang='km'] .env-gallery-head h3 {
  line-height: 1.54;
}

.env-photo-count {
  padding: 6px 14px;
  border-radius: 999px;
  background-color: #faf6ee;
  border: 1px solid #e4d8c1;
  font-size: 0.82rem;
  font-weight: 700;
  color: #8c6623;
}

.env-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.env-tile {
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

.env-tile:hover {
  transform: translateY(-4px);
  border-color: #c8a256;
  box-shadow: 0 16px 34px rgba(72, 29, 41, 0.12);
}

.env-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 2;
  overflow: hidden;
  background-color: #f3ede2;
}

.env-frame img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.env-tile:hover .env-frame img {
  transform: scale(1.045);
}

.env-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 58%, rgba(36, 13, 21, 0.38) 100%);
  opacity: 0;
  transition: opacity 0.28s ease;
  pointer-events: none;
}

.env-tile:hover .env-scrim,
.env-lead-card:hover .env-scrim {
  opacity: 1;
}

.env-zoom-chip {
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

.env-tile:hover .env-zoom-chip,
.env-lead-card:hover .env-zoom-chip {
  background: #a67c35;
  color: #1f0e14;
}

.env-caption {
  padding: 13px 16px 15px;
  font-size: 0.87rem;
  color: #4a3d42;
  line-height: 1.62;
  background-color: #ffffff;
}

html[lang='km'] .env-caption {
  line-height: 1.82;
}

@media (max-width: 980px) {
  .env-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }
}

@media (max-width: 860px) {
  .env-wrap {
    gap: 42px;
  }

  .env-intro-split {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .env-lead-card {
    order: -1;
  }
}

@media (max-width: 640px) {
  .env-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }
}
</style>
