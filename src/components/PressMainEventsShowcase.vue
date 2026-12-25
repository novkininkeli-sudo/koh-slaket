<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { pressMainEvents } from '@/data/cms/pressMainEventsData'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const route = useRoute()
const router = useRouter()
const { isKhmer, t } = useSiteLocale()

const stageRef = ref(null)
const viewerOpen = ref(false)
const viewerIndex = ref(0)

const initialId =
  typeof route.query.event === 'string' &&
  pressMainEvents.some((ev) => ev.id === route.query.event)
    ? route.query.event
    : pressMainEvents[0]?.id || ''

const activeEventId = ref(initialId)

watch(
  () => route.query.event,
  (q) => {
    if (typeof q === 'string' && pressMainEvents.some((ev) => ev.id === q)) {
      activeEventId.value = q
    }
  },
)

const activeEvent = computed(
  () =>
    pressMainEvents.find((ev) => ev.id === activeEventId.value) ||
    pressMainEvents[0],
)

const activeParagraphs = computed(() => {
  const ev = activeEvent.value
  if (!ev) return []
  return isKhmer.value ? ev.paragraphs.km : ev.paragraphs.en
})

const viewerItems = computed(() => {
  const ev = activeEvent.value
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

function selectEvent(id, shouldScroll = false) {
  activeEventId.value = id
  viewerOpen.value = false
  viewerIndex.value = 0

  router.replace({
    query: { ...route.query, event: id },
  })

  if (shouldScroll && stageRef.value) {
    const top = stageRef.value.getBoundingClientRect().top + window.scrollY - 110
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
  }
}

function openPhoto(idx) {
  viewerIndex.value = idx
  viewerOpen.value = true
}

function summaryExcerpt(ev) {
  const paras = isKhmer.value ? ev.paragraphs.km : ev.paragraphs.en
  return paras[0] || ''
}
</script>

<template>
  <div class="pm-wrap">
    <!-- 1. TIMELINE RIBBON (QUICK EVENT SWITCHER) -->
    <div class="pm-ribbon-head">
      <div>
        <span class="pm-kicker">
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
      <span class="pm-total-pill">
        {{
          isKhmer
            ? `${pressMainEvents.length} ព្រឹត្តិការណ៍`
            : `${pressMainEvents.length} Stories`
        }}
      </span>
    </div>

    <div
      class="pm-timeline-strip"
      role="tablist"
      :aria-label="isKhmer ? 'ជ្រើសរើសព្រឹត្តិការណ៍' : 'Select press story'"
    >
      <button
        v-for="ev in pressMainEvents"
        :key="ev.id"
        type="button"
        role="tab"
        class="pm-pill"
        :class="{ 'is-active': ev.id === activeEvent?.id }"
        :aria-selected="ev.id === activeEvent?.id"
        @click="selectEvent(ev.id, false)"
      >
        <span class="pm-pill-date">{{ t(ev.tabLabel) }}</span>
        <span v-if="t(ev.badge)" class="pm-pill-badge">{{ t(ev.badge) }}</span>
      </button>
    </div>

    <!-- 2. FEATURED PRESS RELEASE STAGE -->
    <article v-if="activeEvent" ref="stageRef" class="pm-stage" role="tabpanel">
      <div class="pm-stage-split">
        <div class="pm-stage-copy">
          <div class="pm-meta-row">
            <span class="pm-date-chip">{{ t(activeEvent.dateLabel) }}</span>
            <span v-if="t(activeEvent.badge)" class="pm-cat-chip">
              {{ t(activeEvent.badge) }}
            </span>
          </div>

          <h3>{{ t(activeEvent.title) }}</h3>

          <div class="pm-paragraphs">
            <p v-for="(para, pIdx) in activeParagraphs" :key="pIdx">
              {{ para }}
            </p>
          </div>

          <div
            v-if="activeEvent.externalLinkUrl || activeEvent.facebookUrl || activeEvent.tiktokUrl"
            class="pm-ext-actions"
          >
            <a
              v-if="activeEvent.externalLinkUrl"
              :href="activeEvent.externalLinkUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="pm-ext-btn is-primary"
            >
              {{
                activeEvent.externalLinkLabel
                  ? t(activeEvent.externalLinkLabel)
                  : isKhmer
                    ? 'បើកតំណភ្ជាប់'
                    : 'Open Link'
              }}
              ↗
            </a>
            <a
              v-if="activeEvent.facebookUrl"
              :href="activeEvent.facebookUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="pm-ext-btn"
            >
              {{ isKhmer ? 'ទស្សនាវីដេអូលើ Facebook' : 'Watch on Facebook' }} ↗
            </a>
            <a
              v-if="activeEvent.tiktokUrl"
              :href="activeEvent.tiktokUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="pm-ext-btn"
            >
              {{ isKhmer ? 'ទស្សនាលើ TikTok' : 'Watch on TikTok' }} ↗
            </a>
          </div>
        </div>

        <button
          v-if="activeEvent.cover"
          type="button"
          class="pm-hero-photo"
          :aria-label="t(activeEvent.title)"
          @click="openPhoto(0)"
        >
          <img
            :src="activeEvent.cover"
            :alt="t(activeEvent.title)"
            loading="eager"
            decoding="async"
          />
          <div class="pm-scrim" aria-hidden="true"></div>
          <span class="pm-count-badge" aria-hidden="true">
            {{
              isKhmer
                ? `${activeEvent.photos.length} រូបភាព`
                : `${activeEvent.photos.length} ${activeEvent.photos.length === 1 ? 'Photo' : 'Photos'}`
            }}
          </span>
          <span class="pm-zoom-chip" aria-hidden="true">
            {{ isKhmer ? 'ពង្រីក' : 'View' }}
          </span>
        </button>
      </div>

      <!-- SELECTED STORY PHOTO GALLERY -->
      <div v-if="activeEvent.photos.length > 1" class="pm-story-gallery">
        <div class="pm-sub-head">
          <h4>
            {{ isKhmer ? 'វិចិត្រសាលរូបភាពព្រឹត្តិការណ៍' : 'Event Photo Gallery' }}
          </h4>
          <span>
            {{
              isKhmer
                ? `${activeEvent.photos.length} រូបភាព · ចុចដើម្បីពង្រីក`
                : `${activeEvent.photos.length} Photos · Click any photo to expand`
            }}
          </span>
        </div>

        <div class="pm-photo-grid">
          <button
            v-for="(photo, idx) in activeEvent.photos"
            :key="photo.id"
            type="button"
            class="pm-photo-tile"
            :aria-label="`${t(activeEvent.title)} (${idx + 1})`"
            @click="openPhoto(idx)"
          >
            <img :src="photo.src" :alt="t(activeEvent.title)" loading="lazy" decoding="async" />
            <div class="pm-scrim" aria-hidden="true"></div>
            <span class="pm-zoom-chip" aria-hidden="true">
              {{ isKhmer ? 'ពង្រីក' : 'View' }}
            </span>
          </button>
        </div>
      </div>
    </article>

    <!-- 3. ALL 18 PRESS STORIES MAGAZINE ARCHIVE -->
    <section class="pm-archive">
      <div class="pm-archive-head">
        <div>
          <span class="pm-kicker">
            {{ isKhmer ? 'បណ្ណសារព័ត៌មានទាំងអស់' : 'Complete Press Archive' }}
          </span>
          <h3>
            {{
              isKhmer
                ? 'ស្វែងយល់ព្រឹត្តិការណ៍ និងសេចក្ដីប្រកាសព័ត៌មានទាំង ១៨'
                : 'Explore All 18 Press Releases & Events'
            }}
          </h3>
        </div>
      </div>

      <div class="pm-archive-grid">
        <button
          v-for="ev in pressMainEvents"
          :key="ev.id"
          type="button"
          class="pm-card"
          :class="{ 'is-current': ev.id === activeEvent?.id }"
          @click="selectEvent(ev.id, true)"
        >
          <div class="pm-card-media">
            <img :src="ev.cover" :alt="t(ev.title)" loading="lazy" decoding="async" />
            <span class="pm-card-photos">
              {{
                isKhmer
                  ? `${ev.photos.length} រូប`
                  : `${ev.photos.length} ${ev.photos.length === 1 ? 'Photo' : 'Photos'}`
              }}
            </span>
          </div>

          <div class="pm-card-body">
            <div class="pm-card-meta">
              <span>{{ t(ev.tabLabel) }}</span>
              <span v-if="t(ev.badge)" class="pm-card-dot">·</span>
              <span v-if="t(ev.badge)" class="pm-card-tag">{{ t(ev.badge) }}</span>
            </div>
            <h4>{{ t(ev.title) }}</h4>
            <p>{{ summaryExcerpt(ev) }}</p>
            <span class="pm-card-cta">
              {{
                ev.id === activeEvent?.id
                  ? isKhmer
                    ? 'កំពុងបង្ហាញខាងលើ'
                    : 'Currently Viewing'
                  : isKhmer
                    ? 'អានព័ត៌មាន និងមើលរូបភាព →'
                    : 'Read Story & Gallery →'
              }}
            </span>
          </div>
        </button>
      </div>
    </section>

    <BaseVerticalImageViewer
      :open="viewerOpen"
      :items="viewerItems"
      :initial-index="viewerIndex"
      :title="activeEvent ? t(activeEvent.title) : ''"
      @close="viewerOpen = false"
      @update:index="viewerIndex = $event"
    />
  </div>
</template>

<style scoped>
.pm-wrap {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

/* HEADER */
.pm-ribbon-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  flex-wrap: wrap;
}

.pm-kicker {
  display: block;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #8c6623;
  margin-bottom: 5px;
}

html[lang='km'] .pm-kicker {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.88rem;
}

.pm-ribbon-head h2,
.pm-archive-head h3 {
  font-size: clamp(1.38rem, 2.5vw, 1.98rem);
  color: #481d29;
  line-height: 1.3;
}

html[lang='km'] .pm-ribbon-head h2,
html[lang='km'] .pm-archive-head h3 {
  line-height: 1.54;
}

.pm-total-pill {
  padding: 6px 14px;
  border-radius: 999px;
  background-color: #faf6ee;
  border: 1px solid #e4d8c1;
  font-size: 0.82rem;
  font-weight: 700;
  color: #8c6623;
}

/* HORIZONTAL TIMELINE RIBBON */
.pm-timeline-strip {
  display: flex;
  flex-wrap: nowrap;
  gap: 10px;
  overflow-x: auto;
  padding: 4px 2px 10px;
  scrollbar-width: thin;
  scrollbar-color: #d6c5a5 transparent;
  -webkit-overflow-scrolling: touch;
}

.pm-pill {
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  padding: 10px 15px;
  border-radius: 12px;
  border: 1px solid #e6dcc8;
  background-color: #faf6ee;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}

.pm-pill:hover {
  border-color: #c8a256;
  transform: translateY(-1px);
}

.pm-pill.is-active {
  background-color: #481d29;
  border-color: #481d29;
  box-shadow: 0 10px 24px rgba(72, 29, 41, 0.16);
}

.pm-pill-date {
  font-size: 0.78rem;
  font-weight: 700;
  color: #481d29;
  white-space: nowrap;
}

.pm-pill.is-active .pm-pill-date {
  color: #ffffff;
}

.pm-pill-badge {
  font-size: 0.72rem;
  font-weight: 600;
  color: #8c6623;
  white-space: nowrap;
}

.pm-pill.is-active .pm-pill-badge {
  color: #e4c17a;
}

/* FEATURED STAGE */
.pm-stage {
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: clamp(22px, 3.2vw, 36px);
  border-radius: 20px;
  border: 1px solid #e6dcc8;
  background: linear-gradient(180deg, #fcfaf5 0%, #ffffff 100%);
  box-shadow: 0 16px 40px rgba(72, 29, 41, 0.06);
}

.pm-stage-split {
  display: grid;
  grid-template-columns: 1.08fr 0.95fr;
  gap: clamp(24px, 3.8vw, 48px);
  align-items: start;
}

.pm-stage-copy {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.pm-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.pm-date-chip {
  padding: 5px 12px;
  border-radius: 999px;
  background-color: #481d29;
  color: #faf6ee;
  font-size: 0.75rem;
  font-weight: 700;
}

.pm-cat-chip {
  padding: 5px 12px;
  border-radius: 999px;
  background-color: #f4ead6;
  border: 1px solid #e2cfa9;
  color: #7f5a1b;
  font-size: 0.75rem;
  font-weight: 700;
}

.pm-stage-copy h3 {
  font-size: clamp(1.32rem, 2.3vw, 1.85rem);
  color: #481d29;
  line-height: 1.34;
}

html[lang='km'] .pm-stage-copy h3 {
  font-size: clamp(1.18rem, 2vw, 1.58rem);
  line-height: 1.62;
}

.pm-paragraphs {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.pm-paragraphs p {
  font-size: 0.94rem;
  color: #473b40;
  line-height: 1.86;
}

html[lang='km'] .pm-paragraphs p {
  line-height: 1.98;
}

.pm-ext-actions {
  margin-top: 6px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.pm-ext-btn {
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

.pm-ext-btn:hover {
  border-color: #481d29;
  background-color: #481d29;
  color: #ffffff;
}

.pm-ext-btn.is-primary {
  background-color: #481d29;
  border-color: #481d29;
  color: #faf6ee;
}

.pm-ext-btn.is-primary:hover {
  background-color: #662a3b;
}

/* HERO PHOTO IN STAGE */
.pm-hero-photo {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  padding: 0;
  border-radius: 16px;
  border: 1px solid #e4d9c4;
  overflow: hidden;
  background-color: #f3ede2;
  cursor: pointer;
  box-shadow: 0 14px 34px rgba(72, 29, 41, 0.1);
}

.pm-hero-photo img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  display: block;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.pm-hero-photo:hover img {
  transform: scale(1.04);
}

.pm-count-badge {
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

/* SELECTED STORY GALLERY */
.pm-story-gallery {
  padding-top: 24px;
  border-top: 1px solid #ece3d2;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.pm-sub-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
}

.pm-sub-head h4 {
  font-size: 1.08rem;
  color: #481d29;
}

.pm-sub-head span {
  font-size: 0.8rem;
  color: #8c6623;
  font-weight: 600;
}

.pm-photo-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.pm-photo-tile {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 3 / 2;
  padding: 0;
  border: 1px solid #e6dcc8;
  border-radius: 12px;
  overflow: hidden;
  background-color: #f3ede2;
  cursor: pointer;
  transition: transform 0.24s ease, box-shadow 0.24s ease, border-color 0.24s ease;
}

.pm-photo-tile:hover {
  transform: translateY(-3px);
  border-color: #c8a256;
  box-shadow: 0 10px 24px rgba(72, 29, 41, 0.12);
}

.pm-photo-tile img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  display: block;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.pm-photo-tile:hover img {
  transform: scale(1.05);
}

.pm-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 58%, rgba(36, 13, 21, 0.38) 100%);
  opacity: 0;
  transition: opacity 0.24s ease;
  pointer-events: none;
}

.pm-hero-photo:hover .pm-scrim,
.pm-photo-tile:hover .pm-scrim {
  opacity: 1;
}

.pm-zoom-chip {
  position: absolute;
  right: 10px;
  bottom: 10px;
  padding: 4px 11px;
  border-radius: 999px;
  background: rgba(34, 14, 21, 0.78);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 700;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.pm-hero-photo:hover .pm-zoom-chip,
.pm-photo-tile:hover .pm-zoom-chip {
  background: #a67c35;
  color: #1f0e14;
}

/* ARCHIVE GRID (ALL 18 STORIES) */
.pm-archive {
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.pm-archive-head {
  padding-bottom: 14px;
  border-bottom: 1px solid #ece3d2;
}

.pm-archive-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.pm-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 0;
  border-radius: 16px;
  border: 1px solid #e8dfd0;
  background-color: #ffffff;
  overflow: hidden;
  text-align: left;
  cursor: pointer;
  box-shadow: 0 6px 20px rgba(72, 29, 41, 0.05);
  transition: transform 0.26s ease, box-shadow 0.26s ease, border-color 0.26s ease;
}

.pm-card:hover {
  transform: translateY(-4px);
  border-color: #c8a256;
  box-shadow: 0 16px 34px rgba(72, 29, 41, 0.12);
}

.pm-card.is-current {
  border-color: #481d29;
  box-shadow: 0 0 0 2px rgba(72, 29, 41, 0.15), 0 14px 30px rgba(72, 29, 41, 0.11);
}

.pm-card-media {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background-color: #f3ede2;
}

.pm-card-media img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  display: block;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.pm-card:hover .pm-card-media img {
  transform: scale(1.05);
}

.pm-card-photos {
  position: absolute;
  right: 10px;
  bottom: 10px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(34, 14, 21, 0.78);
  color: #f6e7c5;
  font-size: 0.71rem;
  font-weight: 700;
}

.pm-card-body {
  padding: 16px 18px 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.pm-card-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  font-weight: 700;
  color: #8c6623;
}

.pm-card-dot {
  opacity: 0.55;
}

.pm-card-body h4 {
  font-size: 1rem;
  color: #481d29;
  line-height: 1.44;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

html[lang='km'] .pm-card-body h4 {
  line-height: 1.66;
}

.pm-card-body p {
  font-size: 0.86rem;
  color: #55484d;
  line-height: 1.68;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

html[lang='km'] .pm-card-body p {
  line-height: 1.84;
}

.pm-card-cta {
  margin-top: auto;
  padding-top: 6px;
  font-size: 0.8rem;
  font-weight: 700;
  color: #481d29;
}

.pm-card.is-current .pm-card-cta {
  color: #8c6623;
}

@media (max-width: 1024px) {
  .pm-photo-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .pm-archive-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 860px) {
  .pm-stage-split {
    grid-template-columns: 1fr;
    gap: 22px;
  }

  .pm-hero-photo {
    order: -1;
  }
}

@media (max-width: 640px) {
  .pm-stage {
    padding: 18px;
    border-radius: 16px;
  }

  .pm-photo-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }

  .pm-archive-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}
</style>
