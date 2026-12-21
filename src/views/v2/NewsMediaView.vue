<script setup>
import { computed, ref, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import { realDiningMedia } from '@/data/cms/diningAndVenues'
import { realExperienceCovers } from '@/data/cms/resortExperiencesMedia'
import { davitraInstituteContent } from '@/data/cms/davitraInstituteContent'
import {
  newsArticles,
  getUpcomingEvents,
  getArchivedEvents,
} from '@/data/cms/newsEventsAndEnquiries'
import { useSiteLocale } from '@/composables/useSiteLocale'
import { useScrollReveal } from '@/composables/useScrollReveal'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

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

const galleryPhotos = [
  {
    id: 'nm-gal-1',
    image: realDiningMedia.kampingKromAerial,
    caption: { en: 'Koh Slaket Lifestyle Resort — Kien Svay', km: 'រមណីយដ្ឋាន កោះស្លាកែត — កៀនស្វាយ' },
  },
  {
    id: 'nm-gal-2',
    image: realExperienceCovers.wellnessDayTripper,
    caption: { en: 'Koh Slaket Wellness Sanctuary', km: 'ទីជម្រកសុខុមាលភាព កោះស្លាកែត' },
  },
  {
    id: 'nm-gal-3',
    image: davitraInstituteContent.heroImage,
    caption: { en: 'Davitra Institute Campus', km: 'វិទ្យាស្ថាន ដាវីត្រា' },
  },
  {
    id: 'nm-gal-4',
    image: realDiningMedia.kampingKrom,
    caption: { en: 'Kamping Pouy Krom Floating Huts', km: 'ខ្ចូសលើផ្ទៃទឹក កំពីងពួយក្រោម' },
  },
  {
    id: 'nm-gal-5',
    image: realDiningMedia.shoreCafe,
    caption: { en: 'The Shore Café Lakeside', km: 'ហាងកាហ្វេ The Shore Café' },
  },
  {
    id: 'nm-gal-6',
    image: realDiningMedia.lotusPondAerial,
    caption: { en: 'Lotus Pond & Water Gardens', km: 'ស្រះឈូក និងសួនទឹកកោះស្លាកែត' },
  },
]

const viewerOpen = ref(false)
const viewerIndex = ref(0)

const viewerItems = computed(() =>
  galleryPhotos.map((g) => ({
    id: g.id,
    src: g.image,
    alt: t(g.caption),
    caption: t(g.caption),
    eyebrow: isKhmer.value ? 'វិចិត្រសាលរូបភាពផ្លូវការ' : 'Official Gallery',
  })),
)

function openGalleryAt(idx) {
  viewerIndex.value = idx
  viewerOpen.value = true
}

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
        <div class="tabs-bar">
          <RouterLink
            v-for="tab in tabs"
            :key="tab.id"
            :to="tab.id === 'all' ? lp('/news-media') : lp(`/news-media/${tab.id}`)"
            class="tab-pill"
            :class="{ active: activeTab === tab.id }"
          >
            {{ t(tab.label) }}
          </RouterLink>
        </div>

        <!-- NEWS & PRESS -->
        <div v-if="['all', 'news', 'press'].includes(activeTab)" class="nm-block">
          <h2 data-reveal>
            {{
              activeTab === 'press'
                ? isKhmer
                  ? 'សេចក្តីប្រកាសព័ត៌មាន'
                  : 'Press Releases'
                : isKhmer
                  ? 'ព័ត៌មាន និងអត្ថបទ'
                  : 'News & Press'
            }}
          </h2>
          <div class="nm-grid">
            <RouterLink
              v-for="(art, aIdx) in newsArticles.filter((a) => activeTab !== 'press' || a.type === 'press')"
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

        <!-- EVENTS (UPCOMING + AUTO-ARCHIVED) -->
        <div v-if="['all', 'events'].includes(activeTab)" class="nm-block">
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
              <div class="nm-media">
                <img :src="ev.image" :alt="t(ev.title)" loading="lazy" />
              </div>
              <div class="nm-body">
                <span class="nm-meta">{{ ev.startDate }} · {{ t(ev.organiser) }}</span>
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

        <!-- GALLERY (REAL PHOTOS + VERTICAL SCROLL VIEWER) -->
        <div v-if="['all', 'gallery'].includes(activeTab)" class="nm-block">
          <h2 data-reveal>{{ isKhmer ? 'វិចិត្រសាលរូបភាពផ្លូវការ' : 'Official Gallery' }}</h2>
          <div class="gal-grid">
            <button
              v-for="(g, gIdx) in galleryPhotos"
              :key="g.id"
              type="button"
              class="gal-item"
              data-reveal="media"
              :style="{ '--reveal-delay': `${(gIdx % 3) * 85}ms` }"
              @click="openGalleryAt(gIdx)"
            >
              <div class="gal-media">
                <img :src="g.image" :alt="t(g.caption)" loading="lazy" />
              </div>
              <span class="gal-caption">{{ t(g.caption) }}</span>
            </button>
          </div>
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

    <BaseVerticalImageViewer
      :open="viewerOpen"
      :items="viewerItems"
      :initial-index="viewerIndex"
      :title="isKhmer ? 'វិចិត្រសាលរូបភាពផ្លូវការ' : 'Official Gallery'"
      @close="viewerOpen = false"
      @update:index="viewerIndex = $event"
    />
  </div>
</template>

<style scoped>
.nm-page {
  overflow-x: clip;
}

.bg-white {
  background-color: #ffffff;
}

.tabs-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 44px;
}

.tab-pill {
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid #d7c7ad;
  background-color: #ffffff;
  color: #481d29;
  font-size: 0.84rem;
  font-weight: 600;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.tab-pill.active,
.tab-pill:hover {
  background-color: #481d29;
  border-color: #481d29;
  color: #ffffff;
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

.gal-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.gal-item {
  border: none;
  background: transparent;
  padding: 0;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.gal-media {
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: 4px;
  background-color: #f3eee5;
}

.gal-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.gal-item:hover .gal-media img {
  transform: scale(1.04);
}

.gal-caption {
  font-size: 0.88rem;
  font-weight: 600;
  color: #481d29;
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
