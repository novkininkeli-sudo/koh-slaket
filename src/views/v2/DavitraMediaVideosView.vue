<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch, watchEffect } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import { getBusinessUnitBySlug } from '@/data/cms/businessUnits'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseCategoryFilter from '@/components/BaseCategoryFilter.vue'

const route = useRoute()
const router = useRouter()
const { isKhmer, t, lp } = useSiteLocale()

const mediaUnit = computed(() => getBusinessUnitBySlug('media-entertainment'))
const davitraBrand = computed(
  () => mediaUnit.value?.brandCards?.find((b) => b.id === 'davitra-media') || null,
)
const divisions = computed(() => davitraBrand.value?.divisions || [])

const validDivisionIds = computed(() => new Set([...divisions.value.map((d) => d.id), 'all']))

const activeDivisionId = computed(() => {
  const id = typeof route.params.divisionId === 'string' ? route.params.divisionId : 'song-mv'
  return validDivisionIds.value.has(id) ? id : divisions.value[0]?.id || 'all'
})

const activeDivision = computed(() =>
  divisions.value.find((d) => d.id === activeDivisionId.value) || null,
)

const allVideos = computed(() =>
  divisions.value.flatMap((div) =>
    (div.videos || []).map((vid) => ({
      ...vid,
      divisionId: div.id,
      divisionTitle: div.title,
    })),
  ),
)

const displayedVideos = computed(() => {
  if (activeDivisionId.value === 'all') return allVideos.value
  return allVideos.value.filter((vid) => vid.divisionId === activeDivisionId.value)
})

const filterOptions = computed(() => [
  ...divisions.value.map((div) => ({
    id: div.id,
    label: t(div.title),
    count: div.videos?.length || 0,
  })),
  {
    id: 'all',
    label: isKhmer.value ? 'វីដេអូទាំងអស់' : 'All Videos',
    count: allVideos.value.length,
  },
])

function onSelectDivision(nextId) {
  if (!nextId || nextId === activeDivisionId.value) return
  router.replace(lp(`/business-units/media-entertainment/${nextId}`))
}

const activeVideo = ref(null)

function openVideoModal(video) {
  activeVideo.value = video
}

function closeVideoModal() {
  activeVideo.value = null
}

function handleKeydown(e) {
  if (e.key === 'Escape' && activeVideo.value) {
    closeVideoModal()
  }
}

watch(activeVideo, (vid) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = vid ? 'hidden' : ''
  }
})

watch(activeDivisionId, () => {
  if (activeVideo.value) closeVideoModal()
})

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', handleKeydown)
  }
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeydown)
  }
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})

const heroTitle = computed(() => {
  if (activeDivision.value) return t(activeDivision.value.title)
  return isKhmer.value ? 'វីដេអូ ដាវីត្រា មេឌា' : 'Davitra Media — Videos'
})

const heroLead = computed(() => {
  if (activeDivision.value) return t(activeDivision.value.description)
  const firstPara = davitraBrand.value?.paragraphs?.[0]
  return firstPara ? t(firstPara) : ''
})

watchEffect(() => {
  if (typeof document !== 'undefined') {
    document.title = `${heroTitle.value} — ${t(globalSettings.brand.name)}`
  }
})
</script>

<template>
  <div class="v2-page dm-videos-page">
    <section class="page-hero has-photo dm-hero">
      <div class="page-hero-bg" aria-hidden="true">
        <img :src="mediaUnit?.hero?.image" :alt="heroTitle" />
        <div class="page-hero-scrim" />
      </div>

      <div class="container page-hero-inner">
        <RouterLink :to="lp('/business-units/media-entertainment')" class="dm-back-link">
          ←
          {{
            isKhmer
              ? 'ត្រឡប់ទៅ ដាវីត្រា មេឌា និងកោះស្លាកែតស្ទូឌីយោ'
              : 'Back to Davitra Media & Koh Slaket Studios'
          }}
        </RouterLink>
        <span class="eyebrow dm-hero-eyebrow">{{ t(davitraBrand?.name || { en: 'Davitra Media', km: 'ដាវីត្រា មេឌា' }) }}</span>
        <h1>{{ heroTitle }}</h1>
        <p v-if="heroLead" class="lead">{{ heroLead }}</p>
      </div>
    </section>

    <section class="section dm-gallery-section">
      <div class="container">
        <div class="dm-block-head">
          <h2>{{ heroTitle }}</h2>
          <RouterLink :to="lp('/contact/media')" class="btn btn-burgundy">
            {{ isKhmer ? 'ពិភាក្សាអំពីគម្រោង' : 'Discuss a Project' }}
          </RouterLink>
        </div>

        <div class="dm-filter-wrap">
          <BaseCategoryFilter
            :options="filterOptions"
            :model-value="activeDivisionId"
            :aria-label="isKhmer ? 'ប្រភេទវីដេអូ' : 'Video categories'"
            @update:model-value="onSelectDivision"
          />
        </div>

        <div class="dm-video-grid">
          <template v-for="vid in displayedVideos" :key="vid.id">
            <a
              v-if="vid.openExternal || !vid.embedUrl"
              :href="vid.url"
              target="_blank"
              rel="noopener noreferrer"
              class="dm-video-card"
            >
              <div class="dm-video-thumb">
                <img :src="vid.thumbnail" :alt="t(vid.title)" loading="lazy" decoding="async" />
                <span class="dm-platform-pill">{{ vid.platformLabel }}</span>
              </div>
              <div class="dm-video-body">
                <span class="dm-video-kicker">{{ t(vid.divisionTitle) }}</span>
                <h3>{{ t(vid.title) }}</h3>
                <div class="dm-video-foot">
                  <span>
                    {{
                      vid.platform === 'tiktok'
                        ? isKhmer
                          ? 'TikTok · វីដេអូខ្លី @chetradavy1'
                          : 'TikTok · Short Clip @chetradavy1'
                        : isKhmer
                          ? 'Facebook · វីដេអូអប់រំ និងកំប្លែងខ្លី'
                          : 'Facebook · Educational & Funny Clip'
                    }}
                  </span>
                  <strong class="dm-video-cta">
                    {{
                      vid.platform === 'tiktok'
                        ? isKhmer
                          ? 'បើកមើលលើ TikTok'
                          : 'Open on TikTok'
                        : isKhmer
                          ? 'បើកមើលលើ Facebook'
                          : 'Open on Facebook'
                    }}
                    ↗
                  </strong>
                </div>
              </div>
            </a>

            <button
              v-else
              type="button"
              class="dm-video-card"
              @click="openVideoModal(vid)"
            >
              <div class="dm-video-thumb">
                <img :src="vid.thumbnail" :alt="t(vid.title)" loading="lazy" decoding="async" />
                <span class="dm-play-badge" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8.5 6.8v10.4c0 .7.78 1.12 1.38.74l8.15-5.2a.88.88 0 0 0 0-1.48l-8.15-5.2a.88.88 0 0 0-1.38.74Z" />
                  </svg>
                </span>
                <span class="dm-platform-pill">{{ vid.platformLabel }}</span>
              </div>
              <div class="dm-video-body">
                <span class="dm-video-kicker">{{ t(vid.divisionTitle) }}</span>
                <h3>{{ t(vid.title) }}</h3>
                <div class="dm-video-foot">
                  <span>{{ isKhmer ? 'YouTube · វីដេអូចម្រៀងផ្លូវការ' : 'YouTube · Official Music Video' }}</span>
                  <strong class="dm-video-cta">
                    {{ isKhmer ? 'ទស្សនាវីដេអូ' : 'Watch Video' }} →
                  </strong>
                </div>
              </div>
            </button>
          </template>
        </div>
      </div>
    </section>

    <Teleport to="body">
      <Transition name="dm-cinema-fade">
        <div
          v-if="activeVideo"
          class="dm-cinema-backdrop"
          role="dialog"
          aria-modal="true"
          :aria-label="t(activeVideo.title)"
          @click.self="closeVideoModal"
        >
          <div class="dm-cinema-dialog">
            <div class="dm-cinema-head">
              <div class="dm-cinema-meta">
                <span class="dm-cinema-pill">{{ activeVideo.platformLabel }}</span>
                <h3>{{ t(activeVideo.title) }}</h3>
              </div>
              <div class="dm-cinema-actions">
                <a
                  :href="activeVideo.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="dm-cinema-ext"
                >
                  {{
                    isKhmer
                      ? `បើកលើ ${activeVideo.platformLabel} ↗`
                      : `Open on ${activeVideo.platformLabel} ↗`
                  }}
                </a>
                <button
                  type="button"
                  class="dm-cinema-close"
                  :aria-label="isKhmer ? 'បិទវីដេអូ' : 'Close video'"
                  @click="closeVideoModal"
                >
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                    <path d="M5 5l10 10M15 5L5 15" stroke-linecap="round" />
                  </svg>
                </button>
              </div>
            </div>

            <div class="dm-cinema-player">
              <iframe
                :key="activeVideo.id"
                :src="activeVideo.embedUrl"
                :title="t(activeVideo.title)"
                frameborder="0"
                referrerpolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                allowfullscreen
              />
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.dm-videos-page {
  overflow-x: clip;
}

.dm-back-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.84rem;
  font-weight: 700;
  color: #e2be76;
  margin-bottom: 14px;
  transition: color 0.2s ease, transform 0.2s ease;
}

.dm-back-link:hover {
  color: #f6e1b2;
  transform: translateX(-2px);
}

.dm-hero-eyebrow {
  display: flex;
}

.dm-block-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.dm-block-head h2 {
  font-size: clamp(1.55rem, 2.8vw, 2.2rem);
  color: #481d29;
}

.dm-filter-wrap {
  margin-bottom: 28px;
}

.dm-video-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.dm-video-card {
  display: flex;
  flex-direction: column;
  padding: 0;
  border: none;
  border-radius: 14px;
  overflow: hidden;
  background: var(--card-surface);
  box-shadow: 0 10px 26px rgba(72, 29, 41, 0.06);
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.dm-video-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 34px rgba(72, 29, 41, 0.12);
}

.dm-video-thumb {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background-color: #f3ede2;
}

.dm-video-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.dm-video-card:hover .dm-video-thumb img {
  transform: scale(1.04);
}

.dm-play-badge {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(72, 29, 41, 0.88);
  border: 1.5px solid #e2be76;
  color: #f6e1b2;
  display: grid;
  place-items: center;
  box-shadow: 0 8px 22px rgba(18, 6, 10, 0.36);
  transition: transform 0.22s ease, background-color 0.22s ease;
}

.dm-play-badge svg {
  width: 20px;
  height: 20px;
  margin-left: 2px;
}

.dm-video-card:hover .dm-play-badge {
  transform: translate(-50%, -50%) scale(1.08);
  background: #481d29;
}

.dm-platform-pill {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 4px 10px;
  border-radius: 999px;
  background-color: rgba(34, 14, 21, 0.78);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  border: 1px solid rgba(226, 190, 118, 0.45);
  color: #f7f2e8;
  font-size: 0.72rem;
  font-weight: 700;
}

.dm-video-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.dm-video-kicker {
  font-size: 0.74rem;
  font-weight: 700;
  color: #7f5a1b;
}

.dm-video-body h3 {
  font-size: 1.2rem;
  color: #481d29;
  line-height: 1.38;
  margin: 0;
}

html[lang='km'] .dm-video-body h3 {
  font-size: 1.06rem;
  line-height: 1.68;
}

.dm-video-foot {
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid rgba(166, 124, 53, 0.24);
  font-size: 0.78rem;
  color: #6b5e64;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dm-video-cta {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.84rem;
  font-weight: 700;
  color: #481d29;
  transition: color 0.2s ease, transform 0.2s ease;
}

.dm-video-card:hover .dm-video-cta {
  color: #7f5a1b;
  transform: translateX(3px);
}

/* Cinema Video Lightbox Modal */
.dm-cinema-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1100;
  background: rgba(16, 5, 9, 0.88);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.dm-cinema-dialog {
  width: min(900px, 100%);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dm-cinema-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  color: #f3ddb0;
}

.dm-cinema-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.dm-cinema-pill {
  flex-shrink: 0;
  padding: 3px 10px;
  border-radius: 999px;
  background: rgba(226, 190, 118, 0.16);
  border: 1px solid rgba(226, 190, 118, 0.35);
  color: #e8ca89;
  font-size: 0.72rem;
  font-weight: 700;
}

.dm-cinema-meta h3 {
  font-family: var(--font-display-en);
  font-size: 0.98rem;
  font-weight: 600;
  color: #e8ca89;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin: 0;
}

html[lang='km'] .dm-cinema-meta h3 {
  font-family: var(--font-body-km);
  font-size: 0.94rem;
}

.dm-cinema-actions {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.dm-cinema-ext {
  font-size: 0.76rem;
  font-weight: 600;
  color: rgba(226, 190, 118, 0.85);
  text-decoration: none;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid rgba(226, 190, 118, 0.32);
  white-space: nowrap;
  transition: color 0.2s ease, border-color 0.2s ease;
}

.dm-cinema-ext:hover {
  color: #f6e1b2;
  border-color: rgba(226, 190, 118, 0.7);
}

.dm-cinema-close {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid rgba(226, 190, 118, 0.42);
  background: rgba(72, 29, 41, 0.85);
  color: #e8ca89;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.dm-cinema-close svg {
  width: 16px;
  height: 16px;
}

.dm-cinema-close:hover {
  background: #481d29;
  border-color: #f6e1b2;
  color: #f6e1b2;
}

.dm-cinema-player {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 14px;
  overflow: hidden;
  background: #16070b;
  border: 1px solid rgba(226, 190, 118, 0.35);
  box-shadow: 0 28px 72px rgba(0, 0, 0, 0.6);
}

.dm-cinema-player iframe {
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
}

.dm-cinema-fade-enter-active,
.dm-cinema-fade-leave-active {
  transition: opacity 0.24s ease;
}

.dm-cinema-fade-enter-active .dm-cinema-dialog,
.dm-cinema-fade-leave-active .dm-cinema-dialog {
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.24s ease;
}

.dm-cinema-fade-enter-from,
.dm-cinema-fade-leave-to {
  opacity: 0;
}

.dm-cinema-fade-enter-from .dm-cinema-dialog,
.dm-cinema-fade-leave-to .dm-cinema-dialog {
  transform: scale(0.96) translateY(10px);
  opacity: 0;
}

@media (max-width: 980px) {
  .dm-video-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .dm-back-link {
    font-size: 0.8rem;
    color: #f3d697;
    margin-bottom: 10px;
  }

  .dm-video-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .dm-video-body {
    padding: 16px;
  }

  .dm-cinema-backdrop {
    padding: 12px;
  }

  .dm-cinema-ext {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dm-cinema-fade-enter-active,
  .dm-cinema-fade-leave-active,
  .dm-cinema-fade-enter-active .dm-cinema-dialog,
  .dm-cinema-fade-leave-active .dm-cinema-dialog,
  .dm-video-thumb img,
  .dm-play-badge {
    transition: none !important;
  }
}
</style>
