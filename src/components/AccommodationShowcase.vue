<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { accommodationResidences } from '@/data/cms/accommodationData'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseCategoryFilter from '@/components/BaseCategoryFilter.vue'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const { isKhmer, t, lp } = useSiteLocale()

const selectedSlug = ref('all')
const viewerOpen = ref(false)
const viewerIndex = ref(0)
const viewerResidenceSlug = ref(accommodationResidences[0]?.slug || '')

const filterOptions = computed(() => [
  {
    id: 'all',
    label: isKhmer.value ? 'ទាំងអស់' : 'All Residences',
    count: accommodationResidences.length,
  },
  ...accommodationResidences.map((res) => ({
    id: res.slug,
    label: t(res.shortName),
    count: res.photos.length,
  })),
])

const activeResidence = computed(() =>
  selectedSlug.value === 'all'
    ? null
    : accommodationResidences.find((r) => r.slug === selectedSlug.value) || null,
)

const activeViewerResidence = computed(
  () =>
    accommodationResidences.find((r) => r.slug === viewerResidenceSlug.value) ||
    accommodationResidences[0] ||
    null,
)

const viewerItems = computed(() => {
  const res = activeViewerResidence.value
  if (!res) return []
  return res.photos.map((photo) => ({
    id: photo.id,
    src: photo.src,
    alt: t(photo.alt),
    caption: t(photo.caption),
    eyebrow: t(res.name),
  }))
})

function openResidencePhoto(slug, photoIndex = 0) {
  viewerResidenceSlug.value = slug
  viewerIndex.value = photoIndex
  viewerOpen.value = true
}

function selectResidence(slug) {
  selectedSlug.value = slug
  if (typeof window !== 'undefined') {
    const el = document.getElementById('ks-stays-showcase')
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 110
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
    }
  }
}

function formatIndex(idx) {
  return String(idx + 1).padStart(2, '0')
}
</script>

<template>
  <div id="ks-stays-showcase" class="acc-wrap">
    <!-- 1. OPEN EDITORIAL HEADER (NO STAT BOXES) -->
    <header class="acc-header">
      <span class="acc-center-eyebrow">
        {{ isKhmer ? 'ការស្នាក់នៅ និងវីឡាប្រណីត' : 'Accommodation & Retreat Villas' }}
      </span>
      <h2 class="acc-main-title">
        {{
          isKhmer
            ? 'វីឡា និងកន្លែងស្នាក់នៅទាំង ៧ រចនាបថ'
            : 'Seven Architectural Residences in Nature'
        }}
      </h2>
      <p class="acc-intro">
        {{
          isKhmer
            ? 'ជ្រើសរើសបទពិសោធន៍ស្នាក់នៅដ៏ប្រណីតតាមរចនាបថដែលអ្នកពេញចិត្ត — ផ្ទះខ្មែរ ផ្ទះលង្វែក ផ្ទះឈីក ផ្ទះជប៉ុន ផ្ទះបារាំង ផ្ទះកូនកំលោះ និងតង់មាត់ទឹក Glamping។'
            : 'Choose your sanctuary across seven distinctive architectural styles — from carved Khmer hardwood and historic Longvek suites to contemporary Chic, Japanese Zen, French Colonial, Groom’s House and waterside glamping.'
        }}
      </p>
    </header>

    <!-- 2. CLEAN FILTER TABS BY RESIDENCE -->
    <BaseCategoryFilter
      :options="filterOptions"
      :model-value="selectedSlug"
      :aria-label="isKhmer ? 'ជ្រើសរើសប្រភេទកន្លែងស្នាក់នៅ' : 'Filter residences by name'"
      :mobile-label="isKhmer ? 'ជ្រើសរើសផ្ទះស្នាក់នៅ' : 'Residence'"
      @update:model-value="selectedSlug = $event"
    />

    <!-- 3. MODE A: ALL 7 RESIDENCES — OPEN BORDERLESS ALTERNATING 50/50 EDITORIAL SHOWCASE -->
    <Transition name="acc-fade" mode="out-in">
      <div v-if="!activeResidence" key="all" class="acc-collection">
        <article
          v-for="(res, rIdx) in accommodationResidences"
          :key="res.slug"
          class="acc-suite-row"
          :class="{ 'is-reversed': rIdx % 2 === 1 }"
        >
          <!-- CLEAN ARCHITECTURAL MEDIA COLUMN (1 BIG HERO + 3 MINI FILMSTRIP BELOW) -->
          <div class="acc-media-col">
            <button
              type="button"
              class="acc-hero-frame"
              :aria-label="`${t(res.name)} — ${isKhmer ? 'មើលរូបភាពធំ' : 'View full photo'}`"
              @click="openResidencePhoto(res.slug, 0)"
            >
              <img
                :src="res.photos[0]?.src"
                :alt="t(res.name)"
                :loading="rIdx < 2 ? 'eager' : 'lazy'"
                decoding="async"
              />
              <span class="acc-hover-veil" aria-hidden="true"></span>
              <span class="acc-hover-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M15 3h6v6" />
                  <path d="M9 21H3v-6" />
                  <path d="M21 3l-7 7" />
                  <path d="M3 21l7-7" />
                </svg>
              </span>
            </button>

            <div
              v-if="res.photos.length > 1"
              class="acc-filmstrip"
              :class="{ 'is-two': res.photos.length <= 3 }"
            >
              <button
                v-for="(photo, pIdx) in res.photos.slice(1, res.photos.length <= 3 ? 3 : 4)"
                :key="photo.id"
                type="button"
                class="acc-thumb"
                :aria-label="t(photo.alt)"
                @click="openResidencePhoto(res.slug, pIdx + 1)"
              >
                <img :src="photo.src" :alt="t(photo.alt)" loading="lazy" decoding="async" />
                <span
                  v-if="pIdx === 2 && res.photos.length > 4"
                  class="acc-thumb-more"
                >
                  +{{ res.photos.length - 4 }}
                </span>
              </button>
            </div>
          </div>

          <!-- OPEN EDITORIAL COPY COLUMN (NO CARD, NO BORDERS, NO CLUTTERED PILLS) -->
          <div class="acc-copy-col">
            <span class="acc-eyebrow">
              {{ formatIndex(rIdx) }} · {{ t(res.styleBadge) }}
            </span>

            <h3 class="acc-suite-title">{{ t(res.name) }}</h3>
            <p class="acc-tagline">{{ t(res.tagline) }}</p>
            <p class="acc-desc">{{ t(res.description) }}</p>

            <ul class="acc-highlights" aria-label="Residence features">
              <li v-for="hl in res.highlights" :key="hl.en">{{ t(hl) }}</li>
            </ul>

            <div class="acc-actions">
              <button
                type="button"
                class="btn acc-btn-primary"
                @click="selectResidence(res.slug)"
              >
                <span>
                  {{
                    isKhmer
                      ? `មើលរូបភាពទាំង ${res.photos.length}`
                      : `View All ${res.photos.length} Photos`
                  }}
                </span>
                <span class="acc-btn-arrow" aria-hidden="true">→</span>
              </button>

              <RouterLink
                :to="{ path: lp('/contact/visit'), query: { stay: res.slug } }"
                class="acc-link-secondary"
              >
                <span>{{ isKhmer ? 'សាកសួរកក់បន្ទប់' : 'Enquire to Reserve' }}</span>
                <span class="acc-link-arrow" aria-hidden="true">↗</span>
              </RouterLink>
            </div>
          </div>
        </article>
      </div>

      <!-- 4. MODE B: SINGLE RESIDENCE SPOTLIGHT + FULL BORDERLESS GALLERY -->
      <div v-else :key="activeResidence.slug" class="acc-spotlight">
        <div class="acc-spotlight-bar">
          <button
            type="button"
            class="acc-back-link"
            @click="selectedSlug = 'all'"
          >
            <span aria-hidden="true">←</span>
            <span>{{ isKhmer ? 'មើលកន្លែងស្នាក់នៅទាំង ៧ វិញ' : 'All Seven Residences' }}</span>
          </button>

          <span class="acc-spotlight-meta">
            {{
              isKhmer
                ? `${activeResidence.photos.length} រូបភាពជាក់ស្ដែង`
                : `${activeResidence.photos.length} Photographs`
            }}
          </span>
        </div>

        <div class="acc-suite-row acc-spotlight-split">
          <div class="acc-media-col">
            <button
              type="button"
              class="acc-hero-frame"
              :aria-label="t(activeResidence.name)"
              @click="openResidencePhoto(activeResidence.slug, 0)"
            >
              <img :src="activeResidence.cover" :alt="t(activeResidence.name)" />
              <span class="acc-hover-veil" aria-hidden="true"></span>
              <span class="acc-hover-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M15 3h6v6" />
                  <path d="M9 21H3v-6" />
                  <path d="M21 3l-7 7" />
                  <path d="M3 21l7-7" />
                </svg>
              </span>
            </button>
          </div>

          <div class="acc-copy-col">
            <span class="acc-eyebrow">{{ t(activeResidence.styleBadge) }}</span>
            <h3 class="acc-suite-title">{{ t(activeResidence.name) }}</h3>
            <p class="acc-tagline">{{ t(activeResidence.tagline) }}</p>
            <p class="acc-desc">{{ t(activeResidence.description) }}</p>

            <ul class="acc-highlights" aria-label="Residence features">
              <li v-for="hl in activeResidence.highlights" :key="hl.en">{{ t(hl) }}</li>
            </ul>

            <div class="acc-actions">
              <RouterLink
                :to="{ path: lp('/contact/visit'), query: { stay: activeResidence.slug } }"
                class="btn acc-btn-primary"
              >
                <span>{{ isKhmer ? 'សាកសួរកក់កន្លែងស្នាក់នៅនេះ' : 'Enquire About This Residence' }}</span>
                <span class="acc-btn-arrow" aria-hidden="true">→</span>
              </RouterLink>

              <button
                type="button"
                class="acc-link-secondary"
                @click="openResidencePhoto(activeResidence.slug, 0)"
              >
                <span>{{ isKhmer ? 'បើកមើលរូបភាពពេញអេក្រង់' : 'Fullscreen Gallery' }}</span>
                <span class="acc-link-arrow" aria-hidden="true">↗</span>
              </button>
            </div>
          </div>
        </div>

        <div class="acc-full-grid">
          <button
            v-for="(photo, idx) in activeResidence.photos"
            :key="photo.id"
            type="button"
            class="acc-grid-tile"
            :aria-label="t(photo.alt)"
            @click="openResidencePhoto(activeResidence.slug, idx)"
          >
            <img :src="photo.src" :alt="t(photo.alt)" loading="lazy" decoding="async" />
            <span class="acc-hover-veil" aria-hidden="true"></span>
            <span class="acc-hover-icon" aria-hidden="true">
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
    </Transition>

    <!-- 5. LUXURY DEEP BURGUNDY & ANTIQUE GOLD CONCIERGE BANNER -->
    <section class="acc-concierge">
      <div class="acc-concierge-copy">
        <span class="acc-concierge-eyebrow">
          {{ isKhmer ? 'ការកក់បន្ទប់ និងកញ្ចប់សម្រាកលំហែ' : 'Private Stays & Retreat Reservations' }}
        </span>
        <h3>
          {{
            isKhmer
              ? 'រៀបចំការស្នាក់នៅដ៏ស្ងប់ស្ងាត់នៅកោះស្លាកែត'
              : 'Reserve your private residence at Koh Slaket'
          }}
        </h3>
        <p>
          {{
            isKhmer
              ? 'ទាក់ទងក្រុមការងារបដិសណ្ឋារកិច្ចរបស់យើង ដើម្បីពិនិត្យបន្ទប់ទំនេរ កញ្ចប់សម្រាកចុងសប្តាហ៍ ឬការកក់សម្រាប់ពិធីមង្គលការ និងក្រុមការងារ។'
              : 'Connect with our hospitality desk for room availability, weekend retreat packages, wedding suites or executive group stays.'
          }}
        </p>
      </div>
      <RouterLink :to="lp('/contact/visit')" class="btn acc-concierge-btn">
        <span>{{ isKhmer ? 'ទាក់ទងកក់បន្ទប់ឥឡូវនេះ' : 'Enquire & Reserve' }}</span>
        <span aria-hidden="true">→</span>
      </RouterLink>
    </section>

    <!-- FULLSCREEN VERTICAL IMAGE VIEWER -->
    <BaseVerticalImageViewer
      :open="viewerOpen"
      :items="viewerItems"
      :initial-index="viewerIndex"
      :title="activeViewerResidence ? t(activeViewerResidence.name) : ''"
      @close="viewerOpen = false"
      @update:index="viewerIndex = $event"
    />
  </div>
</template>

<style scoped>
.acc-wrap {
  display: flex;
  flex-direction: column;
  gap: clamp(32px, 4vw, 48px);
}

/* 1. CENTERED EDITORIAL HEADER (MATCHES WELLNESS RETREAT COLLECTION) */
.acc-header {
  text-align: center;
  max-width: 780px;
  margin: 0 auto 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.acc-center-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #8a6424;
}

.acc-center-eyebrow::before,
.acc-center-eyebrow::after {
  content: '';
  width: 24px;
  height: 1.5px;
  background-color: #a67c35;
}

html[lang='km'] .acc-center-eyebrow {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.86rem;
  font-weight: 600;
}

.acc-main-title {
  font-family: var(--font-display-en);
  font-size: clamp(1.75rem, 3.2vw, 2.5rem);
  font-weight: 600;
  color: #481d29;
  line-height: 1.24;
  margin: 0;
}

html[lang='km'] .acc-main-title {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.3rem, 2.4vw, 1.92rem);
  line-height: 1.6;
  letter-spacing: 0;
}

.acc-intro {
  font-size: 0.96rem;
  color: #4a3d42;
  line-height: 1.88;
  margin: 0;
}

html[lang='km'] .acc-intro {
  font-size: 0.94rem;
  line-height: 1.96;
}

/* 2. OPEN BORDERLESS ALTERNATING 50/50 EDITORIAL COLLECTION */
.acc-collection {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.acc-suite-row {
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.92fr);
  gap: clamp(32px, 5vw, 68px);
  align-items: center;
  padding: clamp(36px, 5vw, 60px) 0;
  border-bottom: 1px solid rgba(166, 124, 53, 0.22);
}

.acc-suite-row:first-child {
  padding-top: 8px;
}

.acc-suite-row:last-child {
  border-bottom: none;
  padding-bottom: 12px;
}

.acc-suite-row.is-reversed {
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.12fr);
}

.acc-suite-row.is-reversed .acc-media-col {
  order: 2;
}

.acc-suite-row.is-reversed .acc-copy-col {
  order: 1;
}

/* Media Column: 1 Big Clean Hero Photo + 3 Subtle Mini Filmstrip Thumbnails Below */
.acc-media-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.acc-hero-frame {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  padding: 0;
  border: none;
  border-radius: 16px;
  overflow: hidden;
  background: var(--card-surface-solid, #f3e8d2);
  box-shadow: 0 18px 42px rgba(38, 11, 20, 0.13);
  cursor: pointer;
  transition:
    transform 0.34s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.34s cubic-bezier(0.22, 1, 0.36, 1);
}

.acc-hero-frame:hover {
  transform: translateY(-3px);
  box-shadow: 0 24px 52px rgba(38, 11, 20, 0.19);
}

.acc-hero-frame img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

.acc-hero-frame:hover img {
  transform: scale(1.045);
}

.acc-filmstrip {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.acc-filmstrip.is-two {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.acc-thumb {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  padding: 0;
  border: none;
  border-radius: 10px;
  overflow: hidden;
  background: var(--card-surface-solid, #f3e8d2);
  box-shadow: 0 6px 16px rgba(38, 11, 20, 0.08);
  cursor: pointer;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.acc-thumb:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 24px rgba(38, 11, 20, 0.15);
}

.acc-thumb img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.acc-thumb:hover img {
  transform: scale(1.06);
}

.acc-thumb-more {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: rgba(42, 14, 24, 0.56);
  color: #f6e7c5;
  font-family: var(--font-display-en);
  font-size: 1.12rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  transition: background-color 0.25s ease;
}

.acc-thumb:hover .acc-thumb-more {
  background: rgba(72, 29, 41, 0.72);
}

/* Open Editorial Copy Column */
.acc-copy-col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  min-width: 0;
}

.acc-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: #8a6424;
}

.acc-eyebrow::before {
  content: '';
  width: 22px;
  height: 1.5px;
  background: #a67c35;
}

html[lang='km'] .acc-eyebrow {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.84rem;
  font-weight: 600;
}

.acc-suite-title {
  font-family: var(--font-display-en);
  font-size: clamp(1.65rem, 2.7vw, 2.25rem);
  font-weight: 600;
  color: #481d29;
  line-height: 1.22;
  margin: 0;
}

html[lang='km'] .acc-suite-title {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.26rem, 2.1vw, 1.72rem);
  line-height: 1.58;
  letter-spacing: 0;
}

.acc-tagline {
  font-size: 0.96rem;
  font-weight: 600;
  color: #8a6424;
  line-height: 1.65;
  margin: 0;
}

html[lang='km'] .acc-tagline {
  font-size: 0.92rem;
  line-height: 1.82;
}

.acc-desc {
  font-size: 0.96rem;
  color: #3f2b32;
  line-height: 1.9;
  text-align: justify;
  text-justify: inter-word;
  text-align-last: left;
  margin: 4px 0 0;
}

html[lang='km'] .acc-desc {
  font-size: 0.95rem;
  line-height: 1.98;
  text-align: left;
}

.acc-highlights {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 20px;
  width: 100%;
  margin: 6px 0 0;
  padding: 14px 0 0;
  border-top: 1px solid rgba(166, 124, 53, 0.24);
}

.acc-highlights li {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.83rem;
  font-weight: 600;
  color: #7f5a1b;
}

.acc-highlights li::before {
  content: '';
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #a67c35;
  flex-shrink: 0;
}

.acc-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 26px;
  margin-top: 8px;
}

.acc-btn-primary {
  min-height: 44px;
  padding: 10px 24px;
  background-color: #481d29;
  color: #f3dc9f;
  border: 1px solid rgba(226, 190, 118, 0.36);
  box-shadow: 0 10px 24px rgba(72, 29, 41, 0.18);
  font-size: 0.86rem;
}

html[lang='km'] .acc-btn-primary {
  font-size: 0.85rem;
  font-weight: 600;
}

.acc-btn-primary:hover {
  background-color: #5e2737;
  border-color: #c69a4a;
  color: #fff6e0;
  box-shadow: 0 14px 30px rgba(72, 29, 41, 0.24);
}

.acc-btn-arrow {
  transition: transform 0.22s ease;
}

.acc-btn-primary:hover .acc-btn-arrow {
  transform: translateX(3px);
}

.acc-link-secondary {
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

html[lang='km'] .acc-link-secondary {
  font-size: 0.85rem;
  font-weight: 600;
}

.acc-link-secondary::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 1px;
  height: 1.5px;
  background: rgba(166, 124, 53, 0.55);
  transition: background-color 0.22s ease;
}

.acc-link-secondary:hover {
  color: #8a6424;
}

.acc-link-secondary:hover::after {
  background: #a67c35;
}

.acc-link-arrow {
  color: #a67c35;
  transition: transform 0.22s ease;
}

.acc-link-secondary:hover .acc-link-arrow {
  transform: translate(2px, -2px);
}

/* 3. MODE B: SINGLE RESIDENCE SPOTLIGHT */
.acc-spotlight {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.acc-spotlight-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  padding-bottom: 14px;
  border-bottom: 1px solid rgba(166, 124, 53, 0.26);
}

.acc-back-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0;
  border: none;
  background: transparent;
  font-size: 0.88rem;
  font-weight: 700;
  color: #481d29;
  cursor: pointer;
  transition: color 0.2s ease, transform 0.2s ease;
}

.acc-back-link:hover {
  color: #8a6424;
  transform: translateX(-2px);
}

.acc-spotlight-meta {
  font-size: 0.84rem;
  font-weight: 600;
  color: #8a6424;
}

.acc-spotlight-split {
  padding: 4px 0 12px;
  border-bottom: none;
}

.acc-full-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.acc-grid-tile {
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

.acc-grid-tile:hover {
  transform: translateY(-3px);
  box-shadow: 0 18px 38px rgba(38, 11, 20, 0.16);
}

.acc-grid-tile img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.acc-grid-tile:hover img {
  transform: scale(1.045);
}

/* Hover-only subtle sheen & expand icon */
.acc-hover-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 58%, rgba(42, 14, 24, 0.34) 100%);
  opacity: 0;
  transition: opacity 0.28s ease;
  pointer-events: none;
}

.acc-hero-frame:hover .acc-hover-veil,
.acc-hero-frame:focus-visible .acc-hover-veil,
.acc-grid-tile:hover .acc-hover-veil,
.acc-grid-tile:focus-visible .acc-hover-veil {
  opacity: 1;
}

.acc-hover-icon {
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

.acc-hero-frame:hover .acc-hover-icon,
.acc-hero-frame:focus-visible .acc-hover-icon,
.acc-grid-tile:hover .acc-hover-icon,
.acc-grid-tile:focus-visible .acc-hover-icon {
  opacity: 1;
  transform: translateY(0) scale(1);
}

/* 4. DEEP BURGUNDY & ANTIQUE GOLD CONCIERGE BANNER */
.acc-concierge {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 28px;
  flex-wrap: wrap;
  padding: clamp(28px, 4vw, 44px) clamp(24px, 4vw, 48px);
  border-radius: 20px;
  background: linear-gradient(135deg, #481d29 0%, #37131e 100%);
  box-shadow: 0 20px 48px rgba(38, 11, 20, 0.2);
}

.acc-concierge-copy {
  max-width: 640px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.acc-concierge-eyebrow {
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #e8ca89;
}

html[lang='km'] .acc-concierge-eyebrow {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.84rem;
  font-weight: 600;
}

.acc-concierge-copy h3 {
  font-family: var(--font-display-en);
  font-size: clamp(1.38rem, 2.3vw, 1.85rem);
  font-weight: 600;
  color: #f7f2e8;
  line-height: 1.28;
  margin: 0;
}

html[lang='km'] .acc-concierge-copy h3 {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.16rem, 2vw, 1.56rem);
  line-height: 1.62;
  letter-spacing: 0;
}

.acc-concierge-copy p {
  font-size: 0.92rem;
  color: rgba(247, 242, 232, 0.82);
  line-height: 1.8;
  margin: 0;
}

.acc-concierge-btn {
  background: linear-gradient(135deg, #d7af62 0%, #b98e40 100%);
  color: #260d15;
  border: none;
  padding: 12px 26px;
  font-weight: 700;
  box-shadow: 0 10px 24px rgba(18, 6, 10, 0.28);
  white-space: nowrap;
}

.acc-concierge-btn:hover {
  background: linear-gradient(135deg, #e8ca89 0%, #c69a4a 100%);
  color: #1f0a11;
  box-shadow: 0 14px 30px rgba(18, 6, 10, 0.34);
}

/* Smooth Mode Transition */
.acc-fade-enter-active {
  transition: opacity 0.28s ease, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.acc-fade-leave-active {
  transition: opacity 0.16s ease;
}

.acc-fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.acc-fade-leave-to {
  opacity: 0;
}

/* Responsive */
@media (max-width: 960px) {
  .acc-suite-row,
  .acc-suite-row.is-reversed {
    grid-template-columns: 1fr;
    gap: 24px;
    padding: 32px 0;
  }

  .acc-suite-row.is-reversed .acc-media-col {
    order: 0;
  }

  .acc-suite-row.is-reversed .acc-copy-col {
    order: 0;
  }

  .acc-full-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .acc-suite-row,
  .acc-suite-row.is-reversed {
    gap: 20px;
    padding: 24px 0;
  }

  .acc-hero-frame {
    border-radius: 13px;
  }

  .acc-filmstrip {
    gap: 8px;
  }

  .acc-thumb {
    border-radius: 8px;
  }

  .acc-full-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .acc-grid-tile {
    border-radius: 11px;
  }

  .acc-concierge-banner {
    padding: 22px 18px;
    gap: 16px;
  }

  .acc-actions {
    width: 100%;
  }

  .acc-btn-primary,
  .acc-concierge-btn {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .acc-fade-enter-active,
  .acc-fade-leave-active,
  .acc-hero-frame,
  .acc-hero-frame img,
  .acc-thumb,
  .acc-thumb img,
  .acc-grid-tile,
  .acc-grid-tile img {
    transition: none;
  }
}
</style>
