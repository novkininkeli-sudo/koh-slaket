<script setup>
import { computed, ref } from 'vue'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseCategoryFilter from '@/components/BaseCategoryFilter.vue'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const props = defineProps({
  categories: {
    type: Array,
    required: true,
  },
})

const { isKhmer, t } = useSiteLocale()

const selectedId = ref('all')
const showAllPhotos = ref(false)
const viewerOpen = ref(false)
const viewerIndex = ref(0)
const viewerCatId = ref(props.categories[0]?.id || '')

const filterOptions = computed(() => [
  {
    id: 'all',
    label: isKhmer.value ? 'សកម្មភាពទាំងអស់' : 'All Activities',
    count: props.categories.length,
  },
  ...props.categories.map((cat) => ({
    id: cat.id,
    label: t(cat.label),
    count: cat.items.length,
  })),
])

const activeCategory = computed(() =>
  selectedId.value === 'all'
    ? null
    : props.categories.find((c) => c.id === selectedId.value) || null,
)

const visibleItems = computed(() => {
  const items = activeCategory.value?.items || []
  if (showAllPhotos.value || items.length <= 12) return items
  return items.slice(0, 12)
})

const remainingCount = computed(() =>
  Math.max(0, (activeCategory.value?.items?.length || 0) - 12),
)

const viewerCategory = computed(
  () => props.categories.find((c) => c.id === viewerCatId.value) || props.categories[0] || null,
)

const viewerItems = computed(() => {
  const cat = viewerCategory.value
  if (!cat) return []
  return cat.items.map((item) => ({
    id: item.id,
    src: item.src,
    alt: t(item.label),
    caption: t(item.label),
    eyebrow: t(cat.label),
  }))
})

function selectCategory(id) {
  selectedId.value = id
  showAllPhotos.value = false
  if (typeof window !== 'undefined') {
    const el = document.getElementById('ks-recreation-showcase')
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 110
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
    }
  }
}

function openPhoto(catId, idx) {
  viewerCatId.value = catId
  viewerIndex.value = idx
  viewerOpen.value = true
}

function formatIndex(idx) {
  return String(idx + 1).padStart(2, '0')
}
</script>

<template>
  <div id="ks-recreation-showcase" class="rec-wrap">
    <header class="rec-head">
      <span class="rec-center-eyebrow">
        {{ isKhmer ? 'ការកម្សាន្តក្រៅផ្ទះ' : 'Outdoor Leisure' }}
      </span>
      <h2 class="rec-title">
        {{ isKhmer ? 'សកម្មភាពកីឡា និងការកម្សាន្ត' : 'Sports Activities' }}
      </h2>
      <p class="rec-intro">
        {{
          isKhmer
            ? 'រីករាយជាមួយសកម្មភាពកីឡា និងការកម្សាន្តជាលក្ខណៈគ្រួសារ ឬក្រុមការងារក្នុងបរិយាកាសធម្មជាតិបៃតង និងផ្ទៃទឹកស្ងប់ស្ងាត់។'
            : 'Enjoy effortless outdoor fun for families, friends and teams across open green lawns and calm lotus waters.'
        }}
      </p>
    </header>

    <BaseCategoryFilter
      :options="filterOptions"
      :model-value="selectedId"
      :aria-label="isKhmer ? 'ប្រភេទសកម្មភាពកីឡា' : 'Sports activity categories'"
      :mobile-label="isKhmer ? 'ជ្រើសរើសសកម្មភាព' : 'Activity'"
      @update:model-value="selectCategory"
    />

    <!-- MODE A: BORDERLESS CHAMPAGNE-GOLD 2x2 ACTIVITY CARDS (MATCHES SIX DINING OUTLETS STYLE) -->
    <Transition name="rec-fade" mode="out-in">
      <div v-if="!activeCategory" key="all" class="rec-overview-grid">
        <button
          v-for="(cat, idx) in categories"
          :key="cat.id"
          type="button"
          class="rec-card"
          :aria-label="t(cat.label)"
          @click="selectCategory(cat.id)"
        >
          <div class="rec-card-media">
            <img
              v-if="cat.items[0]"
              :src="cat.items[0].src"
              :alt="t(cat.label)"
              :loading="idx < 2 ? 'eager' : 'lazy'"
              decoding="async"
            />
            <span class="rec-count-badge">
              {{
                isKhmer
                  ? `${cat.items.length} រូបភាព`
                  : `${cat.items.length} Photos`
              }}
            </span>
          </div>

          <div class="rec-card-body">
            <span class="rec-card-kicker">
              {{ formatIndex(idx) }} · {{ isKhmer ? 'ការកម្សាន្តក្រៅផ្ទះ' : 'Outdoor Activity' }}
            </span>
            <h3>{{ t(cat.label) }}</h3>
            <p v-if="cat.subtitle">{{ t(cat.subtitle) }}</p>

            <div class="rec-card-foot">
              <span>{{ isKhmer ? 'មើលរូបភាពទាំងអស់' : 'View Photos' }}</span>
              <span class="rec-card-arrow" aria-hidden="true">→</span>
            </div>
          </div>
        </button>
      </div>

      <!-- MODE B: CLEAN BORDERLESS PHOTO GALLERY FOR SELECTED ACTIVITY -->
      <div v-else :key="activeCategory.id" class="rec-detail">
        <div class="rec-detail-bar">
          <button type="button" class="rec-back-btn" @click="selectCategory('all')">
            <span aria-hidden="true">←</span>
            <span>{{ isKhmer ? 'សកម្មភាពទាំងអស់' : 'All Activities' }}</span>
          </button>

          <div class="rec-detail-meta">
            <h3>{{ t(activeCategory.label) }}</h3>
            <span class="rec-detail-count">
              {{
                isKhmer
                  ? `${activeCategory.items.length} រូបភាព`
                  : `${activeCategory.items.length} Photos`
              }}
            </span>
          </div>
        </div>

        <div class="rec-photo-grid">
          <button
            v-for="(item, idx) in visibleItems"
            :key="item.id"
            type="button"
            class="rec-photo-tile"
            :aria-label="t(item.label)"
            @click="openPhoto(activeCategory.id, idx)"
          >
            <img :src="item.src" :alt="t(item.label)" loading="lazy" decoding="async" />
            <span class="rec-hover-veil" aria-hidden="true"></span>
            <span class="rec-hover-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M15 3h6v6" />
                <path d="M9 21H3v-6" />
                <path d="M21 3l-7 7" />
                <path d="M3 21l7-7" />
              </svg>
            </span>
          </button>
        </div>

        <div v-if="activeCategory.items.length > 12" class="rec-more-row">
          <button
            type="button"
            class="rec-expand-btn"
            @click="showAllPhotos = !showAllPhotos"
          >
            <template v-if="!showAllPhotos">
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
      </div>
    </Transition>

    <BaseVerticalImageViewer
      :open="viewerOpen"
      :items="viewerItems"
      :initial-index="viewerIndex"
      :title="viewerCategory ? t(viewerCategory.label) : ''"
      @close="viewerOpen = false"
      @update:index="viewerIndex = $event"
    />
  </div>
</template>

<style scoped>
.rec-wrap {
  display: flex;
  flex-direction: column;
  gap: clamp(28px, 3.6vw, 40px);
}

/* CENTERED EDITORIAL HEADER */
.rec-head {
  text-align: center;
  max-width: 740px;
  margin: 0 auto 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.rec-center-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #8a6424;
}

.rec-center-eyebrow::before,
.rec-center-eyebrow::after {
  content: '';
  width: 24px;
  height: 1.5px;
  background-color: #a67c35;
}

html[lang='km'] .rec-center-eyebrow {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.86rem;
  font-weight: 600;
}

.rec-title {
  font-family: var(--font-display-en);
  font-size: clamp(1.72rem, 3.1vw, 2.45rem);
  font-weight: 600;
  color: #481d29;
  line-height: 1.24;
  margin: 0;
}

html[lang='km'] .rec-title {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.3rem, 2.4vw, 1.9rem);
  line-height: 1.6;
  letter-spacing: 0;
}

.rec-intro {
  font-size: 0.96rem;
  color: #4a3d42;
  line-height: 1.86;
  margin: 0;
}

html[lang='km'] .rec-intro {
  font-size: 0.94rem;
  line-height: 1.94;
}

/* 2x2 BORDERLESS CHAMPAGNE-GOLD CARDS (MATCHES SIX DINING OUTLETS) */
.rec-overview-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(20px, 2.6vw, 28px);
}

.rec-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 0;
  border: none;
  border-radius: 16px;
  overflow: hidden;
  background: var(--card-surface);
  box-shadow: var(--shadow-soft);
  text-align: left;
  cursor: pointer;
  transition:
    transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.rec-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-hover);
}

.rec-card-media {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: var(--card-surface-solid, #f3e8d2);
}

.rec-card-media img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.rec-card:hover .rec-card-media img {
  transform: scale(1.045);
}

.rec-count-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(54, 21, 31, 0.84);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  color: #f6e7c5;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.rec-card-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 20px 24px 22px;
}

.rec-card-kicker {
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #8a6424;
}

html[lang='km'] .rec-card-kicker {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.8rem;
  font-weight: 600;
}

.rec-card-body h3 {
  font-family: var(--font-display-en);
  font-size: clamp(1.26rem, 1.9vw, 1.5rem);
  font-weight: 600;
  color: #481d29;
  line-height: 1.28;
  margin: 0;
}

html[lang='km'] .rec-card-body h3 {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.06rem, 1.7vw, 1.26rem);
  line-height: 1.62;
  letter-spacing: 0;
}

.rec-card-body p {
  font-size: 0.9rem;
  color: #52464c;
  line-height: 1.72;
  margin: 2px 0 0;
}

.rec-card-foot {
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px solid rgba(166, 124, 53, 0.22);
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.85rem;
  font-weight: 700;
  color: #6b4c18;
  margin-top: 14px;
}

.rec-card-arrow {
  transition: transform 0.22s ease;
}

.rec-card:hover .rec-card-foot {
  color: #481d29;
}

.rec-card:hover .rec-card-arrow {
  transform: translateX(4px);
}

/* DETAIL GALLERY VIEW */
.rec-detail {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.rec-detail-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(166, 124, 53, 0.26);
}

.rec-back-btn {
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

.rec-back-btn:hover {
  color: #8a6424;
  transform: translateX(-2px);
}

.rec-detail-meta {
  display: inline-flex;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
}

.rec-detail-meta h3 {
  font-family: var(--font-display-en);
  font-size: 1.24rem;
  font-weight: 600;
  color: #481d29;
  margin: 0;
}

html[lang='km'] .rec-detail-meta h3 {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: 1.08rem;
}

.rec-detail-count {
  font-size: 0.84rem;
  font-weight: 600;
  color: #8a6424;
}

.rec-photo-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.rec-photo-tile {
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

.rec-photo-tile:hover {
  transform: translateY(-3px);
  box-shadow: 0 18px 38px rgba(38, 11, 20, 0.16);
}

.rec-photo-tile img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.rec-photo-tile:hover img {
  transform: scale(1.045);
}

.rec-hover-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 58%, rgba(42, 14, 24, 0.36) 100%);
  opacity: 0;
  transition: opacity 0.28s ease;
  pointer-events: none;
}

.rec-photo-tile:hover .rec-hover-veil,
.rec-photo-tile:focus-visible .rec-hover-veil {
  opacity: 1;
}

.rec-hover-icon {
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

.rec-photo-tile:hover .rec-hover-icon,
.rec-photo-tile:focus-visible .rec-hover-icon {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.rec-more-row {
  display: flex;
  justify-content: center;
  padding-top: 6px;
}

.rec-expand-btn {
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

.rec-expand-btn:hover {
  background: #481d29;
  color: #e8ca89;
  transform: translateY(-2px);
  box-shadow: 0 14px 28px rgba(72, 29, 41, 0.22);
}

/* Smooth Mode Transition */
.rec-fade-enter-active {
  transition: opacity 0.28s ease, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.rec-fade-leave-active {
  transition: opacity 0.16s ease;
}

.rec-fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.rec-fade-leave-to {
  opacity: 0;
}

@media (max-width: 820px) {
  .rec-overview-grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .rec-photo-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .rec-card-body {
    padding: 18px 18px 20px;
  }

  .rec-photo-grid {
    gap: 10px;
  }

  .rec-photo-tile {
    border-radius: 11px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .rec-fade-enter-active,
  .rec-fade-leave-active,
  .rec-card,
  .rec-card-media img,
  .rec-photo-tile,
  .rec-photo-tile img {
    transition: none;
  }
}
</style>
