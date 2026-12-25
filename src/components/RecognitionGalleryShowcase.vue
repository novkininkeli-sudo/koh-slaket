<script setup>
import { computed, ref, watch } from 'vue'
import { recognitionMouAlbums } from '@/data/cms/recognitionData'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const { isKhmer, t } = useSiteLocale()

const INITIAL_VISIBLE = 12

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
    <!-- 1. THREE OFFICIAL MOU ALBUM TABS -->
    <div class="rg-tabs" role="tablist" :aria-label="isKhmer ? 'កម្មវិធីចុះអនុស្សរណៈ' : 'Official MoU Ceremonies'">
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
        <span class="rg-tab-date">{{ t(album.date) }}</span>
        <span class="rg-tab-title">{{ t(album.tabLabel) }}</span>
        <span class="rg-tab-count">
          {{
            isKhmer
              ? `${album.photos.length} រូបភាព`
              : `${album.photos.length} Photos`
          }}
        </span>
      </button>
    </div>

    <!-- 2. ACTIVE MOU SUMMARY + GALLERY -->
    <section v-if="activeAlbum" class="rg-album-panel" role="tabpanel">
      <header class="rg-album-head">
        <div class="rg-album-copy">
          <span class="rg-source">{{ t(activeAlbum.source) }}</span>
          <h3>{{ t(activeAlbum.title) }}</h3>
          <p>{{ t(activeAlbum.summary) }}</p>
        </div>
        <span class="rg-count-pill">
          {{
            isKhmer
              ? `${activeAlbum.photos.length} រូបភាពផ្លូវការ`
              : `${activeAlbum.photos.length} Official Photos`
          }}
        </span>
      </header>

      <div class="rg-grid">
        <button
          v-for="(photo, idx) in visiblePhotos"
          :key="photo.id"
          type="button"
          class="rg-tile"
          :aria-label="t(photo.alt)"
          @click="openPhoto(idx)"
        >
          <img :src="photo.src" :alt="t(photo.alt)" loading="lazy" decoding="async" />
          <div class="rg-scrim" aria-hidden="true"></div>
          <span class="rg-zoom-chip" aria-hidden="true">
            {{ isKhmer ? 'ពង្រីក' : 'View' }}
          </span>
        </button>
      </div>

      <div v-if="hasMorePhotos" class="rg-expand-row">
        <button type="button" class="rg-expand-btn" @click="toggleExpand">
          <template v-if="!isExpanded">
            {{
              isKhmer
                ? `បង្ហាញរូបភាពទាំងអស់ (${activeAlbum.photos.length})`
                : `Show All ${activeAlbum.photos.length} Photos`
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
  gap: 32px;
}

/* ALBUM TABS */
.rg-tabs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.rg-tab {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 5px;
  padding: 16px 18px;
  border-radius: 14px;
  border: 1px solid #e6dcc8;
  background-color: #faf6ee;
  text-align: left;
  cursor: pointer;
  transition:
    background-color 0.22s ease,
    border-color 0.22s ease,
    transform 0.22s ease,
    box-shadow 0.22s ease;
}

.rg-tab:hover {
  border-color: #c8a256;
  transform: translateY(-2px);
  box-shadow: 0 10px 24px rgba(72, 29, 41, 0.08);
}

.rg-tab.is-active {
  background-color: #481d29;
  border-color: #481d29;
  box-shadow: 0 14px 30px rgba(72, 29, 41, 0.18);
}

.rg-tab-date {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #8c6623;
}

html[lang='km'] .rg-tab-date {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.8rem;
}

.rg-tab.is-active .rg-tab-date {
  color: #e4c17a;
}

.rg-tab-title {
  font-size: 0.94rem;
  font-weight: 700;
  color: #481d29;
  line-height: 1.45;
}

html[lang='km'] .rg-tab-title {
  line-height: 1.68;
}

.rg-tab.is-active .rg-tab-title {
  color: #ffffff;
}

.rg-tab-count {
  margin-top: 2px;
  font-size: 0.78rem;
  font-weight: 600;
  color: #746469;
}

.rg-tab.is-active .rg-tab-count {
  color: rgba(255, 255, 255, 0.8);
}

/* ACTIVE PANEL */
.rg-album-panel {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.rg-album-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
  flex-wrap: wrap;
  padding-bottom: 18px;
  border-bottom: 1px solid #ece3d2;
}

.rg-album-copy {
  max-width: 780px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.rg-source {
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #8c6623;
}

html[lang='km'] .rg-source {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.86rem;
}

.rg-album-copy h3 {
  font-size: clamp(1.28rem, 2.3vw, 1.75rem);
  color: #481d29;
  line-height: 1.32;
}

html[lang='km'] .rg-album-copy h3 {
  line-height: 1.56;
}

.rg-album-copy p {
  font-size: 0.94rem;
  color: #4a3d42;
  line-height: 1.84;
}

html[lang='km'] .rg-album-copy p {
  line-height: 1.96;
}

.rg-count-pill {
  padding: 6px 14px;
  border-radius: 999px;
  background-color: #faf6ee;
  border: 1px solid #e4d8c1;
  font-size: 0.82rem;
  font-weight: 700;
  color: #8c6623;
  white-space: nowrap;
}

/* 4-COLUMN 3:2 PHOTO GRID */
.rg-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

.rg-tile {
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

.rg-tile:hover {
  transform: translateY(-3px);
  border-color: #c8a256;
  box-shadow: 0 12px 26px rgba(72, 29, 41, 0.12);
}

.rg-tile img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  display: block;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.rg-tile:hover img {
  transform: scale(1.05);
}

.rg-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 58%, rgba(36, 13, 21, 0.38) 100%);
  opacity: 0;
  transition: opacity 0.25s ease;
  pointer-events: none;
}

.rg-tile:hover .rg-scrim {
  opacity: 1;
}

.rg-zoom-chip {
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

.rg-tile:hover .rg-zoom-chip {
  background: #a67c35;
  color: #1f0e14;
}

/* EXPAND BUTTON */
.rg-expand-row {
  display: flex;
  justify-content: center;
  padding-top: 6px;
}

.rg-expand-btn {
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

.rg-expand-btn:hover {
  background-color: #481d29;
  color: #faf6ee;
  transform: translateY(-1px);
}

@media (max-width: 1024px) {
  .rg-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 820px) {
  .rg-tabs {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .rg-tab {
    padding: 13px 15px;
  }
}

@media (max-width: 640px) {
  .rg-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
}
</style>
