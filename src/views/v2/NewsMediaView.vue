<script setup>
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import {
  newsArticles,
  getUpcomingEvents,
  getArchivedEvents,
} from '@/data/cms/newsEventsAndEnquiries'
import { useSiteLocale } from '@/composables/useSiteLocale'

const route = useRoute()
const { isKhmer, t, lp } = useSiteLocale()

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

const upcomingEvents = computed(() => getUpcomingEvents())
const archivedEvents = computed(() => getArchivedEvents())

const galleryPhotos = [
  { image: '/images/hero-koh-slaket.jpg', caption: { en: 'Koh Slaket Lifestyle Resort — Kien Svay', km: 'រមណីយដ្ឋាន កោះស្លាកែត — កៀនស្វាយ' } },
  { image: '/images/pillar-wellness.jpg', caption: { en: 'Koh Slaket Wellness Sanctuary', km: 'ទីជម្រកសុខុមាលភាព កោះស្លាកែត' } },
  { image: '/images/pillar-education.jpg', caption: { en: 'Davitra Institute Learning Pavilions', km: 'សាលាសិក្សា វិទ្យាស្ថាន ដាវីត្រា' } },
  { image: '/images/pillar-film-media.jpg', caption: { en: 'Davitra Media & Koh Slaket Studios', km: 'ដាវីត្រា មេឌា និងស្ទូឌីយោ កោះស្លាកែត' } },
  { image: '/images/pillar-harmony.jpg', caption: { en: 'Kou Preng Pret — Harmony Development Center', km: 'គូព្រេងព្រឹទ្ធ — មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា' } },
  { image: '/images/lotuspond-lanterns.jpg', caption: { en: 'Evening lantern dining at Lotus Pond', km: 'អាហារពេលល្ងាចនៅ Lotus Pond' } },
]

watchEffect(() => {
  if (typeof document !== 'undefined') {
    document.title = `${isKhmer.value ? 'ព័ត៌មាន និងផ្សព្វផ្សាយ' : 'News & Media'} — ${t(globalSettings.brand.name)}`
  }
})
</script>

<template>
  <div class="v2-page">
    <section class="page-hero">
      <div class="container">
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

    <section class="section">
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
          <h2>{{ activeTab === 'press' ? (isKhmer ? 'សេចក្តីប្រកាសព័ត៌មាន' : 'Press Releases') : (isKhmer ? 'ព័ត៌មាន និងអត្ថបទ' : 'News & Press') }}</h2>
          <div class="nm-grid">
            <RouterLink
              v-for="art in newsArticles.filter((a) => activeTab !== 'press' || a.type === 'press')"
              :key="art.slug"
              :to="lp(`/news/${art.slug}`)"
              class="nm-card"
            >
              <img :src="art.image" :alt="t(art.title)" loading="lazy" />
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
          <h2>{{ isKhmer ? 'ព្រឹត្តិការណ៍ខាងមុខ (Upcoming)' : 'Upcoming Events' }}</h2>
          <div class="nm-grid">
            <RouterLink
              v-for="ev in upcomingEvents"
              :key="ev.slug"
              :to="lp(`/events/${ev.slug}`)"
              class="nm-card"
            >
              <img :src="ev.image" :alt="t(ev.title)" loading="lazy" />
              <div class="nm-body">
                <span class="nm-meta">{{ ev.startDate }} · {{ t(ev.organiser) }}</span>
                <h3>{{ t(ev.title) }}</h3>
                <p>{{ t(ev.summary) }}</p>
              </div>
            </RouterLink>
          </div>

          <div v-if="archivedEvents.length" class="archived-box">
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

        <!-- GALLERY -->
        <div v-if="['all', 'gallery'].includes(activeTab)" class="nm-block">
          <h2>{{ isKhmer ? 'វិចិត្រសាលរូបភាពផ្លូវការ' : 'Official Gallery' }}</h2>
          <div class="gal-grid">
            <figure v-for="g in galleryPhotos" :key="g.image" class="gal-card">
              <img :src="g.image" :alt="t(g.caption)" loading="lazy" />
              <figcaption>{{ t(g.caption) }}</figcaption>
            </figure>
          </div>
        </div>

        <!-- MEDIA KIT -->
        <div v-if="['all', 'media-kit'].includes(activeTab)" class="nm-block">
          <div class="mediakit-card">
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
.tabs-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 36px;
}

.tab-pill {
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid #d7c7ad;
  background-color: #ffffff;
  color: #481d29;
  font-size: 0.84rem;
  font-weight: 600;
}

.tab-pill.active,
.tab-pill:hover {
  background-color: #481d29;
  border-color: #481d29;
  color: #ffffff;
}

.nm-block {
  margin-bottom: 52px;
}

.nm-block h2 {
  font-size: 1.7rem;
  color: #481d29;
  margin-bottom: 20px;
}

.nm-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.nm-card {
  background-color: #ffffff;
  border: 1px solid #e4d9c5;
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.nm-card:hover {
  transform: translateY(-4px);
  border-color: #a67c35;
}

.nm-card img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

.nm-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nm-meta {
  font-size: 0.74rem;
  font-weight: 700;
  color: #7f5a1b;
}

.nm-body h3 {
  font-size: 1.15rem;
  color: #481d29;
  line-height: 1.4;
}

.nm-body p {
  font-size: 0.86rem;
  color: #52464c;
}

.archived-box {
  margin-top: 28px;
  padding: 22px;
  border-radius: 12px;
  background-color: #faf7f1;
  border: 1px solid #e4d9c5;
}

.archived-box h3 {
  font-size: 1.05rem;
  color: #6b5e64;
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
  font-size: 0.88rem;
  color: #481d29;
}

.arch-item span {
  color: #7f5a1b;
  font-weight: 700;
}

.gal-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.gal-card {
  background-color: #ffffff;
  border: 1px solid #e4d9c5;
  border-radius: 12px;
  overflow: hidden;
}

.gal-card img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

.gal-card figcaption {
  padding: 10px 14px;
  font-size: 0.82rem;
  color: #52464c;
}

.mediakit-card {
  background-color: #ffffff;
  border: 1px solid #e4d9c5;
  border-top: 3px solid #a67c35;
  border-radius: 16px;
  padding: 32px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}

.mediakit-card p {
  max-width: 680px;
  color: #52464c;
  font-size: 0.94rem;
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
    margin-bottom: 26px;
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
    margin-bottom: 38px;
  }

  .nm-block h2 {
    font-size: 1.42rem;
  }

  .archived-box,
  .mediakit-card {
    padding: 22px 18px;
  }
}

@media (max-width: 480px) {
  .mediakit-card .btn {
    width: 100%;
  }
}
</style>
