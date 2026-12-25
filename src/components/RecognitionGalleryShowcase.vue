<script setup>
import { computed, ref, watch } from 'vue'
import { recognitionMouAlbums } from '@/data/cms/recognitionData'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const { isKhmer, t } = useSiteLocale()

/* 5 photos in the editorial hero mosaic + 6 photos (2 rows of 3) = 11 balanced frames */
const INITIAL_VISIBLE = 11

const activeAlbumId = ref(recognitionMouAlbums[0]?.id || '')
const expandedByAlbum = ref({})
const viewerOpen = ref(false)
const viewerIndex = ref(0)

const activeAlbum = computed(
  () =>
    recognitionMouAlbums.find((a) => a.id === activeAlbumId.value) ||
    recognitionMouAlbums[0],
)

const isExpanded = computed(() => Boolean(expandedByAlbum.value[activeAlbum.value?.id]))

const visiblePhotos = computed(() => {
  const list = activeAlbum.value?.photos || []
  return isExpanded.value ? list : list.slice(0, INITIAL_VISIBLE)
})

const hasMorePhotos = computed(
  () => (activeAlbum.value?.photos?.length || 0) > INITIAL_VISIBLE,
)

const remainingCount = computed(() =>
  Math.max(0, (activeAlbum.value?.photos?.length || 0) - INITIAL_VISIBLE),
)

const viewerItems = computed(() =>
  (activeAlbum.value?.photos || []).map((photo) => ({
    id: photo.id,
    src: photo.src,
    alt: t(photo.alt),
    caption: t(photo.caption),
    eyebrow: activeAlbum.value ? t(activeAlbum.value.source) : '',
  })),
)

function selectAlbum(id) {
  activeAlbumId.value = id
}

function toggleExpand() {
  const id = activeAlbum.value?.id
  if (!id) return
  expandedByAlbum.value = {
    ...expandedByAlbum.value,
    [id]: !expandedByAlbum.value[id],
  }
}

function openPhoto(idx) {
  viewerIndex.value = idx
  viewerOpen.value = true
}

watch(activeAlbumId, () => {
  viewerOpen.value = false
  viewerIndex.value = 0
})
</script>

<template>
  <div class="rg-wrap">
    <!-- 1. CLEAN EDITORIAL UNDERLINE ALBUM SWITCHER -->
    <div
      class="rg-tabbar"
      role="tablist"
      :aria-label="isKhmer ? 'កម្មវិធីចុះអនុស្សរណៈ' : 'Official MoU Ceremonies'"
    >
      <button
        v-for="album in recognitionMouAlbums"
        :key="album.id"
        type="button"
        role="tab"
        class="rg-tab"
        :class="{ 'is-active': album.id === activeAlbum?.id }"
        :aria-selected="album.id === activeAlbum?.id"
        @click="selectAlbum(album.id)"
      >
        <span class="rg-tab-meta">
          <span class="rg-tab-date">{{ t(album.date) }}</span>
          <span class="rg-tab-sep" aria-hidden="true">·</span>
          <span class="rg-tab-count">
            {{
              isKhmer
                ? `${album.photos.length} រូបភាព`
                : `${album.photos.length} Photos`
            }}
          </span>
        </span>
        <span class="rg-tab-title">{{ t(album.tabLabel) }}</span>
      </button>
    </div>

    <!-- 2. ACTIVE CEREMONY EDITORIAL SUMMARY + CURATED MOSAIC GALLERY -->
    <Transition name="rg-fade" mode="out-in">
      <section v-if="activeAlbum" :key="activeAlbum.id" class="rg-album-panel" role="tabpanel">
        <header class="rg-album-head">
          <div class="rg-album-copy">
            <span class="rg-source">{{ t(activeAlbum.source) }}</span>
            <h3>{{ t(activeAlbum.title) }}</h3>
            <p>{{ t(activeAlbum.summary) }}</p>
          </div>

          <div class="rg-album-aside">
            <div class="rg-meta-stat">
              <span class="rg-meta-num">{{ activeAlbum.photos.length }}</span>
              <span class="rg-meta-label">
                {{ isKhmer ? 'រូបភាពផ្លូវការ' : 'Official Photos' }}
              </span>
            </div>
            <button type="button" class="rg-view-all-link" @click="openPhoto(0)">
              <span>{{ isKhmer ? 'បើកមើលកម្រងរូបភាព' : 'Open Full Gallery' }}</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </header>

        <!-- Curated 12-col editorial grid: Lead photo (6×2) + 4 side tiles (3×1) + 3-col rows below -->
        <div class="rg-mosaic">
          <button
            v-for="(photo, idx) in visiblePhotos"
            :key="photo.id"
            type="button"
            class="rg-tile"
            :class="{
              'is-lead': idx === 0,
              'is-side': idx >= 1 && idx <= 4,
              'is-row': idx >= 5,
            }"
            :aria-label="t(photo.alt)"
            @click="openPhoto(idx)"
          >
            <img
              :src="photo.src"
              :alt="t(photo.alt)"
              :loading="idx < 5 ? 'eager' : 'lazy'"
              decoding="async"
            />
            <span class="rg-hover-veil" aria-hidden="true"></span>
            <span class="rg-hover-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M15 3h6v6" />
                <path d="M9 21H3v-6" />
                <path d="M21 3l-7 7" />
                <path d="M3 21l7-7" />
              </svg>
            </span>
          </button>
        </div>

        <div v-if="hasMorePhotos" class="rg-expand-row">
          <button type="button" class="rg-expand-btn" @click="toggleExpand">
            <template v-if="!isExpanded">
              {{
                isKhmer
                  ? `បង្ហាញរូបភាពបន្ថែម (+${remainingCount})`
                  : `Show ${remainingCount} More Photos`
              }}
            </template>
            <template v-else>
              {{ isKhmer ? 'បង្ហាញតិចវិញ' : 'Show Fewer Photos' }}
            </template>
          </button>
        </div>
      </section>
    </Transition>

    <BaseVerticalImageViewer
      :open="viewerOpen"
      :items="viewerItems"
      :initial-index="viewerIndex"
      :title="activeAlbum ? t(activeAlbum.title) : ''"
      @close="viewerOpen = false"
      @update:index="viewerIndex = $event"
    />
  </div>
</template>

<style scoped>
.rg-wrap {
  display: flex;
  flex-direction: column;
  gap: 36px;
}

/* 1. SLEEK EDITORIAL UNDERLINE ALBUM SWITCHER */
.rg-tabbar {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(16px, 2.8vw, 36px);
  border-bottom: 1px solid rgba(166, 124, 53, 0.28);
}

.rg-tab {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  padding: 6px 0 18px;
  border: none;
  background: transparent;
  text-align: left;
  cursor: pointer;
  outline: none;
  transition: opacity 0.22s ease;
}

.rg-tab::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2.5px;
  border-radius: 2px;
  background: linear-gradient(90deg, #a67c35 0%, #c69a4a 100%);
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.rg-tab:hover::after {
  transform: scaleX(0.35);
}

.rg-tab.is-active::after {
  transform: scaleX(1);
}

.rg-tab:focus-visible {
  outline: 2px solid rgba(166, 124, 53, 0.55);
  outline-offset: 6px;
  border-radius: 6px;
}

.rg-tab-meta {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #8c6623;
  opacity: 0.75;
  transition: opacity 0.22s ease, color 0.22s ease;
}

html[lang='km'] .rg-tab-meta {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.8rem;
  font-weight: 600;
}

.rg-tab:hover .rg-tab-meta,
.rg-tab.is-active .rg-tab-meta {
  opacity: 1;
  color: #8a6424;
}

.rg-tab-sep {
  opacity: 0.5;
}

.rg-tab-count {
  font-weight: 600;
  color: #746469;
}

.rg-tab.is-active .rg-tab-count {
  color: #8a6424;
}

.rg-tab-title {
  font-family: var(--font-display-en);
  font-size: 1.02rem;
  font-weight: 600;
  color: #6b5c61;
  line-height: 1.38;
  transition: color 0.22s ease;
}

html[lang='km'] .rg-tab-title {
  font-family: var(--font-body-km);
  font-size: 0.94rem;
  font-weight: 600;
  line-height: 1.65;
}

.rg-tab:hover .rg-tab-title {
  color: #481d29;
}

.rg-tab.is-active .rg-tab-title {
  color: #481d29;
  font-weight: 700;
}

/* 2. ACTIVE CEREMONY PANEL */
.rg-album-panel {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.rg-album-head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 24px 36px;
  align-items: end;
}

.rg-album-copy {
  max-width: 740px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.rg-source {
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #8a6424;
}

html[lang='km'] .rg-source {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.85rem;
  font-weight: 600;
}

.rg-album-copy h3 {
  font-family: var(--font-display-en);
  font-size: clamp(1.36rem, 2.3vw, 1.88rem);
  font-weight: 600;
  color: #481d29;
  line-height: 1.28;
}

html[lang='km'] .rg-album-copy h3 {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.14rem, 2.1vw, 1.6rem);
  line-height: 1.64;
  letter-spacing: 0;
}

.rg-album-copy p {
  font-size: 0.95rem;
  color: #4a3d42;
  line-height: 1.82;
}

html[lang='km'] .rg-album-copy p {
  font-size: 0.93rem;
  line-height: 1.92;
  text-align: left;
}

.rg-album-aside {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
  padding-left: 24px;
  border-left: 1px solid rgba(166, 124, 53, 0.32);
}

.rg-meta-stat {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
}

.rg-meta-num {
  font-family: var(--font-display-en);
  font-size: 1.85rem;
  font-weight: 700;
  line-height: 1;
  color: #481d29;
}

.rg-meta-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: #8a6424;
  white-space: nowrap;
}

.rg-view-all-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0;
  border: none;
  background: transparent;
  font-size: 0.84rem;
  font-weight: 700;
  color: #481d29;
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.2s ease, transform 0.2s ease;
}

.rg-view-all-link:hover {
  color: #8a6424;
  transform: translateX(2px);
}

/* 3. CURATED 12-COLUMN EDITORIAL MOSAIC (ZERO PERMANENT BADGES, ZERO BORDERS) */
.rg-mosaic {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 14px;
}

.rg-tile {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: none;
  border-radius: 14px;
  overflow: hidden;
  background: var(--card-surface-solid, #f3e8d2);
  box-shadow: 0 10px 26px rgba(38, 11, 20, 0.08);
  cursor: pointer;
  transition:
    transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}

.rg-tile.is-lead {
  grid-column: span 6;
  grid-row: span 2;
  aspect-ratio: auto;
  min-height: 360px;
}

.rg-tile.is-side {
  grid-column: span 3;
  aspect-ratio: 3 / 2;
}

.rg-tile.is-row {
  grid-column: span 4;
  aspect-ratio: 3 / 2;
}

.rg-tile:hover {
  transform: translateY(-3px);
  box-shadow: 0 18px 38px rgba(38, 11, 20, 0.16);
}

.rg-tile img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 22%;
  display: block;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

.rg-tile:hover img {
  transform: scale(1.045);
}

/* Hover-only subtle sheen & expand icon — keeps images 100% clean at rest */
.rg-hover-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 55%, rgba(42, 14, 24, 0.36) 100%);
  opacity: 0;
  transition: opacity 0.28s ease;
  pointer-events: none;
}

.rg-tile:hover .rg-hover-veil,
.rg-tile:focus-visible .rg-hover-veil {
  opacity: 1;
}

.rg-hover-icon {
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

.rg-tile:hover .rg-hover-icon,
.rg-tile:focus-visible .rg-hover-icon {
  opacity: 1;
  transform: translateY(0) scale(1);
}

/* 4. LUXURY BORDERLESS EXPAND BUTTON */
.rg-expand-row {
  display: flex;
  justify-content: center;
  padding-top: 8px;
}

.rg-expand-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 46px;
  padding: 12px 30px;
  border-radius: 999px;
  border: none;
  background: var(--card-surface);
  color: #481d29;
  font-size: 0.88rem;
  font-weight: 700;
  box-shadow: var(--shadow-soft);
  cursor: pointer;
  transition:
    background-color 0.24s ease,
    color 0.24s ease,
    transform 0.24s ease,
    box-shadow 0.24s ease;
}

.rg-expand-btn:hover {
  background: #481d29;
  color: #e8ca89;
  transform: translateY(-2px);
  box-shadow: 0 14px 28px rgba(72, 29, 41, 0.22);
}

/* Smooth panel swap transition */
.rg-fade-enter-active {
  transition: opacity 0.3s ease, transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.rg-fade-leave-active {
  transition: opacity 0.16s ease;
}

.rg-fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.rg-fade-leave-to {
  opacity: 0;
}

/* Responsive */
@media (max-width: 1024px) {
  .rg-mosaic {
    gap: 12px;
  }

  .rg-tile.is-lead {
    grid-column: span 12;
    grid-row: span 1;
    aspect-ratio: 16 / 10;
    min-height: 0;
  }

  .rg-tile.is-side {
    grid-column: span 6;
  }

  .rg-tile.is-row {
    grid-column: span 4;
  }
}

@media (max-width: 820px) {
  .rg-tabbar {
    display: flex;
    overflow-x: auto;
    gap: 24px;
    scrollbar-width: none;
    -ms-overflow-style: none;
    -webkit-overflow-scrolling: touch;
  }

  .rg-tabbar::-webkit-scrollbar {
    display: none;
  }

  .rg-tab {
    flex: 0 0 auto;
    min-width: 158px;
    max-width: 235px;
    padding: 4px 0 12px;
  }

  .rg-album-head {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .rg-album-aside {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding-left: 0;
    padding-top: 14px;
    border-left: none;
    border-top: 1px solid rgba(166, 124, 53, 0.26);
  }
}

@media (max-width: 640px) {
  .rg-mosaic {
    gap: 10px;
  }

  .rg-tile {
    border-radius: 11px;
  }

  .rg-tile.is-side,
  .rg-tile.is-row {
    grid-column: span 6;
  }
}

@media (prefers-reduced-motion: reduce) {
  .rg-fade-enter-active,
  .rg-fade-leave-active,
  .rg-tile,
  .rg-tile img {
    transition: none;
  }
}
</style>
