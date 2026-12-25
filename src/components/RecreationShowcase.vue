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
</script>

<template>
  <div id="ks-recreation-showcase" class="rec-wrap">
    <header class="rec-head">
      <span class="eyebrow">
        {{ isKhmer ? 'ការកម្សាន្តក្រៅផ្ទះ' : 'Outdoor Leisure' }}
      </span>
      <h2>
        {{ isKhmer ? 'សកម្មភាពកីឡា និងការកម្សាន្ត' : 'Sports Activities' }}
      </h2>
      <p>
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

    <!-- SIMPLE 2x2 OVERVIEW GRID (ALL ACTIVITIES) -->
    <div v-if="!activeCategory" class="rec-overview-grid">
      <article
        v-for="cat in categories"
        :key="cat.id"
        class="rec-card"
      >
        <button
          type="button"
          class="rec-card-hero"
          :aria-label="t(cat.label)"
          @click="selectCategory(cat.id)"
        >
          <img
            v-if="cat.items[0]"
            :src="cat.items[0].src"
            :alt="t(cat.label)"
            loading="lazy"
            decoding="async"
          />
          <div class="rec-card-scrim" aria-hidden="true"></div>
          <span class="rec-card-count">
            {{
              isKhmer
                ? `${cat.items.length} រូបភាព`
                : `${cat.items.length} Photos`
            }}
          </span>
          <div class="rec-card-caption">
            <h3>{{ t(cat.label) }}</h3>
            <p v-if="cat.subtitle">{{ t(cat.subtitle) }}</p>
          </div>
        </button>

        <div v-if="cat.items.length > 1" class="rec-thumb-strip">
          <button
            v-for="(item, tIdx) in cat.items.slice(1, 4)"
            :key="item.id"
            type="button"
            class="rec-thumb"
            :aria-label="t(item.label)"
            @click="openPhoto(cat.id, tIdx + 1)"
          >
            <img :src="item.src" :alt="t(item.label)" loading="lazy" decoding="async" />
            <span
              v-if="tIdx === 2 && cat.items.length > 4"
              class="rec-thumb-more"
            >
              +{{ cat.items.length - 4 }}
            </span>
          </button>
        </div>
      </article>
    </div>

    <!-- CLEAN SINGLE-ACTIVITY GALLERY VIEW -->
    <div v-else class="rec-detail">
      <div class="rec-detail-bar">
        <button type="button" class="rec-back-btn" @click="selectCategory('all')">
          ← {{ isKhmer ? 'សកម្មភាពទាំងអស់' : 'All Activities' }}
        </button>
        <div class="rec-detail-meta">
          <h3>{{ t(activeCategory.label) }}</h3>
          <span>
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
          <span class="rec-zoom-chip" aria-hidden="true">
            {{ isKhmer ? 'ពង្រីក' : 'View' }}
          </span>
        </button>
      </div>

      <div v-if="activeCategory.items.length > 12" class="rec-more-row">
        <button
          type="button"
          class="btn btn-outline-burgundy"
          @click="showAllPhotos = !showAllPhotos"
        >
          {{
            showAllPhotos
              ? isKhmer
                ? 'បង្ហាញតិចជាងមុន'
                : 'Show Fewer Photos'
              : isKhmer
                ? `មើលរូបភាពទាំងអស់ (${activeCategory.items.length} រូប)`
                : `View All ${activeCategory.items.length} Photos`
          }}
        </button>
      </div>
    </div>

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
  gap: 28px;
}

.rec-head {
  max-width: 680px;
}

.rec-head h2 {
  font-size: clamp(1.6rem, 3vw, 2.35rem);
  color: #481d29;
  margin: 8px 0 10px;
  line-height: 1.25;
}

.rec-head p {
  font-size: 0.96rem;
  color: #52444a;
  line-height: 1.8;
}

/* SIMPLE 2x2 OVERVIEW */
.rec-overview-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.rec-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
  background-color: #ffffff;
  border: 1px solid #e7decb;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 10px 28px rgba(72, 29, 41, 0.05);
  transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
}

.rec-card:hover {
  transform: translateY(-3px);
  border-color: #cca75e;
  box-shadow: 0 18px 40px rgba(72, 29, 41, 0.11);
}

.rec-card-hero {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  padding: 0;
  border: 0;
  border-radius: 12px;
  overflow: hidden;
  background-color: #efe7d8;
  text-align: left;
  cursor: pointer;
}

.rec-card-hero img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.rec-card-hero:hover img {
  transform: scale(1.04);
}

.rec-card-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(24, 10, 15, 0.04) 25%,
    rgba(24, 10, 15, 0.72) 100%
  );
}

.rec-card-count {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(30, 12, 18, 0.72);
  backdrop-filter: blur(6px);
  color: #f6e1b2;
  font-size: 0.74rem;
  font-weight: 700;
}

.rec-card-caption {
  position: absolute;
  left: 18px;
  right: 18px;
  bottom: 16px;
  color: #ffffff;
}

.rec-card-caption h3 {
  font-size: clamp(1.2rem, 1.9vw, 1.48rem);
  color: #ffffff;
  line-height: 1.3;
  margin-bottom: 4px;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.45);
}

.rec-card-caption p {
  font-size: 0.86rem;
  color: rgba(255, 255, 255, 0.88);
  line-height: 1.5;
}

.rec-thumb-strip {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.rec-thumb {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  padding: 0;
  border: 0;
  border-radius: 8px;
  overflow: hidden;
  background-color: #efe7d8;
  cursor: pointer;
}

.rec-thumb img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;
}

.rec-thumb:hover img {
  transform: scale(1.06);
}

.rec-thumb-more {
  position: absolute;
  inset: 0;
  background: rgba(34, 14, 21, 0.62);
  color: #ffffff;
  font-family: var(--font-display-en);
  font-size: 1.15rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* DETAIL PHOTO GRID */
.rec-detail {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.rec-detail-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.rec-back-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid #dccba9;
  background-color: #faf6ee;
  color: #481d29;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.rec-back-btn:hover {
  background-color: #f1e6cf;
  border-color: #a67c35;
}

.rec-detail-meta {
  display: flex;
  align-items: baseline;
  gap: 12px;
}

.rec-detail-meta h3 {
  font-size: clamp(1.25rem, 2.2vw, 1.6rem);
  color: #481d29;
}

.rec-detail-meta span {
  font-size: 0.84rem;
  font-weight: 700;
  color: #8c6623;
}

.rec-photo-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.rec-photo-tile {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  padding: 0;
  border: 1px solid #e7decb;
  border-radius: 14px;
  overflow: hidden;
  background-color: #efe7d8;
  cursor: pointer;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.rec-photo-tile:hover {
  transform: translateY(-3px);
  border-color: #c8a256;
  box-shadow: 0 14px 28px rgba(72, 29, 41, 0.11);
}

.rec-photo-tile img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.rec-photo-tile:hover img {
  transform: scale(1.05);
}

.rec-zoom-chip {
  position: absolute;
  right: 10px;
  bottom: 10px;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(34, 14, 21, 0.78);
  color: #ffffff;
  font-size: 0.74rem;
  font-weight: 700;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.rec-photo-tile:hover .rec-zoom-chip {
  background: #a67c35;
  color: #1f0e14;
}

.rec-more-row {
  display: flex;
  justify-content: center;
  margin-top: 6px;
}

@media (max-width: 900px) {
  .rec-overview-grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }
}

@media (max-width: 768px) {
  .rec-photo-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
}
</style>
