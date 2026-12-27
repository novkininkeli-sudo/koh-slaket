<script setup>
import { computed, ref } from 'vue'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const { isKhmer } = useSiteLocale()

const foodModules = import.meta.glob('../assets/images/The Shore Cafe/*.webp', {
  eager: true,
  import: 'default',
})

const drinkModules = import.meta.glob('../assets/images/The Shore Cafe/Drink/*.webp', {
  eager: true,
  import: 'default',
})

const specialModules = import.meta.glob('../assets/images/The Shore Cafe/Christmas/*.webp', {
  eager: true,
  import: 'default',
})

function buildCategoryItems(modules, category, enPrefix, kmPrefix) {
  return Object.entries(modules)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([pathKey, src], idx) => ({
      id: `shore-${category}-${String(idx + 1).padStart(2, '0')}`,
      file: pathKey.split('/').pop(),
      category,
      src,
      alt: {
        en: `The Shore Café — ${enPrefix}`,
        km: `The Shore Café — ${kmPrefix}`,
      },
      badge: {
        en: enPrefix,
        km: kmPrefix,
      },
    }))
}

const foodItems = buildCategoryItems(foodModules, 'food', 'Food Menu', 'ម៉ឺនុយម្ហូប')
const drinkItems = buildCategoryItems(drinkModules, 'drinks', 'Drinks', 'ភេសជ្ជៈ')
const specialItems = buildCategoryItems(specialModules, 'specials', 'Specials', 'មុខម្ហូបពិសេស')

const allMenuItems = [...foodItems, ...drinkItems, ...specialItems]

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
    label: isKhmer.value ? 'មុខម្ហូបពិសេស' : 'Specials',
    count: specialItems.length,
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
      ? 'The Shore Café — ម៉ឺនុយផ្លូវការ'
      : 'The Shore Café — Official Menu',
  })),
)

function openFullscreen(idx) {
  viewerIndex.value = idx
  viewerOpen.value = true
}
</script>

<template>
  <div class="scm-wrap">
    <!-- HEADER -->
    <div class="scm-head">
      <div class="scm-head-copy">
        <span class="scm-kicker">
          {{ isKhmer ? 'ម៉ឺនុយផ្លូវការ · The Shore Café' : 'Official Menu · The Shore Café' }}
        </span>
        <h2>
          {{
            isKhmer
              ? 'ម៉ឺនុយម្ហូប និងភេសជ្ជៈ The Shore Café'
              : 'The Shore Café — Food & Drinks Menu'
          }}
        </h2>
      </div>

      <span class="scm-count-pill">
        {{
          isKhmer
            ? `${visibleItems.length} ម៉ឺនុយ`
            : `${visibleItems.length} Menu Pages`
        }}
      </span>
    </div>

    <!-- CATEGORY FILTER PILLS (MOBILE-FRIENDLY SCROLLABLE BAR) -->
    <div
      class="scm-filter-bar"
      role="tablist"
      :aria-label="isKhmer ? 'ប្រភេទម៉ឺនុយ The Shore Café' : 'The Shore Café menu categories'"
    >
      <button
        v-for="cat in categories"
        :key="cat.key"
        type="button"
        role="tab"
        :aria-selected="activeCategory === cat.key"
        class="scm-filter-pill"
        :class="{ 'is-active': activeCategory === cat.key }"
        @click="activeCategory = cat.key"
      >
        <span>{{ cat.label }}</span>
        <span class="scm-filter-count">{{ cat.count }}</span>
      </button>
    </div>

    <!-- 1 BIG FRAME PER 1 MENU (OPTIMIZED FOR MOBILE VIEWING, ZERO CROP) -->
    <div class="scm-single-column">
      <article
        v-for="(item, idx) in visibleItems"
        :key="item.id"
        class="scm-menu-frame"
      >
        <button
          type="button"
          class="scm-frame-btn"
          :aria-label="isKhmer ? item.alt.km : item.alt.en"
          @click="openFullscreen(idx)"
        >
          <div class="scm-poster-stage">
            <img
              :src="item.src"
              :alt="isKhmer ? item.alt.km : item.alt.en"
              :loading="idx < 2 ? 'eager' : 'lazy'"
              decoding="async"
            />
          </div>

          <div class="scm-frame-footer">
            <span class="scm-category-badge">
              {{ isKhmer ? item.badge.km : item.badge.en }}
            </span>
            <span class="scm-zoom-hint">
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
      :title="isKhmer ? 'ម៉ឺនុយ The Shore Café' : 'The Shore Café Official Menu'"
      @close="viewerOpen = false"
      @update:index="viewerIndex = $event"
    />
  </div>
</template>

<style scoped>
.scm-wrap {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.scm-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 14px;
  flex-wrap: wrap;
  padding-bottom: 16px;
  border-bottom: 1px solid #ece3d2;
}

.scm-kicker {
  display: block;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #8c6623;
  margin-bottom: 5px;
}

html[lang='km'] .scm-kicker {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.88rem;
}

.scm-head-copy h2 {
  font-size: clamp(1.34rem, 2.5vw, 1.96rem);
  color: #481d29;
  line-height: 1.3;
  margin: 0;
}

html[lang='km'] .scm-head-copy h2 {
  line-height: 1.54;
}

.scm-count-pill {
  padding: 6px 14px;
  border-radius: 999px;
  background-color: #faf6ee;
  border: 1px solid #e4d8c1;
  font-size: 0.82rem;
  font-weight: 700;
  color: #8c6623;
}

/* CATEGORY FILTER BAR */
.scm-filter-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
}

.scm-filter-pill {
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

.scm-filter-pill:hover {
  border-color: #c59b49;
  transform: translateY(-1px);
}

.scm-filter-pill.is-active {
  background-color: #481d29;
  border-color: #481d29;
  color: #faf6ee;
}

.scm-filter-count {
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

.scm-filter-pill.is-active .scm-filter-count {
  background-color: rgba(250, 246, 238, 0.2);
  color: #f6e7c5;
}

/* 1 BIG FRAME FOR 1 MENU — SINGLE-COLUMN MOBILE-FIRST VERTICAL STACK */
.scm-single-column {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  width: 100%;
}

.scm-menu-frame {
  width: 100%;
  max-width: 540px;
}

.scm-frame-btn {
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

.scm-frame-btn:hover {
  transform: translateY(-3px);
  border-color: #c59b49;
  box-shadow: 0 22px 48px rgba(72, 29, 41, 0.15);
}

.scm-poster-stage {
  width: 100%;
  border-radius: 14px;
  overflow: hidden;
  background-color: #fbf8f3;
  border: 1px solid rgba(166, 124, 53, 0.2);
}

.scm-poster-stage img {
  width: 100%;
  height: auto;
  display: block;
}

.scm-frame-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 6px 2px;
}

.scm-category-badge {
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

.scm-zoom-hint {
  font-size: 0.76rem;
  font-weight: 700;
  color: #481d29;
  opacity: 0.76;
}

/* MOBILE PHONES: EDGE-TO-EDGE FULL BIG FRAME EXPERIENCE */
@media (max-width: 640px) {
  .scm-wrap {
    gap: 16px;
  }

  .scm-filter-bar {
    justify-content: flex-start;
    flex-wrap: nowrap;
    overflow-x: auto;
    padding-bottom: 4px;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }

  .scm-filter-bar::-webkit-scrollbar {
    display: none;
  }

  .scm-filter-pill {
    flex: 0 0 auto;
    padding: 7px 14px;
    font-size: 0.8rem;
  }

  .scm-single-column {
    gap: 18px;
  }

  .scm-menu-frame {
    max-width: 100%;
    width: calc(100% + 12px);
    margin-inline: -6px;
  }

  .scm-frame-btn {
    padding: 6px;
    border-radius: 16px;
    box-shadow: 0 10px 26px rgba(72, 29, 41, 0.1);
  }

  .scm-poster-stage {
    border-radius: 11px;
  }

  .scm-frame-footer {
    padding: 8px 4px 2px;
  }
}
</style>
