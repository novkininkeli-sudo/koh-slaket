<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import { aboutContent } from '@/data/cms/programmesAndPartnerships'
import { useSiteLocale } from '@/composables/useSiteLocale'
import { useScrollReveal } from '@/composables/useScrollReveal'
import GroupCorporateDirection from '@/components/GroupCorporateDirection.vue'
import RecognitionGalleryShowcase from '@/components/RecognitionGalleryShowcase.vue'
import storyVideoPoster from '@/assets/images/lifestyle-resort/pavilion-garden-hero.webp'
import aboutHeroImage from '@/assets/images/lifestyle-resort/pavilion-courtyard-hero.webp'

const route = useRoute()
const { isKhmer, t, lp } = useSiteLocale()
const aboutRoot = ref(null)
const cd = aboutContent.corporateDirection

function getInitials(member) {
  if (member.initials) return member.initials
  return member.name.en
    .replace(/^(Mr\.|Mrs\.|Ms\.|Dr\.)\s+/i, '')
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function splitBioColumns(member) {
  const paras = member.bioParagraphs?.length
    ? member.bioParagraphs
    : member.bio
      ? [member.bio]
      : []
  const mid = Math.ceil(paras.length / 2)
  return [paras.slice(0, mid), paras.slice(mid)]
}

const subNav = [
  { id: 'our-story', label: { en: 'Our Story', km: 'ប្រវត្តិរបស់យើង' } },
  { id: 'leadership', label: { en: 'Founders & Leadership', km: 'ស្ថាបនិក និងថ្នាក់ដឹកនាំ' } },
  {
    id: 'vision-values',
    label: {
      en: 'Vision, Mission, Values & Goals',
      km: 'ចក្ខុវិស័យ បេសកកម្ម គុណតម្លៃស្នូល និងគោលដៅ',
    },
  },
  { id: 'milestones', label: { en: 'Milestones', km: 'សមិទ្ធផលសំខាន់ៗ' } },
  { id: 'recognition', label: { en: 'Recognition', km: 'ការទទួលស្គាល់' } },
]

const validIds = new Set(subNav.map((item) => item.id))

const activeSection = computed(() => {
  const sec = typeof route.params.section === 'string' ? route.params.section : 'our-story'
  return validIds.has(sec) ? sec : 'our-story'
})

const heroMetaBySection = {
  'our-story': {
    eyebrow: { en: 'About Koh Slaket Group', km: 'អំពីក្រុមអាជីវកម្ម កោះស្លាកែត' },
    title: aboutContent.story.title,
    lead: null,
  },
  leadership: {
    eyebrow: { en: 'About Koh Slaket Group', km: 'អំពីក្រុមអាជីវកម្ម កោះស្លាកែត' },
    title: { en: 'Founders & Leadership', km: 'ស្ថាបនិក និងថ្នាក់ដឹកនាំ' },
    lead: {
      en: 'Leadership rooted in Cambodian purpose',
      km: 'ភាពជាអ្នកដឹកនាំ និងចក្ខុវិស័យស្ថាបនិក',
    },
  },
  'vision-values': {
    eyebrow: cd.eyebrow,
    title: cd.title,
    lead: cd.subtitle,
  },
  milestones: {
    eyebrow: { en: 'About Koh Slaket Group', km: 'អំពីក្រុមអាជីវកម្ម កោះស្លាកែត' },
    title: { en: 'Milestones', km: 'សមិទ្ធផលសំខាន់ៗ' },
    lead: {
      en: 'Key Group Milestones',
      km: 'ប្រវត្តិសមិទ្ធផលសំខាន់ៗ',
    },
  },
  recognition: {
    eyebrow: { en: 'About Koh Slaket Group', km: 'អំពីក្រុមអាជីវកម្ម កោះស្លាកែត' },
    title: { en: 'Recognition', km: 'ការទទួលស្គាល់' },
    lead: {
      en: 'Public Cooperation & Recognition',
      km: 'កិច្ចសហប្រតិបត្តិការ និងការទទួលស្គាល់សាធារណៈ',
    },
  },
}

const activeHero = computed(() => heroMetaBySection[activeSection.value] || heroMetaBySection['our-story'])

const { revealReady } = useScrollReveal(aboutRoot, {
  watchSource: () => activeSection.value,
})

const videoModalOpen = ref(false)
const modalVideoWidth = ref(380)

function computeModalVideoWidth() {
  if (typeof window === 'undefined') return 380
  const maxH = Math.min(760, window.innerHeight - 108)
  const maxW = Math.min(428, window.innerWidth - 32)
  return Math.max(240, Math.floor(Math.min(maxW, (maxH * 9) / 16)))
}

function syncModalVideoSize() {
  const nextW = computeModalVideoWidth()
  if (Math.abs(nextW - modalVideoWidth.value) >= 6) {
    modalVideoWidth.value = nextW
  }
}

const modalVideoHeight = computed(() => Math.round((modalVideoWidth.value * 16) / 9))

const storyVideoEmbedSrc = computed(() => {
  const w = modalVideoWidth.value
  const h = modalVideoHeight.value
  const href = encodeURIComponent(aboutContent.story.videoUrl)
  return `https://www.facebook.com/plugins/video.php?href=${href}&width=${w}&height=${h}&show_text=false&autoplay=true`
})

function openStoryVideo() {
  modalVideoWidth.value = computeModalVideoWidth()
  videoModalOpen.value = true
}

function closeStoryVideo() {
  videoModalOpen.value = false
}

function handleStoryKeydown(e) {
  if (e.key === 'Escape' && videoModalOpen.value) {
    closeStoryVideo()
  }
}

watch(videoModalOpen, (isOpen) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = isOpen ? 'hidden' : ''
  }
})

watch(activeSection, () => {
  if (videoModalOpen.value) closeStoryVideo()
})

onMounted(() => {
  window.addEventListener('keydown', handleStoryKeydown)
  window.addEventListener('resize', syncModalVideoSize, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleStoryKeydown)
  window.removeEventListener('resize', syncModalVideoSize)
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})

watchEffect(() => {
  if (typeof document !== 'undefined') {
    document.title = `${t(activeHero.value.title)} — ${t(globalSettings.brand.name)}`
  }
})
</script>

<template>
  <div ref="aboutRoot" class="v2-page" :class="{ 'reveal-ready': revealReady }">
    <section class="page-hero has-photo">
      <div class="page-hero-bg" aria-hidden="true">
        <img
          :src="aboutHeroImage"
          :alt="t(globalSettings.brand.name)"
          style="object-position: center 45%"
        />
        <div class="page-hero-scrim"></div>
      </div>
      <div class="container page-hero-inner">
        <span class="eyebrow">{{ t(activeHero.eyebrow) }}</span>
        <h1>{{ t(activeHero.title) }}</h1>
        <p v-if="activeHero.lead" class="lead">{{ t(activeHero.lead) }}</p>
        <ul v-if="activeSection === 'vision-values'" class="hero-pillars">
          <li v-for="pillar in cd.pillars" :key="pillar.en">{{ t(pillar) }}</li>
        </ul>
      </div>
    </section>

    <section class="subnav-bar">
      <div class="container">
        <nav class="ks-editorial-tabs is-flush subnav-links" aria-label="About sections">
          <RouterLink
            v-for="item in subNav"
            :key="item.id"
            :to="lp(`/about/${item.id}`)"
            class="ks-editorial-tab"
            :class="{ active: activeSection === item.id }"
          >
            {{ t(item.label) }}
          </RouterLink>
        </nav>
      </div>
    </section>

    <!-- 1. OUR STORY PAGE -->
    <section v-if="activeSection === 'our-story'" id="our-story" class="story-section bg-white">
      <div class="container">
        <div class="story-split">
          <article class="story-text-col" data-reveal="left">
            <span class="eyebrow">{{ t(aboutContent.story.eyebrow) }}</span>
            <h2 class="story-heading">{{ t(aboutContent.story.title) }}</h2>
            <div class="story-body">
              <p v-for="para in aboutContent.story.paragraphs" :key="para.en">{{ t(para) }}</p>
            </div>
          </article>

          <div class="story-media-col" data-reveal="media">
            <button
              type="button"
              class="story-video-cover"
              :aria-label="
                isKhmer
                  ? 'ចាក់វីដេអូ សាវតាកោះស្លាកែតស្ទូឌីយោ'
                  : 'Play video: The Story of Koh Slaket Studios'
              "
              @click="openStoryVideo"
            >
              <img
                :src="storyVideoPoster"
                :alt="t(aboutContent.story.title)"
                loading="lazy"
                decoding="async"
              />
              <span class="story-video-scrim" aria-hidden="true" />
              <span class="story-play-medallion" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8.5 6.8v10.4c0 .7.78 1.12 1.38.74l8.15-5.2a.88.88 0 0 0 0-1.48l-8.15-5.2a.88.88 0 0 0-1.38.74Z" />
                </svg>
              </span>
              <span class="story-video-pill">
                <span class="story-video-dot" aria-hidden="true" />
                <span>{{ isKhmer ? 'ទស្សនាវីដេអូ' : 'Watch Video' }}</span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. FOUNDERS & LEADERSHIP PAGE -->
    <section v-else-if="activeSection === 'leadership'" id="leadership" class="section bg-white">
      <div class="container">
        <div class="lead-top-split">
          <div class="lead-heading-col" data-reveal>
            <span class="eyebrow">{{ isKhmer ? 'ស្ថាបនិក និងថ្នាក់ដឹកនាំ' : 'Founders & Leadership' }}</span>
            <h2 class="ab-title">{{ isKhmer ? 'ភាពជាអ្នកដឹកនាំ និងចក្ខុវិស័យស្ថាបនិក' : 'Leadership rooted in Cambodian purpose' }}</h2>
          </div>

          <blockquote class="ab-quote" data-reveal style="--reveal-delay: 80ms">
            <span class="ab-quote-mark" aria-hidden="true">“</span>
            <p>{{ t(aboutContent.foundersMessage.quote) }}</p>
          </blockquote>
        </div>

        <div class="leader-grid">
          <article
            v-for="(member, mIdx) in aboutContent.teamProfiles"
            :key="member.id"
            class="leader-showcase"
            data-reveal
            :style="{ '--reveal-delay': `${mIdx * 100}ms` }"
          >
            <header class="leader-header">
              <div class="leader-monogram" aria-hidden="true">{{ getInitials(member) }}</div>
              <div class="leader-title-row">
                <svg class="leader-ornament" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path
                    d="M12 2.5c1.1 2.7 2.8 4.4 5.5 5.5-2.7 1.1-4.4 2.8-5.5 5.5-1.1-2.7-2.8-4.4-5.5-5.5 2.7-1.1 4.4-2.8 5.5-5.5Z"
                    transform="translate(0 4)"
                  />
                  <circle cx="12" cy="4.2" r="1.8" />
                  <circle cx="12" cy="19.8" r="1.8" />
                  <circle cx="4.2" cy="12" r="1.8" />
                  <circle cx="19.8" cy="12" r="1.8" />
                </svg>
                <h3>{{ t(member.name) }}</h3>
                <svg class="leader-ornament" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path
                    d="M12 2.5c1.1 2.7 2.8 4.4 5.5 5.5-2.7 1.1-4.4 2.8-5.5 5.5-1.1-2.7-2.8-4.4-5.5-5.5 2.7-1.1 4.4-2.8 5.5-5.5Z"
                    transform="translate(0 4)"
                  />
                  <circle cx="12" cy="4.2" r="1.8" />
                  <circle cx="12" cy="19.8" r="1.8" />
                  <circle cx="4.2" cy="12" r="1.8" />
                  <circle cx="19.8" cy="12" r="1.8" />
                </svg>
              </div>
              <p v-if="member.role" class="leader-role">{{ t(member.role) }}</p>
              <p v-if="member.unit" class="leader-unit">{{ t(member.unit) }}</p>
              <p v-if="member.businessFocus" class="leader-focus">{{ t(member.businessFocus) }}</p>
            </header>

            <div class="leader-bio leader-bio-columns">
              <div
                v-for="(colParas, cIdx) in splitBioColumns(member)"
                :key="cIdx"
                class="leader-bio-col"
              >
                <p
                  v-for="(para, pIdx) in colParas"
                  :key="pIdx"
                  class="leader-bio-para"
                >
                  {{ t(para) }}
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 3. VISION, MISSION, CORE VALUES & GOALS PAGE (STRICTLY OFFICIAL PDF CONTENT) -->
    <GroupCorporateDirection v-else-if="activeSection === 'vision-values'" id="vision-values" />

    <!-- 4. MILESTONES PAGE -->
    <section v-else-if="activeSection === 'milestones'" id="milestones" class="section bg-white">
      <div class="container">
        <div class="ab-sec-head" data-reveal>
          <span class="eyebrow">{{ isKhmer ? 'ដំណើរសមិទ្ធផល' : 'Milestones' }}</span>
          <h2 class="ab-title">{{ isKhmer ? 'ប្រវត្តិសមិទ្ធផលសំខាន់ៗ' : 'Key Group Milestones' }}</h2>
        </div>
        <div class="timeline">
          <article
            v-for="(m, idx) in aboutContent.milestones"
            :key="m.year"
            class="tl-row"
            data-reveal
            :style="{ '--reveal-delay': `${idx * 70}ms` }"
          >
            <span class="tl-year">{{ m.year }}</span>
            <div class="tl-body">
              <h3>{{ t(m.title) }}</h3>
              <p>{{ t(m.detail) }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 5. RECOGNITION PAGE -->
    <section v-else-if="activeSection === 'recognition'" id="recognition" class="section bg-white">
      <div class="container">
        <div class="ab-sec-head" data-reveal>
          <span class="eyebrow">{{ isKhmer ? 'ការទទួលស្គាល់' : 'Recognition' }}</span>
          <h2 class="ab-title">{{ isKhmer ? 'កិច្ចសហប្រតិបត្តិការ និងការទទួលស្គាល់សាធារណៈ' : 'Public Cooperation & Recognition' }}</h2>
        </div>

        <RecognitionGalleryShowcase />

        <div class="rec-editorial-grid" style="margin-top: 52px">
          <article
            v-for="(r, rIdx) in aboutContent.recognition"
            :key="r.title.en"
            class="rec-editorial-col"
            data-reveal
            :style="{ '--reveal-delay': `${rIdx * 90}ms` }"
          >
            <span class="rec-source">{{ t(r.source) }}</span>
            <h3>{{ t(r.title) }}</h3>
            <p>{{ t(r.summary) }}</p>
          </article>
        </div>
      </div>
    </section>

    <Teleport to="body">
      <Transition name="ks-cinema-fade">
        <div
          v-if="videoModalOpen"
          class="story-cinema-backdrop"
          role="dialog"
          aria-modal="true"
          :aria-label="t(aboutContent.story.title)"
          @click.self="closeStoryVideo"
        >
          <div class="story-cinema-dialog" :style="{ width: `${modalVideoWidth}px` }">
            <div class="story-cinema-head">
              <span class="story-cinema-title">{{ t(aboutContent.story.title) }}</span>
              <div class="story-cinema-actions">
                <a
                  :href="aboutContent.story.videoShareUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="story-cinema-ext"
                >
                  Facebook ↗
                </a>
                <button
                  type="button"
                  class="story-cinema-close"
                  :aria-label="isKhmer ? 'បិទវីដេអូ' : 'Close video'"
                  @click="closeStoryVideo"
                >
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                    <path d="M5 5l10 10M15 5L5 15" stroke-linecap="round" />
                  </svg>
                </button>
              </div>
            </div>

            <div
              class="story-cinema-player"
              :style="{ width: `${modalVideoWidth}px`, height: `${modalVideoHeight}px` }"
            >
              <iframe
                :src="storyVideoEmbedSrc"
                :width="modalVideoWidth"
                :height="modalVideoHeight"
                :title="t(aboutContent.story.title)"
                scrolling="no"
                frameborder="0"
                allowfullscreen="true"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              />
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.bg-ivory {
  background-color: #f7f2e8;
}

.bg-white {
  background-color: #ffffff;
}

.hero-pillars {
  list-style: none;
  padding: 0;
  margin: 22px 0 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  gap: 8px;
}

.hero-pillars li {
  padding: 6px 14px;
  border-radius: 999px;
  background-color: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(226, 190, 118, 0.35);
  color: #f6ead4;
  font-size: 0.84rem;
  font-weight: 600;
}

.subnav-bar {
  background-color: rgba(251, 246, 236, 0.88);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(166, 124, 53, 0.28);
  padding: 16px 0 0;
}

.subnav-links {
  justify-content: center;
}

@media (max-width: 820px) {
  .subnav-links {
    justify-content: flex-start;
  }
}

.ab-title {
  font-size: clamp(1.7rem, 3vw, 2.4rem);
  color: #481d29;
  margin: 10px 0 24px;
}

.section[id] {
  scroll-margin-top: 104px;
}

/* OUR STORY (Clean Left-Aligned OCIC Editorial Split) */
.story-section {
  padding: 84px 0;
  overflow-x: clip;
}

.story-split {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(32px, 5vw, 72px);
  align-items: center;
}

.story-text-col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  gap: 16px;
}

.story-heading {
  font-size: clamp(1.75rem, 2.9vw, 2.4rem);
  color: #481d29;
  line-height: 1.24;
  letter-spacing: -0.015em;
}

html[lang='km'] .story-heading {
  font-size: clamp(1.42rem, 2.4vw, 1.95rem);
  line-height: 1.5;
}

.story-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.story-body p {
  font-size: 0.98rem;
  color: #3f2b32;
  line-height: 1.92;
  text-align: justify;
  text-justify: inter-word;
}

html[lang='km'] .story-body p {
  font-size: 0.98rem;
  line-height: 2;
  text-align: left;
}

.story-media-col {
  width: 100%;
}

.story-video-cover {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  padding: 0;
  border: none;
  border-radius: 10px;
  overflow: hidden;
  background-color: #2f121a;
  cursor: pointer;
  box-shadow: 0 18px 42px rgba(38, 11, 20, 0.14);
}

.story-video-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

.story-video-cover:hover img,
.story-video-cover:focus-visible img {
  transform: scale(1.045);
}

.story-video-scrim {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    circle at center,
    rgba(28, 10, 16, 0.16) 0%,
    rgba(28, 10, 16, 0.46) 100%
  );
  transition: opacity 0.3s ease;
}

.story-play-medallion {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 74px;
  height: 74px;
  border-radius: 50%;
  background: rgba(72, 29, 41, 0.9);
  border: 2px solid #e2be76;
  color: #f6e1b2;
  display: grid;
  place-items: center;
  box-shadow: 0 12px 30px rgba(18, 6, 10, 0.42);
  transition:
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    background-color 0.25s ease,
    border-color 0.25s ease;
}

.story-play-medallion svg {
  width: 28px;
  height: 28px;
  margin-left: 2px;
}

.story-play-medallion::after {
  content: '';
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  border: 1.5px solid rgba(226, 190, 118, 0.6);
  animation: ksPlayPulse 2.4s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}

@keyframes ksPlayPulse {
  0% {
    transform: scale(0.95);
    opacity: 0.75;
  }
  70% {
    transform: scale(1.22);
    opacity: 0;
  }
  100% {
    transform: scale(1.22);
    opacity: 0;
  }
}

.story-video-cover:hover .story-play-medallion,
.story-video-cover:focus-visible .story-play-medallion {
  transform: translate(-50%, -50%) scale(1.08);
  background-color: #481d29;
  border-color: #f6e1b2;
}

.story-video-pill {
  position: absolute;
  left: 16px;
  bottom: 16px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 14px;
  border-radius: 999px;
  background: rgba(46, 16, 25, 0.82);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(226, 190, 118, 0.42);
  color: #f3ddb0;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.04em;
}

html[lang='km'] .story-video-pill {
  letter-spacing: 0;
}

.story-video-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: #e2be76;
  box-shadow: 0 0 8px rgba(226, 190, 118, 0.8);
}

/* Cinema Video Lightbox Modal */
.story-cinema-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1100;
  background: rgba(16, 5, 9, 0.86);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.story-cinema-dialog {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 100%;
}

.story-cinema-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  color: #f3ddb0;
}

.story-cinema-title {
  font-family: var(--font-display-en);
  font-size: 0.96rem;
  font-weight: 600;
  color: #e8ca89;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

html[lang='km'] .story-cinema-title {
  font-family: var(--font-body-km);
  font-size: 0.92rem;
  font-weight: 600;
}

.story-cinema-actions {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.story-cinema-ext {
  font-size: 0.76rem;
  font-weight: 600;
  color: rgba(226, 190, 118, 0.82);
  text-decoration: none;
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid rgba(226, 190, 118, 0.28);
  transition: color 0.2s ease, border-color 0.2s ease;
}

.story-cinema-ext:hover {
  color: #f6e1b2;
  border-color: rgba(226, 190, 118, 0.65);
}

.story-cinema-close {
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

.story-cinema-close svg {
  width: 16px;
  height: 16px;
}

.story-cinema-close:hover {
  background: #481d29;
  border-color: #f6e1b2;
  color: #f6e1b2;
}

.story-cinema-player {
  border-radius: 14px;
  overflow: hidden;
  background: #16070b;
  border: 1px solid rgba(226, 190, 118, 0.35);
  box-shadow: 0 28px 72px rgba(0, 0, 0, 0.6);
}

.story-cinema-player iframe {
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
}

.ks-cinema-fade-enter-active,
.ks-cinema-fade-leave-active {
  transition: opacity 0.25s ease;
}

.ks-cinema-fade-enter-active .story-cinema-dialog,
.ks-cinema-fade-leave-active .story-cinema-dialog {
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease;
}

.ks-cinema-fade-enter-from,
.ks-cinema-fade-leave-to {
  opacity: 0;
}

.ks-cinema-fade-enter-from .story-cinema-dialog,
.ks-cinema-fade-leave-to .story-cinema-dialog {
  transform: scale(0.95) translateY(10px);
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .story-play-medallion::after {
    animation: none;
    display: none;
  }

  .ks-cinema-fade-enter-active,
  .ks-cinema-fade-leave-active,
  .ks-cinema-fade-enter-active .story-cinema-dialog,
  .ks-cinema-fade-leave-active .story-cinema-dialog,
  .story-video-cover img,
  .story-play-medallion {
    transition: none !important;
  }
}

.story-metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin-top: 40px;
  padding-top: 32px;
  border-top: 1px solid rgba(72, 29, 41, 0.1);
}

.story-metric {
  text-align: center;
  padding: 0 16px;
}

.story-metric + .story-metric {
  border-left: 1px solid rgba(72, 29, 41, 0.1);
}

.story-metric strong {
  display: block;
  font-family: var(--font-display-en);
  font-size: clamp(1.5rem, 2.3vw, 1.92rem);
  color: #481d29;
  line-height: 1.2;
}

.story-metric span {
  display: block;
  margin-top: 5px;
  font-size: 0.8rem;
  font-weight: 600;
  color: #7f5a1b;
}

/* Scroll Reveal Choreography */
.reveal-ready .story-fullbleed[data-reveal] img {
  transform: scale(1.07);
}

.reveal-ready .story-fullbleed[data-reveal].is-visible img {
  transform: scale(1);
}

.reveal-ready .story-sheet[data-reveal] {
  opacity: 0;
  transform: translate3d(0, 44px, 0);
  transition:
    opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
}

.reveal-ready .story-sheet[data-reveal].is-visible {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

@media (prefers-reduced-motion: reduce) {
  .reveal-ready [data-reveal],
  .reveal-ready [data-reveal] * {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
}

.ab-sec-head {
  max-width: 760px;
  margin-bottom: 36px;
}

.ab-sec-head .ab-title {
  margin-bottom: 0;
}

.lead-top-split {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 20px;
  max-width: 820px;
  margin: 0 auto 64px;
}

.lead-heading-col {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.lead-heading-col .ab-title {
  margin-bottom: 0;
}

.ab-quote {
  position: relative;
  margin: 0;
  padding: 0;
  border-left: none;
  max-width: 760px;
  text-align: center;
}

.ab-quote-mark {
  display: block;
  font-family: var(--font-display-en);
  font-size: 2.8rem;
  line-height: 0.65;
  color: #a67c35;
  margin: 0 auto 8px;
}

.ab-quote p {
  font-family: var(--font-display-en);
  font-size: clamp(1.15rem, 1.9vw, 1.42rem);
  color: #481d29;
  line-height: 1.65;
  margin: 0;
}

html[lang='km'] .ab-quote p {
  font-family: var(--font-body-km);
  font-size: clamp(1.02rem, 1.45vw, 1.18rem);
  font-weight: 500;
  line-height: 1.95;
  color: #481d29;
}

.leader-grid {
  display: flex;
  flex-direction: column;
  gap: 72px;
  max-width: 1060px;
  margin: 0 auto;
}

.leader-showcase {
  padding-top: 56px;
  border-top: 1px solid rgba(166, 124, 53, 0.28);
}

.leader-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 10px;
  margin-bottom: 40px;
}

.leader-monogram {
  flex-shrink: 0;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background-color: #481d29;
  border: 2px solid #a67c35;
  color: #e2be76;
  font-family: var(--font-display-en);
  font-size: 1.45rem;
  font-weight: 700;
  letter-spacing: 0.03em;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
}

.leader-title-row {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.leader-ornament {
  width: 20px;
  height: 20px;
  color: #a67c35;
  flex-shrink: 0;
}

.leader-title-row h3 {
  font-size: clamp(1.5rem, 2.5vw, 2.05rem);
  color: #481d29;
  line-height: 1.25;
  margin: 0;
}

html[lang='km'] .leader-title-row h3 {
  font-size: clamp(1.24rem, 2.1vw, 1.68rem);
  line-height: 1.58;
  font-weight: 400;
}

.leader-role {
  font-size: 0.96rem;
  font-weight: 700;
  color: #8c6623;
  line-height: 1.45;
  margin: 0;
}

.leader-unit {
  font-size: 0.88rem;
  font-weight: 500;
  color: #6b5e64;
  line-height: 1.5;
  margin: 0;
}

.leader-bio {
  margin-top: 0;
  padding-left: 0;
}

.leader-bio-columns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 56px;
  align-items: start;
}

.leader-bio-col {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.leader-focus {
  max-width: 780px;
  margin: 4px auto 0;
  padding: 0;
  background: none;
  border: none;
  font-size: 0.88rem;
  font-weight: 600;
  color: #7f5a1b;
  line-height: 1.65;
}

.leader-bio-para {
  margin: 0;
  font-size: 0.97rem;
  line-height: 1.88;
  color: #44232d;
  text-align: justify;
  text-align-last: left;
  hyphens: auto;
}

html[lang='km'] .leader-bio-para {
  font-size: 0.98rem;
  line-height: 1.98;
  text-align: left;
  hyphens: none;
}

.timeline {
  border-top: 1px solid rgba(166, 124, 53, 0.26);
}

.tl-row {
  display: grid;
  grid-template-columns: 140px 1fr;
  gap: 28px;
  padding: 28px 0;
  border-bottom: 1px solid rgba(166, 124, 53, 0.26);
  align-items: start;
}

.tl-year {
  font-family: var(--font-display-en);
  font-size: clamp(1.2rem, 2vw, 1.45rem);
  font-weight: 700;
  color: #a67c35;
}

.tl-body h3 {
  font-size: 1.24rem;
  color: #481d29;
  margin-bottom: 6px;
}

.tl-body p {
  font-size: 0.95rem;
  color: #52464c;
  line-height: 1.82;
  max-width: 740px;
}

.rec-editorial-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(32px, 5vw, 68px);
}

.rec-editorial-col {
  padding-top: 24px;
  border-top: 2px solid #481d29;
}

.rec-source {
  font-size: 0.78rem;
  font-weight: 700;
  color: #8c6623;
}

.rec-editorial-col h3 {
  font-size: clamp(1.25rem, 2vw, 1.45rem);
  color: #481d29;
  margin: 8px 0 10px;
  line-height: 1.36;
}

.rec-editorial-col p {
  font-size: 0.95rem;
  color: #52464c;
  line-height: 1.85;
}

@media (max-width: 900px) {
  .story-split,
  .rec-editorial-grid,
  .tl-row {
    grid-template-columns: 1fr;
  }

  .story-split {
    gap: 24px;
  }

  .story-media-col {
    order: -1;
  }

  .lead-top-split {
    gap: 18px;
    margin-bottom: 38px;
  }

  .tl-row {
    gap: 6px;
    padding: 22px 0;
  }

  .story-section {
    padding: 56px 0;
  }
}

@media (max-width: 768px) {
  .hero-pillars {
    margin-top: 16px;
    gap: 7px;
  }

  .hero-pillars li {
    padding: 5px 11px;
    font-size: 0.78rem;
    background-color: rgba(34, 12, 19, 0.62);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
    border-color: rgba(232, 202, 137, 0.48);
    color: #fbf0d8;
  }

  .subnav-bar {
    padding: 10px 0 0;
  }

  .leader-grid {
    gap: 44px;
  }

  .leader-showcase {
    padding-top: 34px;
  }

  .leader-bio-columns {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .leader-bio-col {
    gap: 16px;
  }

  .subnav-links {
    flex-wrap: nowrap;
    justify-content: flex-start;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    padding-bottom: 2px;
  }

  .subnav-links::-webkit-scrollbar {
    display: none;
  }

  .sub-pill {
    flex-shrink: 0;
    white-space: nowrap;
  }
}

@media (max-width: 640px) {
  .ab-quote {
    padding: 0;
    margin-bottom: 0;
  }

  .leader-header {
    margin-bottom: 24px;
  }

  .leader-title-row {
    gap: 8px;
  }

  .leader-ornament {
    width: 15px;
    height: 15px;
  }

  .leader-bio {
    padding-left: 0;
    margin-top: 0;
  }

  .story-play-medallion {
    width: 62px;
    height: 62px;
  }

  .story-play-medallion svg {
    width: 24px;
    height: 24px;
  }

  .story-video-pill {
    left: 12px;
    bottom: 12px;
    padding: 6px 12px;
    font-size: 0.74rem;
  }

  .rec-card {
    padding: 20px 18px;
  }
}

@media (max-width: 540px) {
  .leader-header {
    align-items: center;
    text-align: center;
    gap: 8px;
  }

  .leader-monogram {
    width: 56px;
    height: 56px;
    font-size: 1.25rem;
  }

  .leader-bio {
    padding-left: 0;
    margin-top: 14px;
  }

  .story-metrics {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
    margin-top: 24px;
    padding-top: 20px;
  }

  .story-metric {
    padding: 0 6px;
  }

  .story-metric strong {
    font-size: 1.22rem;
  }

  .story-metric span {
    font-size: 0.72rem;
  }
}
</style>
