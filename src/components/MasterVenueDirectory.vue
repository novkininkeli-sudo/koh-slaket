<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { masterVenueDirectory, masterVenueZones } from '@/data/cms/diningAndVenues'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const { isKhmer, t, lp } = useSiteLocale()

const activeZone = ref('all')
const searchQuery = ref('')
const dropdownOpen = ref(false)
const dropdownRef = ref(null)
const showAllZones = ref(false)

const viewerOpen = ref(false)
const viewerIndex = ref(0)
const viewerTitle = ref('')
const viewerItems = ref([])

function photoSrc(photo) {
  if (!photo) return ''
  if (photo.srcByLang) {
    return (isKhmer.value ? photo.srcByLang.km : photo.srcByLang.en) || photo.src
  }
  return photo.src
}

function openVenueGallery(item, startIdx = 0) {
  if (!item.photos?.length) return
  viewerTitle.value = t(item.name)
  viewerItems.value = item.photos.map((photo, idx) => ({
    id: `${item.id}-photo-${idx}`,
    src: photoSrc(photo),
    alt: t(photo.caption) || t(item.name),
    caption: t(photo.caption),
    eyebrow: `${t(item.name)} · ${t(item.identity)}`,
  }))
  viewerIndex.value = startIdx
  viewerOpen.value = true
}

const filters = computed(() => [
  {
    key: 'all',
    label: isKhmer.value ? `គ្រប់តំបន់ទាំង ${masterVenueZones.length}` : `All ${masterVenueZones.length} Zones`,
    count: masterVenueDirectory.length,
  },
  ...masterVenueZones.map((z) => ({
    key: z.key,
    label: t(z.label),
    count: masterVenueDirectory.filter((v) => v.zone === z.key).length,
  })),
])

const activeFilterObj = computed(
  () => filters.value.find((f) => f.key === activeZone.value) || filters.value[0],
)

const filteredVenues = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return masterVenueDirectory.filter((item) => {
    if (activeZone.value !== 'all' && item.zone !== activeZone.value) return false
    if (!q) return true
    const haystack = [
      item.name?.en,
      item.name?.km,
      item.subtitle?.en,
      item.subtitle?.km,
      item.identity?.en,
      item.identity?.km,
      item.note?.en,
      item.note?.km,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
    return haystack.includes(q)
  })
})

const groupedSections = computed(() => {
  const zonesToShow =
    activeZone.value === 'all'
      ? masterVenueZones
      : masterVenueZones.filter((z) => z.key === activeZone.value)

  return zonesToShow
    .map((zone) => {
      const items = filteredVenues.value.filter((v) => v.zone === zone.key)
      return {
        ...zone,
        items,
        photoItems: items.filter((v) => v.photos?.length),
        directoryItems: items.filter((v) => !v.photos?.length),
      }
    })
    .filter((section) => section.items.length > 0)
})

const isProgressiveDefault = computed(
  () => activeZone.value === 'all' && !searchQuery.value.trim(),
)

const visibleSections = computed(() => {
  if (!isProgressiveDefault.value || showAllZones.value) {
    return groupedSections.value
  }
  return groupedSections.value.slice(0, 1)
})

const hiddenVenueCount = computed(() => {
  if (!isProgressiveDefault.value || groupedSections.value.length <= 1) return 0
  return groupedSections.value
    .slice(1)
    .reduce((sum, sec) => sum + sec.items.length, 0)
})

function selectZone(key) {
  activeZone.value = key
  dropdownOpen.value = false
  showAllZones.value = false
}

function cardSpanClass(idx, total) {
  if (total === 1) return 'is-span-6'
  if (total % 3 === 2 && idx >= total - 2) return 'is-span-3'
  if (total % 3 === 1 && idx >= total - 4) return 'is-span-3'
  return 'is-span-2'
}

function clearFilters() {
  activeZone.value = 'all'
  searchQuery.value = ''
  showAllZones.value = false
  dropdownOpen.value = false
}

function handlePointerDown(event) {
  if (!dropdownOpen.value) return
  if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
    dropdownOpen.value = false
  }
}

function handleKeydown(event) {
  if (event.key === 'Escape' && dropdownOpen.value) {
    dropdownOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('pointerdown', handlePointerDown)
  document.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', handlePointerDown)
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <section
    class="mvd-wrap"
    :aria-label="isKhmer ? 'បញ្ជីទីតាំងទូទាំងកោះស្លាកែត' : 'Master Venue Directory — Koh Slaket'"
  >
    <!-- 1. OPEN EDITORIAL HEADER + ANTIQUE GOLD STAT -->
    <header class="mvd-head">
      <div class="mvd-head-copy">
        <span class="eyebrow">
          {{
            isKhmer
              ? 'កោះស្លាកែត · អត្តសញ្ញាណទីតាំងទាំង ៧ តំបន់'
              : 'Koh Slaket · Seven Destination Zones'
          }}
        </span>
        <h2>
          {{ isKhmer ? 'បញ្ជីទីតាំង (Master Venue Directory)' : 'Master Venue Directory' }}
        </h2>
        <p>
          {{
            isKhmer
              ? 'ស្វែងយល់ពីឈ្មោះ និងអត្តសញ្ញាណពិសេសនៃទីតាំងទាំង ៣៩ នៅទូទាំងកោះស្លាកែត — រាប់ចាប់ពីភោជនីយដ្ឋាន សុខុមាលភាព បេតិកភណ្ឌ ទីសក្ការៈ ពិធីមង្គលការ MICE រហូតដល់ស្ទូឌីយោថតសំឡេង។'
              : 'Explore every dining pavilion, wellness sanctuary, Khmer bungalow, heritage landmark, wedding suite, event hall and studio across Koh Slaket — each with a clear, memorable identity.'
          }}
        </p>
      </div>

      <div class="mvd-stat" aria-hidden="true">
        <strong>{{ masterVenueDirectory.length }}</strong>
        <span>
          {{
            isKhmer
              ? `ទីតាំង · ${masterVenueZones.length} តំបន់`
              : `Venues · ${masterVenueZones.length} Zones`
          }}
        </span>
      </div>
    </header>

    <!-- 2. SINGLE-ROW LUXURY TOOLBAR: ZONE DROPDOWN + CHAMPAGNE SEARCH -->
    <div class="mvd-toolbar">
      <div ref="dropdownRef" class="mvd-dropdown">
        <button
          type="button"
          class="mvd-dd-trigger"
          :class="{ 'is-open': dropdownOpen }"
          :aria-expanded="dropdownOpen"
          aria-haspopup="listbox"
          @click="dropdownOpen = !dropdownOpen"
        >
          <span class="mvd-dd-kicker">{{ isKhmer ? 'តំបន់' : 'Zone' }}</span>
          <span class="mvd-dd-value">
            {{ activeFilterObj.label }} ({{ activeFilterObj.count }})
          </span>
          <svg
            class="mvd-dd-chev"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>

        <Transition name="mvd-dd-fade">
          <ul v-if="dropdownOpen" class="mvd-dd-menu" role="listbox">
            <li v-for="f in filters" :key="f.key">
              <button
                type="button"
                class="mvd-dd-opt"
                :class="{ 'is-active': activeZone === f.key }"
                role="option"
                :aria-selected="activeZone === f.key"
                @click="selectZone(f.key)"
              >
                <span class="mvd-dd-opt-title">{{ f.label }}</span>
                <span class="mvd-dd-opt-meta">{{ f.count }}</span>
              </button>
            </li>
          </ul>
        </Transition>
      </div>

      <div class="mvd-search-wrap">
        <svg class="mvd-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" stroke-linecap="round" />
        </svg>
        <input
          v-model="searchQuery"
          type="search"
          class="mvd-search-input"
          :placeholder="isKhmer ? 'ស្វែងរកទីតាំងទាំង ៣៩...' : 'Search all 39 venues...'"
          :aria-label="isKhmer ? 'ស្វែងរកទីតាំង' : 'Search venues'"
        />
        <button
          v-if="searchQuery"
          type="button"
          class="mvd-search-clear"
          :aria-label="isKhmer ? 'សម្អាត' : 'Clear search'"
          @click="searchQuery = ''"
        >
          ✕
        </button>
      </div>
    </div>

    <!-- 3. SEPARATED VISUAL GALLERY & ARCHITECTURAL DIRECTORY PER ZONE -->
    <div v-if="visibleSections.length" class="mvd-zones">
      <div
        v-for="zone in visibleSections"
        :key="zone.key"
        class="mvd-zone-block"
      >
        <div class="mvd-zone-head">
          <div class="mvd-zone-title-row">
            <span class="mvd-zone-accent" aria-hidden="true" />
            <h3>{{ t(zone.label) }}</h3>
            <span class="mvd-zone-count">
              {{ zone.items.length }} {{ isKhmer ? 'ទីតាំង' : zone.items.length === 1 ? 'Venue' : 'Venues' }}
            </span>
          </div>
          <p class="mvd-zone-desc">{{ t(zone.desc) }}</p>
        </div>

        <!-- Tier A: Visual Photo Showcase Cards (Uniform Aspect Ratio) -->
        <div
          v-if="zone.photoItems.length"
          class="mvd-photo-grid"
        >
          <article
            v-for="(item, pIdx) in zone.photoItems"
            :key="item.id"
            class="mvd-photo-card"
            :class="[
              cardSpanClass(pIdx, zone.photoItems.length),
              { 'is-single-row': zone.photoItems.length === 1 },
            ]"
          >
            <button
              type="button"
              class="mvd-media-btn"
              :class="{ 'is-posters-two': item.photoLayout === 'posters-2' }"
              :aria-label="`${t(item.name)} — ${isKhmer ? 'មើលរូបភាព' : 'View Gallery'}`"
              @click="openVenueGallery(item, 0)"
            >
              <template v-if="item.photoLayout === 'posters-2'">
                <img
                  v-for="(p, pIdx) in item.photos.slice(0, 2)"
                  :key="`${item.id}-poster-${pIdx}`"
                  :src="photoSrc(p)"
                  :alt="t(p.caption) || t(item.name)"
                  class="mvd-poster-img"
                  loading="lazy"
                  decoding="async"
                />
              </template>
              <img
                v-else
                :src="photoSrc(item.photos[0])"
                :alt="t(item.photos[0]?.caption) || t(item.name)"
                :style="{ objectPosition: item.photos[0]?.pos || 'center center' }"
                class="mvd-cover-img"
                loading="lazy"
                decoding="async"
              />

              <span class="mvd-photo-chip">
                {{
                  isKhmer
                    ? `${item.photos.length} រូប`
                    : item.photos.length === 1
                      ? '1 Photo'
                      : `${item.photos.length} Photos`
                }}
              </span>

              <span class="mvd-hover-veil" aria-hidden="true" />
              <span class="mvd-hover-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M15 3h6v6" />
                  <path d="M9 21H3v-6" />
                  <path d="M21 3l-7 7" />
                  <path d="M3 21l7-7" />
                </svg>
              </span>
            </button>

            <div class="mvd-photo-body">
              <span class="mvd-kicker">{{ t(item.identity) }}</span>
              <h4>{{ t(item.name) }}</h4>
              <span class="mvd-sub">{{ t(item.subtitle) }}</span>
              <p>{{ t(item.note) }}</p>

              <div class="mvd-photo-foot">
                <button
                  type="button"
                  class="mvd-link-btn"
                  @click="openVenueGallery(item, 0)"
                >
                  {{
                    isKhmer
                      ? `មើលរូបភាព (${item.photos.length})`
                      : `View Gallery (${item.photos.length})`
                  }} →
                </button>
                <RouterLink
                  v-if="item.to && !item.to.startsWith('#')"
                  :to="lp(item.to)"
                  class="mvd-link-subtle"
                >
                  {{ isKhmer ? 'លម្អិត' : 'Explore' }} →
                </RouterLink>
              </div>
            </div>
          </article>
        </div>

        <!-- Tier B: Uniform Architectural Index Cards -->
        <div
          v-if="zone.directoryItems.length"
          class="mvd-dir-grid"
        >
          <template v-for="(item, dIdx) in zone.directoryItems" :key="item.id">
            <a
              v-if="item.to && item.to.startsWith('#')"
              :href="item.to"
              class="mvd-dir-card is-interactive"
              :class="cardSpanClass(dIdx, zone.directoryItems.length)"
            >
              <div class="mvd-dir-top">
                <span class="mvd-kicker">{{ t(item.identity) }}</span>
                <span class="mvd-dir-arrow" aria-hidden="true">↓</span>
              </div>
              <h4>{{ t(item.name) }}</h4>
              <span class="mvd-sub">{{ t(item.subtitle) }}</span>
              <p>{{ t(item.note) }}</p>
            </a>

            <RouterLink
              v-else-if="item.to"
              :to="lp(item.to)"
              class="mvd-dir-card is-interactive"
              :class="cardSpanClass(dIdx, zone.directoryItems.length)"
            >
              <div class="mvd-dir-top">
                <span class="mvd-kicker">{{ t(item.identity) }}</span>
                <span class="mvd-dir-arrow" aria-hidden="true">→</span>
              </div>
              <h4>{{ t(item.name) }}</h4>
              <span class="mvd-sub">{{ t(item.subtitle) }}</span>
              <p>{{ t(item.note) }}</p>
            </RouterLink>

            <article
              v-else
              class="mvd-dir-card"
              :class="cardSpanClass(dIdx, zone.directoryItems.length)"
            >
              <div class="mvd-dir-top">
                <span class="mvd-kicker">{{ t(item.identity) }}</span>
              </div>
              <h4>{{ t(item.name) }}</h4>
              <span class="mvd-sub">{{ t(item.subtitle) }}</span>
              <p>{{ t(item.note) }}</p>
            </article>
          </template>
        </div>
      </div>

      <!-- PROGRESSIVE DISCLOSURE TOGGLE ON DEFAULT ALL-ZONES VIEW -->
      <div v-if="hiddenVenueCount > 0" class="mvd-expand-row">
        <button
          type="button"
          class="mvd-expand-btn"
          @click="showAllZones = !showAllZones"
        >
          <template v-if="!showAllZones">
            {{
              isKhmer
                ? `មើលគ្រប់តំបន់ទាំង ${masterVenueZones.length} (+${hiddenVenueCount} ទីតាំងទៀត)`
                : `Explore All ${masterVenueZones.length} Zones (+${hiddenVenueCount} More Venues)`
            }}
          </template>
          <template v-else>
            {{ isKhmer ? 'បង្ហាញតែតំបន់ដំបូងវិញ' : 'Show Fewer Zones' }}
          </template>
        </button>
      </div>
    </div>

    <div v-else class="mvd-empty">
      <p>
        {{
          isKhmer
            ? 'មិនមានទីតាំងដែលត្រូវនឹងពាក្យស្វែងរកនេះទេ។'
            : 'No venues match your current search.'
        }}
      </p>
      <button type="button" class="mvd-reset-btn" @click="clearFilters">
        {{ isKhmer ? 'បង្ហាញទីតាំងទាំង ៣៩ វិញ' : 'Show All 39 Venues' }}
      </button>
    </div>

    <BaseVerticalImageViewer
      :open="viewerOpen"
      :items="viewerItems"
      :initial-index="viewerIndex"
      :title="viewerTitle"
      @close="viewerOpen = false"
    />
  </section>
</template>

<style scoped>
.mvd-wrap {
  padding-top: 12px;
}

/* 1. OPEN EDITORIAL HEADER */
.mvd-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 24px;
  flex-wrap: wrap;
  margin-bottom: 26px;
}

.mvd-head-copy {
  max-width: 720px;
}

.mvd-head-copy h2 {
  font-size: clamp(1.5rem, 2.7vw, 2.2rem);
  color: #481d29;
  line-height: 1.24;
  margin: 8px 0 10px;
}

html[lang='km'] .mvd-head-copy h2 {
  line-height: 1.54;
}

.mvd-head-copy p {
  margin: 0;
  font-size: 0.94rem;
  color: #52464c;
  line-height: 1.78;
}

.mvd-stat {
  border-left: 1.5px solid rgba(166, 124, 53, 0.45);
  padding-left: 22px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex-shrink: 0;
}

.mvd-stat strong {
  font-family: var(--font-display-en);
  font-size: 2rem;
  font-weight: 700;
  color: #481d29;
  line-height: 1.05;
}

.mvd-stat span {
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #8a6424;
}

html[lang='km'] .mvd-stat span {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.84rem;
}

/* 2. SINGLE-ROW LUXURY TOOLBAR */
.mvd-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 18px;
  margin-bottom: 34px;
  border-bottom: 1px solid rgba(166, 124, 53, 0.32);
}

.mvd-dropdown {
  position: relative;
  flex-shrink: 0;
}

.mvd-dd-trigger {
  min-height: 44px;
  padding: 8px 16px;
  border-radius: 12px;
  background: #481d29;
  color: #f3ddb0;
  border: 1px solid rgba(226, 190, 118, 0.46);
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 0.86rem;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.mvd-dd-trigger:hover,
.mvd-dd-trigger.is-open {
  background: #5b2434;
  border-color: #e2be76;
  box-shadow: 0 8px 22px rgba(72, 29, 41, 0.22);
}

.mvd-dd-kicker {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(232, 202, 137, 0.72);
  padding-right: 10px;
  border-right: 1px solid rgba(226, 190, 118, 0.28);
}

html[lang='km'] .mvd-dd-kicker {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.76rem;
}

.mvd-dd-value {
  font-weight: 700;
  color: #fbf0d8;
  white-space: nowrap;
}

.mvd-dd-chev {
  color: #e2be76;
  flex-shrink: 0;
  transition: transform 0.22s ease;
}

.mvd-dd-trigger.is-open .mvd-dd-chev {
  transform: rotate(180deg);
}

.mvd-dd-menu {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  min-width: 280px;
  max-height: min(380px, 58vh);
  overflow-y: auto;
  list-style: none;
  margin: 0;
  padding: 8px;
  border-radius: 14px;
  background: linear-gradient(170deg, #481d29 0%, #37131e 100%);
  border: 1px solid rgba(226, 190, 118, 0.38);
  box-shadow: 0 22px 52px rgba(18, 6, 10, 0.4);
  z-index: 40;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.mvd-dd-opt {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 10px 12px;
  border: none;
  border-radius: 9px;
  background: transparent;
  color: #f3ddb0;
  font-size: 0.85rem;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.16s ease, color 0.16s ease;
}

.mvd-dd-opt:hover {
  background: rgba(226, 190, 118, 0.12);
  color: #fff6e0;
}

.mvd-dd-opt.is-active {
  background: rgba(226, 190, 118, 0.22);
  color: #fff8e8;
  font-weight: 700;
}

.mvd-dd-opt-meta {
  font-size: 0.74rem;
  font-weight: 700;
  color: #e2be76;
  flex-shrink: 0;
}

.mvd-dd-fade-enter-active,
.mvd-dd-fade-leave-active {
  transition: opacity 0.18s ease, transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}

.mvd-dd-fade-enter-from,
.mvd-dd-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

/* CHAMPAGNE SEARCH INPUT */
.mvd-search-wrap {
  position: relative;
  width: min(100%, 310px);
  flex-shrink: 0;
}

.mvd-search-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  width: 16px;
  height: 16px;
  color: #8a6424;
  pointer-events: none;
}

.mvd-search-input {
  width: 100%;
  min-height: 44px;
  padding: 9px 36px 9px 40px;
  border-radius: 12px;
  border: 1px solid rgba(166, 124, 53, 0.38);
  background: rgba(246, 237, 218, 0.88);
  color: #2c1e23;
  font-size: 0.88rem;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
}

.mvd-search-input::placeholder {
  color: #7e6d68;
}

.mvd-search-input:focus {
  outline: none;
  border-color: #a67c35;
  background: rgba(251, 246, 234, 0.96);
  box-shadow: 0 0 0 3px rgba(166, 124, 53, 0.16);
}

.mvd-search-clear {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: none;
  background: rgba(72, 29, 41, 0.1);
  color: #481d29;
  font-size: 0.72rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

/* 3. ZONE SECTIONS */
.mvd-zones {
  display: flex;
  flex-direction: column;
  gap: 44px;
}

.mvd-zone-block {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.mvd-zone-block + .mvd-zone-block {
  padding-top: 36px;
  border-top: 1px solid rgba(166, 124, 53, 0.26);
}

.mvd-zone-head {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.mvd-zone-title-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.mvd-zone-accent {
  width: 24px;
  height: 2.5px;
  border-radius: 999px;
  background: linear-gradient(90deg, #a67c35 0%, #d4ae5e 100%);
  flex-shrink: 0;
}

.mvd-zone-title-row h3 {
  font-size: clamp(1.22rem, 2.1vw, 1.56rem);
  color: #481d29;
  margin: 0;
  line-height: 1.28;
}

html[lang='km'] .mvd-zone-title-row h3 {
  font-size: clamp(1.06rem, 1.8vw, 1.3rem);
  line-height: 1.56;
}

.mvd-zone-count {
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #8a6424;
  margin-left: 4px;
}

html[lang='km'] .mvd-zone-count {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.82rem;
}

.mvd-zone-desc {
  margin: 0;
  font-size: 0.9rem;
  color: #5a4c51;
  line-height: 1.72;
  max-width: 760px;
}

/* SHARED TYPOGRAPHY */
.mvd-kicker {
  display: block;
  font-size: 0.71rem;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: #8a6424;
  line-height: 1.4;
}

html[lang='km'] .mvd-kicker {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.78rem;
}

.mvd-sub {
  display: block;
  font-size: 0.8rem;
  font-weight: 600;
  color: #7f5a1b;
  margin-bottom: 8px;
  line-height: 1.48;
}

/* TIER A: PHOTO SHOWCASE CARDS (BORDERLESS CHAMPAGNE-GOLD) */
.mvd-photo-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 20px;
  align-items: stretch;
}

.mvd-photo-card.is-span-2,
.mvd-dir-card.is-span-2 {
  grid-column: span 2;
}

.mvd-photo-card.is-span-3,
.mvd-dir-card.is-span-3 {
  grid-column: span 3;
}

.mvd-photo-card.is-span-6,
.mvd-dir-card.is-span-6 {
  grid-column: span 6;
}

.mvd-photo-card.is-span-3 .mvd-media-btn {
  aspect-ratio: 16 / 9;
}

.mvd-photo-card {
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  overflow: hidden;
  background: var(--card-surface);
  border: none;
  box-shadow: var(--shadow-soft);
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.28s ease;
}

.mvd-photo-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-card);
}

.mvd-photo-card.is-single-row {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
}

.mvd-media-btn {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  padding: 0;
  border: none;
  background: #2c121a;
  overflow: hidden;
  cursor: pointer;
}

.mvd-photo-card.is-single-row .mvd-media-btn {
  aspect-ratio: auto;
  min-height: 240px;
  height: 100%;
}

.mvd-media-btn.is-posters-two {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  padding: 10px 18px;
  align-items: center;
  justify-items: center;
  background: linear-gradient(145deg, #3c1722 0%, #270e16 100%);
}

.mvd-cover-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.mvd-poster-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  border-radius: 6px;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.mvd-media-btn:hover .mvd-cover-img,
.mvd-media-btn:hover .mvd-poster-img {
  transform: scale(1.045);
}

.mvd-photo-chip {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(44, 15, 24, 0.8);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  border: 1px solid rgba(232, 202, 137, 0.46);
  color: #f6e2b4;
  font-size: 0.7rem;
  font-weight: 700;
  z-index: 2;
}

.mvd-hover-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 58%, rgba(42, 14, 24, 0.36) 100%);
  opacity: 0;
  transition: opacity 0.25s ease;
  pointer-events: none;
}

.mvd-hover-icon {
  position: absolute;
  right: 12px;
  bottom: 12px;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: rgba(72, 29, 41, 0.88);
  color: #e8ca89;
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  opacity: 0;
  transform: translateY(6px) scale(0.92);
  transition: opacity 0.24s ease, transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
  z-index: 2;
}

.mvd-media-btn:hover .mvd-hover-veil,
.mvd-media-btn:hover .mvd-hover-icon {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.mvd-photo-body {
  padding: 18px 20px 18px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.mvd-photo-body h4,
.mvd-dir-card h4 {
  font-family: var(--font-display-en);
  font-size: 1.08rem;
  font-weight: 700;
  color: #481d29;
  margin: 5px 0 3px;
  line-height: 1.32;
}

html[lang='km'] .mvd-photo-body h4,
html[lang='km'] .mvd-dir-card h4 {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: 0.96rem;
  line-height: 1.62;
}

.mvd-photo-body p,
.mvd-dir-card p {
  margin: 0;
  font-size: 0.86rem;
  color: #52464c;
  line-height: 1.68;
}

html[lang='km'] .mvd-photo-body p,
html[lang='km'] .mvd-dir-card p {
  text-align: left;
  line-height: 1.84;
}

.mvd-photo-foot {
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid rgba(166, 124, 53, 0.22);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.mvd-photo-body p {
  margin-bottom: auto;
}

.mvd-link-btn {
  padding: 0;
  border: none;
  background: transparent;
  font-size: 0.82rem;
  font-weight: 700;
  color: #481d29;
  cursor: pointer;
  transition: color 0.2s ease, transform 0.2s ease;
}

.mvd-link-btn:hover {
  color: #8a6424;
  transform: translateX(2px);
}

.mvd-link-subtle {
  font-size: 0.8rem;
  font-weight: 700;
  color: #8a6424;
  text-decoration: none;
  transition: color 0.2s ease;
}

.mvd-link-subtle:hover {
  color: #481d29;
}

/* TIER B: UNIFORM ARCHITECTURAL DIRECTORY CARDS (BORDERLESS CHAMPAGNE-GOLD) */
.mvd-dir-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 16px;
  align-items: stretch;
}

.mvd-dir-card {
  display: flex;
  flex-direction: column;
  padding: 18px 20px 20px;
  border-radius: 14px;
  background: var(--card-surface);
  border: none;
  box-shadow: var(--shadow-soft);
  text-decoration: none;
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.24s ease;
}

.mvd-dir-card.is-interactive:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-card);
}

.mvd-dir-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.mvd-dir-arrow {
  font-size: 0.94rem;
  font-weight: 700;
  color: #a67c35;
  flex-shrink: 0;
  transition: transform 0.2s ease, color 0.2s ease;
}

.mvd-dir-card.is-interactive:hover .mvd-dir-arrow {
  color: #481d29;
  transform: translateX(3px);
}

/* EXPAND ROW */
.mvd-expand-row {
  display: flex;
  justify-content: center;
  margin-top: 32px;
}

.mvd-expand-btn {
  min-height: 46px;
  padding: 11px 28px;
  border-radius: 999px;
  border: none;
  background: #481d29;
  color: #f3dc9f;
  font-size: 0.88rem;
  font-weight: 700;
  box-shadow: 0 10px 26px rgba(72, 29, 41, 0.18);
  cursor: pointer;
  transition: background-color 0.22s ease, transform 0.22s ease, box-shadow 0.22s ease;
}

.mvd-expand-btn:hover {
  background: #5e2737;
  transform: translateY(-2px);
  box-shadow: 0 14px 30px rgba(72, 29, 41, 0.26);
}

.mvd-empty {
  text-align: center;
  padding: 36px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.mvd-empty p {
  margin: 0;
  color: #52464c;
  font-size: 0.94rem;
}

.mvd-reset-btn {
  min-height: 42px;
  padding: 9px 22px;
  border-radius: 999px;
  border: none;
  background: #481d29;
  color: #f3dc9f;
  font-size: 0.84rem;
  font-weight: 700;
  cursor: pointer;
}

@media (max-width: 1024px) {
  .mvd-photo-grid,
  .mvd-dir-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .mvd-photo-card.is-span-2,
  .mvd-photo-card.is-span-3,
  .mvd-dir-card.is-span-2,
  .mvd-dir-card.is-span-3 {
    grid-column: auto;
  }

  .mvd-photo-card.is-span-6,
  .mvd-dir-card.is-span-6,
  .mvd-photo-grid > .mvd-photo-card:last-child:nth-child(odd),
  .mvd-dir-grid > .mvd-dir-card:last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }

  .mvd-photo-card.is-span-3 .mvd-media-btn {
    aspect-ratio: 16 / 10;
  }

  .mvd-photo-grid > .mvd-photo-card:last-child:nth-child(odd):not(.is-single-row) .mvd-media-btn {
    aspect-ratio: 21 / 9;
  }
}

@media (max-width: 768px) {
  .mvd-stat {
    border-left: none;
    padding-left: 0;
    flex-direction: row;
    align-items: baseline;
    gap: 10px;
  }

  .mvd-toolbar {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
    margin-bottom: 26px;
  }

  .mvd-dropdown,
  .mvd-dd-trigger,
  .mvd-search-wrap {
    width: 100%;
  }

  .mvd-dd-trigger {
    justify-content: space-between;
  }

  .mvd-dd-value {
    flex: 1;
    text-align: left;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .mvd-dd-menu {
    left: 0;
    right: 0;
    min-width: 0;
    width: 100%;
    max-height: 54dvh;
  }

  .mvd-search-input {
    font-size: 1rem;
  }

  .mvd-photo-card.is-single-row {
    grid-template-columns: 1fr;
  }

  .mvd-photo-card.is-single-row .mvd-media-btn {
    aspect-ratio: 16 / 10;
    min-height: 0;
    height: auto;
  }
}

@media (max-width: 640px) {
  .mvd-zones {
    gap: 32px;
  }

  .mvd-zone-block + .mvd-zone-block {
    padding-top: 26px;
  }

  .mvd-photo-grid,
  .mvd-dir-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .mvd-photo-card,
  .mvd-dir-card {
    grid-column: auto !important;
  }

  .mvd-photo-card .mvd-media-btn,
  .mvd-photo-grid > .mvd-photo-card:last-child:nth-child(odd):not(.is-single-row) .mvd-media-btn {
    aspect-ratio: 16 / 10;
  }

  .mvd-expand-btn {
    width: 100%;
  }
}
</style>
