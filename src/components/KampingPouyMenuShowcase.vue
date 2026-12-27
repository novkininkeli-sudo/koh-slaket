<script setup>
import { computed, ref } from 'vue'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'ler', // 'ler' | 'krom'
  },
})

const { isKhmer } = useSiteLocale()

const menuModules = import.meta.glob('../assets/images/kamping-pouy-menu/*.webp', {
  eager: true,
  import: 'default',
})

const SOUP_CURRY_NUMS = new Set(['06', '07', '08', '09', '10', '11', '12', '33', '43'])
const DIP_SALAD_NUMS = new Set(['02', '03', '18', '19', '20', '21', '22', '23', '32', '40', '41', '42'])
const RICE_NOODLE_NUMS = new Set(['05', '27'])

function classifyDish(num) {
  if (SOUP_CURRY_NUMS.has(num)) {
    return {
      category: 'soups',
      badge: { en: 'Soups & Curries', km: 'សម្ល និងខ' },
    }
  }
  if (DIP_SALAD_NUMS.has(num)) {
    return {
      category: 'salads',
      badge: { en: 'Dips & Salads', km: 'ទឹកគ្រឿង ប្រហុក និងភ្លា' },
    }
  }
  if (RICE_NOODLE_NUMS.has(num)) {
    return {
      category: 'rice-noodles',
      badge: { en: 'Rice & Noodles', km: 'បាយ និងនំបញ្ចុក' },
    }
  }
  return {
    category: 'grill-fry',
    badge: { en: 'Grilled, Fried & Stir-Fry', km: 'ដុត ចៀន បំពង និងឆា' },
  }
}

const outletLabel = computed(() =>
  props.variant === 'krom'
    ? { en: 'Kamping Pouy Krom', km: 'ភោជនីយដ្ឋាន កំពីងពួយក្រោម' }
    : { en: 'Kamping Pouy Ler', km: 'ភោជនីយដ្ឋាន កំពីងពួយលើ' },
)

const rawItems = Object.entries(menuModules)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([pathKey, src]) => {
    const file = pathKey.split('/').pop() || ''
    const numMatch = file.match(/(\d+)/)
    const num = numMatch ? numMatch[1].padStart(2, '0') : '00'
    const meta = classifyDish(num)
    return {
      id: `kamping-pouy-${num}`,
      file,
      src,
      category: meta.category,
      badge: meta.badge,
    }
  })

const soupItems = rawItems.filter((i) => i.category === 'soups')
const saladItems = rawItems.filter((i) => i.category === 'salads')
const grillFryItems = rawItems.filter((i) => i.category === 'grill-fry')
const riceNoodleItems = rawItems.filter((i) => i.category === 'rice-noodles')

const allMenuItems = [...soupItems, ...saladItems, ...grillFryItems, ...riceNoodleItems]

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
    key: 'soups',
    label: isKhmer.value ? 'សម្ល និងខ' : 'Soups & Curries',
    count: soupItems.length,
  },
  {
    key: 'salads',
    label: isKhmer.value ? 'ទឹកគ្រឿង ប្រហុក និងភ្លា' : 'Dips & Salads',
    count: saladItems.length,
  },
  {
    key: 'grill-fry',
    label: isKhmer.value ? 'ដុត ចៀន បំពង និងឆា' : 'Grilled, Fried & Stir-Fry',
    count: grillFryItems.length,
  },
  {
    key: 'rice-noodles',
    label: isKhmer.value ? 'បាយ និងនំបញ្ចុក' : 'Rice & Noodles',
    count: riceNoodleItems.length,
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
    alt: isKhmer.value
      ? `${outletLabel.value.km} — ${item.badge.km}`
      : `${outletLabel.value.en} — ${item.badge.en}`,
    caption: isKhmer.value ? item.badge.km : item.badge.en,
    eyebrow: isKhmer.value
      ? `${outletLabel.value.km} — ម៉ឺនុយផ្លូវការ`
      : `${outletLabel.value.en} — Official Menu`,
  })),
)

function openFullscreen(idx) {
  viewerIndex.value = idx
  viewerOpen.value = true
}
</script>

<template>
  <div class="kpm-wrap">
    <!-- HEADER -->
    <div class="kpm-head">
      <div class="kpm-head-copy">
        <span class="kpm-kicker">
          {{
            isKhmer
              ? `ម៉ឺនុយផ្លូវការ · ${outletLabel.km}`
              : `Official Menu · ${outletLabel.en}`
          }}
        </span>
        <h2>
          {{
            isKhmer
              ? `ម៉ឺនុយមុខម្ហូបប្រពៃណីខ្មែរ ${outletLabel.km}`
              : `${outletLabel.en} — Traditional Khmer Menu`
          }}
        </h2>
      </div>

      <span class="kpm-count-pill">
        {{
          isKhmer
            ? `${visibleItems.length} ម៉ឺនុយ`
            : `${visibleItems.length} Menu Pages`
        }}
      </span>
    </div>

    <!-- CATEGORY FILTER PILLS (MOBILE-FRIENDLY SCROLLABLE BAR) -->
    <div
      class="kpm-filter-bar"
      role="tablist"
      :aria-label="isKhmer ? 'ប្រភេទម៉ឺនុយ កំពីងពួយ' : 'Kamping Pouy menu categories'"
    >
      <button
        v-for="cat in categories"
        :key="cat.key"
        type="button"
        role="tab"
        :aria-selected="activeCategory === cat.key"
        class="kpm-filter-pill"
        :class="{ 'is-active': activeCategory === cat.key }"
        @click="activeCategory = cat.key"
      >
        <span>{{ cat.label }}</span>
        <span class="kpm-filter-count">{{ cat.count }}</span>
      </button>
    </div>

    <!-- 1 BIG FRAME PER 1 MENU (IDENTICAL TO THE SHORE CAFE, OPTIMIZED FOR MOBILE) -->
    <div class="kpm-single-column">
      <article
        v-for="(item, idx) in visibleItems"
        :key="item.id"
        class="kpm-menu-frame"
      >
        <button
          type="button"
          class="kpm-frame-btn"
          :aria-label="isKhmer ? `${outletLabel.km} — ${item.badge.km}` : `${outletLabel.en} — ${item.badge.en}`"
          @click="openFullscreen(idx)"
        >
          <div class="kpm-poster-stage">
            <img
              :src="item.src"
              :alt="isKhmer ? `${outletLabel.km} — ${item.badge.km}` : `${outletLabel.en} — ${item.badge.en}`"
              :loading="idx < 2 ? 'eager' : 'lazy'"
              decoding="async"
            />
          </div>

          <div class="kpm-frame-footer">
            <span class="kpm-category-badge">
              {{ isKhmer ? item.badge.km : item.badge.en }}
            </span>
            <span class="kpm-zoom-hint">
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
      :title="isKhmer ? `ម៉ឺនុយ ${outletLabel.km}` : `${outletLabel.en} Official Menu`"
      @close="viewerOpen = false"
      @update:index="viewerIndex = $event"
    />
  </div>
</template>

<style scoped>
.kpm-wrap {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.kpm-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 14px;
  flex-wrap: wrap;
  padding-bottom: 16px;
  border-bottom: 1px solid #ece3d2;
}

.kpm-kicker {
  display: block;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #8c6623;
  margin-bottom: 5px;
}

html[lang='km'] .kpm-kicker {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.88rem;
}

.kpm-head-copy h2 {
  font-size: clamp(1.34rem, 2.5vw, 1.96rem);
  color: #481d29;
  line-height: 1.3;
  margin: 0;
}

html[lang='km'] .kpm-head-copy h2 {
  line-height: 1.54;
}

.kpm-count-pill {
  padding: 6px 14px;
  border-radius: 999px;
  background-color: #faf6ee;
  border: 1px solid #e4d8c1;
  font-size: 0.82rem;
  font-weight: 700;
  color: #8c6623;
}

/* CATEGORY FILTER BAR */
.kpm-filter-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
}

.kpm-filter-pill {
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

.kpm-filter-pill:hover {
  border-color: #c59b49;
  transform: translateY(-1px);
}

.kpm-filter-pill.is-active {
  background-color: #481d29;
  border-color: #481d29;
  color: #faf6ee;
}

.kpm-filter-count {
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

.kpm-filter-pill.is-active .kpm-filter-count {
  background-color: rgba(250, 246, 238, 0.2);
  color: #f6e7c5;
}

/* 1 BIG FRAME FOR 1 MENU — SINGLE-COLUMN MOBILE-FIRST VERTICAL STACK */
.kpm-single-column {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  width: 100%;
}

.kpm-menu-frame {
  width: 100%;
  max-width: 540px;
}

.kpm-frame-btn {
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

.kpm-frame-btn:hover {
  transform: translateY(-3px);
  border-color: #c59b49;
  box-shadow: 0 22px 48px rgba(72, 29, 41, 0.15);
}

.kpm-poster-stage {
  width: 100%;
  border-radius: 14px;
  overflow: hidden;
  background-color: #fbf8f3;
  border: 1px solid rgba(166, 124, 53, 0.2);
}

.kpm-poster-stage img {
  width: 100%;
  height: auto;
  display: block;
}

.kpm-frame-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 6px 2px;
}

.kpm-category-badge {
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

.kpm-zoom-hint {
  font-size: 0.76rem;
  font-weight: 700;
  color: #481d29;
  opacity: 0.76;
}

/* MOBILE PHONES: EDGE-TO-EDGE FULL BIG FRAME EXPERIENCE */
@media (max-width: 640px) {
  .kpm-wrap {
    gap: 16px;
  }

  .kpm-filter-bar {
    justify-content: flex-start;
    flex-wrap: nowrap;
    overflow-x: auto;
    padding-bottom: 4px;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }

  .kpm-filter-bar::-webkit-scrollbar {
    display: none;
  }

  .kpm-filter-pill {
    flex: 0 0 auto;
    padding: 7px 14px;
    font-size: 0.8rem;
  }

  .kpm-single-column {
    gap: 18px;
  }

  .kpm-menu-frame {
    max-width: 100%;
    width: calc(100% + 12px);
    margin-inline: -6px;
  }

  .kpm-frame-btn {
    padding: 6px;
    border-radius: 16px;
    box-shadow: 0 10px 26px rgba(72, 29, 41, 0.1);
  }

  .kpm-poster-stage {
    border-radius: 11px;
  }

  .kpm-frame-footer {
    padding: 8px 4px 2px;
  }
}
</style>
