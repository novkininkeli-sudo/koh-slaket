<script setup>
import { computed, ref } from 'vue'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const props = defineProps({
  sections: {
    type: Array,
    required: true,
  },
  initialVisible: {
    type: Number,
    default: 12,
  },
})

const { isKhmer, t } = useSiteLocale()

const activeSectionId = ref(props.sections[0]?.id || 'pre-wedding')
const activeAlbumId = ref('all-pre-wedding')
const showAll = ref(false)
const lightboxOpen = ref(false)
const lightboxIndex = ref(0)
const videoPlaying = ref(false)

function computeReelWidth() {
  if (typeof window === 'undefined') return 315
  return Math.max(230, Math.min(315, Math.floor(window.innerWidth - 92)))
}

const videoPlayerWidth = ref(computeReelWidth())

const videoPlayerHeight = computed(() => Math.round((videoPlayerWidth.value * 16) / 9))

const activeVideoEmbedSrc = computed(() => {
  const url = activeSection.value?.featuredVideo?.url
  if (!url) return ''
  const w = videoPlayerWidth.value
  const h = videoPlayerHeight.value
  const href = encodeURIComponent(url)
  return `https://www.facebook.com/plugins/video.php?href=${href}&width=${w}&height=${h}&show_text=false&autoplay=true`
})

function startFeaturedVideo() {
  videoPlayerWidth.value = computeReelWidth()
  videoPlaying.value = true
}

const activeSection = computed(
  () => props.sections.find((s) => s.id === activeSectionId.value) || props.sections[0] || null,
)

const activeAlbum = computed(() => {
  const albums = activeSection.value?.albums
  if (!albums?.length) return null
  return albums.find((a) => a.id === activeAlbumId.value) || albums[0]
})

const activeItems = computed(() => {
  if (activeAlbum.value) return activeAlbum.value.items || []
  return activeSection.value?.items || []
})

const visibleItems = computed(() => {
  if (showAll.value || activeItems.value.length <= props.initialVisible) {
    return activeItems.value
  }
  return activeItems.value.slice(0, props.initialVisible)
})

const viewerItems = computed(() =>
  activeItems.value.map((item) => ({
    id: item.id,
    src: item.src,
    alt: t(item.label),
    caption: t(item.label),
    eyebrow: activeAlbum.value
      ? `${t(activeSection.value.title)} · ${t(activeAlbum.value.label)}`
      : t(activeSection.value?.title),
  })),
)

function selectSection(id) {
  if (activeSectionId.value === id) return
  activeSectionId.value = id
  const next = props.sections.find((s) => s.id === id)
  activeAlbumId.value = next?.albums?.[0]?.id || ''
  showAll.value = false
  videoPlaying.value = false
}

function selectAlbum(id) {
  activeAlbumId.value = id
  showAll.value = false
}

function openLightbox(idx) {
  lightboxIndex.value = idx
  lightboxOpen.value = true
}
</script>

<template>
  <div class="wps-wrap">
    <!-- MAIN EDITORIAL HEADER -->
    <header class="wps-header">
      <span class="wps-eyebrow">
        {{
          isKhmer
            ? 'វិចិត្រសាលរូបភាព និងទីតាំងថតរូបបេតិកភណ្ឌ'
            : 'Photography & Heritage Backdrops'
        }}
      </span>
      <h2 class="wps-main-title">
        {{
          isKhmer
            ? 'ការថតរូប Pre-Wedding ពិធីមង្គលការ និងពាណិជ្ជកម្ម'
            : 'Pre-Wedding & Commercial Photography'
        }}
      </h2>
      <p class="wps-main-sub">
        {{
          isKhmer
            ? 'ស្វែងយល់ពីស្នាដៃ និងទីតាំងថតរូបប្រណីតទាំង ៣ ប្រភេទនៅរមណីយដ្ឋាន កោះស្លាកែត។'
            : 'Explore our three dedicated photography collections framed by Koh Slaket’s waterfront gardens and Khmer timber heritage.'
        }}
      </p>
    </header>

    <!-- 3 SUBSECTION PILLAR CARDS -->
    <div
      class="wps-pillars"
      role="tablist"
      :aria-label="isKhmer ? 'ប្រភេទការថតរូបទាំង ៣' : 'Photography collections'"
    >
      <button
        v-for="sec in sections"
        :key="sec.id"
        type="button"
        role="tab"
        :aria-selected="activeSectionId === sec.id"
        class="wps-pillar-card"
        :class="{ 'is-active': activeSectionId === sec.id }"
        @click="selectSection(sec.id)"
      >
        <div class="wps-pillar-media">
          <img
            :src="sec.cover"
            :alt="t(sec.title)"
            :style="{ objectPosition: sec.coverPos || 'center 25%' }"
            loading="lazy"
            decoding="async"
          />
          <span class="wps-pillar-count">
            {{
              isKhmer
                ? `${sec.items.length} រូបភាព`
                : `${sec.items.length} Photos`
            }}
          </span>
        </div>

        <div class="wps-pillar-body">
          <h3>{{ t(sec.title) }}</h3>
          <p>{{ t(sec.tagline) }}</p>
          <span class="wps-pillar-indicator">
            {{
              activeSectionId === sec.id
                ? isKhmer
                  ? 'កំពុងបង្ហាញ'
                  : 'Viewing Collection'
                : isKhmer
                  ? 'មើលរូបភាព →'
                  : 'Explore Gallery →'
            }}
          </span>
        </div>
      </button>
    </div>

    <!-- ACTIVE SUBSECTION GALLERY PANEL -->
    <div v-if="activeSection" class="wps-panel" role="tabpanel">
      <div class="wps-panel-head">
        <div class="wps-panel-copy">
          <h3 class="wps-panel-title">{{ t(activeSection.title) }}</h3>
          <p class="wps-panel-desc">{{ t(activeSection.tagline) }}</p>
        </div>

        <div
          v-if="activeSection.albums?.length"
          class="wps-album-pills"
          role="group"
          :aria-label="isKhmer ? 'អាល់ប៊ុមរូបភាព' : 'Photo albums'"
        >
          <button
            v-for="album in activeSection.albums"
            :key="album.id"
            type="button"
            class="wps-album-pill"
            :class="{ 'is-active': activeAlbum?.id === album.id }"
            @click="selectAlbum(album.id)"
          >
            <span>{{ t(album.label) }}</span>
            <span class="wps-album-count">{{ album.items.length }}</span>
          </button>
        </div>
      </div>

      <div class="wps-grid">
        <button
          v-for="(item, idx) in visibleItems"
          :key="item.id"
          type="button"
          class="wps-tile"
          :aria-label="t(item.label)"
          @click="openLightbox(idx)"
        >
          <img
            :src="item.src"
            :alt="t(item.label)"
            loading="lazy"
            decoding="async"
          />
          <span class="wps-tile-badge">
            {{ isKhmer ? 'មើល' : 'View' }}
          </span>
        </button>
      </div>

      <div v-if="activeItems.length > initialVisible" class="wps-more-row">
        <button
          type="button"
          class="wps-more-btn"
          @click="showAll = !showAll"
        >
          <template v-if="!showAll">
            {{
              isKhmer
                ? `បង្ហាញរូបភាពទាំងអស់ (${activeItems.length} រូប)`
                : `View All ${activeItems.length} Photos`
            }}
          </template>
          <template v-else>
            {{ isKhmer ? 'បង្ហាញតិចជាងមុន' : 'Show Fewer Photos' }}
          </template>
        </button>
      </div>

      <!-- FEATURED FACEBOOK REEL VIDEO (CLICK TO PLAY INLINE IMMEDIATELY) -->
      <div v-if="activeSection.featuredVideo" class="wps-video-showcase">
        <div class="wps-video-copy">
          <span class="wps-video-eyebrow">
            {{ t(activeSection.featuredVideo.eyebrow) }}
          </span>
          <h4 class="wps-video-title">
            {{ t(activeSection.featuredVideo.title) }}
          </h4>
          <p class="wps-video-desc">
            {{ t(activeSection.featuredVideo.desc) }}
          </p>

          <div class="wps-video-actions">
            <button
              v-if="!videoPlaying"
              type="button"
              class="wps-video-play-btn"
              @click="startFeaturedVideo"
            >
              <span class="wps-video-play-icon" aria-hidden="true">▶</span>
              <span>{{ isKhmer ? 'ចាក់វីដេអូមើលភ្លាម' : 'Play Video Now' }}</span>
            </button>
            <button
              v-else
              type="button"
              class="wps-video-stop-btn"
              @click="videoPlaying = false"
            >
              {{ isKhmer ? 'បិទវីដេអូ' : 'Close Player' }}
            </button>

            <a
              :href="activeSection.featuredVideo.url"
              target="_blank"
              rel="noopener noreferrer"
              class="wps-video-ext-link"
            >
              {{ isKhmer ? 'បើកមើលលើ Facebook ↗' : 'Watch on Facebook ↗' }}
            </a>
          </div>
        </div>

        <div class="wps-video-stage">
          <div
            class="wps-reel-frame"
            :style="{
              width: `${videoPlayerWidth}px`,
              height: `${videoPlayerHeight}px`,
            }"
          >
            <iframe
              v-if="videoPlaying"
              :src="activeVideoEmbedSrc"
              :width="videoPlayerWidth"
              :height="videoPlayerHeight"
              class="wps-reel-iframe"
              :title="t(activeSection.featuredVideo.title)"
              style="border: none; overflow: hidden"
              scrolling="no"
              frameborder="0"
              allowfullscreen="true"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            />

            <button
              v-else
              type="button"
              class="wps-reel-poster-btn"
              :aria-label="isKhmer ? 'ចាក់វីដេអូពិធីមង្គលការ' : 'Play wedding highlight video'"
              @click="startFeaturedVideo"
            >
              <img
                :src="activeSection.featuredVideo.poster"
                :alt="t(activeSection.featuredVideo.title)"
                loading="lazy"
                decoding="async"
              />
              <span class="wps-reel-scrim" aria-hidden="true" />
              <span class="wps-reel-center-cta" aria-hidden="true">
                <span class="wps-reel-ring">▶</span>
                <span class="wps-reel-hint">
                  {{ isKhmer ? 'ចុចដើម្បីចាក់មើលភ្លាម' : 'Tap to Play Reel' }}
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <BaseVerticalImageViewer
      :open="lightboxOpen"
      :items="viewerItems"
      :initial-index="lightboxIndex"
      :title="activeSection ? t(activeSection.title) : ''"
      @close="lightboxOpen = false"
      @update:index="lightboxIndex = $event"
    />
  </div>
</template>

<style scoped>
.wps-wrap {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

/* HEADER */
.wps-header {
  text-align: center;
  max-width: 780px;
  margin: 0 auto;
}

.wps-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: #8a6424;
  margin-bottom: 10px;
}

.wps-eyebrow::before,
.wps-eyebrow::after {
  content: '';
  width: 22px;
  height: 1.5px;
  background-color: #a67c35;
}

html[lang='km'] .wps-eyebrow {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.88rem;
}

.wps-main-title {
  font-size: clamp(1.65rem, 3.2vw, 2.45rem);
  color: #481d29;
  line-height: 1.24;
  margin: 0 0 12px;
}

html[lang='km'] .wps-main-title {
  line-height: 1.52;
}

.wps-main-sub {
  margin: 0;
  font-size: clamp(0.92rem, 1.3vw, 1.02rem);
  color: #52464c;
  line-height: 1.72;
}

/* 3 SUBSECTION PILLAR CARDS */
.wps-pillars {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.wps-pillar-card {
  appearance: none;
  text-align: left;
  padding: 0;
  display: flex;
  flex-direction: column;
  border-radius: 18px;
  overflow: hidden;
  background-color: #ffffff;
  border: 1.5px solid #e4d6bc;
  box-shadow: 0 10px 26px rgba(72, 29, 41, 0.06);
  cursor: pointer;
  transition: transform 0.24s ease, box-shadow 0.24s ease, border-color 0.24s ease, background-color 0.24s ease;
}

.wps-pillar-card:hover {
  transform: translateY(-3px);
  border-color: #c59b49;
  box-shadow: 0 16px 36px rgba(72, 29, 41, 0.12);
}

.wps-pillar-card.is-active {
  background: linear-gradient(155deg, #481d29 0%, #2f111a 100%);
  border-color: #c9a053;
  box-shadow:
    0 18px 40px rgba(48, 16, 26, 0.22),
    0 0 0 2px rgba(201, 160, 83, 0.35);
}

.wps-pillar-media {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background-color: #ede4d3;
}

.wps-pillar-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.wps-pillar-card:hover .wps-pillar-media img {
  transform: scale(1.04);
}

.wps-pillar-count {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 4px 10px;
  border-radius: 999px;
  background-color: rgba(34, 12, 19, 0.82);
  border: 1px solid rgba(232, 202, 137, 0.58);
  color: #f7e2b0;
  font-size: 0.72rem;
  font-weight: 700;
  white-space: nowrap;
}

.wps-pillar-body {
  padding: 18px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.wps-pillar-body h3 {
  margin: 0;
  font-size: clamp(1.06rem, 1.45vw, 1.24rem);
  color: #481d29;
  line-height: 1.32;
}

html[lang='km'] .wps-pillar-body h3 {
  line-height: 1.5;
}

.wps-pillar-card.is-active .wps-pillar-body h3 {
  color: #ffffff;
}

.wps-pillar-body p {
  margin: 0;
  font-size: 0.86rem;
  color: #5b4d53;
  line-height: 1.62;
  flex: 1;
}

.wps-pillar-card.is-active .wps-pillar-body p {
  color: rgba(247, 242, 232, 0.86);
}

.wps-pillar-indicator {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 4px;
  font-size: 0.78rem;
  font-weight: 700;
  color: #8a6424;
  letter-spacing: 0.02em;
}

.wps-pillar-card.is-active .wps-pillar-indicator {
  color: #e8ca89;
}

/* ACTIVE GALLERY PANEL */
.wps-panel {
  padding: clamp(20px, 3vw, 30px);
  border-radius: 20px;
  background-color: #ffffff;
  border: 1px solid #e6dac3;
  box-shadow: 0 12px 32px rgba(72, 29, 41, 0.06);
}

.wps-panel-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  padding-bottom: 18px;
  margin-bottom: 22px;
  border-bottom: 1px solid rgba(166, 124, 53, 0.22);
}

.wps-panel-title {
  margin: 0 0 6px;
  font-size: clamp(1.22rem, 2.2vw, 1.55rem);
  color: #481d29;
  line-height: 1.3;
}

html[lang='km'] .wps-panel-title {
  line-height: 1.5;
}

.wps-panel-desc {
  margin: 0;
  font-size: 0.9rem;
  color: #5b4d53;
  line-height: 1.62;
}

.wps-album-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.wps-album-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid #d9c7a6;
  background-color: #faf6ee;
  color: #481d29;
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.wps-album-pill:hover {
  border-color: #a67c35;
}

.wps-album-pill.is-active {
  background-color: #481d29;
  border-color: #481d29;
  color: #f7f2e8;
}

.wps-album-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  padding: 1px 6px;
  border-radius: 999px;
  background-color: rgba(166, 124, 53, 0.16);
  color: #7c5618;
  font-size: 0.72rem;
  font-weight: 700;
}

.wps-album-pill.is-active .wps-album-count {
  background-color: rgba(232, 202, 137, 0.22);
  color: #f5d896;
}

/* PHOTO GRID */
.wps-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

.wps-tile {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: 1px solid rgba(166, 124, 53, 0.24);
  border-radius: 12px;
  overflow: hidden;
  background-color: #ede4d3;
  aspect-ratio: 4 / 3;
  cursor: pointer;
}

.wps-tile img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 22%;
  display: block;
  transition: transform 0.42s cubic-bezier(0.22, 1, 0.36, 1);
}

.wps-tile:hover img {
  transform: scale(1.05);
}

.wps-tile-badge {
  position: absolute;
  right: 8px;
  bottom: 8px;
  padding: 4px 10px;
  border-radius: 999px;
  background-color: rgba(34, 12, 19, 0.8);
  border: 1px solid rgba(232, 202, 137, 0.5);
  color: #f7f2e8;
  font-size: 0.72rem;
  font-weight: 700;
  pointer-events: none;
}

.wps-more-row {
  margin-top: 24px;
  display: flex;
  justify-content: center;
}

.wps-more-btn {
  padding: 11px 24px;
  border-radius: 999px;
  border: 1.5px solid #481d29;
  background-color: #faf6ee;
  color: #481d29;
  font-size: 0.88rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.wps-more-btn:hover {
  background-color: #481d29;
  color: #f7f2e8;
}

/* FEATURED FACEBOOK REEL VIDEO SHOWCASE (ANTIQUE GOLD) */
.wps-video-showcase {
  margin-top: 32px;
  padding: clamp(22px, 3.2vw, 34px);
  border-radius: 20px;
  background: linear-gradient(145deg, #d7b46e 0%, #c19645 52%, #a67c35 100%);
  border: 1.5px solid #946a25;
  box-shadow:
    0 18px 44px rgba(114, 80, 24, 0.24),
    inset 0 0 0 1px rgba(255, 249, 235, 0.42);
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 28px;
  color: #2f0e17;
}

.wps-video-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.wps-video-eyebrow {
  display: inline-flex;
  align-items: center;
  padding: 5px 12px;
  border-radius: 999px;
  background-color: rgba(58, 20, 31, 0.14);
  border: 1px solid rgba(58, 20, 31, 0.34);
  color: #38111c;
  font-size: 0.74rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

html[lang='km'] .wps-video-eyebrow {
  text-transform: none;
  letter-spacing: 0.01em;
  font-size: 0.84rem;
}

.wps-video-title {
  margin: 0;
  font-size: clamp(1.25rem, 2.3vw, 1.75rem);
  color: #2c0c15;
  line-height: 1.32;
}

html[lang='km'] .wps-video-title {
  line-height: 1.52;
}

.wps-video-desc {
  margin: 0;
  max-width: 540px;
  font-size: 0.94rem;
  color: #3d1a23;
  font-weight: 500;
  line-height: 1.72;
}

.wps-video-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-top: 6px;
}

.wps-video-play-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 12px 22px;
  border-radius: 999px;
  border: 1.5px solid #3c1520;
  background: linear-gradient(135deg, #4f1f2d 0%, #33111b 100%);
  color: #f7e4b6;
  font-size: 0.9rem;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(48, 16, 25, 0.28);
  transition: transform 0.2s ease, filter 0.2s ease;
}

.wps-video-play-btn:hover {
  transform: translateY(-2px);
  filter: brightness(1.08);
}

.wps-video-play-icon {
  font-size: 0.78rem;
}

.wps-video-stop-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 11px 20px;
  border-radius: 999px;
  border: 1.5px solid #3c1520;
  background-color: #481d29;
  color: #f7f2e8;
  font-size: 0.86rem;
  font-weight: 700;
  cursor: pointer;
  transition: filter 0.2s ease;
}

.wps-video-stop-btn:hover {
  filter: brightness(1.1);
}

.wps-video-ext-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 11px 18px;
  border-radius: 999px;
  background-color: rgba(255, 250, 240, 0.36);
  border: 1.5px solid rgba(64, 22, 34, 0.52);
  color: #2c0c15;
  font-size: 0.85rem;
  font-weight: 700;
  text-decoration: none;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.wps-video-ext-link:hover {
  background-color: rgba(255, 250, 240, 0.58);
  border-color: #3c1520;
}

.wps-video-stage {
  display: flex;
  justify-content: center;
}

.wps-reel-frame {
  position: relative;
  max-width: 100%;
  border-radius: 16px;
  overflow: hidden;
  border: 2px solid #f7e4b6;
  background-color: #f6ecda;
  box-shadow: 0 16px 36px rgba(96, 62, 16, 0.22);
}

.wps-reel-iframe {
  display: block;
  width: 100%;
  height: 100%;
  background-color: transparent;
}

.wps-reel-poster-btn {
  position: relative;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
  background: #f6ecda;
  cursor: pointer;
  display: block;
}

.wps-reel-poster-btn img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 35%;
  display: block;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.wps-reel-poster-btn:hover img {
  transform: scale(1.04);
}

.wps-reel-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(215, 180, 110, 0.06) 0%, rgba(110, 74, 24, 0.22) 100%);
}

.wps-reel-center-cta {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.wps-reel-ring {
  width: 66px;
  height: 66px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding-left: 4px;
  background: linear-gradient(135deg, #4f1f2d 0%, #33111b 100%);
  border: 2px solid #f5da99;
  color: #f7e4b6;
  font-size: 1.4rem;
  box-shadow:
    0 0 0 8px rgba(247, 228, 182, 0.32),
    0 12px 26px rgba(48, 16, 25, 0.32);
  transition: transform 0.25s ease;
}

.wps-reel-poster-btn:hover .wps-reel-ring {
  transform: scale(1.08);
}

.wps-reel-hint {
  padding: 6px 14px;
  border-radius: 999px;
  background-color: rgba(250, 244, 232, 0.92);
  border: 1px solid #c9a053;
  color: #481d29;
  font-size: 0.8rem;
  font-weight: 700;
}

/* RESPONSIVE */
@media (max-width: 1024px) {
  .wps-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .wps-eyebrow::before,
  .wps-eyebrow::after {
    display: none;
  }

  /* Compact horizontal-thumbnail stack on mobile so all 3 subsections are visible cleanly without clipping */
  .wps-pillars {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .wps-pillar-card {
    flex-direction: row;
    align-items: stretch;
    border-radius: 14px;
  }

  .wps-pillar-media {
    width: 116px;
    min-width: 116px;
    aspect-ratio: auto;
  }

  .wps-pillar-count {
    top: 6px;
    right: 6px;
    padding: 2px 7px;
    font-size: 0.65rem;
  }

  .wps-pillar-body {
    padding: 12px 14px;
    gap: 5px;
  }

  .wps-pillar-body h3 {
    font-size: 0.98rem;
  }

  .wps-pillar-body p {
    font-size: 0.82rem;
    line-height: 1.52;
  }

  .wps-panel {
    padding: 16px 14px 18px;
    border-radius: 16px;
  }

  .wps-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .wps-more-btn {
    width: 100%;
  }

  .wps-video-showcase {
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 20px 16px;
    border-radius: 16px;
  }

  .wps-video-actions {
    width: 100%;
  }

  .wps-video-play-btn,
  .wps-video-stop-btn,
  .wps-video-ext-link {
    width: 100%;
  }
}
</style>
