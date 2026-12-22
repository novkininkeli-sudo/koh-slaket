<script setup>
import { computed, ref, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import { realDiningMedia } from '@/data/cms/diningAndVenues'
import { aboutContent } from '@/data/cms/programmesAndPartnerships'
import { useSiteLocale } from '@/composables/useSiteLocale'
import { useScrollReveal } from '@/composables/useScrollReveal'
import GroupCorporateDirection from '@/components/GroupCorporateDirection.vue'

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
          :src="globalSettings.brand.heroImage"
          :alt="t(globalSettings.brand.name)"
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
            <img
              :src="realDiningMedia.kampingKromAerial"
              :alt="t(aboutContent.story.title)"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- 2. FOUNDERS & LEADERSHIP PAGE -->
    <section v-else-if="activeSection === 'leadership'" id="leadership" class="section bg-white">
      <div class="container">
        <div class="lead-top-split">
          <div class="lead-heading-col" data-reveal="left">
            <span class="eyebrow">{{ isKhmer ? 'ស្ថាបនិក និងថ្នាក់ដឹកនាំ' : 'Founders & Leadership' }}</span>
            <h2 class="ab-title">{{ isKhmer ? 'ភាពជាអ្នកដឹកនាំ និងចក្ខុវិស័យស្ថាបនិក' : 'Leadership rooted in Cambodian purpose' }}</h2>
          </div>

          <blockquote class="ab-quote" data-reveal="right" style="--reveal-delay: 80ms">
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
            <div class="leader-header">
              <div class="leader-monogram" aria-hidden="true">{{ getInitials(member) }}</div>
              <div class="leader-meta">
                <h3>{{ t(member.name) }}</h3>
                <p v-if="member.role" class="leader-role">{{ t(member.role) }}</p>
                <p v-if="member.unit" class="leader-unit">{{ t(member.unit) }}</p>
              </div>
            </div>

            <div class="leader-bio">
              <p v-if="member.bioHeading" class="leader-bio-heading">{{ t(member.bioHeading) }}</p>
              <p v-if="member.businessFocus" class="leader-focus">{{ t(member.businessFocus) }}</p>
              <template v-if="member.bioParagraphs?.length">
                <p
                  v-for="(para, pIdx) in member.bioParagraphs"
                  :key="pIdx"
                  class="leader-bio-para"
                >
                  {{ t(para) }}
                </p>
              </template>
              <p v-else-if="member.bio" class="leader-bio-para">{{ t(member.bio) }}</p>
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
        <div class="rec-editorial-grid">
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
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: 4px;
  background-color: #f3eee5;
}

.story-media-col img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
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
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  gap: clamp(28px, 5vw, 64px);
  align-items: start;
  margin-bottom: 56px;
}

.lead-heading-col .ab-title {
  margin-bottom: 0;
}

.ab-quote {
  position: relative;
  padding-top: 8px;
}

.ab-quote-mark {
  display: block;
  font-family: var(--font-display-en);
  font-size: 3.4rem;
  line-height: 0.7;
  color: #c9a45c;
  margin-bottom: 10px;
}

.ab-quote p {
  font-family: var(--font-display-en);
  font-size: clamp(1.22rem, 2.1vw, 1.56rem);
  color: #481d29;
  line-height: 1.55;
}

html[lang='km'] .ab-quote p {
  font-family: var(--font-display-km);
  font-size: clamp(1.06rem, 1.8vw, 1.3rem);
  line-height: 1.85;
}

.leader-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(32px, 5vw, 64px);
}

.leader-showcase {
  padding-top: 32px;
  border-top: 1px solid rgba(166, 124, 53, 0.26);
}

.leader-header {
  display: flex;
  align-items: center;
  gap: 20px;
}

.leader-monogram {
  flex-shrink: 0;
  width: 76px;
  height: 76px;
  border-radius: 50%;
  background-color: #481d29;
  border: 2.5px solid #a67c35;
  color: #e2be76;
  font-family: var(--font-display-en);
  font-size: 1.7rem;
  font-weight: 700;
  letter-spacing: 0.03em;
  display: flex;
  align-items: center;
  justify-content: center;
}

.leader-meta {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.leader-meta h3 {
  font-size: clamp(1.42rem, 2.2vw, 1.78rem);
  color: #481d29;
  line-height: 1.24;
}

.leader-role {
  font-size: clamp(0.9rem, 1.2vw, 1rem);
  font-weight: 700;
  color: #8c6623;
  line-height: 1.45;
}

.leader-unit {
  font-size: 0.88rem;
  font-weight: 500;
  color: #6b5e64;
  line-height: 1.5;
}

.leader-bio {
  margin-top: 18px;
  padding-left: 96px;
  font-size: 0.95rem;
  color: #3f3137;
  line-height: 1.88;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.leader-bio-heading {
  font-family: var(--font-display-en);
  font-size: 1.08rem;
  font-weight: 700;
  color: #481d29;
}

html[lang='km'] .leader-bio-heading {
  font-family: var(--font-display-km);
  font-size: 1rem;
  font-weight: 400;
}

.leader-focus {
  font-size: 0.88rem;
  font-weight: 600;
  color: #7f5a1b;
  padding: 10px 14px;
  background-color: #faf7f1;
  border-left: 3px solid #a67c35;
  border-radius: 6px;
  line-height: 1.65;
}

.leader-bio-para {
  margin: 0;
}

html[lang='km'] .leader-bio {
  line-height: 2;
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
  .lead-top-split,
  .leader-grid,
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
    gap: 20px;
    margin-bottom: 40px;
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
    padding-left: 14px;
    margin-bottom: 24px;
  }

  .leader-bio {
    padding-left: 0;
    margin-top: 18px;
  }

  .rec-card {
    padding: 20px 18px;
  }
}

@media (max-width: 540px) {
  .leader-header {
    align-items: flex-start;
    gap: 16px;
  }

  .leader-monogram {
    width: 64px;
    height: 64px;
    font-size: 1.4rem;
  }

  .leader-bio {
    padding-left: 0;
    margin-top: 18px;
  }

  .story-metrics {
    grid-template-columns: 1fr;
    gap: 16px;
    margin-top: 28px;
    padding-top: 24px;
  }

  .story-metric + .story-metric {
    border-left: none;
    border-top: 1px solid rgba(72, 29, 41, 0.1);
    padding-top: 16px;
  }
}
</style>
