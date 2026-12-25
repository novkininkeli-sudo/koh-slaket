<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { pressMainEvents } from '@/data/cms/pressMainEventsData'
import { useSiteLocale } from '@/composables/useSiteLocale'

const { isKhmer, t, lp } = useSiteLocale()

const MONTH_INDEX = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11,
}

const SHORT_MONTH_NAMES = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  km: ['មករា', 'កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា', 'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា', 'ធ្នូ'],
}

function parseMonthKey(id) {
  const m = String(id).match(/^(\d{2})-([a-z]{3})-(\d{4})$/i)
  if (!m) return null
  const month = MONTH_INDEX[m[2].toLowerCase()]
  const year = Number(m[3])
  if (month === undefined || Number.isNaN(year)) return null
  return {
    key: `${year}-${String(month + 1).padStart(2, '0')}`,
    year,
    month,
  }
}

const monthBuckets = (() => {
  const map = new Map()
  for (const ev of pressMainEvents) {
    const parsed = parseMonthKey(ev.id)
    if (!parsed) continue
    if (!map.has(parsed.key)) {
      map.set(parsed.key, { ...parsed, count: 0 })
    }
    map.get(parsed.key).count += 1
  }
  return Array.from(map.values()).sort((a, b) => b.key.localeCompare(a.key))
})()

const activeMonthKey = ref('all')
const showAllStories = ref(false)
const INITIAL_VISIBLE = 6

const filteredStories = computed(() => {
  if (activeMonthKey.value === 'all') return pressMainEvents
  return pressMainEvents.filter((ev) => parseMonthKey(ev.id)?.key === activeMonthKey.value)
})

const visibleStories = computed(() => {
  if (showAllStories.value || activeMonthKey.value !== 'all') {
    return filteredStories.value
  }
  return filteredStories.value.slice(0, INITIAL_VISIBLE)
})

const hiddenCount = computed(() =>
  activeMonthKey.value === 'all'
    ? Math.max(0, filteredStories.value.length - INITIAL_VISIBLE)
    : 0,
)

function shortMonthLabel(m) {
  return (isKhmer.value ? SHORT_MONTH_NAMES.km : SHORT_MONTH_NAMES.en)[m]
}

function summaryExcerpt(ev) {
  const paras = isKhmer.value ? ev.paragraphs.km : ev.paragraphs.en
  return paras?.[0] || ''
}

function selectMonth(key) {
  activeMonthKey.value = key
  showAllStories.value = false
}
</script>

<template>
  <div class="pm-wrap">
    <!-- 1. CLEAN EDITORIAL HEADER (NO BORDERED PILL) -->
    <header class="pm-head">
      <div>
        <span class="eyebrow">
          {{ isKhmer ? 'សេចក្ដីប្រកាសព័ត៌មាន និងព្រឹត្តិការណ៍សំខាន់ៗ' : 'Press Releases & Main Events' }}
        </span>
        <h2>
          {{
            isKhmer
              ? 'ព័ត៌មានផ្លូវការ និងសកម្មភាពសំខាន់ៗរបស់កោះស្លាកែត និងគូព្រេងព្រឹទ្ធ'
              : 'Official Press Highlights & Major Events'
          }}
        </h2>
      </div>

      <div class="pm-head-stat">
        <span class="pm-stat-num">{{ filteredStories.length }}</span>
        <span class="pm-stat-label">
          {{ isKhmer ? 'អត្ថបទផ្លូវការ' : 'Press Stories' }}
        </span>
      </div>
    </header>

    <!-- 2. CLEAN SINGLE-ROW UNDERLINE MONTH TABS -->
    <div
      class="pm-month-bar"
      role="tablist"
      :aria-label="isKhmer ? 'ជ្រើសរើសខែ' : 'Filter press releases by month'"
    >
      <button
        type="button"
        role="tab"
        class="pm-month-tab"
        :class="{ 'is-active': activeMonthKey === 'all' }"
        :aria-selected="activeMonthKey === 'all'"
        @click="selectMonth('all')"
      >
        <span>{{ isKhmer ? 'ទាំងអស់' : 'All Releases' }}</span>
        <span class="pm-tab-count">{{ pressMainEvents.length }}</span>
      </button>

      <button
        v-for="m in monthBuckets"
        :key="m.key"
        type="button"
        role="tab"
        class="pm-month-tab"
        :class="{ 'is-active': activeMonthKey === m.key }"
        :aria-selected="activeMonthKey === m.key"
        @click="selectMonth(m.key)"
      >
        <span>{{ shortMonthLabel(m.month) }} {{ m.year }}</span>
        <span class="pm-tab-count">{{ m.count }}</span>
      </button>
    </div>

    <!-- 3. OCIC-STYLE HORIZONTAL EDITORIAL PRESS LIST — CLICKS OPEN FULL PAGE -->
    <Transition name="pm-fade" mode="out-in">
      <div :key="activeMonthKey" class="pm-list-wrap">
        <div class="pm-editorial-list">
          <RouterLink
            v-for="ev in visibleStories"
            :key="ev.id"
            :to="lp(`/events/${ev.id}`)"
            class="pm-story-row"
            :aria-label="t(ev.title)"
          >
            <!-- LEFT: BRAND TAG + VERTICAL ACCENT LINE TEXT BLOCK -->
            <div class="pm-row-copy">
              <div class="pm-row-top">
                <span class="pm-row-tag">
                  {{ t(ev.badge) || (isKhmer ? 'ព័ត៌មាន' : 'Press') }}
                </span>
                <span v-if="ev.photos.length > 1" class="pm-row-photos">
                  {{
                    isKhmer
                      ? `${ev.photos.length} រូបភាព`
                      : `${ev.photos.length} Photos`
                  }}
                </span>
              </div>

              <div class="pm-row-accent-block">
                <span class="pm-row-date">{{ t(ev.dateLabel) }}</span>
                <h3 class="pm-row-title">{{ t(ev.title) }}</h3>
                <p class="pm-row-excerpt">{{ summaryExcerpt(ev) }}</p>
                <span class="pm-row-more">
                  <span>{{ isKhmer ? 'អានសេចក្ដីប្រកាសពេញ' : 'Read Full Press Release' }}</span>
                  <span class="pm-row-arrow" aria-hidden="true">→</span>
                </span>
              </div>
            </div>

            <!-- RIGHT: LARGE CLEAN UNOBSTRUCTED PHOTOGRAPH -->
            <div class="pm-row-media">
              <img
                v-if="ev.cover"
                :src="ev.cover"
                :alt="t(ev.title)"
                loading="lazy"
                decoding="async"
              />
            </div>
          </RouterLink>
        </div>

        <div v-if="hiddenCount > 0" class="pm-expand-row">
          <button
            type="button"
            class="pm-expand-btn"
            @click="showAllStories = !showAllStories"
          >
            <template v-if="!showAllStories">
              {{
                isKhmer
                  ? `បង្ហាញព័ត៌មានបន្ថែម (+${hiddenCount})`
                  : `Show ${hiddenCount} More Press Stories`
              }}
            </template>
            <template v-else>
              {{ isKhmer ? 'បង្ហាញតិចវិញ' : 'Show Fewer Stories' }}
            </template>
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.pm-wrap {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

/* 1. EDITORIAL HEADER */
.pm-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 18px 28px;
  flex-wrap: wrap;
}

.pm-head h2 {
  font-family: var(--font-display-en);
  font-size: clamp(1.48rem, 2.6vw, 2.15rem);
  font-weight: 600;
  color: #481d29;
  line-height: 1.26;
  margin: 8px 0 0;
}

html[lang='km'] .pm-head h2 {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.22rem, 2.2vw, 1.72rem);
  line-height: 1.6;
  letter-spacing: 0;
}

.pm-head-stat {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  padding-left: 22px;
  border-left: 1px solid rgba(166, 124, 53, 0.32);
}

.pm-stat-num {
  font-family: var(--font-display-en);
  font-size: 1.75rem;
  font-weight: 700;
  line-height: 1;
  color: #481d29;
}

.pm-stat-label {
  font-size: 0.82rem;
  font-weight: 600;
  color: #8a6424;
  white-space: nowrap;
}

/* 2. SINGLE-ROW MONTH FILTER TABS */
.pm-month-bar {
  display: flex;
  align-items: center;
  gap: clamp(18px, 2.5vw, 32px);
  border-bottom: 1px solid rgba(166, 124, 53, 0.28);
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.pm-month-bar::-webkit-scrollbar {
  display: none;
}

.pm-month-tab {
  position: relative;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 4px 0 14px;
  border: none;
  background: transparent;
  color: #6b5c61;
  font-size: 0.88rem;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.2s ease;
}

.pm-month-tab::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2.5px;
  background: #a67c35;
  transform: scaleX(0);
  transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
}

.pm-month-tab:hover {
  color: #481d29;
}

.pm-month-tab.is-active {
  color: #481d29;
  font-weight: 700;
}

.pm-month-tab.is-active::after {
  transform: scaleX(1);
}

.pm-tab-count {
  font-size: 0.75rem;
  font-weight: 700;
  color: #8a6424;
}

/* 3. OCIC-STYLE HORIZONTAL EDITORIAL PRESS LIST */
.pm-list-wrap {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.pm-editorial-list {
  display: flex;
  flex-direction: column;
}

.pm-story-row {
  display: grid;
  grid-template-columns: minmax(0, 0.94fr) minmax(0, 1.06fr);
  gap: clamp(28px, 4.8vw, 64px);
  align-items: stretch;
  padding: clamp(32px, 4.5vw, 52px) 0;
  border-bottom: 1px solid rgba(166, 124, 53, 0.22);
  color: inherit;
  text-decoration: none;
}

.pm-story-row:first-child {
  padding-top: 10px;
}

.pm-story-row:last-child {
  border-bottom: none;
  padding-bottom: 12px;
}

.pm-row-copy {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
  padding: 2px 0;
}

.pm-row-top {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.pm-row-tag {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 96px;
  padding: 6px 18px;
  border-radius: 3px;
  background-color: #481d29;
  color: #f3dc9f;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  transition: background-color 0.22s ease;
}

html[lang='km'] .pm-row-tag {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.8rem;
  font-weight: 600;
}

.pm-story-row:hover .pm-row-tag {
  background-color: #5e2737;
}

.pm-row-photos {
  font-size: 0.78rem;
  font-weight: 600;
  color: #8a6424;
}

.pm-row-accent-block {
  margin: auto 0;
  padding: 4px 0 4px 20px;
  border-left: 2.5px solid #a67c35;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: border-color 0.25s ease;
}

.pm-story-row:hover .pm-row-accent-block {
  border-left-color: #481d29;
}

.pm-row-date {
  font-size: 0.84rem;
  font-weight: 600;
  color: #8a6424;
}

.pm-row-title {
  margin: 0;
  font-family: var(--font-display-en);
  font-size: clamp(1.26rem, 2vw, 1.62rem);
  font-weight: 600;
  color: #272024;
  line-height: 1.32;
  transition: color 0.22s ease;
}

html[lang='km'] .pm-row-title {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.1rem, 1.75vw, 1.4rem);
  line-height: 1.62;
  letter-spacing: 0;
}

.pm-story-row:hover .pm-row-title {
  color: #481d29;
}

.pm-row-excerpt {
  margin: 2px 0 0;
  font-size: 0.92rem;
  color: #52464c;
  line-height: 1.82;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

html[lang='km'] .pm-row-excerpt {
  font-size: 0.92rem;
  line-height: 1.94;
  text-align: left;
}

.pm-row-more {
  margin-top: 6px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.84rem;
  font-weight: 700;
  color: #8a6424;
  transition: color 0.22s ease;
}

.pm-row-arrow {
  transition: transform 0.22s ease;
}

.pm-story-row:hover .pm-row-more {
  color: #481d29;
}

.pm-story-row:hover .pm-row-arrow {
  transform: translateX(4px);
}

.pm-row-media {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: 12px;
  overflow: hidden;
  background: var(--card-surface-solid, #f3e8d2);
  box-shadow: 0 14px 36px rgba(38, 11, 20, 0.1);
  transition: box-shadow 0.3s ease, transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.pm-story-row:hover .pm-row-media {
  transform: translateY(-2px);
  box-shadow: 0 22px 48px rgba(38, 11, 20, 0.16);
}

.pm-row-media img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 22%;
  display: block;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

.pm-story-row:hover .pm-row-media img {
  transform: scale(1.04);
}

.pm-expand-row {
  display: flex;
  justify-content: center;
}

.pm-expand-btn {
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

.pm-expand-btn:hover {
  background: #481d29;
  color: #e8ca89;
  transform: translateY(-2px);
  box-shadow: 0 14px 28px rgba(72, 29, 41, 0.22);
}

/* Transitions */
.pm-fade-enter-active {
  transition: opacity 0.26s ease, transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
}

.pm-fade-leave-active {
  transition: opacity 0.14s ease;
}

.pm-fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.pm-fade-leave-to {
  opacity: 0;
}

@media (max-width: 900px) {
  .pm-story-row {
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 28px 0;
  }

  .pm-row-media {
    order: -1;
  }

  .pm-row-copy {
    gap: 16px;
  }

  .pm-head-stat {
    padding-left: 0;
    border-left: none;
  }
}

@media (max-width: 640px) {
  .pm-story-row {
    gap: 16px;
    padding: 22px 0;
  }

  .pm-row-copy {
    gap: 12px;
  }

  .pm-row-accent-block {
    padding-left: 13px;
  }

  .pm-row-media {
    border-radius: 11px;
  }

  .pm-expand-btn {
    width: 100%;
  }
}
</style>
