<script setup>
import { computed, ref } from 'vue'
import { foodBeverageCategories } from '@/data/cms/lifestyleResortFoodBeverage'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const { isKhmer } = useSiteLocale()

const lertekCategory = foodBeverageCategories.find((c) => c.slug === 'lertek')
const rawItems = lertekCategory?.items || []

const DRINK_POSTER_FILENAMES = new Set([
  'Poster-20',
  'Poster-21',
  'Poster-22',
  'Poster-23',
  'Poster-24',
  'Poster-25',
  'Poster-26',
])

const foodItems = rawItems
  .filter((item) => item.group === 'posters' && !DRINK_POSTER_FILENAMES.has(item.filename))
  .map((item) => ({
    id: item.id,
    src: item.src,
    category: 'food',
    isWide: false,
    alt: {
      en: 'LERTEK — Food Menu',
      km: 'ភោជនីយដ្ឋាន លើទឹក — ម៉ឺនុយម្ហូប',
    },
    badge: {
      en: 'Food Menu',
      km: 'ម៉ឺនុយម្ហូប',
    },
  }))

const drinkItems = rawItems
  .filter((item) => item.group === 'posters' && DRINK_POSTER_FILENAMES.has(item.filename))
  .map((item) => ({
    id: item.id,
    src: item.src,
    category: 'drinks',
    isWide: false,
    alt: {
      en: 'LERTEK — Drinks',
      km: 'ភោជនីយដ្ឋាន លើទឹក — ភេសជ្ជៈ',
    },
    badge: {
      en: 'Drinks',
      km: 'ភេសជ្ជៈ',
    },
  }))

const specialItems = rawItems
  .filter((item) => item.group === 'menu' && !/page/i.test(item.filename))
  .map((item) => ({
    id: item.id,
    src: item.src,
    category: 'specials',
    isWide: false,
    alt: {
      en: 'LERTEK — Seasonal Specials',
      km: 'ភោជនីយដ្ឋាន លើទឹក — ភេសជ្ជៈពិសេស',
    },
    badge: {
      en: 'Specials',
      km: 'ភេសជ្ជៈពិសេស',
    },
  }))

const brochureItems = rawItems
  .filter((item) => item.group === 'menu' && /page/i.test(item.filename))
  .map((item) => ({
    id: item.id,
    src: item.src,
    category: 'brochure',
    isWide: true,
    alt: {
      en: 'LERTEK — Official Menu Brochure',
      km: 'ភោជនីយដ្ឋាន លើទឹក — បញ្ជីមុខម្ហូបផ្លូវការ',
    },
    badge: {
      en: 'Official Menu',
      km: 'បញ្ជីមុខម្ហូបផ្លូវការ',
    },
  }))

const allMenuItems = [...foodItems, ...drinkItems, ...specialItems, ...brochureItems]

const activeCategory = ref('all')
const viewerOpen = ref(false)
const viewerIndex = ref(0)

const categories = computed(() => [
  {
    key: 'all',
    label: isKhmer.value ? 'ទាំងអស់' : 'All Menu',
    count: allMenuItems.length,
  },
  {
    key: 'food',
    label: isKhmer.value ? 'ម៉ឺនុយម្ហូប' : 'Food Menu',
    count: foodItems.length,
  },
  {
    key: 'drinks',
    label: isKhmer.value ? 'ភេសជ្ជៈ' : 'Drinks',
    count: drinkItems.length,
  },
  {
    key: 'specials',
    label: isKhmer.value ? 'ពិសេសតាមរដូវ' : 'Specials',
    count: specialItems.length,
  },
  {
    key: 'brochure',
    label: isKhmer.value ? 'បញ្ជីមុខម្ហូបផ្លូវការ' : 'Official Menu',
    count: brochureItems.length,
  },
])

const visibleItems = computed(() => {
  if (activeCategory.value === 'all') return allMenuItems
  return allMenuItems.filter((item) => item.category === activeCategory.value)
})

const viewerItems = computed(() =>
  visibleItems.value.map((item) => ({
    id: item.id,
    src: item.src,
    alt: isKhmer.value ? item.alt.km : item.alt.en,
    caption: isKhmer.value ? item.badge.km : item.badge.en,
    eyebrow: isKhmer.value
      ? 'ភោជនីយដ្ឋាន លើទឹក — ម៉ឺនុយផ្លូវការ'
      : 'LERTEK — Official Menu',
  })),
)

function openFullscreen(idx) {
  viewerIndex.value = idx
  viewerOpen.value = true
}
</script>

<template>
  <div class="lkm-wrap">
    <!-- HEADER -->
    <div class="lkm-head">
      <div class="lkm-head-copy">
        <span class="lkm-kicker">
          {{ isKhmer ? 'ម៉ឺនុយផ្លូវការ · ភោជនីយដ្ឋាន លើទឹក' : 'Official Menu · LERTEK' }}
        </span>
        <h2>
          {{
            isKhmer
              ? 'ម៉ឺនុយម្ហូប និងភេសជ្ជៈ ភោជនីយដ្ឋាន លើទឹក'
              : 'LERTEK — Food & Drinks Menu'
          }}
        </h2>
      </div>

      <span class="lkm-count-pill">
        {{
          isKhmer
            ? `${visibleItems.length} ម៉ឺនុយ`
            : `${visibleItems.length} Menu Pages`
        }}
      </span>
    </div>

    <!-- CATEGORY FILTER PILLS (MOBILE-FRIENDLY SCROLLABLE BAR) -->
    <div
      class="lkm-filter-bar"
      role="tablist"
      :aria-label="isKhmer ? 'ប្រភេទម៉ឺនុយ LERTEK' : 'LERTEK menu categories'"
    >
      <button
        v-for="cat in categories"
        :key="cat.key"
        type="button"
        role="tab"
        :aria-selected="activeCategory === cat.key"
        class="lkm-filter-pill"
        :class="{ 'is-active': activeCategory === cat.key }"
        @click="activeCategory = cat.key"
      >
        <span>{{ cat.label }}</span>
        <span class="lkm-filter-count">{{ cat.count }}</span>
      </button>
    </div>

    <!-- 1 BIG FRAME PER 1 MENU (IDENTICAL TO THE SHORE CAFE, OPTIMIZED FOR MOBILE) -->
    <div class="lkm-single-column">
      <article
        v-for="(item, idx) in visibleItems"
        :key="item.id"
        class="lkm-menu-frame"
        :class="{ 'is-wide': item.isWide }"
      >
        <button
          type="button"
          class="lkm-frame-btn"
          :aria-label="isKhmer ? item.alt.km : item.alt.en"
          @click="openFullscreen(idx)"
        >
          <div class="lkm-poster-stage">
            <img
              :src="item.src"
              :alt="isKhmer ? item.alt.km : item.alt.en"
              :loading="idx < 2 ? 'eager' : 'lazy'"
              decoding="async"
            />
          </div>

          <div class="lkm-frame-footer">
            <span class="lkm-category-badge">
              {{ isKhmer ? item.badge.km : item.badge.en }}
            </span>
            <span class="lkm-zoom-hint">
              {{ isKhmer ? 'ចុចដើម្បីពង្រីក' : 'Tap to zoom' }}
            </span>
          </div>
        </button>
      </article>
    </div>

    <BaseVerticalImageViewer
      :open="viewerOpen"
      :items="viewerItems"
      :initial-index="viewerIndex"
      :title="isKhmer ? 'ម៉ឺនុយភោជនីយដ្ឋាន លើទឹក' : 'LERTEK Official Menu'"
      @close="viewerOpen = false"
      @update:index="viewerIndex = $event"
    />
  </div>
</template>

<style scoped>
.lkm-wrap {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.lkm-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 14px;
  flex-wrap: wrap;
  padding-bottom: 16px;
  border-bottom: 1px solid #ece3d2;
}

.lkm-kicker {
  display: block;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #8c6623;
  margin-bottom: 5px;
}

html[lang='km'] .lkm-kicker {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.88rem;
}

.lkm-head-copy h2 {
  font-size: clamp(1.34rem, 2.5vw, 1.96rem);
  color: #481d29;
  line-height: 1.3;
  margin: 0;
}

html[lang='km'] .lkm-head-copy h2 {
  line-height: 1.54;
}

.lkm-count-pill {
  padding: 6px 14px;
  border-radius: 999px;
  background-color: #faf6ee;
  border: 1px solid #e4d8c1;
  font-size: 0.82rem;
  font-weight: 700;
  color: #8c6623;
}

/* CATEGORY FILTER BAR */
.lkm-filter-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
}

.lkm-filter-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid #e2d5bc;
  background-color: #faf6ee;
  color: #481d29;
  font-size: 0.84rem;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.lkm-filter-pill:hover {
  border-color: #c59b49;
  transform: translateY(-1px);
}

.lkm-filter-pill.is-active {
  background-color: #481d29;
  border-color: #481d29;
  color: #faf6ee;
}

.lkm-filter-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 20px;
  padding: 0 6px;
  border-radius: 999px;
  background-color: rgba(72, 29, 41, 0.1);
  font-size: 0.72rem;
  font-weight: 700;
}

.lkm-filter-pill.is-active .lkm-filter-count {
  background-color: rgba(250, 246, 238, 0.2);
  color: #f6e7c5;
}

/* 1 BIG FRAME FOR 1 MENU — SINGLE-COLUMN MOBILE-FIRST VERTICAL STACK */
.lkm-single-column {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  width: 100%;
}

.lkm-menu-frame {
  width: 100%;
  max-width: 540px;
}

.lkm-menu-frame.is-wide {
  max-width: 780px;
}

.lkm-frame-btn {
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 10px;
  border-radius: 22px;
  border: 1.5px solid #e5d8bf;
  background: linear-gradient(180deg, #ffffff 0%, #faf5eb 100%);
  box-shadow: 0 14px 36px rgba(72, 29, 41, 0.1);
  cursor: pointer;
  text-align: left;
  transition:
    transform 0.26s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.26s ease,
    border-color 0.26s ease;
}

.lkm-frame-btn:hover {
  transform: translateY(-3px);
  border-color: #c59b49;
  box-shadow: 0 22px 48px rgba(72, 29, 41, 0.15);
}

.lkm-poster-stage {
  width: 100%;
  border-radius: 14px;
  overflow: hidden;
  background-color: #fbf8f3;
  border: 1px solid rgba(166, 124, 53, 0.2);
}

.lkm-poster-stage img {
  width: 100%;
  height: auto;
  display: block;
}

.lkm-frame-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 6px 2px;
}

.lkm-category-badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: 999px;
  background-color: #f4ecdc;
  border: 1px solid #e5d7bb;
  color: #6f4e18;
  font-size: 0.74rem;
  font-weight: 700;
}

.lkm-zoom-hint {
  font-size: 0.76rem;
  font-weight: 700;
  color: #481d29;
  opacity: 0.76;
}

/* MOBILE PHONES: EDGE-TO-EDGE FULL BIG FRAME EXPERIENCE */
@media (max-width: 640px) {
  .lkm-wrap {
    gap: 16px;
  }

  .lkm-filter-bar {
    justify-content: flex-start;
    flex-wrap: nowrap;
    overflow-x: auto;
    padding-bottom: 4px;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }

  .lkm-filter-bar::-webkit-scrollbar {
    display: none;
  }

  .lkm-filter-pill {
    flex: 0 0 auto;
    padding: 7px 14px;
    font-size: 0.8rem;
  }

  .lkm-single-column {
    gap: 18px;
  }

  .lkm-menu-frame,
  .lkm-menu-frame.is-wide {
    max-width: 100%;
    width: calc(100% + 12px);
    margin-inline: -6px;
  }

  .lkm-frame-btn {
    padding: 6px;
    border-radius: 16px;
    box-shadow: 0 10px 26px rgba(72, 29, 41, 0.1);
  }

  .lkm-poster-stage {
    border-radius: 11px;
  }

  .lkm-frame-footer {
    padding: 8px 4px 2px;
  }
}
</style>
