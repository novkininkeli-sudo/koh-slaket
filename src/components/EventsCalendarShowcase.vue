<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { pressMainEvents } from '@/data/cms/pressMainEventsData'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const route = useRoute()
const router = useRouter()
const { isKhmer, t } = useSiteLocale()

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

const MONTH_NAMES = {
  en: [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ],
  km: [
    'មករា',
    'កុម្ភៈ',
    'មីនា',
    'មេសា',
    'ឧសភា',
    'មិថុនា',
    'កក្កដា',
    'សីហា',
    'កញ្ញា',
    'តុលា',
    'វិច្ឆិកា',
    'ធ្នូ',
  ],
}

const SHORT_MONTH_NAMES = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  km: ['មករា', 'កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា', 'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា', 'ធ្នូ'],
}

const WEEKDAYS = {
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  km: ['អា', 'ច', 'អ', 'ព', 'ព្រ', 'សុ', 'ស'],
}

function parseEventDate(id) {
  const m = String(id).match(/^(\d{2})-([a-z]{3})-(\d{4})$/i)
  if (!m) return null
  const day = Number(m[1])
  const month = MONTH_INDEX[m[2].toLowerCase()]
  const year = Number(m[3])
  if (Number.isNaN(day) || month === undefined || Number.isNaN(year)) return null
  const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  return { year, month, day, iso }
}

const eventsWithDates = pressMainEvents
  .map((ev) => ({
    ...ev,
    parsedDate: parseEventDate(ev.id),
  }))
  .filter((ev) => ev.parsedDate !== null)

const eventsByIso = new Map()
for (const ev of eventsWithDates) {
  eventsByIso.set(ev.parsedDate.iso, ev)
}

// Unique months that contain events (sorted chronologically)
const eventMonths = (() => {
  const map = new Map()
  for (const ev of eventsWithDates) {
    const { year, month } = ev.parsedDate
    const key = `${year}-${String(month + 1).padStart(2, '0')}`
    if (!map.has(key)) {
      map.set(key, { key, year, month, count: 0 })
    }
    map.get(key).count += 1
  }
  return Array.from(map.values()).sort((a, b) => a.key.localeCompare(b.key))
})()

// Resolve initial selected date from ?event= query or latest event
const initialEvent =
  (typeof route.query.event === 'string' &&
    eventsWithDates.find((e) => e.id === route.query.event)) ||
  eventsWithDates[0]

const viewYear = ref(initialEvent ? initialEvent.parsedDate.year : 2026)
const viewMonth = ref(initialEvent ? initialEvent.parsedDate.month : 11)
const selectedIso = ref(initialEvent ? initialEvent.parsedDate.iso : '2026-12-24')

const detailRef = ref(null)
const viewerOpen = ref(false)
const viewerIndex = ref(0)

watch(
  () => route.query.event,
  (q) => {
    if (typeof q !== 'string') return
    const found = eventsWithDates.find((e) => e.id === q)
    if (found) {
      viewYear.value = found.parsedDate.year
      viewMonth.value = found.parsedDate.month
      selectedIso.value = found.parsedDate.iso
    }
  },
)

const activeMonthTitle = computed(() => {
  const names = isKhmer.value ? MONTH_NAMES.km : MONTH_NAMES.en
  return `${names[viewMonth.value]} ${viewYear.value}`
})

const weekdayHeaders = computed(() => (isKhmer.value ? WEEKDAYS.km : WEEKDAYS.en))

const calendarCells = computed(() => {
  const y = viewYear.value
  const m = viewMonth.value
  const firstDow = new Date(y, m, 1).getDay()
  const daysInMonth = new Date(y, m + 1, 0).getDate()

  const cells = []
  for (let i = 0; i < firstDow; i += 1) {
    cells.push({ type: 'empty', key: `e-${i}` })
  }
  for (let d = 1; d <= daysInMonth; d += 1) {
    const iso = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
    const event = eventsByIso.get(iso) || null
    cells.push({
      type: 'day',
      key: iso,
      day: d,
      iso,
      event,
      isSelected: selectedIso.value === iso,
    })
  }
  return cells
})

const currentMonthEvents = computed(() =>
  eventsWithDates
    .filter(
      (ev) =>
        ev.parsedDate.year === viewYear.value && ev.parsedDate.month === viewMonth.value,
    )
    .sort((a, b) => b.parsedDate.day - a.parsedDate.day),
)

const selectedEvent = computed(() => eventsByIso.get(selectedIso.value) || null)

const selectedDateFormatted = computed(() => {
  const m = String(selectedIso.value).match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!m) return selectedIso.value
  const y = Number(m[1])
  const mo = Number(m[2]) - 1
  const d = Number(m[3])
  const names = isKhmer.value ? MONTH_NAMES.km : MONTH_NAMES.en
  return isKhmer.value ? `ថ្ងៃទី ${d} ${names[mo]} ${y}` : `${d} ${names[mo]} ${y}`
})

const selectedParagraphs = computed(() => {
  const ev = selectedEvent.value
  if (!ev) return []
  return isKhmer.value ? ev.paragraphs.km : ev.paragraphs.en
})

const viewerItems = computed(() => {
  const ev = selectedEvent.value
  if (!ev) return []
  const titleText = t(ev.title)
  const eyebrowText = `${t(ev.dateLabel)}${t(ev.badge) ? ` · ${t(ev.badge)}` : ''}`
  return ev.photos.map((photo, idx) => ({
    id: photo.id,
    src: photo.src,
    alt: `${titleText} (${idx + 1})`,
    caption: titleText,
    eyebrow: eyebrowText,
  }))
})

function prevMonth() {
  if (viewMonth.value === 0) {
    viewMonth.value = 11
    viewYear.value -= 1
  } else {
    viewMonth.value -= 1
  }
}

function nextMonth() {
  if (viewMonth.value === 11) {
    viewMonth.value = 0
    viewYear.value += 1
  } else {
    viewMonth.value += 1
  }
}

function jumpToMonth(year, month) {
  viewYear.value = year
  viewMonth.value = month
  // Automatically select the latest event in that month if current selection is in another month
  const inMonth = eventsWithDates
    .filter((e) => e.parsedDate.year === year && e.parsedDate.month === month)
    .sort((a, b) => b.parsedDate.day - a.parsedDate.day)
  if (inMonth.length) {
    selectDay(inMonth[0].parsedDate.iso, false)
  }
}

function selectDay(iso, scrollOnMobile = true) {
  selectedIso.value = iso
  viewerOpen.value = false
  viewerIndex.value = 0

  const ev = eventsByIso.get(iso)
  if (ev) {
    viewYear.value = ev.parsedDate.year
    viewMonth.value = ev.parsedDate.month
    router.replace({ query: { ...route.query, event: ev.id } })
  }

  if (scrollOnMobile && typeof window !== 'undefined' && window.innerWidth <= 980 && detailRef.value) {
    const top = detailRef.value.getBoundingClientRect().top + window.scrollY - 104
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
  }
}

function openPhoto(idx) {
  viewerIndex.value = idx
  viewerOpen.value = true
}

function shortMonthLabel(m) {
  return (isKhmer.value ? SHORT_MONTH_NAMES.km : SHORT_MONTH_NAMES.en)[m]
}
</script>

<template>
  <div class="ec-wrap">
    <!-- HEADER -->
    <div class="ec-head">
      <div>
        <span class="ec-kicker">
          {{ isKhmer ? 'ប្រតិទិនព្រឹត្តិការណ៍ផ្លូវការ' : 'Interactive Events Calendar' }}
        </span>
        <h2>
          {{
            isKhmer
              ? 'ជ្រើសរើសថ្ងៃទីក្នុងប្រតិទិន ដើម្បីមើលព្រឹត្តិការណ៍'
              : 'Select a Date on the Calendar to Explore Events'
          }}
        </h2>
      </div>
      <span class="ec-total-pill">
        {{
          isKhmer
            ? `${eventsWithDates.length} ព្រឹត្តិការណ៍`
            : `${eventsWithDates.length} Events`
        }}
      </span>
    </div>

    <!-- MAIN 2-COLUMN SPLIT: CALENDAR + LIVE EVENT DETAIL -->
    <div class="ec-layout">
      <!-- LEFT: CALENDAR CARD -->
      <aside class="ec-cal-col">
        <div class="ec-cal-card">
          <!-- Month Nav -->
          <div class="ec-cal-nav">
            <button
              type="button"
              class="ec-nav-btn"
              :aria-label="isKhmer ? 'ខែមុន' : 'Previous month'"
              @click="prevMonth"
            >
              ‹
            </button>
            <h3 class="ec-month-title">{{ activeMonthTitle }}</h3>
            <button
              type="button"
              class="ec-nav-btn"
              :aria-label="isKhmer ? 'ខែបន្ទាប់' : 'Next month'"
              @click="nextMonth"
            >
              ›
            </button>
          </div>

          <!-- Quick Month Jump Pills -->
          <div class="ec-month-jumps">
            <button
              v-for="m in eventMonths"
              :key="m.key"
              type="button"
              class="ec-jump-pill"
              :class="{ 'is-active': viewYear === m.year && viewMonth === m.month }"
              @click="jumpToMonth(m.year, m.month)"
            >
              <span>{{ shortMonthLabel(m.month) }} {{ m.year }}</span>
              <span class="ec-jump-count">{{ m.count }}</span>
            </button>
          </div>

          <!-- Weekdays -->
          <div class="ec-weekdays">
            <span v-for="wd in weekdayHeaders" :key="wd">{{ wd }}</span>
          </div>

          <!-- Calendar Days Grid -->
          <div class="ec-days-grid">
            <template v-for="cell in calendarCells" :key="cell.key">
              <span v-if="cell.type === 'empty'" class="ec-day-empty" aria-hidden="true"></span>
              <button
                v-else
                type="button"
                class="ec-day-btn"
                :class="{
                  'has-event': Boolean(cell.event),
                  'is-selected': cell.isSelected,
                }"
                :title="cell.event ? t(cell.event.title) : selectedDateFormatted"
                :aria-pressed="cell.isSelected"
                @click="selectDay(cell.iso, true)"
              >
                <span class="ec-day-num">{{ cell.day }}</span>
                <span v-if="cell.event" class="ec-event-dot" aria-hidden="true"></span>
              </button>
            </template>
          </div>

          <!-- Legend -->
          <div class="ec-legend">
            <span class="ec-legend-item">
              <span class="ec-legend-swatch is-event"></span>
              {{ isKhmer ? 'ថ្ងៃមានព្រឹត្តិការណ៍' : 'Has Event' }}
            </span>
            <span class="ec-legend-item">
              <span class="ec-legend-swatch is-selected"></span>
              {{ isKhmer ? 'ថ្ងៃដែលកំពុងជ្រើស' : 'Selected Date' }}
            </span>
          </div>

          <!-- Month Events Quick List -->
          <div v-if="currentMonthEvents.length" class="ec-month-list">
            <p class="ec-list-label">
              {{
                isKhmer
                  ? `ព្រឹត្តិការណ៍ក្នុងខែ ${activeMonthTitle}`
                  : `Events in ${activeMonthTitle}`
              }}
            </p>
            <div class="ec-list-items">
              <button
                v-for="ev in currentMonthEvents"
                :key="ev.id"
                type="button"
                class="ec-list-row"
                :class="{ 'is-active': selectedIso === ev.parsedDate.iso }"
                @click="selectDay(ev.parsedDate.iso, true)"
              >
                <span class="ec-list-day">{{ String(ev.parsedDate.day).padStart(2, '0') }}</span>
                <span class="ec-list-info">
                  <span class="ec-list-title">{{ t(ev.title) }}</span>
                  <span v-if="t(ev.badge)" class="ec-list-badge">{{ t(ev.badge) }}</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </aside>

      <!-- RIGHT: SELECTED EVENT DETAIL PANEL -->
      <div ref="detailRef" class="ec-detail-col">
        <article v-if="selectedEvent" class="ec-detail-card">
          <div class="ec-meta-row">
            <span class="ec-date-chip">{{ t(selectedEvent.dateLabel) }}</span>
            <span v-if="t(selectedEvent.badge)" class="ec-cat-chip">
              {{ t(selectedEvent.badge) }}
            </span>
          </div>

          <h3 class="ec-event-title">{{ t(selectedEvent.title) }}</h3>

          <!-- Lead Cover Photo -->
          <button
            v-if="selectedEvent.cover"
            type="button"
            class="ec-cover-btn"
            :aria-label="t(selectedEvent.title)"
            @click="openPhoto(0)"
          >
            <img
              :src="selectedEvent.cover"
              :alt="t(selectedEvent.title)"
              loading="eager"
              decoding="async"
            />
            <div class="ec-scrim" aria-hidden="true"></div>
            <span class="ec-count-badge" aria-hidden="true">
              {{
                isKhmer
                  ? `${selectedEvent.photos.length} រូបភាព`
                  : `${selectedEvent.photos.length} ${selectedEvent.photos.length === 1 ? 'Photo' : 'Photos'}`
              }}
            </span>
            <span class="ec-zoom-chip" aria-hidden="true">
              {{ isKhmer ? 'ពង្រីក' : 'View' }}
            </span>
          </button>

          <!-- Full Description -->
          <div class="ec-paragraphs">
            <p v-for="(para, pIdx) in selectedParagraphs" :key="pIdx">
              {{ para }}
            </p>
          </div>

          <!-- External Links -->
          <div
            v-if="
              selectedEvent.externalLinkUrl ||
              selectedEvent.facebookUrl ||
              selectedEvent.tiktokUrl
            "
            class="ec-ext-actions"
          >
            <a
              v-if="selectedEvent.externalLinkUrl"
              :href="selectedEvent.externalLinkUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="ec-ext-btn is-primary"
            >
              {{
                selectedEvent.externalLinkLabel
                  ? t(selectedEvent.externalLinkLabel)
                  : isKhmer
                    ? 'បើកតំណភ្ជាប់'
                    : 'Open Link'
              }}
              ↗
            </a>
            <a
              v-if="selectedEvent.facebookUrl"
              :href="selectedEvent.facebookUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="ec-ext-btn"
            >
              {{ isKhmer ? 'ទស្សនាវីដេអូលើ Facebook' : 'Watch on Facebook' }} ↗
            </a>
            <a
              v-if="selectedEvent.tiktokUrl"
              :href="selectedEvent.tiktokUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="ec-ext-btn"
            >
              {{ isKhmer ? 'ទស្សនាលើ TikTok' : 'Watch on TikTok' }} ↗
            </a>
          </div>

          <!-- Event Photo Gallery -->
          <div v-if="selectedEvent.photos.length > 1" class="ec-gallery">
            <div class="ec-gal-head">
              <h4>{{ isKhmer ? 'រូបភាពព្រឹត្តិការណ៍' : 'Event Gallery' }}</h4>
              <span>
                {{
                  isKhmer
                    ? `${selectedEvent.photos.length} រូបភាព · ចុចដើម្បីពង្រីក`
                    : `${selectedEvent.photos.length} Photos · Click to expand`
                }}
              </span>
            </div>

            <div class="ec-gal-grid">
              <button
                v-for="(photo, idx) in selectedEvent.photos"
                :key="photo.id"
                type="button"
                class="ec-gal-tile"
                :aria-label="`${t(selectedEvent.title)} (${idx + 1})`"
                @click="openPhoto(idx)"
              >
                <img :src="photo.src" :alt="t(selectedEvent.title)" loading="lazy" decoding="async" />
                <div class="ec-scrim" aria-hidden="true"></div>
                <span class="ec-zoom-chip" aria-hidden="true">
                  {{ isKhmer ? 'ពង្រីក' : 'View' }}
                </span>
              </button>
            </div>
          </div>
        </article>

        <!-- EMPTY STATE WHEN CLICKING A NON-EVENT DAY -->
        <div v-else class="ec-empty-card">
          <span class="ec-empty-date">{{ selectedDateFormatted }}</span>
          <h3>
            {{
              isKhmer
                ? 'មិនមានព្រឹត្តិការណ៍នៅថ្ងៃនេះទេ'
                : 'No Event Scheduled on This Date'
            }}
          </h3>
          <p>
            {{
              isKhmer
                ? 'សូមចុចលើថ្ងៃទីដែលមានពណ៌មាសនៅលើប្រតិទិន ឬជ្រើសរើសព្រឹត្តិការណ៍ណាមួយខាងក្រោម៖'
                : 'Click any gold-highlighted date on the calendar, or pick an event below:'
            }}
          </p>

          <div class="ec-empty-chips">
            <button
              v-for="ev in (currentMonthEvents.length ? currentMonthEvents : eventsWithDates.slice(0, 6))"
              :key="ev.id"
              type="button"
              class="ec-empty-chip"
              @click="selectDay(ev.parsedDate.iso, false)"
            >
              <strong>{{ t(ev.tabLabel) }}</strong>
              <span>{{ t(ev.badge) || t(ev.title) }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <BaseVerticalImageViewer
      :open="viewerOpen"
      :items="viewerItems"
      :initial-index="viewerIndex"
      :title="selectedEvent ? t(selectedEvent.title) : ''"
      @close="viewerOpen = false"
      @update:index="viewerIndex = $event"
    />
  </div>
</template>

<style scoped>
.ec-wrap {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.ec-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  flex-wrap: wrap;
}

.ec-kicker {
  display: block;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #8c6623;
  margin-bottom: 5px;
}

html[lang='km'] .ec-kicker {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.88rem;
}

.ec-head h2 {
  font-size: clamp(1.38rem, 2.5vw, 1.98rem);
  color: #481d29;
  line-height: 1.3;
  margin: 0;
}

html[lang='km'] .ec-head h2 {
  line-height: 1.54;
}

.ec-total-pill {
  padding: 6px 14px;
  border-radius: 999px;
  background-color: #faf6ee;
  border: 1px solid #e4d8c1;
  font-size: 0.82rem;
  font-weight: 700;
  color: #8c6623;
}

/* 2-COLUMN SPLIT */
.ec-layout {
  display: grid;
  grid-template-columns: minmax(320px, 410px) minmax(0, 1fr);
  gap: clamp(22px, 3vw, 36px);
  align-items: start;
}

.ec-cal-col {
  position: sticky;
  top: 98px;
}

.ec-cal-card {
  padding: 22px;
  border-radius: 20px;
  border: 1px solid #e6dcc8;
  background: linear-gradient(180deg, #fcfaf5 0%, #ffffff 100%);
  box-shadow: 0 14px 36px rgba(72, 29, 41, 0.07);
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* MONTH NAV */
.ec-cal-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.ec-month-title {
  font-size: 1.12rem;
  font-weight: 700;
  color: #481d29;
  margin: 0;
}

.ec-nav-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid #e2d5bc;
  background-color: #ffffff;
  color: #481d29;
  font-size: 1.35rem;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.ec-nav-btn:hover {
  background-color: #481d29;
  border-color: #481d29;
  color: #ffffff;
}

/* QUICK MONTH JUMPS */
.ec-month-jumps {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ec-jump-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid #e4d8c1;
  background-color: #faf6ee;
  color: #481d29;
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.ec-jump-pill:hover {
  border-color: #c8a256;
}

.ec-jump-pill.is-active {
  background-color: #481d29;
  border-color: #481d29;
  color: #ffffff;
}

.ec-jump-count {
  padding: 1px 7px;
  border-radius: 999px;
  background-color: rgba(166, 124, 53, 0.16);
  color: #8c6623;
  font-size: 0.72rem;
}

.ec-jump-pill.is-active .ec-jump-count {
  background-color: rgba(228, 193, 122, 0.24);
  color: #f3d79b;
}

/* WEEKDAYS */
.ec-weekdays {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  text-align: center;
  padding-top: 4px;
  border-top: 1px solid #efe7d8;
}

.ec-weekdays span {
  font-size: 0.74rem;
  font-weight: 700;
  color: #8c6623;
  padding: 6px 0;
}

/* DAYS GRID */
.ec-days-grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 6px;
}

.ec-day-empty {
  aspect-ratio: 1 / 1;
}

.ec-day-btn {
  position: relative;
  aspect-ratio: 1 / 1;
  border-radius: 11px;
  border: 1px solid transparent;
  background-color: transparent;
  color: #7d6f74;
  font-size: 0.88rem;
  font-weight: 600;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  padding: 0;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.18s ease,
    box-shadow 0.2s ease;
}

.ec-day-btn:hover {
  background-color: #f6efe2;
  color: #481d29;
}

.ec-day-btn.has-event {
  background-color: #f8efdc;
  border-color: #d6b267;
  color: #481d29;
  font-weight: 700;
}

.ec-day-btn.has-event:hover {
  background-color: #f1e1bd;
  border-color: #a67c35;
  transform: translateY(-2px);
  box-shadow: 0 6px 14px rgba(166, 124, 53, 0.22);
}

.ec-day-btn.is-selected {
  background-color: #481d29;
  border-color: #481d29;
  color: #ffffff;
  font-weight: 700;
  box-shadow: 0 8px 20px rgba(72, 29, 41, 0.26);
}

.ec-day-btn.is-selected:hover {
  background-color: #5b2535;
  border-color: #5b2535;
  color: #ffffff;
}

.ec-event-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background-color: #a67c35;
}

.ec-day-btn.is-selected .ec-event-dot {
  background-color: #f0cf88;
}

/* LEGEND */
.ec-legend {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  padding-top: 8px;
  border-top: 1px solid #efe7d8;
}

.ec-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 0.76rem;
  color: #6b5b61;
  font-weight: 600;
}

.ec-legend-swatch {
  width: 12px;
  height: 12px;
  border-radius: 4px;
}

.ec-legend-swatch.is-event {
  background-color: #f8efdc;
  border: 1.5px solid #d6b267;
}

.ec-legend-swatch.is-selected {
  background-color: #481d29;
}

/* MONTH EVENTS LIST INSIDE CALENDAR CARD */
.ec-month-list {
  padding-top: 12px;
  border-top: 1px solid #efe7d8;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ec-list-label {
  font-size: 0.76rem;
  font-weight: 700;
  color: #8c6623;
  margin: 0;
}

.ec-list-items {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 290px;
  overflow-y: auto;
  padding-right: 4px;
  scrollbar-width: thin;
  scrollbar-color: #d6c5a5 transparent;
}

.ec-list-row {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 8px 10px;
  border-radius: 10px;
  border: 1px solid transparent;
  background-color: #faf6ee;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.ec-list-row:hover {
  border-color: #d6b267;
  background-color: #f4ead6;
}

.ec-list-row.is-active {
  background-color: #481d29;
  border-color: #481d29;
}

.ec-list-day {
  flex: 0 0 30px;
  height: 30px;
  border-radius: 8px;
  background-color: #ffffff;
  border: 1px solid #e4d8c1;
  color: #481d29;
  font-size: 0.8rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.ec-list-row.is-active .ec-list-day {
  background-color: #a67c35;
  border-color: #a67c35;
  color: #ffffff;
}

.ec-list-info {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ec-list-title {
  font-size: 0.8rem;
  font-weight: 700;
  color: #481d29;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ec-list-row.is-active .ec-list-title {
  color: #ffffff;
}

.ec-list-badge {
  font-size: 0.7rem;
  font-weight: 600;
  color: #8c6623;
}

.ec-list-row.is-active .ec-list-badge {
  color: #f0cf88;
}

/* RIGHT: DETAIL CARD */
.ec-detail-card,
.ec-empty-card {
  padding: clamp(22px, 3vw, 34px);
  border-radius: 20px;
  border: 1px solid #e6dcc8;
  background-color: #ffffff;
  box-shadow: 0 14px 36px rgba(72, 29, 41, 0.06);
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.ec-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.ec-date-chip {
  padding: 5px 12px;
  border-radius: 999px;
  background-color: #481d29;
  color: #faf6ee;
  font-size: 0.76rem;
  font-weight: 700;
}

.ec-cat-chip {
  padding: 5px 12px;
  border-radius: 999px;
  background-color: #f4ead6;
  border: 1px solid #e2cfa9;
  color: #7f5a1b;
  font-size: 0.76rem;
  font-weight: 700;
}

.ec-event-title {
  font-size: clamp(1.3rem, 2.2vw, 1.8rem);
  color: #481d29;
  line-height: 1.35;
  margin: 0;
}

html[lang='km'] .ec-event-title {
  font-size: clamp(1.16rem, 1.9vw, 1.54rem);
  line-height: 1.62;
}

.ec-cover-btn {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  padding: 0;
  border-radius: 16px;
  border: 1px solid #e4d9c4;
  overflow: hidden;
  background-color: #f3ede2;
  cursor: pointer;
}

.ec-cover-btn img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  display: block;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.ec-cover-btn:hover img {
  transform: scale(1.04);
}

.ec-count-badge {
  position: absolute;
  left: 12px;
  top: 12px;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(34, 14, 21, 0.78);
  color: #f6e7c5;
  font-size: 0.74rem;
  font-weight: 700;
}

.ec-paragraphs {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ec-paragraphs p {
  font-size: 0.94rem;
  color: #473b40;
  line-height: 1.86;
  margin: 0;
}

html[lang='km'] .ec-paragraphs p {
  line-height: 1.98;
}

.ec-ext-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.ec-ext-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 9px 16px;
  border-radius: 999px;
  border: 1px solid #d9c8a7;
  background-color: #faf6ee;
  color: #481d29;
  font-size: 0.82rem;
  font-weight: 700;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.ec-ext-btn:hover {
  border-color: #481d29;
  background-color: #481d29;
  color: #ffffff;
}

.ec-ext-btn.is-primary {
  background-color: #481d29;
  border-color: #481d29;
  color: #faf6ee;
}

.ec-ext-btn.is-primary:hover {
  background-color: #662a3b;
}

/* EVENT GALLERY */
.ec-gallery {
  padding-top: 20px;
  border-top: 1px solid #ece3d2;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ec-gal-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px;
  flex-wrap: wrap;
}

.ec-gal-head h4 {
  font-size: 1.02rem;
  color: #481d29;
  margin: 0;
}

.ec-gal-head span {
  font-size: 0.78rem;
  color: #8c6623;
  font-weight: 600;
}

.ec-gal-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.ec-gal-tile {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 3 / 2;
  padding: 0;
  border: 1px solid #e6dcc8;
  border-radius: 10px;
  overflow: hidden;
  background-color: #f3ede2;
  cursor: pointer;
  transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
}

.ec-gal-tile:hover {
  transform: translateY(-2px);
  border-color: #c8a256;
  box-shadow: 0 8px 20px rgba(72, 29, 41, 0.12);
}

.ec-gal-tile img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  display: block;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.ec-gal-tile:hover img {
  transform: scale(1.05);
}

.ec-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 58%, rgba(36, 13, 21, 0.38) 100%);
  opacity: 0;
  transition: opacity 0.22s ease;
  pointer-events: none;
}

.ec-cover-btn:hover .ec-scrim,
.ec-gal-tile:hover .ec-scrim {
  opacity: 1;
}

.ec-zoom-chip {
  position: absolute;
  right: 10px;
  bottom: 10px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(34, 14, 21, 0.78);
  color: #ffffff;
  font-size: 0.7rem;
  font-weight: 700;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.ec-cover-btn:hover .ec-zoom-chip,
.ec-gal-tile:hover .ec-zoom-chip {
  background: #a67c35;
  color: #1f0e14;
}

/* EMPTY STATE */
.ec-empty-card {
  align-items: flex-start;
  background: linear-gradient(180deg, #fcfaf5 0%, #ffffff 100%);
}

.ec-empty-date {
  padding: 5px 12px;
  border-radius: 999px;
  background-color: #f4ead6;
  color: #8c6623;
  font-size: 0.78rem;
  font-weight: 700;
}

.ec-empty-card h3 {
  font-size: 1.3rem;
  color: #481d29;
  margin: 0;
}

.ec-empty-card p {
  font-size: 0.94rem;
  color: #55484d;
  line-height: 1.8;
  margin: 0;
}

.ec-empty-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ec-empty-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 12px;
  border: 1px solid #e4d8c1;
  background-color: #faf6ee;
  color: #481d29;
  font-size: 0.8rem;
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.ec-empty-chip:hover {
  border-color: #481d29;
  background-color: #481d29;
  color: #ffffff;
}

.ec-empty-chip strong {
  color: #8c6623;
}

.ec-empty-chip:hover strong {
  color: #f0cf88;
}

@media (max-width: 980px) {
  .ec-layout {
    grid-template-columns: 1fr;
  }

  .ec-cal-col {
    position: static;
  }
}

@media (max-width: 640px) {
  .ec-cal-card,
  .ec-detail-card,
  .ec-empty-card {
    padding: 18px;
    border-radius: 16px;
  }

  .ec-gal-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }
}
</style>
