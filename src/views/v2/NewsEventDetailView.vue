<script setup>
import { computed, ref, watch, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import {
  newsArticles,
  eventsList,
  getNewsBySlug,
  getEventBySlug,
} from '@/data/cms/newsEventsAndEnquiries'
import { pressMainEvents } from '@/data/cms/pressMainEventsData'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const props = defineProps({
  kind: {
    type: String,
    default: 'news',
  },
})

const route = useRoute()
const { isKhmer, t, lp } = useSiteLocale()

const viewerOpen = ref(false)
const viewerIndex = ref(0)

/* Check if the slug matches one of the full pressMainEvents stories */
const pressEvent = computed(() => {
  if (props.kind !== 'event') return null
  return pressMainEvents.find((ev) => ev.id === route.params.slug) || null
})

const pressEventIndex = computed(() =>
  pressEvent.value ? pressMainEvents.findIndex((ev) => ev.id === pressEvent.value.id) : -1,
)

const prevPressEvent = computed(() =>
  pressEventIndex.value > 0 ? pressMainEvents[pressEventIndex.value - 1] : null,
)

const nextPressEvent = computed(() =>
  pressEventIndex.value >= 0 && pressEventIndex.value < pressMainEvents.length - 1
    ? pressMainEvents[pressEventIndex.value + 1]
    : null,
)

const pressParagraphs = computed(() => {
  if (!pressEvent.value) return []
  return isKhmer.value ? pressEvent.value.paragraphs.km : pressEvent.value.paragraphs.en
})

const pressViewerItems = computed(() => {
  const ev = pressEvent.value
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

function openPressPhoto(idx) {
  viewerIndex.value = idx
  viewerOpen.value = true
}

watch(
  () => route.params.slug,
  () => {
    viewerOpen.value = false
    viewerIndex.value = 0
  },
)

const entry = computed(() => {
  if (props.kind === 'event') {
    return getEventBySlug(route.params.slug) || eventsList[0]
  }
  return getNewsBySlug(route.params.slug) || newsArticles[0]
})

const entryViewerItems = computed(() => {
  if (!entry.value || !entry.value.image) return []
  return [
    {
      id: entry.value.slug,
      src: entry.value.image,
      alt: t(entry.value.title),
      caption: t(entry.value.title),
      eyebrow:
        props.kind === 'event'
          ? entry.value.dateLabel
            ? t(entry.value.dateLabel)
            : `${entry.value.startDate} · ${t(entry.value.organiser)}`
          : `${t(entry.value.category)} · ${entry.value.date}`,
    },
  ]
})

watchEffect(() => {
  if (typeof document === 'undefined') return
  const activeTitle = pressEvent.value
    ? t(pressEvent.value.title)
    : entry.value
      ? t(entry.value.title)
      : ''
  if (activeTitle) {
    document.title = `${activeTitle} — ${t(globalSettings.brand.name)}`
  }
})
</script>

<template>
  <!-- FULL-PAGE EVENT STORY (FROM PRESS / EVENTS LIST) -->
  <div v-if="pressEvent" class="v2-page ev-detail-page">
    <section class="page-hero has-photo ev-hero">
      <div v-if="pressEvent.cover" class="page-hero-bg" aria-hidden="true">
        <img
          :src="pressEvent.cover"
          :alt="t(pressEvent.title)"
          style="object-position: center 24%"
        />
        <div class="page-hero-scrim"></div>
      </div>

      <div class="container page-hero-inner">
        <nav class="ev-breadcrumb" aria-label="Breadcrumb">
          <RouterLink :to="lp('/news-media')">
            {{ isKhmer ? 'ព័ត៌មាន និងផ្សព្វផ្សាយ' : 'News & Media' }}
          </RouterLink>
          <span>/</span>
          <RouterLink :to="lp('/news-media/events')">
            {{ isKhmer ? 'ព្រឹត្តិការណ៍' : 'Events' }}
          </RouterLink>
        </nav>

        <span class="eyebrow">
          {{ t(pressEvent.dateLabel) }}
          <template v-if="t(pressEvent.badge)"> · {{ t(pressEvent.badge) }}</template>
        </span>

        <h1>{{ t(pressEvent.title) }}</h1>
      </div>
    </section>

    <section class="section bg-white ev-content-sec">
      <div class="container">
        <div class="ev-top-bar">
          <RouterLink :to="lp('/news-media/events')" class="ev-back-link">
            <span aria-hidden="true">←</span>
            <span>{{ isKhmer ? 'ត្រឡប់ទៅព្រឹត្តិការណ៍ទាំងអស់' : 'Back to All Events' }}</span>
          </RouterLink>

          <span v-if="pressEvent.photos.length" class="ev-photo-count">
            {{
              isKhmer
                ? `${pressEvent.photos.length} រូបភាពផ្លូវការ`
                : `${pressEvent.photos.length} Official Photos`
            }}
          </span>
        </div>

        <article class="ev-article">
          <!-- Large Clean Cover Image -->
          <button
            v-if="pressEvent.cover"
            type="button"
            class="ev-cover-btn"
            :aria-label="t(pressEvent.title)"
            @click="openPressPhoto(0)"
          >
            <img :src="pressEvent.cover" :alt="t(pressEvent.title)" loading="eager" decoding="async" />
            <span class="ev-hover-veil" aria-hidden="true"></span>
            <span class="ev-hover-icon" aria-hidden="true">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M15 3h6v6" />
                <path d="M9 21H3v-6" />
                <path d="M21 3l-7 7" />
                <path d="M3 21l7-7" />
              </svg>
            </span>
          </button>

          <!-- Full Story Body -->
          <div class="ev-body">
            <p v-for="(para, pIdx) in pressParagraphs" :key="pIdx">
              {{ para }}
            </p>
          </div>

          <!-- External Links -->
          <div
            v-if="pressEvent.externalLinkUrl || pressEvent.facebookUrl || pressEvent.tiktokUrl"
            class="ev-ext-links"
          >
            <a
              v-if="pressEvent.externalLinkUrl"
              :href="pressEvent.externalLinkUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn ev-btn-primary"
            >
              <span>
                {{
                  pressEvent.externalLinkLabel
                    ? t(pressEvent.externalLinkLabel)
                    : isKhmer
                      ? 'បើកតំណភ្ជាប់'
                      : 'Open Link'
                }}
              </span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              v-if="pressEvent.facebookUrl"
              :href="pressEvent.facebookUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="ev-link-secondary"
            >
              <span>{{ isKhmer ? 'ទស្សនាវីដេអូលើ Facebook' : 'Watch on Facebook' }}</span>
              <span class="ev-link-arrow" aria-hidden="true">↗</span>
            </a>
            <a
              v-if="pressEvent.tiktokUrl"
              :href="pressEvent.tiktokUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="ev-link-secondary"
            >
              <span>{{ isKhmer ? 'ទស្សនាលើ TikTok' : 'Watch on TikTok' }}</span>
              <span class="ev-link-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </article>

        <!-- Full Borderless Event Gallery -->
        <section v-if="pressEvent.photos.length > 1" class="ev-gallery-sec">
          <header class="ev-gal-head">
            <div>
              <span class="eyebrow">
                {{ isKhmer ? 'វិចិត្រសាលព្រឹត្តិការណ៍' : 'Event Photo Gallery' }}
              </span>
              <h2>{{ isKhmer ? 'រូបភាពសកម្មភាពទាំងអស់' : 'All Event Photographs' }}</h2>
            </div>

            <button type="button" class="ev-gal-open" @click="openPressPhoto(0)">
              {{
                isKhmer
                  ? `បើកមើលពេញអេក្រង់ (${pressEvent.photos.length}) ↗`
                  : `Open Fullscreen Viewer (${pressEvent.photos.length}) ↗`
              }}
            </button>
          </header>

          <div class="ev-gal-grid">
            <button
              v-for="(photo, idx) in pressEvent.photos"
              :key="photo.id"
              type="button"
              class="ev-gal-tile"
              :aria-label="`${t(pressEvent.title)} (${idx + 1})`"
              @click="openPressPhoto(idx)"
            >
              <img :src="photo.src" :alt="t(pressEvent.title)" loading="lazy" decoding="async" />
              <span class="ev-hover-veil" aria-hidden="true"></span>
              <span class="ev-hover-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M15 3h6v6" />
                  <path d="M9 21H3v-6" />
                  <path d="M21 3l-7 7" />
                  <path d="M3 21l7-7" />
                </svg>
              </span>
            </button>
          </div>
        </section>

        <!-- Next / Previous Story Navigation -->
        <nav class="ev-pager" aria-label="Adjacent events">
          <RouterLink
            v-if="prevPressEvent"
            :to="lp(`/events/${prevPressEvent.id}`)"
            class="ev-pager-item is-prev"
          >
            <span class="ev-pager-dir">← {{ isKhmer ? 'ព្រឹត្តិការណ៍ថ្មីជាង' : 'Newer Event' }}</span>
            <strong class="ev-pager-title">{{ t(prevPressEvent.title) }}</strong>
          </RouterLink>
          <span v-else></span>

          <RouterLink
            v-if="nextPressEvent"
            :to="lp(`/events/${nextPressEvent.id}`)"
            class="ev-pager-item is-next"
          >
            <span class="ev-pager-dir">{{ isKhmer ? 'ព្រឹត្តិការណ៍មុន' : 'Previous Event' }} →</span>
            <strong class="ev-pager-title">{{ t(nextPressEvent.title) }}</strong>
          </RouterLink>
        </nav>
      </div>
    </section>

    <BaseVerticalImageViewer
      :open="viewerOpen"
      :items="pressViewerItems"
      :initial-index="viewerIndex"
      :title="t(pressEvent.title)"
      @close="viewerOpen = false"
      @update:index="viewerIndex = $event"
    />
  </div>

  <!-- LEGACY NEWS / EVENT DETAIL VIEW (AND PORTRAIT POSTER EVENTS) -->
  <div v-else class="v2-page">
    <section class="page-hero">
      <div class="container">
        <nav v-if="kind === 'event' && entry.isPoster" class="ev-breadcrumb poster-bc" aria-label="Breadcrumb">
          <RouterLink :to="lp('/news-media')">
            {{ isKhmer ? 'ព័ត៌មាន និងផ្សព្វផ្សាយ' : 'News & Media' }}
          </RouterLink>
          <span>/</span>
          <RouterLink :to="lp('/news-media/events')">
            {{ isKhmer ? 'ព្រឹត្តិការណ៍' : 'Events' }}
          </RouterLink>
        </nav>
        <span class="eyebrow">
          {{
            kind === 'event'
              ? entry.dateLabel
                ? t(entry.dateLabel)
                : `${entry.startDate} · ${t(entry.organiser)}`
              : `${t(entry.category)} · ${entry.date}`
          }}
        </span>
        <h1>{{ t(entry.title) }}</h1>
        <p class="lead">{{ t(entry.subtitle || entry.summary) }}</p>
      </div>
    </section>

    <section class="section">
      <!-- PORTRAIT POSTER EVENT LAYOUT (NO CROPPING) -->
      <div v-if="kind === 'event' && entry.isPoster" class="container poster-event-layout">
        <button
          type="button"
          class="poster-event-card"
          :aria-label="isKhmer ? `ពង្រីករូបភាព ${t(entry.title)}` : `Expand poster for ${t(entry.title)}`"
          @click="openPressPhoto(0)"
        >
          <img :src="entry.image" :alt="t(entry.title)" loading="eager" decoding="async" />
          <span class="ev-hover-veil" aria-hidden="true"></span>
          <span class="ev-hover-icon" aria-hidden="true">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M15 3h6v6" />
              <path d="M9 21H3v-6" />
              <path d="M21 3l-7 7" />
              <path d="M3 21l7-7" />
            </svg>
          </span>
        </button>

        <div class="poster-event-info">
          <div v-if="entry.statusBadge" class="poster-status-pill">
            <span class="poster-status-dot" aria-hidden="true"></span>
            <span>{{ t(entry.statusBadge) }}</span>
          </div>

          <div class="poster-event-body">
            <p
              v-for="(p, idx) in entry.body || [entry.summary]"
              :key="idx"
            >
              {{ t(p) }}
            </p>
          </div>

          <div class="event-meta-box poster-meta-box">
            <p>
              <strong>{{ isKhmer ? 'ស្ថានភាព / កាលបរិច្ឆេទ៖' : 'Status / Dates:' }}</strong>
              {{ entry.dateLabel ? t(entry.dateLabel) : `${entry.startDate} → ${entry.endDate}` }}
            </p>
            <p>
              <strong>{{ isKhmer ? 'រៀបចំដោយ៖' : 'Organized by:' }}</strong>
              {{ t(entry.organiser) }}
            </p>
            <p>
              <strong>{{ isKhmer ? 'ទីតាំង៖' : 'Venue:' }}</strong>
              {{ t(entry.venue) }}
            </p>
          </div>

          <div class="poster-event-actions">
            <RouterLink
              :to="{ path: lp(`/contact/${entry.enquiryType}`), query: { event: entry.title.en } }"
              class="btn btn-burgundy"
            >
              {{ isKhmer ? 'ចុះឈ្មោះចំណាប់អារម្មណ៍ទុកមុន →' : 'Register Early Interest →' }}
            </RouterLink>
            <RouterLink :to="lp('/news-media/events')" class="btn btn-outline-burgundy">
              {{ isKhmer ? '← ត្រឡប់ទៅព្រឹត្តិការណ៍ទាំងអស់' : '← Back to All Events' }}
            </RouterLink>
          </div>
        </div>
      </div>

      <!-- STANDARD READER LAYOUT -->
      <div v-else class="container reader-wrap">
        <img :src="entry.image" :alt="t(entry.title)" class="reader-img" />

        <div v-if="kind === 'event'" class="event-meta-box">
          <p><strong>{{ isKhmer ? 'កាលបរិច្ឆេទ៖' : 'Dates:' }}</strong> {{ entry.startDate }} → {{ entry.endDate }}</p>
          <p><strong>{{ isKhmer ? 'ទីតាំង៖' : 'Venue:' }}</strong> {{ t(entry.venue) }}</p>
          <p><strong>{{ isKhmer ? 'អ្នករៀបចំ៖' : 'Organiser:' }}</strong> {{ t(entry.organiser) }}</p>
          <RouterLink :to="lp(`/contact/${entry.enquiryType}`)" class="btn btn-burgundy">
            {{ isKhmer ? 'ចុះឈ្មោះ ឬសាកសួរព័ត៌មាន' : 'Register or Enquire' }} →
          </RouterLink>
        </div>

        <div v-else class="article-body">
          <p v-for="p in entry.body" :key="p.en">{{ t(p) }}</p>
          <div class="reader-actions">
            <a
              v-if="entry.relatedUnit === 'harmony-development'"
              href="https://www.kouprengpret.com/"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-burgundy"
            >
              {{ isKhmer ? 'ចូលមើល KouPrenGPret.com' : 'Visit KouPrenGPret.com' }} ↗
            </a>
            <RouterLink
              v-else-if="entry.relatedUnit"
              :to="lp(`/business-units/${entry.relatedUnit}`)"
              class="btn btn-burgundy"
            >
              {{ isKhmer ? 'មើលអង្គភាពពាក់ព័ន្ធ' : 'Explore Related Business Unit' }} →
            </RouterLink>
            <RouterLink :to="lp('/news-media')" class="btn btn-outline-burgundy">
              ← {{ isKhmer ? 'ត្រឡប់ទៅព័ត៌មានទាំងអស់' : 'Back to News & Media' }}
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <BaseVerticalImageViewer
      v-if="kind === 'event' && entry.isPoster"
      :open="viewerOpen"
      :items="entryViewerItems"
      :initial-index="viewerIndex"
      :title="t(entry.title)"
      @close="viewerOpen = false"
      @update:index="viewerIndex = $event"
    />
  </div>
</template>

<style scoped>
/* FULL-PAGE EVENT STORY */
.ev-hero {
  min-height: clamp(320px, 38vw, 480px);
}

.ev-breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: rgba(247, 242, 232, 0.84);
  margin-bottom: 14px;
  flex-wrap: wrap;
}

.ev-breadcrumb a:hover {
  color: #e8ca89;
}

.ev-top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  padding-bottom: 18px;
  margin-bottom: clamp(28px, 4vw, 42px);
  border-bottom: 1px solid rgba(166, 124, 53, 0.28);
}

.ev-back-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.88rem;
  font-weight: 700;
  color: #481d29;
  transition: color 0.2s ease, transform 0.2s ease;
}

.ev-back-link:hover {
  color: #8a6424;
  transform: translateX(-2px);
}

.ev-photo-count {
  font-size: 0.84rem;
  font-weight: 600;
  color: #8a6424;
}

.ev-article {
  max-width: 920px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: clamp(24px, 3.5vw, 36px);
}

.ev-cover-btn {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  padding: 0;
  border: none;
  border-radius: 16px;
  overflow: hidden;
  background: var(--card-surface-solid, #f3e8d2);
  box-shadow: 0 20px 48px rgba(38, 11, 20, 0.14);
  cursor: pointer;
}

.ev-cover-btn img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 22%;
  display: block;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

.ev-cover-btn:hover img {
  transform: scale(1.035);
}

.ev-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ev-body p {
  margin: 0;
  font-size: 0.99rem;
  color: #3f2b32;
  line-height: 1.94;
  text-align: justify;
  text-justify: inter-word;
  text-align-last: left;
}

html[lang='km'] .ev-body p {
  font-size: 0.97rem;
  line-height: 2.02;
  text-align: left;
}

.ev-ext-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 26px;
  padding-top: 6px;
}

.ev-btn-primary {
  min-height: 44px;
  padding: 10px 24px;
  background-color: #481d29;
  color: #f3dc9f;
  border: 1px solid rgba(226, 190, 118, 0.36);
  box-shadow: 0 10px 24px rgba(72, 29, 41, 0.18);
  font-size: 0.86rem;
}

.ev-btn-primary:hover {
  background-color: #5e2737;
  border-color: #c69a4a;
  color: #fff6e0;
}

.ev-link-secondary {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 2px;
  color: #481d29;
  font-size: 0.88rem;
  font-weight: 700;
  transition: color 0.22s ease;
}

.ev-link-secondary::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 1px;
  height: 1.5px;
  background: rgba(166, 124, 53, 0.55);
}

.ev-link-secondary:hover {
  color: #8a6424;
}

.ev-link-arrow {
  color: #a67c35;
  transition: transform 0.22s ease;
}

.ev-link-secondary:hover .ev-link-arrow {
  transform: translate(2px, -2px);
}

/* EVENT GALLERY */
.ev-gallery-sec {
  margin-top: clamp(48px, 6vw, 72px);
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.ev-gal-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 18px 28px;
  flex-wrap: wrap;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(166, 124, 53, 0.28);
}

.ev-gal-head h2 {
  font-family: var(--font-display-en);
  font-size: clamp(1.32rem, 2.3vw, 1.85rem);
  font-weight: 600;
  color: #481d29;
  line-height: 1.3;
  margin: 8px 0 0;
}

html[lang='km'] .ev-gal-head h2 {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.14rem, 2vw, 1.56rem);
  line-height: 1.62;
  letter-spacing: 0;
}

.ev-gal-open {
  padding: 0;
  border: none;
  background: transparent;
  font-size: 0.84rem;
  font-weight: 700;
  color: #8a6424;
  cursor: pointer;
  transition: color 0.2s ease;
}

.ev-gal-open:hover {
  color: #481d29;
}

.ev-gal-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.ev-gal-tile {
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

.ev-gal-tile:hover {
  transform: translateY(-3px);
  box-shadow: 0 18px 38px rgba(38, 11, 20, 0.16);
}

.ev-gal-tile img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 22%;
  display: block;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.ev-gal-tile:hover img {
  transform: scale(1.045);
}

.ev-hover-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 58%, rgba(42, 14, 24, 0.36) 100%);
  opacity: 0;
  transition: opacity 0.25s ease;
  pointer-events: none;
}

.ev-cover-btn:hover .ev-hover-veil,
.ev-gal-tile:hover .ev-hover-veil {
  opacity: 1;
}

.ev-hover-icon {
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
  transition: opacity 0.24s ease, transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}

.ev-cover-btn:hover .ev-hover-icon,
.ev-gal-tile:hover .ev-hover-icon {
  opacity: 1;
  transform: translateY(0) scale(1);
}

/* NEXT / PREVIOUS PAGER */
.ev-pager {
  margin-top: clamp(48px, 6vw, 68px);
  padding-top: 28px;
  border-top: 1px solid rgba(166, 124, 53, 0.28);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.ev-pager-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 18px 20px;
  border-radius: 14px;
  background: var(--card-surface);
  box-shadow: var(--shadow-soft);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.ev-pager-item:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-card);
}

.ev-pager-item.is-next {
  text-align: right;
  align-items: flex-end;
}

.ev-pager-dir {
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #8a6424;
}

html[lang='km'] .ev-pager-dir {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.82rem;
}

.ev-pager-title {
  font-family: var(--font-display-en);
  font-size: 1rem;
  font-weight: 600;
  color: #481d29;
  line-height: 1.4;
  overflow: visible;
  overflow-wrap: break-word;
}

html[lang='km'] .ev-pager-title {
  font-family: var(--font-body-km);
  font-size: 0.92rem;
  font-weight: 700;
  line-height: 1.62;
}

/* PORTRAIT POSTER EVENT LAYOUT */
.poster-bc {
  color: rgba(247, 242, 232, 0.8);
}

.poster-event-layout {
  max-width: 1020px;
  display: grid;
  grid-template-columns: minmax(280px, 400px) minmax(0, 1fr);
  gap: clamp(28px, 4vw, 52px);
  align-items: start;
}

.poster-event-card {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: none;
  border-radius: 18px;
  overflow: hidden;
  background: #081730;
  box-shadow: 0 22px 50px rgba(38, 11, 20, 0.18);
  cursor: pointer;
}

.poster-event-card img {
  width: 100%;
  height: auto;
  display: block;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.poster-event-card:hover img {
  transform: scale(1.025);
}

.poster-event-card:hover .ev-hover-veil,
.poster-event-card:hover .ev-hover-icon {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.poster-event-info {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.poster-status-pill {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  align-self: flex-start;
  padding: 7px 16px;
  border-radius: 999px;
  background: rgba(166, 124, 53, 0.14);
  color: #7a5518;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

html[lang='km'] .poster-status-pill {
  font-size: 0.84rem;
  letter-spacing: 0;
  text-transform: none;
}

.poster-status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #a67c35;
  box-shadow: 0 0 0 4px rgba(166, 124, 53, 0.22);
}

.poster-event-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.poster-event-body p {
  margin: 0;
  font-size: 1rem;
  color: #3f2b32;
  line-height: 1.88;
  text-align: justify;
  text-justify: inter-word;
  text-align-last: left;
}

html[lang='km'] .poster-event-body p {
  font-size: 0.96rem;
  line-height: 2;
  text-align: left;
}

.poster-meta-box {
  background: var(--card-surface);
  border: none;
  border-radius: 16px;
  padding: 24px;
  box-shadow: var(--shadow-soft);
  gap: 12px;
}

.poster-meta-box p {
  margin: 0;
  color: #3a232b;
  font-size: 0.95rem;
  line-height: 1.65;
}

.poster-meta-box strong {
  color: #481d29;
  margin-right: 6px;
}

.poster-event-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

/* LEGACY READER STYLES */
.reader-wrap {
  max-width: 820px;
}

.reader-img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 16px;
  margin-bottom: 28px;
}

.event-meta-box {
  background: var(--card-surface);
  border: none;
  border-radius: 14px;
  padding: 26px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  box-shadow: 0 8px 22px rgba(72, 29, 41, 0.05);
}

.article-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
  font-size: 1rem;
  color: #3a3035;
}

.reader-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 12px;
}

@media (max-width: 860px) {
  .poster-event-layout {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .poster-event-card {
    max-width: 420px;
    margin: 0 auto;
  }
}

@media (max-width: 820px) {
  .ev-hero {
    min-height: clamp(265px, 42svh, 350px);
  }

  .ev-gal-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .ev-pager {
    grid-template-columns: 1fr;
    gap: 14px;
    margin-top: 36px;
  }

  .ev-pager-item.is-next {
    text-align: left;
    align-items: flex-start;
  }
}

@media (max-width: 600px) {
  .ev-breadcrumb {
    font-size: 0.74rem;
    color: rgba(255, 248, 236, 0.92);
    margin-bottom: 10px;
  }

  .ev-top-bar {
    padding-bottom: 14px;
    margin-bottom: 22px;
  }

  .ev-cover-btn,
  .reader-img {
    border-radius: 12px;
  }

  .ev-body p {
    font-size: 0.94rem;
    line-height: 1.84;
  }

  .ev-ext-links {
    width: 100%;
    gap: 12px 18px;
  }

  .ev-btn-primary {
    width: 100%;
  }

  .ev-gal-tile {
    border-radius: 10px;
  }

  .ev-pager-item {
    padding: 15px 16px;
  }

  .event-meta-box {
    padding: 20px 18px;
  }

  .article-body {
    font-size: 0.95rem;
  }
}

@media (max-width: 480px) {
  .event-meta-box .btn,
  .poster-event-actions,
  .poster-event-actions .btn,
  .reader-actions,
  .reader-actions .btn {
    width: 100%;
  }

  .poster-event-actions,
  .reader-actions {
    flex-direction: column;
  }
}
</style>
