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
    <!-- 1. BALANCED 50/50 EDITORIAL SPLIT + LEAD NATURE FEATURE -->
    <section class="env-intro-split">
      <article class="env-intro-copy">
        <span class="eyebrow">
          {{ isKhmer ? 'បរិស្ថាន និងការថែរក្សាធម្មជាតិ' : 'Environment & Natural Stewardship' }}
        </span>
        <h2 class="env-heading">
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
              : 'Stewarding 100,000 square meters of waterways, lotus ponds, shaded trees and low-rise natural timber architecture.'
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
          <RouterLink :to="lp('/partnerships/government-culture')" class="btn env-btn-primary">
            <span>{{ isKhmer ? 'សហការជាដៃគូបរិស្ថាន និងវប្បធម៌' : 'Partner on Culture & Impact' }}</span>
            <span class="env-btn-arrow" aria-hidden="true">→</span>
          </RouterLink>

          <button type="button" class="env-link-secondary" @click="openPhoto(0)">
            <span>
              {{
                isKhmer
                  ? `មើលរូបភាពទាំង ${environmentPhotos.length}`
                  : `Explore All ${environmentPhotos.length} Photos`
              }}
            </span>
            <span class="env-link-arrow" aria-hidden="true">↗</span>
          </button>
        </div>
      </article>

      <div v-if="leadPhoto" class="env-lead-col">
        <button
          type="button"
          class="env-lead-card"
          :aria-label="t(leadPhoto.caption)"
          @click="openPhoto(0)"
        >
          <img :src="leadPhoto.src" :alt="t(leadPhoto.caption)" loading="eager" decoding="async" />
          <span class="env-hover-veil" aria-hidden="true"></span>
          <span class="env-hover-icon" aria-hidden="true">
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

    <!-- 2. BORDERLESS CHAMPAGNE-GOLD 6-PHOTO GALLERY (3x2 DESKTOP) -->
    <section class="env-gallery-sec">
      <header class="env-gallery-head">
        <div>
          <span class="eyebrow">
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

        <div class="env-gallery-stat">
          <span class="env-stat-num">{{ environmentPhotos.length }}</span>
          <span class="env-stat-label">
            {{ isKhmer ? 'រូបភាពផ្លូវការ' : 'Official Photos' }}
          </span>
        </div>
      </header>

      <div class="env-grid">
        <button
          v-for="(photo, idx) in galleryPhotos"
          :key="photo.id"
          type="button"
          class="env-card"
          :aria-label="t(photo.caption)"
          @click="openPhoto(idx + 1)"
        >
          <div class="env-frame">
            <img :src="photo.src" :alt="t(photo.caption)" loading="lazy" decoding="async" />
            <span class="env-hover-veil" aria-hidden="true"></span>
            <span class="env-hover-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M15 3h6v6" />
                <path d="M9 21H3v-6" />
                <path d="M21 3l-7 7" />
                <path d="M3 21l7-7" />
              </svg>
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
  gap: clamp(52px, 6.5vw, 80px);
}

/* 1. BALANCED 50/50 EDITORIAL SPLIT */
.env-intro-split {
  display: grid;
  grid-template-columns: minmax(0, 0.98fr) minmax(0, 1.06fr);
  gap: clamp(32px, 5vw, 68px);
  align-items: center;
}

.env-intro-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}

.env-heading {
  font-family: var(--font-display-en);
  font-size: clamp(1.7rem, 2.85vw, 2.38rem);
  font-weight: 600;
  color: #481d29;
  line-height: 1.24;
  letter-spacing: -0.015em;
  margin: 0;
}

html[lang='km'] .env-heading {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.28rem, 2.2vw, 1.82rem);
  line-height: 1.58;
  letter-spacing: 0;
}

.env-lead {
  font-size: 0.98rem;
  font-weight: 600;
  color: #8a6424;
  line-height: 1.74;
  margin: 0;
}

html[lang='km'] .env-lead {
  font-size: 0.94rem;
  line-height: 1.88;
}

.env-body {
  font-size: 0.96rem;
  color: #3f2b32;
  line-height: 1.9;
  text-align: justify;
  text-justify: inter-word;
  text-align-last: left;
  margin: 0;
}

html[lang='km'] .env-body {
  font-size: 0.95rem;
  line-height: 1.98;
  text-align: left;
}

.env-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 26px;
  margin-top: 8px;
}

.env-btn-primary {
  min-height: 44px;
  padding: 10px 24px;
  background-color: #481d29;
  color: #f3dc9f;
  border: 1px solid rgba(226, 190, 118, 0.36);
  box-shadow: 0 10px 24px rgba(72, 29, 41, 0.18);
  font-size: 0.86rem;
}

html[lang='km'] .env-btn-primary {
  font-size: 0.85rem;
  font-weight: 600;
}

.env-btn-primary:hover {
  background-color: #5e2737;
  border-color: #c69a4a;
  color: #fff6e0;
  box-shadow: 0 14px 30px rgba(72, 29, 41, 0.24);
}

.env-btn-arrow {
  transition: transform 0.22s ease;
}

.env-btn-primary:hover .env-btn-arrow {
  transform: translateX(3px);
}

.env-link-secondary {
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

html[lang='km'] .env-link-secondary {
  font-size: 0.85rem;
  font-weight: 600;
}

.env-link-secondary::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 1px;
  height: 1.5px;
  background: rgba(166, 124, 53, 0.55);
  transition: background-color 0.22s ease;
}

.env-link-secondary:hover {
  color: #8a6424;
}

.env-link-secondary:hover::after {
  background: #a67c35;
}

.env-link-arrow {
  color: #a67c35;
  transition: transform 0.22s ease;
}

.env-link-secondary:hover .env-link-arrow {
  transform: translate(2px, -2px);
}

/* Lead Photo */
.env-lead-col {
  width: 100%;
}

.env-lead-card {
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

.env-lead-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 26px 56px rgba(38, 11, 20, 0.21);
}

.env-lead-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

.env-lead-card:hover img {
  transform: scale(1.04);
}

/* 2. GALLERY */
.env-gallery-sec {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.env-gallery-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 18px 28px;
  flex-wrap: wrap;
  padding-bottom: 18px;
  border-bottom: 1px solid rgba(166, 124, 53, 0.28);
}

.env-gallery-head h3 {
  font-family: var(--font-display-en);
  font-size: clamp(1.32rem, 2.3vw, 1.85rem);
  font-weight: 600;
  color: #481d29;
  line-height: 1.3;
  margin: 8px 0 0;
}

html[lang='km'] .env-gallery-head h3 {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.14rem, 2.1vw, 1.56rem);
  line-height: 1.62;
  letter-spacing: 0;
}

.env-gallery-stat {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  padding-left: 22px;
  border-left: 1px solid rgba(166, 124, 53, 0.32);
}

.env-stat-num {
  font-family: var(--font-display-en);
  font-size: 1.75rem;
  font-weight: 700;
  line-height: 1;
  color: #481d29;
}

.env-stat-label {
  font-size: 0.82rem;
  font-weight: 600;
  color: #8a6424;
  white-space: nowrap;
}

.env-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.env-card {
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

.env-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-hover);
}

.env-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 2;
  overflow: hidden;
  background: var(--card-surface-solid, #f3e8d2);
}

.env-frame img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.env-card:hover .env-frame img {
  transform: scale(1.045);
}

.env-caption {
  margin: 0;
  padding: 14px 18px 16px;
  font-size: 0.86rem;
  font-weight: 600;
  color: #481d29;
  line-height: 1.56;
}

html[lang='km'] .env-caption {
  font-size: 0.85rem;
  line-height: 1.74;
}

.env-hover-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 58%, rgba(42, 14, 24, 0.36) 100%);
  opacity: 0;
  transition: opacity 0.28s ease;
  pointer-events: none;
}

.env-lead-card:hover .env-hover-veil,
.env-lead-card:focus-visible .env-hover-veil,
.env-card:hover .env-hover-veil,
.env-card:focus-visible .env-hover-veil {
  opacity: 1;
}

.env-hover-icon {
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

.env-lead-card:hover .env-hover-icon,
.env-lead-card:focus-visible .env-hover-icon,
.env-card:hover .env-hover-icon,
.env-card:focus-visible .env-hover-icon {
  opacity: 1;
  transform: translateY(0) scale(1);
}

@media (max-width: 960px) {
  .env-intro-split {
    grid-template-columns: 1fr;
    gap: 26px;
  }

  .env-lead-col {
    order: -1;
  }

  .env-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .env-gallery-stat {
    padding-left: 0;
    border-left: none;
  }
}

@media (max-width: 640px) {
  .env-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .env-actions {
    width: 100%;
  }

  .env-btn-primary {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .env-lead-card,
  .env-lead-card img,
  .env-card,
  .env-frame img {
    transition: none;
  }
}
</style>
