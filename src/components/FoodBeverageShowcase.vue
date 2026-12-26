<script setup>
import { ref, computed, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { foodBeverageCategories } from '@/data/cms/lifestyleResortFoodBeverage'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'
import BaseCategoryFilter from '@/components/BaseCategoryFilter.vue'

const props = defineProps({
  outletSlug: {
    type: String,
    default: '',
  },
  embedded: {
    type: Boolean,
    default: false,
  },
  showAllByDefault: {
    type: Boolean,
    default: false,
  },
})

const { isKhmer, t, lp } = useSiteLocale()

const INITIAL_VISIBLE = 8

const isSingleOutlet = computed(() => Boolean(props.outletSlug))
const activeCategorySlug = ref(props.outletSlug || foodBeverageCategories[0]?.slug || '')

function getDefaultSubgroup(slug) {
  const cat = foodBeverageCategories.find((c) => c.slug === slug) || foodBeverageCategories[0]
  return cat?.subgroups?.[0]?.id || 'all'
}

const activeSubgroup = ref(getDefaultSubgroup(activeCategorySlug.value))
const showAll = ref(props.showAllByDefault)

const lightboxOpen = ref(false)
const lightboxIndex = ref(0)

watch(
  () => props.outletSlug,
  (slug) => {
    if (slug) {
      activeCategorySlug.value = slug
      activeSubgroup.value = getDefaultSubgroup(slug)
      showAll.value = props.showAllByDefault
    }
  },
)

const activeCategory = computed(
  () =>
    foodBeverageCategories.find((c) => c.slug === activeCategorySlug.value) ||
    foodBeverageCategories[0],
)

const filteredItems = computed(() => {
  const cat = activeCategory.value
  if (!cat) return []
  if (!cat.subgroups?.length || activeSubgroup.value === 'all') {
    return cat.items
  }
  return cat.items.filter((item) => item.group === activeSubgroup.value)
})

const visibleItems = computed(() => {
  if (showAll.value || filteredItems.value.length <= INITIAL_VISIBLE) {
    return filteredItems.value
  }
  return filteredItems.value.slice(0, INITIAL_VISIBLE)
})

const viewerItems = computed(() =>
  filteredItems.value.map((item) => ({
    id: item.id,
    src: item.src,
    alt: t(item.label),
    caption: t(item.label),
    eyebrow: activeCategory.value ? t(activeCategory.value.name) : '',
  })),
)

const outletFilterOptions = computed(() =>
  foodBeverageCategories.map((cat) => ({
    id: cat.slug,
    label: t(cat.name),
    count: cat.items.length,
  })),
)

const subgroupFilterOptions = computed(() =>
  (activeCategory.value?.subgroups || []).map((sub) => ({
    id: sub.id,
    label: t(sub.label),
    count: sub.count,
  })),
)

function selectCategory(slug) {
  if (activeCategorySlug.value === slug) return
  activeCategorySlug.value = slug
  activeSubgroup.value = getDefaultSubgroup(slug)
  showAll.value = props.showAllByDefault
}

function selectSubgroup(subId) {
  activeSubgroup.value = subId
  showAll.value = props.showAllByDefault
}

function openLightbox(idx) {
  lightboxIndex.value = idx
  lightboxOpen.value = true
}

function closeLightbox() {
  lightboxOpen.value = false
}

watch(filteredItems, () => {
  if (lightboxOpen.value) closeLightbox()
})
</script>

<template>
  <section
    id="food-beverage"
    :class="[
      embedded ? 'fb-embedded' : 'section fb-section',
      { 'fb-compact-top': isSingleOutlet },
    ]"
  >
    <div :class="embedded ? '' : 'container'">
      <div v-if="!isSingleOutlet" class="fb-header">
        <div>
          <span class="eyebrow">
            {{ isKhmer ? 'អាហារ និងភេសជ្ជៈតាមប្រភេទ' : 'Food & Beverage Collection' }}
          </span>
          <h2 class="fb-title">
            {{
              isKhmer
                ? 'រូបភាព និងមុខម្ហូបតាមប្រភេទភោជនីយដ្ឋានទាំង ៦'
                : 'Browse Photos & Menus by Dining Category'
            }}
          </h2>
          <p class="fb-lead">
            {{
              isKhmer
                ? 'ជ្រើសរើសប្រភេទភោជនីយដ្ឋាន ឬកាហ្វេខាងក្រោម ដើម្បីមើលបរិយាកាស និងមុខម្ហូបពិសេសជាក់ស្តែង។ ចុចលើរូបភាពណាមួយដើម្បីពង្រីកមើលឱ្យច្បាស់។'
                : 'Select any dining brand below to browse real venue photography, signature dishes and menus. Tap any image to view full screen.'
            }}
          </p>
        </div>
      </div>

      <!-- 6 CATEGORY TABS (Desktop: Editorial Underline · Mobile: Luxury Dropdown) -->
      <BaseCategoryFilter
        v-if="!isSingleOutlet"
        :options="outletFilterOptions"
        :model-value="activeCategory?.slug || ''"
        :aria-label="isKhmer ? 'ប្រភេទអាហារ និងភេសជ្ជៈ' : 'Food and Beverage categories'"
        :mobile-label="isKhmer ? 'ជ្រើសរើសភោជនីយដ្ឋាន' : 'Dining Brand'"
        @update:model-value="selectCategory"
      />

      <!-- ACTIVE CATEGORY DETAILS PANEL -->
      <div v-if="activeCategory" class="fb-panel" :class="{ 'fb-panel-compact': isSingleOutlet }">
        <div v-if="!isSingleOutlet" class="fb-panel-head">
          <div class="fb-panel-info">
            <div v-if="activeCategory.cuisine?.en" class="fb-panel-kicker">
              <span class="fb-cuisine">
                {{ t(activeCategory.cuisine) }}
              </span>
            </div>
            <h3>{{ t(activeCategory.name) }}</h3>
            <p class="fb-concept">{{ t(activeCategory.subtitle) }}</p>
            <p v-if="activeCategory.hours?.en" class="fb-hours">{{ t(activeCategory.hours) }}</p>
          </div>

          <div class="fb-panel-actions">
            <RouterLink :to="lp(activeCategory.outletPath)" class="btn btn-outline-burgundy">
              {{ isKhmer ? 'ព័ត៌មានលម្អិតហាង' : 'Outlet Details' }} →
            </RouterLink>
            <RouterLink
              :to="{ path: lp('/contact/restaurant'), query: activeCategory.bookingQuery }"
              class="btn btn-burgundy"
            >
              {{ isKhmer ? 'កក់តុអាហារ' : 'Reserve a Table' }}
            </RouterLink>
          </div>
        </div>

        <!-- OPTIONAL SUB-CATEGORY FILTER (Desktop: Underline Tabs · Mobile: Luxury Dropdown) -->
        <BaseCategoryFilter
          v-if="activeCategory.subgroups?.length"
          :options="subgroupFilterOptions"
          :model-value="activeSubgroup"
          :aria-label="isKhmer ? 'ប្រភេទរូបភាព' : 'Photo categories'"
          :mobile-label="isKhmer ? 'ជ្រើសរើសប្រភេទ' : 'Filter View'"
          @update:model-value="selectSubgroup"
        />

        <!-- GALLERY GRID -->
        <div class="fb-grid">
          <button
            v-for="(item, idx) in visibleItems"
            :key="item.id"
            type="button"
            class="fb-card"
            :class="`frame-${item.frame}`"
            @click="openLightbox(idx)"
          >
            <div class="fb-media">
              <img :src="item.src" :alt="t(item.label)" loading="lazy" decoding="async" />
              <span class="fb-zoom-chip" aria-hidden="true">
                {{ isKhmer ? 'ពង្រីក' : 'View' }}
              </span>
            </div>
          </button>
        </div>

        <!-- SHOW MORE / SHOW FEWER -->
        <div v-if="!showAllByDefault && filteredItems.length > INITIAL_VISIBLE" class="fb-more-wrap">
          <button type="button" class="btn btn-outline-burgundy" @click="showAll = !showAll">
            {{
              showAll
                ? isKhmer
                  ? 'បង្ហាញតិចជាងមុន'
                  : 'Show Fewer Photos'
                : isKhmer
                  ? `មើលរូបភាពទាំងអស់ (${filteredItems.length} រូប)`
                  : `View All ${filteredItems.length} Photos`
            }}
          </button>
        </div>
      </div>
    </div>

    <!-- VERTICAL SCROLL IMAGE VIEWER -->
    <BaseVerticalImageViewer
      :open="lightboxOpen"
      :items="viewerItems"
      :initial-index="lightboxIndex"
      :title="activeCategory ? t(activeCategory.name) : ''"
      @close="closeLightbox"
      @update:index="lightboxIndex = $event"
    />
  </section>
</template>

<style scoped>
.fb-section {
  background-color: #ffffff;
}

.fb-embedded {
  margin-top: 44px;
}

.fb-embedded.fb-compact-top {
  margin-top: 0;
}

.fb-panel.fb-panel-compact {
  background-color: transparent;
  border: none;
  border-radius: 0;
  padding: 0;
}

.fb-header {
  margin-bottom: 28px;
}

.fb-title {
  font-size: clamp(1.65rem, 3vw, 2.4rem);
  color: #481d29;
  margin: 10px 0 12px;
}

.fb-lead {
  max-width: 720px;
  font-size: 0.96rem;
  color: #52464c;
}

/* CATEGORY TABS */
.fb-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 24px;
}

.fb-tab {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 9px 16px;
  border-radius: 999px;
  border: 1px solid #dfd3be;
  background-color: #faf7f1;
  color: #481d29;
  font-size: 0.86rem;
  font-weight: 700;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.fb-tab:hover {
  border-color: #a67c35;
  transform: translateY(-1px);
}

.fb-tab.active {
  background-color: #481d29;
  border-color: #481d29;
  color: #ffffff;
}

.fb-tab-num {
  font-size: 0.74rem;
  font-weight: 800;
  color: #a67c35;
}

.fb-tab.active .fb-tab-num {
  color: #e2be76;
}

.fb-tab-count {
  padding: 2px 8px;
  border-radius: 999px;
  background-color: rgba(72, 29, 41, 0.08);
  color: #481d29;
  font-size: 0.72rem;
  font-weight: 700;
}

.fb-tab.active .fb-tab-count {
  background-color: rgba(226, 190, 118, 0.22);
  color: #f7f2e8;
}

/* ACTIVE PANEL */
.fb-panel {
  background-color: #faf7f1;
  border: none;
  border-radius: 18px;
  padding: clamp(20px, 3vw, 32px);
}

.fb-panel-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
  flex-wrap: wrap;
  padding-bottom: 22px;
  margin-bottom: 22px;
  border-bottom: 1px solid #e6dcc8;
}

.fb-panel-kicker {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}

.fb-badge {
  display: inline-grid;
  place-items: center;
  min-width: 28px;
  height: 24px;
  padding: 0 8px;
  border-radius: 999px;
  background-color: #481d29;
  color: #e2be76;
  font-size: 0.72rem;
  font-weight: 800;
}

.fb-cuisine {
  font-size: 0.78rem;
  font-weight: 700;
  color: #7f5a1b;
}

.fb-panel-info h3 {
  font-size: clamp(1.35rem, 2.4vw, 1.85rem);
  color: #481d29;
  margin-bottom: 6px;
}

.fb-concept {
  font-size: 0.94rem;
  color: #44383e;
  max-width: 600px;
}

.fb-hours {
  margin-top: 6px;
  font-size: 0.8rem;
  font-weight: 600;
  color: #7f5a1b;
}

.fb-panel-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

/* SUB-TABS */
.fb-subtabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.fb-subtab {
  min-height: 36px;
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid #d9cbb3;
  background-color: var(--card-surface-solid);
  color: #481d29;
  font-size: 0.8rem;
  font-weight: 600;
  transition: background-color 0.18s ease, color 0.18s ease, border-color 0.18s ease;
}

.fb-subtab.active,
.fb-subtab:hover {
  background-color: #a67c35;
  border-color: #a67c35;
  color: #ffffff;
}

/* GALLERY GRID */
.fb-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  align-items: start;
}

.fb-card {
  width: 100%;
  border: none;
  border-radius: 12px;
  overflow: hidden;
  background: var(--card-surface);
  padding: 0;
  text-align: left;
  box-shadow: 0 6px 18px rgba(72, 29, 41, 0.06);
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.fb-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 28px rgba(72, 29, 41, 0.14);
}

.fb-media {
  position: relative;
  width: 100%;
  background-color: #efe7d8;
  overflow: hidden;
}

.fb-card.frame-photo .fb-media {
  aspect-ratio: 4 / 3;
}

.fb-card.frame-poster .fb-media {
  aspect-ratio: 9 / 16;
}

.fb-card.frame-contain-tall .fb-media {
  aspect-ratio: 4 / 5;
  background-color: #2c141c;
}

.fb-card.frame-contain-wide .fb-media {
  aspect-ratio: 4 / 3;
  background-color: #f3ece0;
}

.fb-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;
}

.fb-card.frame-contain-wide .fb-media img,
.fb-card.frame-contain-tall .fb-media img {
  object-fit: contain;
}

.fb-card:hover .fb-media img {
  transform: scale(1.03);
}

.fb-zoom-chip {
  position: absolute;
  right: 10px;
  bottom: 10px;
  padding: 4px 10px;
  border-radius: 999px;
  background-color: rgba(34, 14, 21, 0.82);
  color: #f7f2e8;
  font-size: 0.72rem;
  font-weight: 700;
  backdrop-filter: blur(4px);
}

.fb-more-wrap {
  display: flex;
  justify-content: center;
  margin-top: 26px;
}

/* LIGHTBOX */
.fb-lightbox {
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

.fb-lb-top {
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

.fb-lb-title {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.fb-lb-cat {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #e2be76;
}

.fb-lb-caption {
  font-size: 0.9rem;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fb-lb-close {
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

.fb-lb-close:hover {
  background-color: rgba(255, 255, 255, 0.26);
}

.fb-lb-stage {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.fb-lb-img {
  max-width: min(92vw, 1180px);
  max-height: 82dvh;
  object-fit: contain;
  border-radius: 10px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.55);
}

.fb-lb-nav {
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

.fb-lb-nav:hover {
  background-color: rgba(255, 255, 255, 0.28);
}

.fb-lb-nav.prev {
  left: 16px;
}

.fb-lb-nav.next {
  right: 16px;
}

.fb-lb-counter {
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
  .fb-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .fb-tabs,
  .fb-subtabs {
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    padding-bottom: 4px;
  }

  .fb-tabs::-webkit-scrollbar,
  .fb-subtabs::-webkit-scrollbar {
    display: none;
  }

  .fb-tab,
  .fb-subtab {
    flex-shrink: 0;
    white-space: nowrap;
  }

  .fb-grid,
  .fb-grid.fb-grid-compact {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .fb-card.frame-contain-wide .fb-media,
  .fb-card.frame-contain-tall .fb-media {
    aspect-ratio: auto;
  }

  .fb-card.frame-contain-wide .fb-media img,
  .fb-card.frame-contain-tall .fb-media img {
    height: auto;
  }
}

@media (max-width: 600px) {
  .fb-panel {
    padding: 20px 18px;
    border-radius: 16px;
  }

  .fb-panel-actions {
    width: 100%;
    flex-direction: column;
  }

  .fb-panel-actions .btn {
    width: 100%;
  }

  .fb-lb-nav {
    width: 38px;
    height: 38px;
    font-size: 1.45rem;
  }

  .fb-lb-nav.prev {
    left: 8px;
  }

  .fb-lb-nav.next {
    right: 8px;
  }
}
</style>
