<script setup>
import { ref, computed, watch } from 'vue'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'
import BaseCategoryFilter from '@/components/BaseCategoryFilter.vue'

const props = defineProps({
  eyebrow: {
    type: [String, Object],
    default: null,
  },
  title: {
    type: [String, Object],
    default: null,
  },
  subtitle: {
    type: [String, Object],
    default: null,
  },
  categories: {
    type: Array,
    required: true,
  },
  initialVisible: {
    type: Number,
    default: 12,
  },
})

const { isKhmer, t } = useSiteLocale()

const activeCatId = ref(props.categories[0]?.id || '')
const showAll = ref(false)
const lightboxOpen = ref(false)
const lightboxIndex = ref(0)

watch(
  () => props.categories,
  (next) => {
    if (next?.length && !next.some((c) => c.id === activeCatId.value)) {
      activeCatId.value = next[0].id
      showAll.value = false
    }
  },
)

const activeCategory = computed(
  () => props.categories.find((c) => c.id === activeCatId.value) || props.categories[0] || null,
)

const items = computed(() => activeCategory.value?.items || [])

const visibleItems = computed(() => {
  if (showAll.value || items.value.length <= props.initialVisible) {
    return items.value
  }
  return items.value.slice(0, props.initialVisible)
})

function resolveItemSrc(item) {
  if (item?.srcByLang) {
    return (isKhmer.value ? item.srcByLang.km : item.srcByLang.en) || item.src
  }
  return item?.src || ''
}

const viewerItems = computed(() =>
  items.value.map((item) => ({
    id: item.id,
    src: resolveItemSrc(item),
    alt: t(item.label),
    caption: t(item.label),
    eyebrow: activeCategory.value ? t(activeCategory.value.label) : '',
  })),
)

const filterOptions = computed(() =>
  props.categories.map((cat) => ({
    id: cat.id,
    label: t(cat.label),
    count: cat.items.length,
  })),
)

function selectCategory(id) {
  if (activeCatId.value === id) return
  activeCatId.value = id
  showAll.value = false
}

function openLightbox(idx) {
  lightboxIndex.value = idx
  lightboxOpen.value = true
}

function closeLightbox() {
  lightboxOpen.value = false
}
</script>

<template>
  <div v-if="categories.length" class="mcg-wrap">
    <div v-if="eyebrow || title || subtitle" class="mcg-head">
      <span v-if="eyebrow" class="eyebrow">{{ t(eyebrow) }}</span>
      <h2 v-if="title" class="mcg-title">{{ t(title) }}</h2>
      <p v-if="subtitle" class="mcg-sub">{{ t(subtitle) }}</p>
    </div>

    <BaseCategoryFilter
      v-if="categories.length > 1"
      :options="filterOptions"
      :model-value="activeCategory?.id || ''"
      :aria-label="isKhmer ? 'ប្រភេទរូបភាព' : 'Gallery categories'"
      :mobile-label="isKhmer ? 'ជ្រើសរើសប្រភេទ' : 'Category'"
      @update:model-value="selectCategory"
    />

    <div class="mcg-grid" :class="{ 'is-pair': visibleItems.length === 2 }">
      <button
        v-for="(item, idx) in visibleItems"
        :key="item.id"
        type="button"
        class="mcg-card"
        :class="`frame-${item.frame || 'photo'}`"
        @click="openLightbox(idx)"
      >
        <div class="mcg-media">
          <img :src="resolveItemSrc(item)" :alt="t(item.label)" loading="lazy" decoding="async" />
          <span class="mcg-view-chip" aria-hidden="true">
            {{ isKhmer ? 'ពង្រីក' : 'View' }}
          </span>
        </div>
      </button>
    </div>

    <div v-if="items.length > initialVisible" class="mcg-more">
      <button type="button" class="btn btn-outline-burgundy" @click="showAll = !showAll">
        {{
          showAll
            ? isKhmer
              ? 'បង្ហាញតិចជាងមុន'
              : 'Show Fewer Photos'
            : isKhmer
              ? `មើលរូបភាពទាំងអស់ (${items.length} រូប)`
              : `View All ${items.length} Photos`
        }}
      </button>
    </div>

    <BaseVerticalImageViewer
      :open="lightboxOpen"
      :items="viewerItems"
      :initial-index="lightboxIndex"
      :title="activeCategory ? t(activeCategory.label) : ''"
      @close="closeLightbox"
      @update:index="lightboxIndex = $event"
    />
  </div>
</template>

<style scoped>
.mcg-wrap {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.mcg-head {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mcg-title {
  font-size: clamp(1.5rem, 2.8vw, 2.15rem);
  color: #481d29;
}

.mcg-sub {
  max-width: 720px;
  font-size: 0.94rem;
  color: #52464c;
}

.mcg-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.mcg-tab {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 7px 16px;
  border-radius: 999px;
  border: 1px solid #d9cbb3;
  background-color: var(--card-surface-solid);
  color: #481d29;
  font-size: 0.84rem;
  font-weight: 700;
  transition: background-color 0.18s ease, border-color 0.18s ease, color 0.18s ease;
}

.mcg-tab:hover {
  border-color: #a67c35;
}

.mcg-tab.active {
  background-color: #481d29;
  border-color: #481d29;
  color: #ffffff;
}

.mcg-count {
  padding: 2px 8px;
  border-radius: 999px;
  background-color: rgba(72, 29, 41, 0.08);
  font-size: 0.72rem;
  font-weight: 700;
}

.mcg-tab.active .mcg-count {
  background-color: rgba(226, 190, 118, 0.24);
  color: #f7f2e8;
}

.mcg-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  align-items: start;
}

.mcg-grid.is-pair {
  grid-template-columns: repeat(2, minmax(0, 380px));
  gap: 24px;
}

.mcg-card {
  width: 100%;
  border: none;
  border-radius: 12px;
  overflow: hidden;
  background: var(--card-surface);
  padding: 0;
  box-shadow: 0 6px 18px rgba(72, 29, 41, 0.06);
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.mcg-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 26px rgba(72, 29, 41, 0.14);
}

.mcg-media {
  position: relative;
  width: 100%;
  background-color: #efe7d8;
  overflow: hidden;
}

.mcg-card.frame-photo .mcg-media {
  aspect-ratio: 4 / 3;
}

.mcg-card.frame-portrait-safe .mcg-media {
  aspect-ratio: 4 / 3;
}

.mcg-card.frame-poster-34 .mcg-media {
  aspect-ratio: 3 / 4;
}

.mcg-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;
}

.mcg-card.frame-portrait-safe .mcg-media img {
  object-position: center 22%;
}

.mcg-card:hover .mcg-media img {
  transform: scale(1.03);
}

.mcg-view-chip {
  position: absolute;
  right: 10px;
  bottom: 10px;
  padding: 4px 10px;
  border-radius: 999px;
  background-color: rgba(34, 14, 21, 0.8);
  color: #f7f2e8;
  font-size: 0.72rem;
  font-weight: 700;
  backdrop-filter: blur(4px);
}

.mcg-more {
  display: flex;
  justify-content: center;
  margin-top: 6px;
}

/* LIGHTBOX */
.mcg-lightbox {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background-color: rgba(16, 8, 12, 0.94);
  backdrop-filter: blur(8px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 68px 20px 52px;
}

.mcg-lb-top {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 20px;
  background: linear-gradient(to bottom, rgba(16, 8, 12, 0.9), transparent);
  color: #f7f2e8;
  z-index: 2;
}

.mcg-lb-title {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.mcg-lb-cat {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #e2be76;
}

.mcg-lb-caption {
  font-size: 0.9rem;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mcg-lb-close {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.28);
  background-color: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  font-size: 1rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.mcg-lb-close:hover {
  background-color: rgba(255, 255, 255, 0.26);
}

.mcg-lb-stage {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mcg-lb-img {
  max-width: min(92vw, 1180px);
  max-height: 82dvh;
  object-fit: contain;
  border-radius: 10px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.55);
}

.mcg-lb-nav {
  position: fixed;
  top: 50%;
  transform: translateY(-50%);
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.28);
  background-color: rgba(255, 255, 255, 0.14);
  color: #ffffff;
  font-size: 1.8rem;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
}

.mcg-lb-nav:hover {
  background-color: rgba(255, 255, 255, 0.28);
}

.mcg-lb-nav.prev {
  left: 16px;
}

.mcg-lb-nav.next {
  right: 16px;
}

.mcg-lb-counter {
  position: fixed;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  padding: 5px 14px;
  border-radius: 999px;
  background-color: rgba(255, 255, 255, 0.14);
  color: #f7f2e8;
  font-size: 0.82rem;
  font-weight: 700;
}

@media (max-width: 1024px) {
  .mcg-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .mcg-tabs {
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    padding-bottom: 4px;
  }

  .mcg-tabs::-webkit-scrollbar {
    display: none;
  }

  .mcg-tab {
    flex-shrink: 0;
    white-space: nowrap;
  }

  .mcg-grid,
  .mcg-grid.is-pair {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
}

@media (max-width: 600px) {
  .mcg-lb-nav {
    width: 38px;
    height: 38px;
    font-size: 1.45rem;
  }

  .mcg-lb-nav.prev {
    left: 8px;
  }

  .mcg-lb-nav.next {
    right: 8px;
  }
}
</style>
