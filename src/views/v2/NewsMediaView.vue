<script setup>
import { computed, ref, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import { realDiningMedia } from '@/data/cms/diningAndVenues'
import {
  newsArticles,
  getUpcomingEvents,
  getArchivedEvents,
} from '@/data/cms/newsEventsAndEnquiries'
import { useSiteLocale } from '@/composables/useSiteLocale'
import { useScrollReveal } from '@/composables/useScrollReveal'
import PressMainEventsShowcase from '@/components/PressMainEventsShowcase.vue'
import EventsCalendarShowcase from '@/components/EventsCalendarShowcase.vue'
import UpcomingEvents2027Calendar from '@/components/UpcomingEvents2027Calendar.vue'
import OfficialGalleryShowcase from '@/components/OfficialGalleryShowcase.vue'
import NewsHighlightShowcase from '@/components/NewsHighlightShowcase.vue'

const route = useRoute()
const { isKhmer, t, lp } = useSiteLocale()
const pageRoot = ref(null)

const tabs = [
  { id: 'all', label: { en: 'All', km: 'ទាំងអស់' } },
  { id: 'news', label: { en: 'News', km: 'ព័ត៌មានថ្មីៗ' } },
  { id: 'events', label: { en: 'Events', km: 'ព្រឹត្តិការណ៍' } },
  { id: 'press', label: { en: 'Press', km: 'សេចក្តីប្រកាសព័ត៌មាន' } },
  { id: 'gallery', label: { en: 'Gallery', km: 'វិចិត្រសាលរូបភាព' } },
  { id: 'media-kit', label: { en: 'Media Kit', km: 'ឯកសារប្រព័ន្ធផ្សព្វផ្សាយ' } },
]

const activeTab = computed(() =>
  typeof route.params.tab === 'string' && route.params.tab ? route.params.tab : 'all',
)

const { revealReady } = useScrollReveal(pageRoot, {
  watchSource: () => route.params.tab,
})

const upcomingEvents = computed(() => getUpcomingEvents())
const archivedEvents = computed(() => getArchivedEvents())

watchEffect(() => {
  if (typeof document !== 'undefined') {
    document.title = `${isKhmer.value ? 'ព័ត៌មាន និងផ្សព្វផ្សាយ' : 'News & Media'} — ${t(globalSettings.brand.name)}`
  }
})
</script>

<template>
  <div ref="pageRoot" class="v2-page nm-page" :class="{ 'reveal-ready': revealReady }">
    <section class="page-hero has-photo">
      <div class="page-hero-bg" aria-hidden="true">
        <img :src="realDiningMedia.lotusPondAerial" :alt="t(globalSettings.brand.name)" />
        <div class="page-hero-scrim"></div>
      </div>
      <div class="container page-hero-inner">
        <span class="eyebrow">{{ isKhmer ? 'ព័ត៌មាន និងប្រព័ន្ធផ្សព្វផ្សាយ' : 'News & Media Centre' }}</span>
        <h1>{{ isKhmer ? 'ព័ត៌មាន ព្រឹត្តិការណ៍ និងវិចិត្រសាល' : 'News, Events, Press & Media Kit' }}</h1>
        <p class="lead">
          {{
            isKhmer
              ? 'តាមដានព័ត៌មានថ្មីៗ ព្រឹត្តិការណ៍ខាងមុខ សេចក្តីប្រកាសផ្លូវការ និងរូបភាពសកម្មភាពរបស់ក្រុមអាជីវកម្មកោះស្លាកែត។'
              : 'Current Group updates, upcoming events (with expired events automatically archived), press releases, gallery and media resources.'
          }}
        </p>
      </div>
    </section>

    <section class="section bg-white">
      <div class="container">
        <nav class="ks-editorial-tabs" aria-label="News and media sections">
          <RouterLink
            v-for="tab in tabs"
            :key="tab.id"
            :to="tab.id === 'all' ? lp('/news-media') : lp(`/news-media/${tab.id}`)"
            class="ks-editorial-tab"
            :class="{ active: activeTab === tab.id }"
          >
            {{ t(tab.label) }}
          </RouterLink>
        </nav>

        <!-- PRESS TAB: FULL MAIN EVENTS & PRESS RELEASES SHOWCASE -->
        <div v-if="activeTab === 'press'" class="nm-block">
          <PressMainEventsShowcase />
        </div>

        <!-- NEWS TAB: FEATURED 21 DEC 2026 NEWS STORY & GALLERY -->
        <div v-if="activeTab === 'news'" class="nm-block">
          <NewsHighlightShowcase />
        </div>

        <!-- NEWS (ALL OVERVIEW TAB ONLY) -->
        <div v-if="activeTab === 'all'" class="nm-block">
          <h2 data-reveal>
            {{ isKhmer ? 'ព័ត៌មាន និងអត្ថបទ' : 'News & Press' }}
          </h2>
          <div class="nm-grid">
            <RouterLink
              v-for="(art, aIdx) in newsArticles"
              :key="art.slug"
              :to="lp(`/news/${art.slug}`)"
              class="nm-item"
              data-reveal="media"
              :style="{ '--reveal-delay': `${aIdx * 85}ms` }"
            >
              <div class="nm-media">
                <img :src="art.image" :alt="t(art.title)" loading="lazy" />
              </div>
              <div class="nm-body">
                <span class="nm-meta">{{ t(art.category) }} · {{ art.date }}</span>
                <h3>{{ t(art.title) }}</h3>
                <p>{{ t(art.summary) }}</p>
              </div>
            </RouterLink>
          </div>
        </div>

        <!-- EVENTS TAB: 2027 12-MONTH UPCOMING CALENDAR + OFFICIAL EVENTS ARCHIVE -->
        <div v-if="activeTab === 'events'" class="nm-block">
          <UpcomingEvents2027Calendar />
          <EventsCalendarShowcase />
        </div>

        <!-- EVENTS OVERVIEW (ALL TAB) -->
        <div v-if="activeTab === 'all'" class="nm-block">
          <h2 data-reveal>{{ isKhmer ? 'ព្រឹត្តិការណ៍ខាងមុខ (Upcoming)' : 'Upcoming Events' }}</h2>
          <div class="nm-grid">
            <RouterLink
              v-for="(ev, eIdx) in upcomingEvents"
              :key="ev.slug"
              :to="lp(`/events/${ev.slug}`)"
              class="nm-item"
              data-reveal="media"
              :style="{ '--reveal-delay': `${eIdx * 85}ms` }"
            >
              <div class="nm-media" :class="{ 'is-poster': ev.isPoster }">
                <img :src="ev.image" :alt="t(ev.title)" loading="lazy" />
              </div>
              <div class="nm-body">
                <span class="nm-meta">{{ ev.dateLabel ? t(ev.dateLabel) : ev.startDate }} · {{ t(ev.organiser) }}</span>
                <h3>{{ t(ev.title) }}</h3>
                <p>{{ t(ev.summary) }}</p>
              </div>
            </RouterLink>
          </div>

          <div v-if="archivedEvents.length" class="archived-box" data-reveal>
            <h3>{{ isKhmer ? 'ព្រឹត្តិការណ៍ដែលបានបញ្ចប់ (Archived automatically)' : 'Archived Past Events' }}</h3>
            <div class="archived-list">
              <RouterLink
                v-for="ev in archivedEvents"
                :key="ev.slug"
                :to="lp(`/events/${ev.slug}`)"
                class="arch-item"
              >
                <span>{{ ev.startDate }}</span>
                <strong>{{ t(ev.title) }}</strong>
              </RouterLink>
            </div>
          </div>
        </div>

        <!-- GALLERY (13 PLACES × 2 CURATED PHOTOS EACH) -->
        <div v-if="['all', 'gallery'].includes(activeTab)" class="nm-block">
          <OfficialGalleryShowcase />
        </div>

        <!-- MEDIA KIT (CLEAN EDITORIAL CALLOUT) -->
        <div v-if="['all', 'media-kit'].includes(activeTab)" class="nm-block">
          <div class="mediakit-row" data-reveal>
            <div>
              <span class="eyebrow">{{ isKhmer ? 'ឯកសារប្រព័ន្ធផ្សព្វផ្សាយ' : 'Media Kit' }}</span>
              <h2>{{ isKhmer ? 'ស្នើសុំឯកសារសាជីវកម្ម និងរូបភាពផ្លូវការ' : 'Corporate Profile, Logos & Approved Media Assets' }}</h2>
              <p>
                {{
                  isKhmer
                    ? 'សម្រាប់អ្នកសារព័ត៌មាន និងដៃគូដែលត្រូវការ Logo ផ្លូវការ ឯកសារណែនាំអត្តសញ្ញាណម៉ាក ឬរូបភាពគុណភាពខ្ពស់ដែលមានការអនុញ្ញាត សូមទាក់ទងក្រុមទំនាក់ទំនងសាជីវកម្ម។'
                    : 'Journalists and institutional partners can request the official Koh Slaket Group profile, approved brand logos and licensed photography directly from our communications team.'
                }}
              </p>
            </div>
            <RouterLink :to="lp('/contact/partnership')" class="btn btn-burgundy">
              {{ isKhmer ? 'ស្នើសុំ Media Kit' : 'Request Media Kit' }} →
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.nm-page {
  overflow-x: clip;
}

.bg-white {
  background-color: #ffffff;
}

.nm-block {
  margin-bottom: 64px;
}

.nm-block:last-child {
  margin-bottom: 0;
}

.nm-block h2 {
  font-size: clamp(1.5rem, 2.6vw, 1.95rem);
  color: #481d29;
  margin-bottom: 24px;
}

.nm-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 28px;
}

.nm-item {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.nm-media {
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: 4px;
  background-color: #f3eee5;
}

.nm-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.nm-media.is-poster {
  background: radial-gradient(circle at 50% 35%, #132d54 0%, #081529 100%);
}

.nm-media.is-poster img {
  object-fit: contain;
}

.nm-item:hover .nm-media img {
  transform: scale(1.04);
}

.nm-body {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nm-meta {
  font-size: 0.76rem;
  font-weight: 700;
  color: #8c6623;
}

.nm-body h3 {
  font-size: 1.18rem;
  color: #481d29;
  line-height: 1.42;
  transition: color 0.2s ease;
}

.nm-item:hover .nm-body h3 {
  color: #8c6623;
}

.nm-body p {
  font-size: 0.9rem;
  color: #52464c;
  line-height: 1.75;
}

.archived-box {
  margin-top: 34px;
  padding-top: 24px;
  border-top: 1px solid rgba(72, 29, 41, 0.14);
}

.archived-box h3 {
  font-size: 0.92rem;
  font-family: inherit;
  font-weight: 700;
  color: #7f5a1b;
  margin-bottom: 12px;
}

.archived-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.arch-item {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 14px;
  font-size: 0.92rem;
  color: #481d29;
}

.arch-item span {
  color: #8c6623;
  font-weight: 700;
}

.gal-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 24px;
  padding-bottom: 14px;
  border-bottom: 1px solid #ece3d2;
}

.gal-head h2 {
  margin-bottom: 0;
}

.gal-kicker {
  display: block;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #8c6623;
  margin-bottom: 4px;
}

html[lang='km'] .gal-kicker {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.88rem;
}

.gal-count-pill {
  padding: 6px 14px;
  border-radius: 999px;
  background-color: #faf6ee;
  border: 1px solid #e4d8c1;
  font-size: 0.8rem;
  font-weight: 700;
  color: #8c6623;
}

.gal-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 26px;
}

.gal-card {
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  border: 1px solid #e8dfd0;
  background-color: #ffffff;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(72, 29, 41, 0.06);
  transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
}

.gal-card:hover {
  transform: translateY(-4px);
  border-color: #c8a256;
  box-shadow: 0 18px 38px rgba(72, 29, 41, 0.12);
}

.gal-media {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  padding: 0;
  border: none;
  overflow: hidden;
  background-color: #f3eee5;
  cursor: pointer;
}

.gal-media img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.gal-card:hover .gal-media img {
  transform: scale(1.045);
}

.gal-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(34, 14, 21, 0.26) 0%, transparent 40%, rgba(34, 14, 21, 0.42) 100%);
  pointer-events: none;
}

.gal-nav-badge {
  position: absolute;
  left: 14px;
  top: 14px;
  padding: 6px 13px;
  border-radius: 999px;
  background: rgba(72, 29, 41, 0.9);
  border: 1px solid rgba(226, 190, 118, 0.55);
  color: #f6e7c5;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.03em;
}

html[lang='km'] .gal-nav-badge {
  letter-spacing: 0;
}

.gal-zoom-chip {
  position: absolute;
  right: 12px;
  bottom: 12px;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(34, 14, 21, 0.78);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 700;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.gal-media:hover .gal-zoom-chip {
  background: #a67c35;
  color: #1f0e14;
}

.gal-card-body {
  padding: 16px 18px 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.gal-card-top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
}

.gal-card-top h3 {
  font-size: 1.12rem;
  color: #481d29;
  margin: 0;
}

.gal-visit-link {
  font-size: 0.8rem;
  font-weight: 700;
  color: #8c6623;
  white-space: nowrap;
  transition: color 0.2s ease;
}

.gal-visit-link:hover {
  color: #481d29;
}

.gal-caption {
  font-size: 0.88rem;
  font-weight: 500;
  color: #54464b;
  line-height: 1.66;
  margin: 0;
}

html[lang='km'] .gal-caption {
  line-height: 1.85;
}

.mediakit-row {
  padding-top: 34px;
  border-top: 2px solid #a67c35;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 28px;
  flex-wrap: wrap;
}

.mediakit-row h2 {
  margin: 10px 0 10px;
}

.mediakit-row p {
  max-width: 680px;
  color: #52464c;
  font-size: 0.96rem;
  line-height: 1.85;
}

@media (max-width: 980px) {
  .nm-grid,
  .gal-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .tabs-bar {
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    margin-bottom: 28px;
    padding-bottom: 4px;
  }

  .tabs-bar::-webkit-scrollbar {
    display: none;
  }

  .tab-pill {
    flex-shrink: 0;
    white-space: nowrap;
  }
}

@media (max-width: 640px) {
  .nm-grid,
  .gal-grid {
    grid-template-columns: 1fr;
  }

  .nm-block {
    margin-bottom: 44px;
  }
}

@media (max-width: 480px) {
  .mediakit-row .btn {
    width: 100%;
  }
}
</style>
