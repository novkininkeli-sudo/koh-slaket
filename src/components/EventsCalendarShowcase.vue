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

function parseEventDate(id) {
  const m = String(id).match(/^(\d{2})-([a-z]{3})-(\d{4})$/i)
  if (!m) return null
  const day = Number(m[1])
  const month = MONTH_INDEX[m[2].toLowerCase()]
  const year = Number(m[3])
  if (Number.isNaN(day) || month === undefined || Number.isNaN(year)) return null
  const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  const monthKey = `${year}-${String(month + 1).padStart(2, '0')}`
  return { year, month, day, iso, monthKey }
}

const eventsWithDates = pressMainEvents
  .map((ev) => ({
    ...ev,
    parsedDate: parseEventDate(ev.id),
  }))
  .filter((ev) => ev.parsedDate !== null)
  .sort((a, b) => b.parsedDate.iso.localeCompare(a.parsedDate.iso))

const eventMonths = (() => {
  const map = new Map()
  for (const ev of eventsWithDates) {
    const { year, month, monthKey } = ev.parsedDate
    if (!map.has(monthKey)) {
      map.set(monthKey, { key: monthKey, year, month, count: 0 })
    }
    map.get(monthKey).count += 1
  }
  return Array.from(map.values()).sort((a, b) => b.key.localeCompare(a.key))
})()

const activeMonthKey = ref('all')
const showAllRows = ref(false)

const INITIAL_VISIBLE = 6

const filteredEvents = computed(() =>
  activeMonthKey.value === 'all'
    ? eventsWithDates
    : eventsWithDates.filter((ev) => ev.parsedDate.monthKey === activeMonthKey.value),
)

const visibleEvents = computed(() => {
  if (showAllRows.value || activeMonthKey.value !== 'all') {
    return filteredEvents.value
  }
  return filteredEvents.value.slice(0, INITIAL_VISIBLE)
})

const hiddenCount = computed(() =>
  activeMonthKey.value === 'all'
    ? Math.max(0, filteredEvents.value.length - INITIAL_VISIBLE)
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
  showAllRows.value = false
}
</script>

<template>
  <div class="ec-wrap">
    <!-- 1. CLEAN EDITORIAL HEADER -->
    <header class="ec-head">
      <div>
        <span class="eyebrow">
          {{ isKhmer ? 'ព្រឹត្តិការណ៍ផ្លូវការ' : 'Official Events Archive' }}
        </span>
        <h2>
          {{
            isKhmer
              ? 'ព្រឹត្តិការណ៍ និងសកម្មភាពសំខាន់ៗរបស់កោះស្លាកែត'
              : 'Events & Key Gatherings at Koh Slaket'
          }}
        </h2>
      </div>

      <div class="ec-head-stat">
        <span class="ec-stat-num">{{ filteredEvents.length }}</span>
        <span class="ec-stat-label">
          {{ isKhmer ? 'ព្រឹត្តិការណ៍' : 'Events' }}
        </span>
      </div>
    </header>

    <!-- 2. SINGLE-ROW MONTH FILTER TABS -->
    <div
      class="ec-month-bar"
      role="tablist"
      :aria-label="isKhmer ? 'ជ្រើសរើសខែ' : 'Filter events by month'"
    >
      <button
        type="button"
        role="tab"
        class="ec-month-tab"
        :class="{ 'is-active': activeMonthKey === 'all' }"
        :aria-selected="activeMonthKey === 'all'"
        @click="selectMonth('all')"
      >
        <span>{{ isKhmer ? 'ទាំងអស់' : 'All Events' }}</span>
        <span class="ec-tab-count">{{ eventsWithDates.length }}</span>
      </button>

      <button
        v-for="m in eventMonths"
        :key="m.key"
        type="button"
        role="tab"
        class="ec-month-tab"
        :class="{ 'is-active': activeMonthKey === m.key }"
        :aria-selected="activeMonthKey === m.key"
        @click="selectMonth(m.key)"
      >
        <span>{{ shortMonthLabel(m.month) }} {{ m.year }}</span>
        <span class="ec-tab-count">{{ m.count }}</span>
      </button>
    </div>

    <!-- 3. OCIC-STYLE HORIZONTAL EDITORIAL LIST — CLICKS OPEN FULL DETAIL PAGE -->
    <Transition name="ec-fade" mode="out-in">
      <div :key="activeMonthKey" class="ec-list-wrap">
        <div class="ec-editorial-list">
          <RouterLink
            v-for="ev in visibleEvents"
            :key="ev.id"
            :to="lp(`/events/${ev.id}`)"
            class="ec-story-row"
            :aria-label="t(ev.title)"
          >
            <!-- LEFT: TAG + VERTICAL ACCENT LINE TEXT BLOCK -->
            <div class="ec-row-copy">
              <div class="ec-row-top">
                <span class="ec-row-tag">
                  {{ t(ev.badge) || (isKhmer ? 'ព្រឹត្តិការណ៍' : 'Event') }}
                </span>
                <span v-if="ev.photos.length > 1" class="ec-row-photos">
                  {{
                    isKhmer
                      ? `${ev.photos.length} រូបភាព`
                      : `${ev.photos.length} Photos`
                  }}
                </span>
              </div>

              <div class="ec-row-accent-block">
                <span class="ec-row-date">{{ t(ev.dateLabel) }}</span>
                <h3 class="ec-row-title">{{ t(ev.title) }}</h3>
                <p class="ec-row-excerpt">{{ summaryExcerpt(ev) }}</p>
                <span class="ec-row-more">
                  <span>{{ isKhmer ? 'អានលម្អិត និងមើលរូបភាព' : 'Read Story & View Photos' }}</span>
                  <span class="ec-row-arrow" aria-hidden="true">→</span>
                </span>
              </div>
            </div>

            <!-- RIGHT: LARGE CLEAN UNOBSTRUCTED PHOTOGRAPH -->
            <div class="ec-row-media">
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

        <div v-if="hiddenCount > 0" class="ec-expand-row">
          <button
            type="button"
            class="ec-expand-btn"
            @click="showAllRows = !showAllRows"
          >
            <template v-if="!showAllRows">
              {{
                isKhmer
                  ? `បង្ហាញព្រឹត្តិការណ៍បន្ថែម (+${hiddenCount})`
                  : `Show ${hiddenCount} More Events`
              }}
            </template>
            <template v-else>
              {{ isKhmer ? 'បង្ហាញតិចវិញ' : 'Show Fewer Events' }}
            </template>
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.ec-wrap {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

/* 1. EDITORIAL HEADER */
.ec-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 18px 28px;
  flex-wrap: wrap;
}

.ec-head h2 {
  font-family: var(--font-display-en);
  font-size: clamp(1.48rem, 2.6vw, 2.15rem);
  font-weight: 600;
  color: #481d29;
  line-height: 1.26;
  margin: 8px 0 0;
}

html[lang='km'] .ec-head h2 {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.22rem, 2.2vw, 1.72rem);
  line-height: 1.6;
  letter-spacing: 0;
}

.ec-head-stat {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  padding-left: 22px;
  border-left: 1px solid rgba(166, 124, 53, 0.32);
}

.ec-stat-num {
  font-family: var(--font-display-en);
  font-size: 1.75rem;
  font-weight: 700;
  line-height: 1;
  color: #481d29;
}

.ec-stat-label {
  font-size: 0.82rem;
  font-weight: 600;
  color: #8a6424;
  white-space: nowrap;
}

/* 2. SINGLE-ROW MONTH FILTER TABS */
.ec-month-bar {
  display: flex;
  align-items: center;
  gap: clamp(18px, 2.5vw, 32px);
  border-bottom: 1px solid rgba(166, 124, 53, 0.28);
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.ec-month-bar::-webkit-scrollbar {
  display: none;
}

.ec-month-tab {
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

.ec-month-tab::after {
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

.ec-month-tab:hover {
  color: #481d29;
}

.ec-month-tab.is-active {
  color: #481d29;
  font-weight: 700;
}

.ec-month-tab.is-active::after {
  transform: scaleX(1);
}

.ec-tab-count {
  font-size: 0.75rem;
  font-weight: 700;
  color: #8a6424;
}

/* 3. OCIC-STYLE HORIZONTAL EDITORIAL LIST */
.ec-list-wrap {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.ec-editorial-list {
  display: flex;
  flex-direction: column;
}

.ec-story-row {
  display: grid;
  grid-template-columns: minmax(0, 0.94fr) minmax(0, 1.06fr);
  gap: clamp(28px, 4.8vw, 64px);
  align-items: stretch;
  padding: clamp(32px, 4.5vw, 52px) 0;
  border-bottom: 1px solid rgba(166, 124, 53, 0.22);
  color: inherit;
  text-decoration: none;
}

.ec-story-row:first-child {
  padding-top: 10px;
}

.ec-story-row:last-child {
  border-bottom: none;
  padding-bottom: 12px;
}

.ec-row-copy {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
  padding: 2px 0;
}

.ec-row-top {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.ec-row-tag {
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

html[lang='km'] .ec-row-tag {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.8rem;
  font-weight: 600;
}

.ec-story-row:hover .ec-row-tag {
  background-color: #5e2737;
}

.ec-row-photos {
  font-size: 0.78rem;
  font-weight: 600;
  color: #8a6424;
}

.ec-row-accent-block {
  margin: auto 0;
  padding: 4px 0 4px 20px;
  border-left: 2.5px solid #a67c35;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: border-color 0.25s ease;
}

.ec-story-row:hover .ec-row-accent-block {
  border-left-color: #481d29;
}

.ec-row-date {
  font-size: 0.84rem;
  font-weight: 600;
  color: #8a6424;
}

.ec-row-title {
  margin: 0;
  font-family: var(--font-display-en);
  font-size: clamp(1.26rem, 2vw, 1.62rem);
  font-weight: 600;
  color: #272024;
  line-height: 1.32;
  transition: color 0.22s ease;
}

html[lang='km'] .ec-row-title {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.1rem, 1.75vw, 1.4rem);
  line-height: 1.62;
  letter-spacing: 0;
}

.ec-story-row:hover .ec-row-title {
  color: #481d29;
}

.ec-row-excerpt {
  margin: 2px 0 0;
  font-size: 0.92rem;
  color: #52464c;
  line-height: 1.82;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

html[lang='km'] .ec-row-excerpt {
  font-size: 0.92rem;
  line-height: 1.94;
  text-align: left;
}

.ec-row-more {
  margin-top: 6px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.84rem;
  font-weight: 700;
  color: #8a6424;
  transition: color 0.22s ease;
}

.ec-row-arrow {
  transition: transform 0.22s ease;
}

.ec-story-row:hover .ec-row-more {
  color: #481d29;
}

.ec-story-row:hover .ec-row-arrow {
  transform: translateX(4px);
}

.ec-row-media {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: 12px;
  overflow: hidden;
  background: var(--card-surface-solid, #f3e8d2);
  box-shadow: 0 14px 36px rgba(38, 11, 20, 0.1);
  transition: box-shadow 0.3s ease, transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.ec-story-row:hover .ec-row-media {
  transform: translateY(-2px);
  box-shadow: 0 22px 48px rgba(38, 11, 20, 0.16);
}

.ec-row-media img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 22%;
  display: block;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

.ec-story-row:hover .ec-row-media img {
  transform: scale(1.04);
}

.ec-expand-row {
  display: flex;
  justify-content: center;
}

.ec-expand-btn {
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

.ec-expand-btn:hover {
  background: #481d29;
  color: #e8ca89;
  transform: translateY(-2px);
  box-shadow: 0 14px 28px rgba(72, 29, 41, 0.22);
}

/* Transitions */
.ec-fade-enter-active {
  transition: opacity 0.26s ease, transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
}

.ec-fade-leave-active {
  transition: opacity 0.14s ease;
}

.ec-fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.ec-fade-leave-to {
  opacity: 0;
}

@media (max-width: 900px) {
  .ec-story-row {
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 28px 0;
  }

  .ec-row-media {
    order: -1;
  }

  .ec-row-copy {
    gap: 16px;
  }

  .ec-head-stat {
    padding-left: 0;
    border-left: none;
  }
}

@media (max-width: 640px) {
  .ec-story-row {
    gap: 16px;
    padding: 22px 0;
  }

  .ec-row-copy {
    gap: 12px;
  }

  .ec-row-accent-block {
    padding-left: 13px;
  }

  .ec-row-media {
    border-radius: 11px;
  }

  .ec-expand-btn {
    width: 100%;
  }
}
</style>
