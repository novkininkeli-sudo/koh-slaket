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

const totalPhotoCount = computed(() =>
  accommodationResidences.reduce((sum, r) => sum + r.photos.length, 0),
)

const filterOptions = computed(() => [
  {
    id: 'all',
    label: isKhmer.value ? 'កន្លែងស្នាក់នៅទាំង ៧' : 'All Residences',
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
</script>

<template>
  <div id="ks-stays-showcase" class="acc-wrap">
    <!-- EDITORIAL HEADER -->
    <header class="acc-header">
      <div class="acc-header-copy">
        <span class="eyebrow">
          {{ isKhmer ? 'ការស្នាក់នៅ និងវីឡាប្រណីត' : 'Accommodation & Retreat Villas' }}
        </span>
        <h2>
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
      </div>
      <div class="acc-header-stats">
        <div class="acc-stat-pill">
          <strong>{{ accommodationResidences.length }}</strong>
          <span>{{ isKhmer ? 'ប្រភេទកន្លែងស្នាក់នៅ' : 'Residences' }}</span>
        </div>
        <div class="acc-stat-pill">
          <strong>{{ totalPhotoCount }}</strong>
          <span>{{ isKhmer ? 'រូបភាពជាក់ស្តែង' : 'Real Photos' }}</span>
        </div>
      </div>
    </header>

    <!-- FILTER TABS BY ACCOMMODATION NAME -->
    <BaseCategoryFilter
      :options="filterOptions"
      :model-value="selectedSlug"
      :aria-label="isKhmer ? 'ជ្រើសរើសប្រភេទកន្លែងស្នាក់នៅ' : 'Filter residences by name'"
      :mobile-label="isKhmer ? 'ជ្រើសរើសផ្ទះស្នាក់នៅ' : 'Residence'"
      @update:model-value="selectedSlug = $event"
    />

    <!-- MODE A: ALL 7 RESIDENCES — LUXURY EDITORIAL SHOWCASE -->
    <div v-if="!activeResidence" class="acc-collection">
      <article
        v-for="(res, rIdx) in accommodationResidences"
        :key="res.slug"
        class="acc-suite-block"
        :class="{ 'is-reversed': rIdx % 2 === 1 }"
      >
        <!-- ASYMMETRIC MAGAZINE PHOTO MOSAIC -->
        <div
          class="acc-mosaic"
          :class="{ 'is-compact': res.photos.length <= 3 }"
        >
          <button
            type="button"
            class="acc-tile acc-tile-hero"
            :aria-label="`${t(res.name)} — ${isKhmer ? 'មើលរូបភាពធំ' : 'View full photo'}`"
            @click="openResidencePhoto(res.slug, 0)"
          >
            <img :src="res.photos[0]?.src" :alt="t(res.name)" loading="lazy" decoding="async" />
            <span class="acc-photo-count">
              {{
                isKhmer
                  ? `${res.photos.length} រូបភាព`
                  : `${res.photos.length} Photos`
              }}
            </span>
            <span class="acc-zoom-chip" aria-hidden="true">
              {{ isKhmer ? 'ពង្រីក' : 'View' }}
            </span>
          </button>

          <div class="acc-tile-stack">
            <button
              v-for="(photo, pIdx) in res.photos.slice(1, res.photos.length <= 3 ? 3 : 4)"
              :key="photo.id"
              type="button"
              class="acc-tile acc-tile-sub"
              :aria-label="t(photo.alt)"
              @click="openResidencePhoto(res.slug, pIdx + 1)"
            >
              <img :src="photo.src" :alt="t(photo.alt)" loading="lazy" decoding="async" />
              <span
                v-if="pIdx === 2 && res.photos.length > 4"
                class="acc-more-scrim"
              >
                +{{ res.photos.length - 4 }}
                <small>{{ isKhmer ? 'រូបភាពទៀត' : 'more' }}</small>
              </span>
            </button>
          </div>
        </div>

        <!-- EDITORIAL COPY & ACTIONS -->
        <div class="acc-info">
          <span class="acc-badge">{{ t(res.styleBadge) }}</span>
          <h3>{{ t(res.name) }}</h3>
          <p class="acc-tagline">{{ t(res.tagline) }}</p>
          <p class="acc-desc">{{ t(res.description) }}</p>

          <ul class="acc-highlights">
            <li v-for="hl in res.highlights" :key="hl.en">{{ t(hl) }}</li>
          </ul>

          <div class="acc-actions">
            <button
              type="button"
              class="btn btn-burgundy"
              @click="selectResidence(res.slug)"
            >
              {{
                isKhmer
                  ? `មើលរូបភាពទាំងអស់ (${res.photos.length})`
                  : `View All ${res.photos.length} Photos`
              }}
            </button>
            <RouterLink
              :to="{ path: lp('/contact/visit'), query: { stay: res.slug } }"
              class="btn btn-outline-burgundy"
            >
              {{ isKhmer ? 'សាកសួរកក់បន្ទប់' : 'Enquire to Reserve' }} →
            </RouterLink>
          </div>
        </div>
      </article>
    </div>

    <!-- MODE B: SINGLE RESIDENCE SPOTLIGHT + FULL PHOTO GALLERY -->
    <div v-else class="acc-spotlight">
      <div class="acc-spotlight-bar">
        <button
          type="button"
          class="acc-back-btn"
          @click="selectedSlug = 'all'"
        >
          ← {{ isKhmer ? 'មើលកន្លែងស្នាក់នៅទាំង ៧ វិញ' : 'Back to All 7 Residences' }}
        </button>
        <span class="acc-spotlight-count">
          {{
            isKhmer
              ? `រូបភាពសរុប ${activeResidence.photos.length} សន្លឹក`
              : `${activeResidence.photos.length} Curated Photographs`
          }}
        </span>
      </div>

      <div class="acc-spotlight-hero">
        <button
          type="button"
          class="acc-spotlight-cover"
          @click="openResidencePhoto(activeResidence.slug, 0)"
        >
          <img
            :src="activeResidence.cover"
            :alt="t(activeResidence.name)"
          />
          <span class="acc-zoom-chip" aria-hidden="true">
            {{ isKhmer ? 'ពង្រីក' : 'View' }}
          </span>
        </button>

        <div class="acc-spotlight-info">
          <span class="acc-badge">{{ t(activeResidence.styleBadge) }}</span>
          <h3>{{ t(activeResidence.name) }}</h3>
          <p class="acc-tagline">{{ t(activeResidence.tagline) }}</p>
          <p class="acc-desc">{{ t(activeResidence.description) }}</p>

          <ul class="acc-highlights">
            <li v-for="hl in activeResidence.highlights" :key="hl.en">{{ t(hl) }}</li>
          </ul>

          <div class="acc-actions">
            <RouterLink
              :to="{ path: lp('/contact/visit'), query: { stay: activeResidence.slug } }"
              class="btn btn-burgundy"
            >
              {{ isKhmer ? 'សាកសួរកក់កន្លែងស្នាក់នៅនេះ' : 'Enquire About This Residence' }} →
            </RouterLink>
            <button
              type="button"
              class="btn btn-outline-burgundy"
              @click="openResidencePhoto(activeResidence.slug, 0)"
            >
              {{ isKhmer ? 'បើកមើលរូបភាពពេញអេក្រង់' : 'Launch Fullscreen Viewer' }}
            </button>
          </div>
        </div>
      </div>

      <!-- FULL GALLERY GRID FOR SELECTED RESIDENCE -->
      <div class="acc-full-grid">
        <button
          v-for="(photo, idx) in activeResidence.photos"
          :key="photo.id"
          type="button"
          class="acc-grid-card"
          :aria-label="t(photo.alt)"
          @click="openResidencePhoto(activeResidence.slug, idx)"
        >
          <div class="acc-grid-media">
            <img :src="photo.src" :alt="t(photo.alt)" loading="lazy" decoding="async" />
            <span class="acc-zoom-chip" aria-hidden="true">
              {{ isKhmer ? 'ពង្រីក' : 'View' }}
            </span>
          </div>
        </button>
      </div>
    </div>

    <!-- BOTTOM RESERVATION CONCIERGE BANNER -->
    <div class="acc-concierge-box">
      <div>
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
      <RouterLink :to="lp('/contact/visit')" class="btn btn-gold acc-concierge-btn">
        {{ isKhmer ? 'ទាក់ទងកក់បន្ទប់ឥឡូវនេះ' : 'Enquire & Reserve' }} →
      </RouterLink>
    </div>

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
  gap: 32px;
}

.acc-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 28px;
  flex-wrap: wrap;
}

.acc-header-copy {
  max-width: 720px;
}

.acc-header-copy h2 {
  font-size: clamp(1.65rem, 3.2vw, 2.5rem);
  color: #481d29;
  margin: 10px 0 12px;
  line-height: 1.24;
}

html[lang='km'] .acc-header-copy h2 {
  font-size: clamp(1.4rem, 2.7vw, 2.1rem);
  line-height: 1.5;
}

.acc-intro {
  font-size: 0.98rem;
  color: #4f4146;
  line-height: 1.85;
}

.acc-header-stats {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.acc-stat-pill {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 12px 18px;
  border-radius: 12px;
  background-color: #faf6ee;
  border: 1px solid #e4d9c5;
}

.acc-stat-pill strong {
  font-family: var(--font-display-en);
  font-size: 1.4rem;
  color: #481d29;
  line-height: 1;
}

.acc-stat-pill span {
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #8c6623;
}

html[lang='km'] .acc-stat-pill span {
  text-transform: none;
  letter-spacing: 0.01em;
  font-size: 0.86rem;
}

/* ALL 7 RESIDENCES COLLECTION */
.acc-collection {
  display: flex;
  flex-direction: column;
  gap: 44px;
}

.acc-suite-block {
  display: grid;
  grid-template-columns: 1.28fr 0.92fr;
  gap: clamp(24px, 3.5vw, 48px);
  align-items: center;
  padding: clamp(20px, 2.6vw, 30px);
  background-color: #ffffff;
  border: 1px solid #e6dcc8;
  border-top: 3px solid #a67c35;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 14px 36px rgba(72, 29, 41, 0.06);
  transition: box-shadow 0.3s ease, border-color 0.3s ease;
}

.acc-suite-block:hover {
  box-shadow: 0 22px 48px rgba(72, 29, 41, 0.11);
  border-color: #cfa962;
}

.acc-suite-block.is-reversed .acc-info {
  order: -1;
}

/* ASYMMETRIC MAGAZINE MOSAIC */
.acc-mosaic {
  display: grid;
  grid-template-columns: 1.72fr 0.85fr;
  grid-template-rows: minmax(0, 1fr);
  gap: 10px;
  height: 390px;
  min-height: 0;
  overflow: hidden;
}

.acc-mosaic.is-compact {
  grid-template-columns: 1.55fr 0.95fr;
  grid-template-rows: minmax(0, 1fr);
  height: 360px;
}

.acc-tile {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  padding: 0;
  border: 0;
  border-radius: 12px;
  overflow: hidden;
  background-color: #f3ede2;
  cursor: pointer;
}

.acc-tile img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.acc-tile:hover img {
  transform: scale(1.05);
}

.acc-tile-stack {
  display: grid;
  grid-template-rows: repeat(3, minmax(0, 1fr));
  gap: 10px;
  height: 100%;
  min-height: 0;
  overflow: hidden;
}

.acc-mosaic.is-compact .acc-tile-stack {
  grid-template-rows: repeat(2, minmax(0, 1fr));
}

.acc-photo-count {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(34, 14, 21, 0.78);
  backdrop-filter: blur(6px);
  color: #f6e2b3;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.acc-zoom-chip {
  position: absolute;
  right: 12px;
  bottom: 12px;
  padding: 6px 13px;
  border-radius: 999px;
  background: rgba(34, 14, 21, 0.8);
  color: #ffffff;
  font-size: 0.76rem;
  font-weight: 700;
  opacity: 0.92;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.acc-tile:hover .acc-zoom-chip,
.acc-grid-card:hover .acc-zoom-chip,
.acc-spotlight-cover:hover .acc-zoom-chip {
  background: #a67c35;
  color: #1f0e14;
  transform: translateY(-1px);
}

.acc-more-scrim {
  position: absolute;
  inset: 0;
  background: rgba(34, 14, 21, 0.64);
  backdrop-filter: blur(2px);
  color: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-family: var(--font-display-en);
  font-size: 1.45rem;
  font-weight: 700;
  line-height: 1.1;
  transition: background-color 0.25s ease;
}

.acc-more-scrim small {
  font-family: inherit;
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #f0d290;
  margin-top: 3px;
}

.acc-tile:hover .acc-more-scrim {
  background: rgba(72, 29, 41, 0.76);
}

/* RESIDENCE INFO */
.acc-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.acc-badge {
  display: inline-flex;
  align-items: center;
  padding: 5px 12px;
  border-radius: 999px;
  background-color: #f6efe0;
  border: 1px solid #e2d1ae;
  color: #8c6623;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

html[lang='km'] .acc-badge {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.84rem;
}

.acc-info h3,
.acc-spotlight-info h3 {
  font-size: clamp(1.45rem, 2.5vw, 2rem);
  color: #481d29;
  line-height: 1.25;
}

html[lang='km'] .acc-info h3,
html[lang='km'] .acc-spotlight-info h3 {
  line-height: 1.48;
}

.acc-tagline {
  font-size: 0.96rem;
  font-weight: 700;
  color: #8c6623;
  line-height: 1.55;
}

.acc-desc {
  font-size: 0.94rem;
  color: #4c3e43;
  line-height: 1.84;
}

.acc-highlights {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 4px 0 8px;
}

.acc-highlights li {
  padding: 6px 12px;
  border-radius: 999px;
  background-color: #faf6ee;
  border: 1px solid #e6dbc7;
  font-size: 0.82rem;
  font-weight: 600;
  color: #481d29;
}

.acc-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 6px;
}

/* SPOTLIGHT SINGLE RESIDENCE VIEW */
.acc-spotlight {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.acc-spotlight-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.acc-back-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid #dccba9;
  background-color: #faf6ee;
  color: #481d29;
  font-size: 0.86rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.acc-back-btn:hover {
  background-color: #f1e6cf;
  border-color: #a67c35;
}

.acc-spotlight-count {
  font-size: 0.86rem;
  font-weight: 700;
  color: #8c6623;
}

.acc-spotlight-hero {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: clamp(24px, 3.5vw, 44px);
  align-items: center;
  padding: clamp(20px, 2.6vw, 30px);
  background-color: #ffffff;
  border: 1px solid #e6dcc8;
  border-top: 3px solid #a67c35;
  border-radius: 20px;
  box-shadow: 0 14px 36px rgba(72, 29, 41, 0.06);
}

.acc-spotlight-cover {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  padding: 0;
  border: 0;
  border-radius: 14px;
  overflow: hidden;
  background-color: #f3ede2;
  cursor: pointer;
}

.acc-spotlight-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.acc-spotlight-cover:hover img {
  transform: scale(1.04);
}

.acc-spotlight-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.acc-full-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.acc-grid-card {
  padding: 0;
  border: 1px solid #e6dcc8;
  border-radius: 14px;
  overflow: hidden;
  background-color: #ffffff;
  cursor: pointer;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.acc-grid-card:hover {
  transform: translateY(-3px);
  border-color: #c8a256;
  box-shadow: 0 14px 30px rgba(72, 29, 41, 0.11);
}

.acc-grid-media {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background-color: #f3ede2;
}

.acc-grid-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.acc-grid-card:hover .acc-grid-media img {
  transform: scale(1.05);
}

/* CONCIERGE BANNER */
.acc-concierge-box {
  margin-top: 12px;
  padding: clamp(26px, 3.6vw, 42px);
  border-radius: 20px;
  background: linear-gradient(135deg, #3a1420 0%, #481d29 65%, #5c2735 100%);
  border: 1px solid rgba(226, 190, 118, 0.35);
  color: #ffffff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 28px;
  flex-wrap: wrap;
}

.acc-concierge-box > div {
  max-width: 680px;
}

.acc-concierge-eyebrow {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #e2be76;
  margin-bottom: 8px;
}

html[lang='km'] .acc-concierge-eyebrow {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.86rem;
}

.acc-concierge-box h3 {
  font-size: clamp(1.38rem, 2.4vw, 1.85rem);
  color: #ffffff;
  margin-bottom: 8px;
}

.acc-concierge-box p {
  font-size: 0.94rem;
  color: rgba(247, 242, 232, 0.88);
  line-height: 1.78;
}

.acc-concierge-btn {
  flex-shrink: 0;
}

/* RESPONSIVE */
@media (max-width: 1024px) {
  .acc-suite-block,
  .acc-spotlight-hero {
    grid-template-columns: 1fr;
  }

  .acc-suite-block.is-reversed .acc-info {
    order: 0;
  }

  .acc-mosaic,
  .acc-mosaic.is-compact {
    height: 340px;
  }
}

@media (max-width: 768px) {
  .acc-full-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .acc-mosaic,
  .acc-mosaic.is-compact {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto;
    height: auto;
  }

  .acc-tile-hero {
    aspect-ratio: 16 / 10;
    height: auto;
  }

  .acc-tile-stack {
    grid-template-rows: minmax(0, 1fr);
    grid-template-columns: repeat(3, minmax(0, 1fr));
    height: 96px;
  }

  .acc-mosaic.is-compact .acc-tile-stack {
    grid-template-rows: minmax(0, 1fr);
    grid-template-columns: repeat(2, minmax(0, 1fr));
    height: 112px;
  }
}

@media (max-width: 480px) {
  .acc-suite-block,
  .acc-spotlight-hero {
    padding: 16px;
    border-radius: 16px;
  }

  .acc-actions {
    width: 100%;
  }

  .acc-actions .btn {
    flex: 1 1 100%;
    justify-content: center;
  }
}
</style>
