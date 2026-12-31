<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import { businessUnits } from '@/data/cms/businessUnits'
import { diningOutlets, experienceCategories, venues, realDiningMedia } from '@/data/cms/diningAndVenues'
import { davitraMediaAssets } from '@/data/cms/davitraMediaContent'
import { impactPillars, aboutContent, partnershipSectors } from '@/data/cms/programmesAndPartnerships'
import { newsArticles, getUpcomingEvents } from '@/data/cms/newsEventsAndEnquiries'
import { useSiteLocale } from '@/composables/useSiteLocale'
import HomeEventPopup from '@/components/HomeEventPopup.vue'

const { isKhmer, t, lp } = useSiteLocale()
const homeRoot = ref(null)
const revealReady = ref(false)
const activeImpactIndex = ref(0)
const activeImpact = computed(() => impactPillars[activeImpactIndex.value] || impactPillars[0])
let revealObserver = null

onMounted(() => {
  const rootEl = homeRoot.value
  if (!rootEl) return

  const targets = Array.from(rootEl.querySelectorAll('[data-reveal]'))
  if (!targets.length) return

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced || typeof IntersectionObserver === 'undefined') {
    targets.forEach((el) => el.classList.add('is-visible'))
    return
  }

  revealReady.value = true

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const el = entry.target
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          revealObserver?.unobserve(el)
        }
      })
    },
    {
      threshold: 0.06,
      rootMargin: '0px 0px -24px 0px',
    },
  )

  targets.forEach((el) => revealObserver.observe(el))
})

onBeforeUnmount(() => {
  revealObserver?.disconnect()
  revealObserver = null
})

const signatureExperiences = computed(() => [
  ...experienceCategories.map((exp, idx) => ({
    key: exp.slug,
    index: String(idx + 1).padStart(2, '0'),
    title: exp.title,
    shortDesc: exp.shortDesc,
    image: exp.image,
    to: `/experiences/${exp.slug}`,
  })),
  {
    key: 'film-music-media',
    index: String(experienceCategories.length + 1).padStart(2, '0'),
    title: { en: 'Film & Music Media', km: 'ផលិតកម្មភាពយន្ត និងតន្ត្រី' },
    shortDesc: {
      en: 'Original Cambodian film, music production and authentic Khmer studio settings.',
      km: 'សេវាផលិតភាពយន្ត បទចម្រៀងដើម និងទីតាំងថតនៅកោះស្លាកែតស្ទូឌីយោ។',
    },
    image: davitraMediaAssets.studioConsole,
    to: '/business-units/media-entertainment',
  },
])

/* Section 10: Maximum 4 current cards; expired events automatically archived */
const latestUpdates = computed(() => {
  const upcoming = getUpcomingEvents().map((ev) => ({
    key: `event-${ev.slug}`,
    badge: { en: 'Upcoming Event', km: 'ព្រឹត្តិការណ៍ខាងមុខ' },
    date: ev.startDate,
    dateLabel: ev.dateLabel ? t(ev.dateLabel) : ev.startDate,
    isPoster: Boolean(ev.isPoster),
    title: ev.title,
    summary: ev.summary,
    image: ev.image,
    to: `/events/${ev.slug}`,
  }))
  const news = newsArticles.map((art) => ({
    key: `news-${art.slug}`,
    badge: art.category,
    date: art.date,
    dateLabel: art.date,
    isPoster: false,
    title: art.title,
    summary: art.summary,
    image: art.image,
    to: `/news/${art.slug}`,
  }))
  return [...upcoming, ...news].slice(0, 4)
})

watchEffect(() => {
  if (typeof document !== 'undefined') {
    document.title = `${t(globalSettings.brand.name)} — ${t(globalSettings.brand.tagline)}`
  }
})
</script>

<template>
  <div ref="homeRoot" class="v2-home" :class="{ 'reveal-ready': revealReady }">
    <!-- 1. HERO (Full-Screen Viewport) -->
    <section class="h-hero">
      <div class="h-hero-bg" aria-hidden="true">
        <img :src="globalSettings.brand.heroImage" :alt="t(globalSettings.brand.name)" />
        <div class="h-hero-scrim"></div>
      </div>

      <div class="container h-hero-content">
        <span class="h-hero-kicker">
          {{ t(globalSettings.brand.name) }} · {{ t(globalSettings.brand.tagline) }}
        </span>
        <h1>{{ t(globalSettings.brand.homepageHeadline) }}</h1>
        <p class="h-hero-desc">{{ t(globalSettings.brand.descriptor) }}</p>

        <div class="h-hero-actions">
          <RouterLink :to="lp('/experiences')" class="btn btn-gold">
            {{ isKhmer ? 'ស្វែងយល់ពីបទពិសោធន៍' : 'Explore Experiences' }}
          </RouterLink>
          <RouterLink :to="lp('/business-units')" class="btn btn-outline-ivory">
            {{ isKhmer ? 'អង្គភាពអាជីវកម្មទាំង ៥' : 'Our Business Units' }}
          </RouterLink>
          <RouterLink :to="lp('/contact/visit')" class="btn btn-outline-ivory">
            {{ isKhmer ? 'រៀបចំដំណើរទស្សនកិច្ច' : 'Plan Your Visit' }}
          </RouterLink>
        </div>
      </div>

      <a href="#parent-group" class="h-hero-scroll" :aria-label="isKhmer ? 'អូសចុះក្រោម' : 'Scroll to explore'">
        <span>{{ isKhmer ? 'ស្វែងយល់បន្ថែម' : 'Scroll' }}</span>
        <span class="h-hero-scroll-line" aria-hidden="true"></span>
      </a>
    </section>

    <!-- 2. GROUP INTRODUCTION (Centered Heritage Story — Two-Column Editorial) -->
    <section id="parent-group" class="section bg-ivory story-section">
      <div class="container story-container">
        <header class="story-header" data-reveal>
          <div class="story-title-row">
            <svg class="story-ornament" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path
                d="M12 2.5c1.1 2.7 2.8 4.4 5.5 5.5-2.7 1.1-4.4 2.8-5.5 5.5-1.1-2.7-2.8-4.4-5.5-5.5 2.7-1.1 4.4-2.8 5.5-5.5Z"
                transform="translate(0 4)"
              />
              <circle cx="12" cy="4.2" r="1.8" />
              <circle cx="12" cy="19.8" r="1.8" />
              <circle cx="4.2" cy="12" r="1.8" />
              <circle cx="19.8" cy="12" r="1.8" />
            </svg>
            <h2 class="story-heading">
              {{ isKhmer ? 'ប្រវត្តិក្រុមអាជីវកម្ម' : 'Parent Group' }}
            </h2>
            <svg class="story-ornament" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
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
          <p class="story-promise">{{ t(globalSettings.brand.promise) }}</p>
        </header>

        <div class="story-columns" data-reveal>
          <div class="story-col">
            <p>{{ t(aboutContent.story.paragraphs[0]) }}</p>
          </div>
          <div class="story-col">
            <p>{{ t(aboutContent.mission) }}</p>
          </div>
        </div>

        <div class="story-actions" data-reveal>
          <RouterLink :to="lp('/about/our-story')" class="btn btn-gold">
            {{ isKhmer ? 'អានប្រវត្តិរបស់យើង' : 'Read Our Story' }} →
          </RouterLink>
          <RouterLink :to="lp('/partnerships')" class="btn btn-outline-burgundy">
            {{ isKhmer ? 'ដៃគូសហការ និងវិនិយោគ' : 'Partner & Stakeholder Gateway' }}
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 3. FIVE BUSINESS UNITS (Alternating Editorial Split Showcase) -->
    <section class="section units-section">
      <div class="container">
        <header class="units-head" data-reveal>
          <span class="units-eyebrow">{{ isKhmer ? 'អង្គភាពអាជីវកម្មទាំង ៥' : 'Five Business Units' }}</span>
          <h2 class="units-heading">
            <template v-if="isKhmer">
              <span>ក្រុមអាជីវកម្មតែមួយ</span>
              <span class="units-heading-accent">ភ្ជាប់អង្គភាពឯកទេសទាំង ៥</span>
            </template>
            <template v-else>
              <span>One Group Website.</span>
              <span class="units-heading-accent">Five Distinct Business Units.</span>
            </template>
          </h2>
          <p class="units-lead">
            {{
              isKhmer
                ? 'សសរស្តម្ភឯកទេសទាំង ៥ ដែលភ្ជាប់បដិសណ្ឋារកិច្ច ធម្មជាតិ ការអប់រំ ប្រព័ន្ធផ្សព្វផ្សាយ និងសុខដុមរមនាគ្រួសារ។'
                : 'Five specialised pillars united by Cambodian hospitality, natural sanctuary, education, storytelling and family harmony.'
            }}
          </p>

          <RouterLink :to="lp('/business-units')" class="units-head-cta">
            <span>{{ isKhmer ? 'មើលអង្គភាពទាំង ៥' : 'Compare All Five Units' }}</span>
            <svg class="btn-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M4.167 10h11.666m0 0L10.833 5m5 5-5 5"
                stroke="currentColor"
                stroke-width="1.65"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </RouterLink>

          <span class="units-head-divider" aria-hidden="true"></span>
        </header>

        <div class="units-editorial">
          <article
            v-for="(unit, idx) in businessUnits"
            :key="unit.slug"
            class="unit-split"
            :class="{ 'is-reversed': idx % 2 === 1 }"
            data-reveal
          >
            <div class="unit-split-content">
              <div class="unit-split-kicker">
                <span class="unit-split-icon" aria-hidden="true">
                  <!-- 01: Lifestyle Resort -->
                  <svg v-if="unit.slug === 'lifestyle-resort'" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M3 20h18M5 20V10l7-5 7 5v10M9 20v-5h6v5M2 11.5 12 4l10 7.5"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <!-- 02: Wellness -->
                  <svg v-else-if="unit.slug === 'wellness'" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 20c4.5-2.5 7-6.5 7-12-3.5.5-5.8 2-7 4.2C10.8 10 8.5 8.5 5 8c0 5.5 2.5 9.5 7 12Zm0 0V12m0-7c1.6 1.8 2.4 3.8 2.4 5.5A2.4 2.4 0 0 1 12 13a2.4 2.4 0 0 1-2.4-2.5C9.6 8.8 10.4 6.8 12 5Z"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <!-- 03: Davitra Institute -->
                  <svg v-else-if="unit.slug === 'davitra-institute'" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M2.5 9.5 12 5l9.5 4.5L12 14 2.5 9.5Zm3.5 2.2v4.8c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4.8M21 10v6"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <!-- 04: Davitra Media -->
                  <svg v-else-if="unit.slug === 'media-entertainment'" viewBox="0 0 24 24" fill="none">
                    <rect
                      x="3"
                      y="5.5"
                      width="18"
                      height="13"
                      rx="2.5"
                      stroke="currentColor"
                      stroke-width="1.5"
                    />
                    <path
                      d="m10 9.5 5 2.5-5 2.5v-5Z"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <!-- 05: Harmony Development Center -->
                  <svg v-else viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 20s-7-4.4-7-10.2A4.3 4.3 0 0 1 12 6.6a4.3 4.3 0 0 1 7 3.2C19 15.6 12 20 12 20Z"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </span>
                <span class="unit-split-cat">{{ t(unit.shortName) }}</span>
              </div>

              <h3 class="unit-split-title">
                <a
                  v-if="unit.externalUrl"
                  :href="unit.externalUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {{ t(unit.name) }}
                </a>
                <RouterLink v-else :to="lp(`/business-units/${unit.slug}`)">
                  {{ t(unit.name) }}
                </RouterLink>
              </h3>

              <p class="unit-split-tagline">{{ t(unit.descriptor) }}</p>
              <p class="unit-split-desc">{{ t(unit.benefitSummary) }}</p>

              <div class="unit-split-actions">
                <a
                  v-if="unit.externalUrl"
                  :href="unit.externalUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="unit-split-btn"
                >
                  <span>{{ t(unit.ctaLabel) }}</span>
                  <svg class="unit-split-btn-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path
                      d="M6.25 13.75 13.75 6.25m0 0H7.5m6.25 0v6.25"
                      stroke="currentColor"
                      stroke-width="1.65"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </a>
                <RouterLink v-else :to="lp(`/business-units/${unit.slug}`)" class="unit-split-btn">
                  <span>{{ t(unit.ctaLabel) }}</span>
                  <svg class="unit-split-btn-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path
                      d="M4.5 10h11m0 0-4.5-4.5M15.5 10 11 14.5"
                      stroke="currentColor"
                      stroke-width="1.65"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </RouterLink>
              </div>
            </div>

            <a
              v-if="unit.externalUrl"
              :href="unit.externalUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="unit-split-media"
              :class="{ 'is-logo-media': unit.hero.isLogo }"
            >
              <img :src="unit.hero.image" :alt="t(unit.hero.alt)" loading="lazy" />
            </a>
            <RouterLink
              v-else
              :to="lp(`/business-units/${unit.slug}`)"
              class="unit-split-media"
              :class="{ 'is-logo-media': unit.hero.isLogo }"
            >
              <img :src="unit.hero.image" :alt="t(unit.hero.alt)" loading="lazy" />
            </RouterLink>
          </article>
        </div>
      </div>
    </section>

    <!-- 4. SIGNATURE EXPERIENCES (Single-Row Auto-Motion Showcase) -->
    <section class="section bg-ivory exp-section">
      <div class="container">
        <div class="sec-head" data-reveal>
          <div>
            <span class="eyebrow">{{ isKhmer ? 'បទពិសោធន៍សំខាន់ៗ' : 'Signature Experiences' }}</span>
            <h2 class="sec-title">
              {{
                isKhmer
                  ? 'ជ្រើសរើសបទពិសោធន៍ដែលសមស្របនឹងតម្រូវការរបស់អ្នក'
                  : 'Designed around every visitor journey'
              }}
            </h2>
          </div>
          <RouterLink :to="lp('/experiences')" class="btn btn-outline-burgundy">
            {{ isKhmer ? 'មើលបទពិសោធន៍ទាំងអស់' : 'Explore All Experiences' }} →
          </RouterLink>
        </div>
      </div>

      <div class="exp-marquee" data-reveal>
        <div class="exp-track">
          <div class="exp-group">
            <RouterLink
              v-for="exp in signatureExperiences"
              :key="`a-${exp.key}`"
              :to="lp(exp.to)"
              class="exp-card"
            >
              <img :src="exp.image" :alt="t(exp.title)" loading="lazy" />
              <div class="exp-card-top" aria-hidden="true">
                <span class="exp-arrow">
                  <svg viewBox="0 0 20 20" fill="none">
                    <path
                      d="M6.25 13.75 13.75 6.25m0 0H7.5m6.25 0v6.25"
                      stroke="currentColor"
                      stroke-width="1.7"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </span>
              </div>
              <div class="exp-overlay">
                <h3>{{ t(exp.title) }}</h3>
                <p>{{ t(exp.shortDesc) }}</p>
              </div>
            </RouterLink>
          </div>

          <div class="exp-group exp-group-clone" aria-hidden="true">
            <RouterLink
              v-for="exp in signatureExperiences"
              :key="`b-${exp.key}`"
              :to="lp(exp.to)"
              tabindex="-1"
              class="exp-card"
            >
              <img :src="exp.image" :alt="t(exp.title)" loading="lazy" />
              <div class="exp-card-top" aria-hidden="true">
                <span class="exp-arrow">
                  <svg viewBox="0 0 20 20" fill="none">
                    <path
                      d="M6.25 13.75 13.75 6.25m0 0H7.5m6.25 0v6.25"
                      stroke="currentColor"
                      stroke-width="1.7"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </span>
              </div>
              <div class="exp-overlay">
                <h3>{{ t(exp.title) }}</h3>
                <p>{{ t(exp.shortDesc) }}</p>
              </div>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. FLAGSHIP DESTINATION -->
    <section class="section bg-burgundy">
      <div class="container flagship-grid">
        <div class="flagship-media" data-reveal="media">
          <img :src="realDiningMedia.lotusPondAerial" alt="Koh Slaket Lifestyle Resort in Kien Svay" loading="lazy" />
        </div>
        <div class="flagship-body" data-reveal="right" style="--reveal-delay: 100ms">
          <span class="eyebrow light">{{ isKhmer ? 'គោលដៅធំរបស់ក្រុមអាជីវកម្ម' : 'Flagship Destination' }}</span>
          <h2 class="sec-title light">{{ isKhmer ? 'រមណីយដ្ឋាន កោះស្លាកែត' : 'Koh Slaket Lifestyle Resort' }}</h2>
          <p class="flagship-lead">{{ t(globalSettings.brand.destinationStatement) }}</p>
          <p class="flagship-desc">
            {{
              isKhmer
                ? 'ស្ថិតនៅស្រុកកៀនស្វាយ ខេត្តកណ្តាល លើផ្ទៃដីប្រមាណ ១០០,០០០ ម៉ែត្រការ៉េ (ចម្ងាយប្រមាណ ២០ នាទីពីភ្នំពេញ) រួមមានខ្ចូសលើទឹក សាលប្រារព្ធពិធី ភោជនីយដ្ឋានទាំង ៦ ការស្នាក់នៅ ទីធ្លាបៃតង និងសុខុមាលភាព។'
                : 'Located in Kien Svay, Kandal across approximately 100,000 square meters (approx. 20 minutes from Phnom Penh), featuring floating huts, Khmer architecture, ceremony halls, recreation lawns, lakeside accommodation and wellness spaces.'
            }}
          </p>

          <div class="flagship-stats">
            <div>
              <strong>~20 min</strong>
              <span>{{ isKhmer ? 'ពីរាជធានីភ្នំពេញ' : 'From Phnom Penh' }}</span>
            </div>
            <div>
              <strong>6</strong>
              <span>{{ isKhmer ? 'ភោជនីយដ្ឋាន និងកាហ្វេ' : 'Dining Outlets' }}</span>
            </div>
          </div>

          <div class="flagship-actions">
            <RouterLink :to="lp('/contact/visit')" class="btn btn-gold">
              {{ isKhmer ? 'រៀបចំដំណើរទស្សនកិច្ច' : 'Plan Your Visit' }}
            </RouterLink>
            <RouterLink :to="lp('/business-units/lifestyle-resort')" class="btn btn-outline-ivory">
              {{ isKhmer ? 'មើលព័ត៌មានរមណីយដ្ឋាន' : 'Explore Lifestyle Resort' }} →
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. DIVERSE CULINARY EXPERIENCES (Six Dining Brands) -->
    <section class="section bg-white">
      <div class="container">
        <div class="sec-head" data-reveal>
          <div>
            <span class="eyebrow">{{ isKhmer ? 'បទពិសោធន៍ម្ហូបអាហារដ៏សម្បូរបែប' : 'Diverse Culinary Experiences' }}</span>
            <h2 class="sec-title">
              {{ isKhmer ? 'ភោជនីយដ្ឋាន និងកាហ្វេទាំង ៦ នៅកោះស្លាកែត' : 'Six dining brands by the water' }}
            </h2>
          </div>
          <RouterLink :to="lp('/experiences/dining')" class="btn btn-outline-burgundy">
            {{ isKhmer ? 'មើលភោជនីយដ្ឋានទាំង ៦' : 'All Dining Outlets' }} →
          </RouterLink>
        </div>

        <div class="dining-grid">
          <RouterLink
            v-for="(outlet, dIdx) in diningOutlets"
            :key="outlet.slug"
            :to="lp(`/dining/${outlet.slug}`)"
            class="dining-card"
            data-reveal="media"
            :style="{ '--reveal-delay': `${(dIdx % 3) * 85}ms` }"
          >
            <div class="dining-img">
              <img
                :src="outlet.image"
                :alt="t(outlet.name)"
                :style="{ objectPosition: outlet.imagePosition || 'center center' }"
                loading="lazy"
              />
            </div>
            <div class="dining-body">
              <h3>{{ t(outlet.name) }}</h3>
              <p class="dining-cuisine">{{ t(outlet.cuisine) }}</p>
              <p class="dining-concept">{{ t(outlet.concept) }}</p>
              <div class="dining-foot">
                <span class="dining-hours">{{ t(outlet.hours) }}</span>
                <strong class="dining-cta">
                  {{ isKhmer ? 'មើលម៉ឺនុយ និងរូបភាព' : 'View Menu & Photos' }} →
                </strong>
              </div>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 7. WEDDINGS, MICE AND CELEBRATIONS -->
    <section class="section bg-ivory">
      <div class="container">
        <div class="sec-head" data-reveal>
          <div>
            <span class="eyebrow">{{ isKhmer ? 'ពិធីមង្គលការ និងកិច្ចប្រជុំស្ថាប័ន' : 'Weddings, MICE & Celebrations' }}</span>
            <h2 class="sec-title">
              {{
                isKhmer
                  ? 'ទីតាំងប្រារព្ធពិធី និងសាលសន្និសីទកណ្តាលធម្មជាតិ'
                  : 'Meaningful weddings, corporate retreats and cultural gatherings'
              }}
            </h2>
          </div>
          <div class="head-btn-pair">
            <RouterLink :to="lp('/contact/wedding')" class="btn btn-burgundy">
              {{ isKhmer ? 'ពិគ្រោះយោបល់ពិធីមង្គលការ' : 'Wedding Enquiry' }}
            </RouterLink>
            <RouterLink :to="lp('/contact/mice')" class="btn btn-outline-burgundy">
              {{ isKhmer ? 'សាកសួរអំពី MICE / កម្មវិធី' : 'MICE & Event Enquiry' }}
            </RouterLink>
          </div>
        </div>

        <div class="venues-grid">
          <RouterLink
            v-for="(v, vIdx) in venues"
            :key="v.slug"
            :to="lp(`/venues/${v.slug}`)"
            class="venue-card"
            data-reveal="media"
            :style="{ '--reveal-delay': `${vIdx * 95}ms` }"
          >
            <img :src="v.image" :alt="t(v.name)" loading="lazy" />
            <div class="venue-body">
              <span class="venue-cat">{{ t(v.category) }}</span>
              <h3>{{ t(v.name) }}</h3>
              <p>{{ t(v.description) }}</p>
              <div class="venue-caps">
                <span v-for="c in v.capacities" :key="c.layout.en">
                  {{ t(c.layout) }}: <strong>{{ c.count }}</strong>
                </span>
              </div>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 8. CULTURE AND IMPACT (Interactive Editorial Split-Stage Showcase) -->
    <section class="section bg-white impact-section">
      <div class="container">
        <header class="impact-head" data-reveal>
          <span class="units-eyebrow">{{ isKhmer ? 'វប្បធម៌ និងផលជះវិជ្ជមាន' : 'Culture & Impact' }}</span>
          <h2 class="impact-heading">
            {{
              isKhmer
                ? 'ឈរលើវប្បធម៌ខ្មែរ កសាងជំនាញ និងសុខដុមរមនាសហគមន៍'
                : 'Grounded in Khmer culture, local skills and family wellbeing'
            }}
          </h2>
          <RouterLink :to="lp('/impact')" class="units-head-cta">
            <span>{{ isKhmer ? 'មើលផលជះទាំង ៥ ផ្នែក' : 'Explore Our Impact' }}</span>
            <svg class="btn-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M4.167 10h11.666m0 0L10.833 5m5 5-5 5"
                stroke="currentColor"
                stroke-width="1.65"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </RouterLink>
        </header>

        <div class="impact-showcase" data-reveal data-reveal-repeat>
          <!-- LEFT: Active Pillar Visual Stage -->
          <div class="impact-stage">
            <transition name="impact-fade" mode="out-in">
              <RouterLink
                :key="activeImpact.slug"
                :to="lp(`/impact/${activeImpact.slug}`)"
                class="impact-stage-card"
              >
                <img :src="activeImpact.image" :alt="t(activeImpact.title)" loading="lazy" />
                <div class="impact-stage-scrim" aria-hidden="true"></div>

                <div class="impact-stage-body">
                  <h3>{{ t(activeImpact.title) }}</h3>
                  <p>{{ t(activeImpact.detail) }}</p>
                  <span class="impact-stage-link">
                    <span>{{ isKhmer ? 'អានព័ត៌មានលម្អិត' : 'Read Pillar Story' }}</span>
                    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path
                        d="M4.5 10h11m0 0-4.5-4.5M15.5 10 11 14.5"
                        stroke="currentColor"
                        stroke-width="1.75"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </RouterLink>
            </transition>
          </div>

          <!-- RIGHT: 5 Interactive Impact Pillars -->
          <div class="impact-list" role="tablist" aria-label="Impact pillars">
            <div
              v-for="(item, idx) in impactPillars"
              :key="item.slug"
              class="impact-row"
              :class="{ active: activeImpactIndex === idx }"
              @mouseenter="activeImpactIndex = idx"
              @focusin="activeImpactIndex = idx"
              @click="activeImpactIndex = idx"
            >
              <div class="impact-row-body">
                <div class="impact-row-top">
                  <span class="impact-row-ico" aria-hidden="true">
                    <!-- Culture -->
                    <svg v-if="item.slug === 'culture'" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M3.5 16.5h13M5 16.5v-7l5-4 5 4v7M8.25 16.5v-3.75h3.5v3.75"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                    <!-- People & Skills -->
                    <svg v-else-if="item.slug === 'people-skills'" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M2.75 8.25 10 4.5l7.25 3.75L10 12 2.75 8.25Zm2.75 1.8v3.75c0 1.1 2 2 4.5 2s4.5-.9 4.5-2v-3.75"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                    <!-- Family Wellbeing -->
                    <svg v-else-if="item.slug === 'family-wellbeing'" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M10 16.5s-5.75-3.6-5.75-8.35a3.5 3.5 0 0 1 5.75-2.65 3.5 3.5 0 0 1 5.75 2.65c0 4.75-5.75 8.35-5.75 8.35Z"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linejoin="round"
                      />
                    </svg>
                    <!-- Community -->
                    <svg v-else-if="item.slug === 'community'" viewBox="0 0 20 20" fill="none">
                      <circle cx="7.5" cy="7" r="2.5" stroke="currentColor" stroke-width="1.5" />
                      <path
                        d="M3.25 15.75c.45-2.45 2.1-3.85 4.25-3.85s3.8 1.4 4.25 3.85"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                      />
                      <circle cx="13.75" cy="8" r="1.85" stroke="currentColor" stroke-width="1.4" />
                      <path
                        d="M13.6 12.2c1.45.25 2.55 1.25 2.9 3.05"
                        stroke="currentColor"
                        stroke-width="1.4"
                        stroke-linecap="round"
                      />
                    </svg>
                    <!-- Environment -->
                    <svg v-else viewBox="0 0 20 20" fill="none">
                      <path
                        d="M10 16.75c3.7-2 5.75-5.2 5.75-9.75-2.9.4-4.75 1.6-5.75 3.45C9 8.6 7.15 7.4 4.25 7c0 4.55 2.05 7.75 5.75 9.75Zm0 0V10"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </span>
                  <h3>{{ t(item.title) }}</h3>
                </div>
                <p>{{ t(item.summary) }}</p>
              </div>

              <RouterLink
                :to="lp(`/impact/${item.slug}`)"
                class="impact-row-arrow"
                :aria-label="`${isKhmer ? 'ស្វែងយល់បន្ថែមអំពី' : 'Learn more about'} ${t(item.title)}`"
              >
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M4.5 10h11m0 0-4.5-4.5M15.5 10 11 14.5"
                    stroke="currentColor"
                    stroke-width="1.7"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 9. FOUNDERS AND LEADERSHIP (+ PARTNER GATEWAY ENTRY) -->
    <section class="section bg-ivory founders-section">
      <div class="container">
        <div class="founders-grid" data-reveal data-reveal-repeat>
          <!-- LEFT: Executive Founders Editorial Folio -->
          <article class="founders-quote-card">
            <span class="founders-quote-mark" aria-hidden="true">“</span>

            <span class="eyebrow">{{ isKhmer ? 'ស្ថាបនិក និងថ្នាក់ដឹកនាំ' : 'Founders & Leadership' }}</span>

            <blockquote>“{{ t(aboutContent.foundersMessage.quote) }}”</blockquote>

            <div class="founders-sig">
              <div class="founders-avatars" aria-hidden="true">
                <span>PC</span>
                <span>CD</span>
              </div>
              <div class="founders-meta">
                <strong>
                  {{ t(aboutContent.teamProfiles[0].name) }} &amp; {{ t(aboutContent.teamProfiles[1].name) }}
                </strong>
                <span>{{ isKhmer ? 'សហស្ថាបនិក · ក្រុមអាជីវកម្ម កោះស្លាកែត' : 'Co-Founders · Koh Slaket Group' }}</span>
              </div>
            </div>

            <div class="founders-foot">
              <RouterLink :to="lp('/about/leadership')" class="founders-cta">
                <span>{{ isKhmer ? 'មើលប្រវត្តិថ្នាក់ដឹកនាំ' : 'Meet Founders & Leadership' }}</span>
                <span class="founders-cta-circle" aria-hidden="true">
                  <svg viewBox="0 0 20 20" fill="none">
                    <path
                      d="M4.5 10h11m0 0-4.5-4.5M15.5 10 11 14.5"
                      stroke="currentColor"
                      stroke-width="1.75"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </span>
              </RouterLink>
            </div>
          </article>

          <!-- RIGHT: Executive Partner & Stakeholder Gateway -->
          <article class="partner-entry-card">
            <span class="eyebrow light">{{ isKhmer ? 'ដៃគូសហការ និងវិនិយោគ' : 'Partner & Stakeholder Gateway' }}</span>
            <h3>
              {{
                isKhmer
                  ? 'សហការជាមួយក្រុមអាជីវកម្ម កោះស្លាកែត'
                  : 'Built for partners, institutions and investors'
              }}
            </h3>
            <p>
              {{
                isKhmer
                  ? 'ស្វែងរកព័ត៌មានសហការតាមវិស័យ៖ អប់រំ បដិសណ្ឋារកិច្ច ផលិតកម្ម សុខុមាលភាព អភិវឌ្ឍន៍គ្រួសារ វិនិយោគ និងស្ថាប័នរដ្ឋាភិបាល/អង្គការ។'
                  : 'Open sector-specific profiles across our five-unit Cambodian ecosystem for institutional collaboration and strategic investment.'
              }}
            </p>

            <div class="partner-sectors" aria-label="Partnership sectors">
              <RouterLink
                v-for="sector in partnershipSectors"
                :key="sector.slug"
                :to="lp(`/partnerships/${sector.slug}`)"
                class="partner-chip"
              >
                <span>{{ t(sector.stakeholder) }}</span>
                <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M5 11 11 5m0 0H6m5 0v5"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </RouterLink>
            </div>

            <div class="partner-foot">
              <RouterLink :to="lp('/partnerships')" class="btn btn-gold partner-cta">
                <span>{{ isKhmer ? 'ចូលទៅកាន់ទំព័រដៃគូសហការ' : 'Open Partnerships Gateway' }}</span>
                <svg class="btn-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M4.167 10h11.666m0 0L10.833 5m5 5-5 5"
                    stroke="currentColor"
                    stroke-width="1.75"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </RouterLink>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 10. LATEST NEWS AND EVENTS (Max 4 Current Cards, Auto-Archived Expired Events) -->
    <section class="section bg-white">
      <div class="container">
        <div class="sec-head" data-reveal>
          <div>
            <span class="eyebrow">{{ isKhmer ? 'ព័ត៌មាន និងព្រឹត្តិការណ៍ថ្មីៗ' : 'Latest News & Events' }}</span>
            <h2 class="sec-title">
              {{ isKhmer ? 'ព័ត៌មាន និងព្រឹត្តិការណ៍បច្ចុប្បន្ន' : 'Current updates across the Group' }}
            </h2>
          </div>
          <RouterLink :to="lp('/news-media')" class="btn btn-outline-burgundy">
            {{ isKhmer ? 'មើលព័ត៌មាន និងព្រឹត្តិការណ៍ទាំងអស់' : 'News & Media Centre' }} →
          </RouterLink>
        </div>

        <div class="news-grid">
          <RouterLink
            v-for="(item, nIdx) in latestUpdates"
            :key="item.key"
            :to="lp(item.to)"
            class="news-card"
            data-reveal="media"
            :style="{ '--reveal-delay': `${nIdx * 85}ms` }"
          >
            <div class="news-img" :class="{ 'is-poster': item.isPoster }">
              <img :src="item.image" :alt="t(item.title)" loading="lazy" />
            </div>
            <div class="news-body">
              <div class="news-meta">
                <span>{{ t(item.badge) }}</span>
                <span>·</span>
                <time>{{ item.dateLabel || item.date }}</time>
              </div>
              <h3>{{ t(item.title) }}</h3>
              <p>{{ t(item.summary) }}</p>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 11. FINAL ACTION BLOCK -->
    <section class="section bg-ivory">
      <div class="container">
        <div class="final-cta-box" data-reveal>
          <div class="final-cta-head">
            <span class="eyebrow light">{{ t(globalSettings.brand.name) }}</span>
            <h2>{{ isKhmer ? 'ចាប់ផ្ដើមដំណើររបស់អ្នកជាមួយកោះស្លាកែត' : 'Choose your next step with Koh Slaket Group' }}</h2>
            <p>{{ t(globalSettings.contact.responseSla) }}</p>
          </div>
          <div class="final-cta-grid">
            <RouterLink :to="lp('/contact/visit')" class="final-action-card">
              <strong>{{ isKhmer ? 'រៀបចំដំណើរទស្សនកិច្ច' : 'Plan Your Visit' }} →</strong>
              <span>{{ isKhmer ? 'កក់អាហារដ្ឋាន ខ្ចូសលើទឹក ឬដំណើរកម្សាន្តគ្រួសារ' : 'Dining, floating huts, recreation & family stays' }}</span>
            </RouterLink>
            <RouterLink :to="lp('/contact/mice')" class="final-action-card">
              <strong>{{ isKhmer ? 'សាកសួរអំពីកម្មវិធី / មង្គលការ' : 'Event & Wedding Enquiry' }} →</strong>
              <span>{{ isKhmer ? 'សាលសុខុដុម សន្និសីទ និងពិធីមង្គលការ' : 'Sala Sokdom, MICE retreats & Khmer weddings' }}</span>
            </RouterLink>
            <RouterLink :to="lp('/contact/partnership')" class="final-action-card">
              <strong>{{ isKhmer ? 'ដៃគូសហការ និងវិនិយោគ' : 'Partnership Enquiry' }} →</strong>
              <span>{{ isKhmer ? 'កិច្ចសហការអប់រំ ផលិតកម្ម សុខុមាលភាព និងវិនិយោគ' : 'Corporate, education, media, wellness & investment' }}</span>
            </RouterLink>
            <RouterLink :to="lp('/contact/map')" class="final-action-card">
              <strong>{{ isKhmer ? 'ផែនទី និងការធ្វើដំណើរ' : 'Directions & Map' }} →</strong>
              <span>{{ t(globalSettings.contact.address) }}</span>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <HomeEventPopup />
  </div>
</template>

<style scoped>
.bg-ivory {
  background-color: #f7f2e8;
}

.bg-white {
  background-color: #ffffff;
}

.bg-burgundy {
  background-color: #481d29;
  color: #f7f2e8;
}

.sec-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
  margin-bottom: 36px;
  flex-wrap: wrap;
}

.sec-title {
  font-size: clamp(1.75rem, 3.2vw, 2.55rem);
  color: #481d29;
  margin-top: 10px;
}

.sec-title.light {
  color: #ffffff;
}

.eyebrow.light {
  color: #e2be76;
}

.eyebrow.light::before {
  background-color: #e2be76;
}

/* 1. HERO (Full-Screen Viewport behind floating capsule navbar) */
.h-hero {
  position: relative;
  margin-top: calc(var(--header-offset, 94px) * -1);
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  align-items: center;
  padding: calc(var(--header-offset, 94px) + 56px) 0 100px;
  background-color: #2f121a;
  color: #ffffff;
  overflow: hidden;
}

@media (max-width: 1240px) {
  .h-hero {
    padding: calc(var(--header-offset, 82px) + 46px) 0 92px;
  }
}

.h-hero-bg {
  position: absolute;
  inset: 0;
}

.h-hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 45%;
  animation: heroSlowZoom 18s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

@keyframes heroSlowZoom {
  from {
    transform: scale(1.06);
  }
  to {
    transform: scale(1);
  }
}

.h-hero-scrim {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      90deg,
      rgba(22, 10, 14, 0.56) 0%,
      rgba(28, 12, 18, 0.28) 54%,
      rgba(20, 12, 16, 0.08) 100%
    ),
    linear-gradient(180deg, rgba(16, 10, 14, 0.14) 0%, rgba(16, 10, 14, 0) 42%, rgba(20, 10, 14, 0.45) 100%);
}

.h-hero-content {
  position: relative;
  z-index: 2;
  max-width: 780px;
  text-shadow: 0 2px 18px rgba(0, 0, 0, 0.5);
}

.h-hero-scroll {
  position: absolute;
  left: 50%;
  bottom: 24px;
  transform: translateX(-50%);
  z-index: 3;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: rgba(247, 242, 232, 0.82);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  transition: color 0.25s ease;
}

.h-hero-scroll:hover {
  color: #e2be76;
}

html[lang='km'] .h-hero-scroll {
  letter-spacing: 0.02em;
  text-transform: none;
  font-size: 0.78rem;
}

.h-hero-scroll-line {
  width: 1px;
  height: 30px;
  background: linear-gradient(180deg, #e2be76 0%, rgba(226, 190, 118, 0) 100%);
  animation: heroScrollPulse 2.2s ease-in-out infinite;
}

@keyframes heroScrollPulse {
  0%,
  100% {
    transform: scaleY(0.75);
    opacity: 0.55;
  }
  50% {
    transform: scaleY(1);
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .h-hero-bg img,
  .h-hero-scroll-line {
    animation: none;
  }
}

.h-hero-kicker {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #e2be76;
  margin-bottom: 14px;
}

html[lang='km'] .h-hero-kicker {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.84rem;
  font-weight: 600;
}

.h-hero h1 {
  font-size: clamp(1.85rem, 5vw, 3.85rem);
  color: #ffffff;
  margin-bottom: 18px;
  text-wrap: balance;
}

html[lang='km'] .h-hero h1 {
  font-size: clamp(1.36rem, 3.6vw, 2.65rem);
  line-height: 1.6;
  font-weight: 400;
}

.h-hero-desc {
  font-size: clamp(0.95rem, 1.4vw, 1.06rem);
  color: rgba(247, 242, 232, 0.94);
  margin-bottom: 30px;
  max-width: 650px;
}

.h-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

/* 2. GROUP INTRODUCTION (Centered Heritage Story — Two-Column Editorial) */
.story-section {
  padding: 92px 0;
}

.story-container {
  max-width: 1060px;
}

.story-header {
  text-align: center;
  margin-bottom: 48px;
}

.story-title-row {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.story-ornament {
  width: 22px;
  height: 22px;
  color: #a67c35;
  flex-shrink: 0;
}

.story-heading {
  font-size: clamp(1.9rem, 3.2vw, 2.7rem);
  color: #481d29;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  line-height: 1.2;
}

html[lang='km'] .story-heading {
  text-transform: none;
  letter-spacing: 0;
  font-size: clamp(1.26rem, 2.3vw, 1.9rem);
  line-height: 1.62;
  font-weight: 400;
}

.story-promise {
  margin-top: 14px;
  font-size: 0.96rem;
  font-weight: 600;
  color: #7f5a1b;
  letter-spacing: 0.02em;
}

.story-columns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 56px;
  align-items: start;
}

.story-col {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.story-col p {
  font-size: 0.97rem;
  line-height: 1.88;
  color: #44232d;
  text-align: justify;
  text-align-last: left;
}

html[lang='km'] .story-col p {
  font-size: 0.98rem;
  line-height: 1.95;
  text-align: left;
}

.story-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 46px;
}

/* 3. FIVE BUSINESS UNITS (Alternating Editorial Split Showcase) */
.units-section {
  background-color: #ffffff;
  position: relative;
  overflow-x: clip;
}

.units-head {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 720px;
  margin: 0 auto 72px;
}

.units-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #7f5a1b;
  margin-bottom: 18px;
}

.units-eyebrow::before,
.units-eyebrow::after {
  content: '';
  width: 28px;
  height: 1px;
  background-color: #c9a45c;
}

html[lang='km'] .units-eyebrow {
  letter-spacing: 0.02em;
  text-transform: none;
  font-size: 0.88rem;
}

.units-heading {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: clamp(1.95rem, 3.4vw, 2.85rem);
  color: #481d29;
  line-height: 1.18;
  letter-spacing: -0.015em;
  margin-bottom: 18px;
}

.units-heading-accent {
  color: #a67c35;
}

html[lang='km'] .units-heading {
  font-size: clamp(1.24rem, 2.4vw, 1.9rem);
  line-height: 1.62;
  gap: 6px;
  font-weight: 400;
}

.units-lead {
  font-size: 0.96rem;
  color: #5c5056;
  line-height: 1.75;
  max-width: 560px;
  margin-bottom: 26px;
}

.units-head-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 44px;
  padding: 11px 24px;
  border-radius: 999px;
  border: 1.5px solid #a67c35;
  background-color: transparent;
  color: #481d29;
  font-size: 0.88rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  text-align: center;
  max-width: 100%;
  transition:
    background-color 0.25s ease,
    color 0.25s ease,
    border-color 0.25s ease,
    transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.25s ease;
}

.units-head-cta:hover {
  background: linear-gradient(135deg, #c69a4a 0%, #a67c35 100%);
  border-color: #a67c35;
  color: #272024;
  transform: translateY(-2px);
  box-shadow: 0 10px 24px rgba(166, 124, 53, 0.3);
}

.btn-icon {
  width: 17px;
  height: 17px;
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.units-head-cta:hover .btn-icon {
  transform: translateX(3px);
}

.units-head-divider {
  display: block;
  width: 56px;
  height: 2px;
  border-radius: 999px;
  background: linear-gradient(90deg, rgba(166, 124, 53, 0.2), #c9a45c, rgba(166, 124, 53, 0.2));
  margin-top: 40px;
}

.units-editorial {
  display: flex;
  flex-direction: column;
  gap: 80px;
}

.unit-split {
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
  gap: 64px;
  align-items: center;
}

.unit-split.is-reversed {
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
}

.unit-split.is-reversed .unit-split-media {
  order: -1;
}

.unit-split-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  max-width: 490px;
}

.unit-split-kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.86rem;
  font-weight: 600;
  color: #52464c;
  margin-bottom: 16px;
}

.unit-split-icon {
  width: 22px;
  height: 22px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #a67c35;
  flex-shrink: 0;
}

.unit-split-icon svg {
  width: 20px;
  height: 20px;
}

.unit-split-num {
  font-weight: 700;
  color: #7f5a1b;
  font-variant-numeric: tabular-nums;
}

.unit-split-sep {
  color: #c5b6a2;
}

.unit-split-cat {
  color: #3a3035;
}

.unit-split-title {
  font-size: clamp(1.65rem, 2.5vw, 2.2rem);
  color: #272024;
  line-height: 1.22;
  letter-spacing: -0.015em;
  margin-bottom: 14px;
}

.unit-split-title a {
  transition: color 0.22s ease;
}

.unit-split-title a:hover {
  color: #481d29;
}

.unit-split-tagline {
  font-size: 0.92rem;
  font-weight: 600;
  color: #7f5a1b;
  line-height: 1.55;
  margin-bottom: 10px;
}

.unit-split-desc {
  font-size: 0.95rem;
  color: #54484e;
  line-height: 1.75;
  margin-bottom: 28px;
}

.unit-split-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 18px;
}

.unit-split-btn {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 11px 26px;
  border-radius: 999px;
  border: 1.5px solid #a67c35;
  background-color: transparent;
  color: #481d29;
  font-size: 0.88rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  transition:
    background-color 0.25s ease,
    color 0.25s ease,
    border-color 0.25s ease,
    transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.25s ease;
}

.unit-split-btn:hover {
  background: linear-gradient(135deg, #c69a4a 0%, #a67c35 100%);
  border-color: #a67c35;
  color: #272024;
  transform: translateY(-2px);
  box-shadow: 0 10px 24px rgba(166, 124, 53, 0.3);
}

.unit-split-btn-icon {
  width: 16px;
  height: 16px;
  color: #a67c35;
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), color 0.25s ease;
}

.unit-split-btn:hover .unit-split-btn-icon {
  color: #272024;
  transform: translateX(3px);
}

.unit-split-secondary {
  font-size: 0.86rem;
  font-weight: 600;
  color: #7f5a1b;
  transition: color 0.2s ease;
}

.unit-split-secondary:hover {
  color: #481d29;
}

.unit-split-media {
  display: block;
  position: relative;
  aspect-ratio: 16 / 10;
  border-radius: 12px;
  overflow: hidden;
  background-color: #f3ede2;
  box-shadow: 0 16px 40px rgba(38, 11, 20, 0.08);
}

.unit-split-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
}

.unit-split-media:hover img {
  transform: scale(1.035);
}

.unit-split-media.is-logo-media {
  background-color: #ffffff;
  border: 1px solid #eadfce;
  box-shadow: 0 18px 44px rgba(72, 29, 41, 0.08);
  padding: clamp(24px, 4vw, 48px);
  display: flex;
  align-items: center;
  justify-content: center;
}

.unit-split-media.is-logo-media img {
  object-fit: contain;
  width: 100%;
  height: 100%;
}

html[lang='km'] .unit-split-title {
  font-size: clamp(1.14rem, 2vw, 1.58rem);
  line-height: 1.62;
  font-weight: 400;
}

html[lang='km'] .unit-split-tagline,
html[lang='km'] .unit-split-desc {
  line-height: 1.82;
}

/* Luxury Scroll-Reveal Choreography */
.reveal-ready .story-columns[data-reveal],
.reveal-ready .unit-split[data-reveal],
.reveal-ready .impact-showcase[data-reveal],
.reveal-ready .founders-grid[data-reveal] {
  opacity: 1;
  transform: none;
}

.reveal-ready .story-header[data-reveal],
.reveal-ready .story-actions[data-reveal],
.reveal-ready .units-head[data-reveal] {
  opacity: 0;
  transform: translate3d(0, 28px, 0);
  transition:
    opacity 0.78s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.78s cubic-bezier(0.22, 1, 0.36, 1);
}

.reveal-ready .story-header[data-reveal].is-visible,
.reveal-ready .story-actions[data-reveal].is-visible,
.reveal-ready .units-head[data-reveal].is-visible {
  opacity: 1;
  transform: none;
}

.reveal-ready .story-columns[data-reveal] .story-col {
  opacity: 0;
  transform: translate3d(0, 26px, 0);
  transition:
    opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
}

.reveal-ready .story-columns[data-reveal] .story-col:nth-child(2) {
  transition-delay: 0.14s;
}

.reveal-ready .story-columns[data-reveal].is-visible .story-col {
  opacity: 1;
  transform: none;
}

.reveal-ready .units-head[data-reveal] .units-head-divider {
  transform: scaleX(0);
  opacity: 0;
  transition:
    transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.28s,
    opacity 0.5s ease 0.28s;
}

.reveal-ready .units-head[data-reveal].is-visible .units-head-divider {
  transform: scaleX(1);
  opacity: 1;
}

/* Alternating Left/Right Editorial Scroll-Slide Reveal */
.reveal-ready .unit-split[data-reveal] .unit-split-content {
  transition:
    opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
}

.reveal-ready .unit-split[data-reveal]:not(.is-visible) .unit-split-content {
  opacity: 0;
  transform: translate3d(-96px, 0, 0);
}

.reveal-ready .unit-split.is-reversed[data-reveal]:not(.is-visible) .unit-split-content {
  transform: translate3d(96px, 0, 0);
}

.reveal-ready .unit-split.is-reversed[data-reveal] .unit-split-content {
  transition-delay: 0.08s;
}

.reveal-ready .unit-split[data-reveal] .unit-split-media {
  transition:
    opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.08s,
    transform 0.95s cubic-bezier(0.16, 1, 0.3, 1) 0.08s;
}

.reveal-ready .unit-split[data-reveal]:not(.is-visible) .unit-split-media {
  opacity: 0;
  transform: translate3d(96px, 0, 0) scale(0.95);
}

.reveal-ready .unit-split.is-reversed[data-reveal]:not(.is-visible) .unit-split-media {
  transform: translate3d(-96px, 0, 0) scale(0.95);
}

.reveal-ready .unit-split.is-reversed[data-reveal] .unit-split-media {
  transition-delay: 0s;
}

.reveal-ready .unit-split[data-reveal] .unit-split-media img {
  transition: transform 1.1s cubic-bezier(0.16, 1, 0.3, 1);
}

.reveal-ready .unit-split[data-reveal]:not(.is-visible) .unit-split-media img {
  transform: scale(1.08);
}

.reveal-ready .unit-split[data-reveal].is-visible .unit-split-content {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

.reveal-ready .unit-split[data-reveal].is-visible .unit-split-media {
  opacity: 1;
  transform: translate3d(0, 0, 0) scale(1);
}

.reveal-ready .unit-split[data-reveal].is-visible .unit-split-media img {
  transform: scale(1);
}

.reveal-ready .unit-split[data-reveal].is-visible .unit-split-media:hover img {
  transform: scale(1.035);
  transition-duration: 0.7s;
}

/* Staggered inner elements inside each unit text block */
.reveal-ready .unit-split[data-reveal] .unit-split-kicker,
.reveal-ready .unit-split[data-reveal] .unit-split-title,
.reveal-ready .unit-split[data-reveal] .unit-split-tagline,
.reveal-ready .unit-split[data-reveal] .unit-split-desc,
.reveal-ready .unit-split[data-reveal] .unit-split-actions {
  transition:
    opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
}

.reveal-ready .unit-split[data-reveal]:not(.is-visible) .unit-split-kicker,
.reveal-ready .unit-split[data-reveal]:not(.is-visible) .unit-split-title,
.reveal-ready .unit-split[data-reveal]:not(.is-visible) .unit-split-tagline,
.reveal-ready .unit-split[data-reveal]:not(.is-visible) .unit-split-desc,
.reveal-ready .unit-split[data-reveal]:not(.is-visible) .unit-split-actions {
  opacity: 0;
  transform: translate3d(-24px, 0, 0);
}

.reveal-ready .unit-split.is-reversed[data-reveal]:not(.is-visible) .unit-split-kicker,
.reveal-ready .unit-split.is-reversed[data-reveal]:not(.is-visible) .unit-split-title,
.reveal-ready .unit-split.is-reversed[data-reveal]:not(.is-visible) .unit-split-tagline,
.reveal-ready .unit-split.is-reversed[data-reveal]:not(.is-visible) .unit-split-desc,
.reveal-ready .unit-split.is-reversed[data-reveal]:not(.is-visible) .unit-split-actions {
  transform: translate3d(24px, 0, 0);
}

.reveal-ready .unit-split[data-reveal].is-visible .unit-split-kicker {
  opacity: 1;
  transform: translate3d(0, 0, 0);
  transition-delay: 0.08s;
}

.reveal-ready .unit-split[data-reveal].is-visible .unit-split-title {
  opacity: 1;
  transform: translate3d(0, 0, 0);
  transition-delay: 0.14s;
}

.reveal-ready .unit-split[data-reveal].is-visible .unit-split-tagline {
  opacity: 1;
  transform: translate3d(0, 0, 0);
  transition-delay: 0.2s;
}

.reveal-ready .unit-split[data-reveal].is-visible .unit-split-desc {
  opacity: 1;
  transform: translate3d(0, 0, 0);
  transition-delay: 0.26s;
}

.reveal-ready .unit-split[data-reveal].is-visible .unit-split-actions {
  opacity: 1;
  transform: translate3d(0, 0, 0);
  transition-delay: 0.32s;
}

@media (max-width: 900px) {
  .reveal-ready .unit-split[data-reveal]:not(.is-visible) .unit-split-content,
  .reveal-ready .unit-split.is-reversed[data-reveal]:not(.is-visible) .unit-split-content,
  .reveal-ready .unit-split[data-reveal]:not(.is-visible) .unit-split-media,
  .reveal-ready .unit-split.is-reversed[data-reveal]:not(.is-visible) .unit-split-media,
  .reveal-ready .unit-split[data-reveal]:not(.is-visible) .unit-split-kicker,
  .reveal-ready .unit-split[data-reveal]:not(.is-visible) .unit-split-title,
  .reveal-ready .unit-split[data-reveal]:not(.is-visible) .unit-split-tagline,
  .reveal-ready .unit-split[data-reveal]:not(.is-visible) .unit-split-desc,
  .reveal-ready .unit-split[data-reveal]:not(.is-visible) .unit-split-actions,
  .reveal-ready .unit-split.is-reversed[data-reveal]:not(.is-visible) .unit-split-kicker,
  .reveal-ready .unit-split.is-reversed[data-reveal]:not(.is-visible) .unit-split-title,
  .reveal-ready .unit-split.is-reversed[data-reveal]:not(.is-visible) .unit-split-tagline,
  .reveal-ready .unit-split.is-reversed[data-reveal]:not(.is-visible) .unit-split-desc,
  .reveal-ready .unit-split.is-reversed[data-reveal]:not(.is-visible) .unit-split-actions {
    transform: translate3d(0, 24px, 0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .reveal-ready [data-reveal],
  .reveal-ready [data-reveal] * {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
}

/* 4. SIGNATURE EXPERIENCES (Single-Row Auto-Motion Showcase) */
.exp-section {
  overflow-x: clip;
}

.exp-marquee {
  position: relative;
  width: 100%;
  overflow: hidden;
  padding: 10px 0 18px;
  -webkit-mask-image: linear-gradient(
    to right,
    transparent 0%,
    #000000 6%,
    #000000 94%,
    transparent 100%
  );
  mask-image: linear-gradient(
    to right,
    transparent 0%,
    #000000 6%,
    #000000 94%,
    transparent 100%
  );
}

.exp-track {
  display: flex;
  width: max-content;
  will-change: transform;
  animation: expMarqueeScroll 48s linear infinite;
}

.exp-marquee:hover .exp-track,
.exp-marquee:focus-within .exp-track {
  animation-play-state: paused;
}

@keyframes expMarqueeScroll {
  from {
    transform: translate3d(0, 0, 0);
  }
  to {
    transform: translate3d(-50%, 0, 0);
  }
}

.exp-group {
  display: flex;
  gap: 22px;
  padding-right: 22px;
  flex-shrink: 0;
}

.exp-card {
  position: relative;
  flex: 0 0 350px;
  width: 350px;
  aspect-ratio: 4 / 3.1;
  border-radius: 18px;
  overflow: hidden;
  background-color: #272024;
  border: 1px solid rgba(72, 29, 41, 0.12);
  box-shadow: 0 12px 30px rgba(38, 11, 20, 0.09);
  transition:
    transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.3s ease;
}

.exp-card:hover {
  transform: translateY(-6px);
  border-color: rgba(226, 190, 118, 0.72);
  box-shadow: 0 22px 44px rgba(38, 11, 20, 0.18);
}

.exp-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}

.exp-card:hover img {
  transform: scale(1.07);
}

.exp-card-top {
  position: absolute;
  top: 14px;
  left: 14px;
  right: 14px;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.exp-index {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 10px;
  border-radius: 999px;
  background-color: rgba(29, 12, 18, 0.62);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: #f0cf88;
  font-size: 0.72rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.exp-arrow {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(29, 12, 18, 0.45);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.26);
  color: #ffffff;
  transition:
    background-color 0.28s ease,
    border-color 0.28s ease,
    color 0.28s ease,
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.exp-arrow svg {
  width: 16px;
  height: 16px;
}

.exp-card:hover .exp-arrow {
  background-color: #e2be76;
  border-color: #e2be76;
  color: #3a141f;
  transform: translate(2px, -2px);
}

.exp-overlay {
  position: absolute;
  inset: 0;
  padding: 22px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  background: linear-gradient(
    180deg,
    rgba(25, 11, 16, 0.08) 18%,
    rgba(25, 11, 16, 0.48) 58%,
    rgba(25, 11, 16, 0.9) 100%
  );
  color: #ffffff;
}

.exp-overlay h3 {
  font-size: 1.32rem;
  color: #ffffff;
  margin-bottom: 6px;
  transition: color 0.22s ease;
}

.exp-card:hover .exp-overlay h3 {
  color: #f0cf88;
}

.exp-overlay p {
  font-size: 0.83rem;
  color: rgba(247, 242, 232, 0.92);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.reveal-ready .exp-section .sec-head[data-reveal],
.reveal-ready .exp-marquee[data-reveal] {
  opacity: 0;
  transform: translate3d(0, 26px, 0);
  transition:
    opacity 0.78s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.78s cubic-bezier(0.22, 1, 0.36, 1);
}

.reveal-ready .exp-section .sec-head[data-reveal].is-visible,
.reveal-ready .exp-marquee[data-reveal].is-visible {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

@media (prefers-reduced-motion: reduce) {
  .exp-marquee {
    overflow-x: auto;
    -webkit-mask-image: none;
    mask-image: none;
    padding-left: 24px;
    padding-right: 24px;
  }

  .exp-track {
    animation: none;
  }

  .exp-group-clone {
    display: none;
  }
}

/* 5. FLAGSHIP DESTINATION */
.flagship-grid {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 44px;
  align-items: center;
}

.flagship-media {
  border-radius: 16px;
  overflow: hidden;
  border: 2px solid rgba(226, 190, 118, 0.4);
  aspect-ratio: 16 / 10;
}

.flagship-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.flagship-lead {
  font-size: 1.06rem;
  font-weight: 600;
  color: #e2be76;
  margin: 12px 0;
}

.flagship-desc {
  color: rgba(247, 242, 232, 0.88);
  margin-bottom: 22px;
}

.flagship-stats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  padding: 18px 0;
  border-top: 1px solid rgba(226, 190, 118, 0.25);
  border-bottom: 1px solid rgba(226, 190, 118, 0.25);
  margin-bottom: 24px;
}

.flagship-stats strong {
  display: block;
  font-family: var(--font-display-en);
  font-size: clamp(1.15rem, 2.2vw, 1.5rem);
  color: #e2be76;
}

.flagship-stats span {
  font-size: 0.78rem;
  color: rgba(247, 242, 232, 0.82);
}

.flagship-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

/* 6. DINING */
.dining-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.dining-card {
  border: 1px solid #e4d9c5;
  border-radius: 14px;
  overflow: hidden;
  background-color: #faf7f1;
  display: flex;
  flex-direction: column;
  transition: transform 0.22s ease, border-color 0.22s ease;
}

.dining-card:hover {
  transform: translateY(-4px);
  border-color: #a67c35;
}

.dining-img {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.dining-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.dining-order {
  position: absolute;
  top: 10px;
  left: 10px;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background-color: rgba(72, 29, 41, 0.9);
  color: #e2be76;
  display: grid;
  place-items: center;
  font-size: 0.75rem;
  font-weight: 700;
}

.dining-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}

.dining-body h3 {
  font-size: 1.32rem;
  color: #481d29;
}

.dining-cuisine {
  font-size: 0.76rem;
  font-weight: 700;
  color: #7f5a1b;
}

.dining-concept {
  font-size: 0.88rem;
  color: #52464c;
}

.dining-foot {
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid #ebe2d2;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dining-hours {
  font-size: 0.78rem;
  color: #6b5e64;
}

.dining-cta {
  font-size: 0.83rem;
  font-weight: 700;
  color: #481d29;
  transition: color 0.2s ease, transform 0.2s ease;
}

.dining-card:hover .dining-cta {
  color: #7f5a1b;
  transform: translateX(3px);
}

/* 7. VENUES */
.head-btn-pair {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.venues-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.venue-card {
  background-color: #ffffff;
  border: 1px solid #e4d9c5;
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.22s ease, border-color 0.22s ease;
}

.venue-card:hover {
  transform: translateY(-4px);
  border-color: #a67c35;
}

.venue-card img {
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

.venue-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.venue-cat {
  font-size: 0.74rem;
  font-weight: 700;
  color: #7f5a1b;
}

.venue-body h3 {
  font-size: 1.3rem;
  color: #481d29;
}

.venue-body p {
  font-size: 0.88rem;
  color: #52464c;
}

.venue-caps {
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid #eee5d4;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 0.78rem;
  color: #481d29;
}

/* 8. CULTURE & IMPACT (Interactive Split-Stage Showcase) */
.impact-section {
  overflow-x: clip;
}

.impact-head {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 760px;
  margin: 0 auto 56px;
}

.impact-heading {
  font-size: clamp(1.85rem, 3.2vw, 2.65rem);
  color: #481d29;
  line-height: 1.22;
  letter-spacing: -0.015em;
  text-wrap: balance;
  margin-bottom: 24px;
}

html[lang='km'] .impact-heading {
  font-size: clamp(1.48rem, 2.6vw, 2.05rem);
  line-height: 1.5;
}

.impact-showcase {
  display: grid;
  grid-template-columns: minmax(0, 1.04fr) minmax(0, 0.96fr);
  gap: 40px;
  align-items: stretch;
}

.impact-stage {
  position: relative;
  min-height: 520px;
}

.impact-stage-card {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 100%;
  height: 100%;
  min-height: 520px;
  border-radius: 22px;
  overflow: hidden;
  background-color: #2c1119;
  box-shadow: 0 22px 50px rgba(38, 11, 20, 0.14);
}

.impact-stage-card img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
}

.impact-stage-card:hover img {
  transform: scale(1.05);
}

.impact-stage-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(28, 11, 17, 0.22) 0%,
    rgba(28, 11, 17, 0.18) 38%,
    rgba(36, 13, 21, 0.86) 76%,
    rgba(28, 10, 16, 0.96) 100%
  );
  pointer-events: none;
}

.impact-stage-top {
  position: relative;
  z-index: 2;
  padding: 22px 24px 0;
}

.impact-stage-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 13px;
  border-radius: 999px;
  background-color: rgba(29, 12, 18, 0.65);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: rgba(247, 242, 232, 0.85);
  font-size: 0.74rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.impact-stage-num {
  color: #f0cf88;
}

.impact-stage-sep {
  opacity: 0.45;
}

.impact-stage-body {
  position: relative;
  z-index: 2;
  padding: 32px;
  color: #ffffff;
}

.impact-stage-body h3 {
  font-size: clamp(1.6rem, 2.4vw, 2.05rem);
  color: #ffffff;
  margin-bottom: 10px;
}

.impact-stage-body p {
  font-size: 0.93rem;
  line-height: 1.72;
  color: rgba(247, 242, 232, 0.9);
  margin-bottom: 20px;
  max-width: 48ch;
}

.impact-stage-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.86rem;
  font-weight: 700;
  color: #e2be76;
}

.impact-stage-link svg {
  width: 17px;
  height: 17px;
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.impact-stage-card:hover .impact-stage-link svg {
  transform: translateX(4px);
}

.impact-fade-enter-active,
.impact-fade-leave-active {
  transition: opacity 0.28s ease, transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}

.impact-fade-enter-from {
  opacity: 0;
  transform: scale(0.985);
}

.impact-fade-leave-to {
  opacity: 0;
  transform: scale(1.015);
}

.impact-list {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border-top: 1px solid rgba(72, 29, 41, 0.11);
}

.impact-row {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 38px;
  gap: 16px;
  align-items: center;
  padding: 20px 18px 20px 22px;
  border-bottom: 1px solid rgba(72, 29, 41, 0.11);
  border-radius: 14px;
  cursor: pointer;
  transition:
    background-color 0.26s ease,
    border-color 0.26s ease,
    transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
}

.impact-row::before {
  content: '';
  position: absolute;
  left: 0;
  top: 16px;
  bottom: 16px;
  width: 3px;
  border-radius: 999px;
  background-color: #a67c35;
  transform: scaleY(0);
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.impact-row:hover,
.impact-row.active {
  background-color: #f3e6cc;
  border-bottom-color: transparent;
}

.impact-row.active::before {
  transform: scaleY(1);
}

.impact-row-num {
  font-family: var(--font-display-en);
  font-size: 1.05rem;
  font-weight: 700;
  color: #b8985d;
  font-variant-numeric: tabular-nums;
  transition: color 0.22s ease;
}

.impact-row.active .impact-row-num,
.impact-row:hover .impact-row-num {
  color: #7f5a1b;
}

.impact-row-body {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}

.impact-row-top {
  display: flex;
  align-items: center;
  gap: 9px;
}

.impact-row-ico {
  width: 18px;
  height: 18px;
  color: #a67c35;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.impact-row-ico svg {
  width: 17px;
  height: 17px;
}

.impact-row h3 {
  font-size: 1.2rem;
  color: #481d29;
  line-height: 1.3;
  transition: color 0.2s ease;
}

html[lang='km'] .impact-row h3 {
  font-size: 1.08rem;
  line-height: 1.48;
}

.impact-row p {
  font-size: 0.86rem;
  color: #5a4e54;
  line-height: 1.6;
}

.impact-row-arrow {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: #f4ece0;
  color: #481d29;
  flex-shrink: 0;
  transition:
    background-color 0.25s ease,
    color 0.25s ease,
    transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.impact-row-arrow svg {
  width: 16px;
  height: 16px;
}

.impact-row.active .impact-row-arrow,
.impact-row:hover .impact-row-arrow {
  background-color: #a67c35;
  color: #272024;
  transform: translateX(3px);
}

/* Scroll reveal for Culture & Impact */
.reveal-ready .impact-head[data-reveal] {
  opacity: 0;
  transform: translate3d(0, 26px, 0);
  transition:
    opacity 0.78s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.78s cubic-bezier(0.22, 1, 0.36, 1);
}

.reveal-ready .impact-head[data-reveal].is-visible {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

.reveal-ready .impact-showcase[data-reveal] .impact-stage {
  opacity: 0;
  transform: translate3d(-72px, 0, 0);
  transition:
    opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
}

.reveal-ready .impact-showcase[data-reveal] .impact-list {
  opacity: 0;
  transform: translate3d(72px, 0, 0);
  transition:
    opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.1s,
    transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.1s;
}

.reveal-ready .impact-showcase[data-reveal].is-visible .impact-stage,
.reveal-ready .impact-showcase[data-reveal].is-visible .impact-list {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

/* 9. FOUNDERS & PARTNER GATEWAY (Unified Luxury Editorial Folio) */
.founders-section {
  overflow-x: clip;
}

.founders-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  gap: 28px;
  align-items: stretch;
}

.founders-quote-card {
  position: relative;
  background-color: #fbf7ee;
  border: 1px solid rgba(166, 124, 53, 0.3);
  border-top: 3px solid #a67c35;
  border-radius: 24px;
  padding: 46px 44px 40px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  box-shadow:
    0 2px 6px rgba(38, 11, 20, 0.03),
    0 18px 44px rgba(166, 124, 53, 0.08);
  overflow: hidden;
}

.founders-quote-mark {
  position: absolute;
  top: 10px;
  right: 34px;
  font-family: var(--font-display-en);
  font-size: 9rem;
  line-height: 1;
  color: rgba(166, 124, 53, 0.2);
  pointer-events: none;
  user-select: none;
}

.founders-quote-card blockquote {
  position: relative;
  z-index: 1;
  margin-top: 22px;
  font-family: var(--font-display-en);
  font-size: clamp(1.32rem, 2.15vw, 1.72rem);
  font-weight: 600;
  color: #3d1722;
  line-height: 1.52;
  letter-spacing: -0.01em;
}

html[lang='km'] .founders-quote-card blockquote {
  font-family: var(--font-body-km);
  font-size: 1.08rem;
  font-weight: 600;
  line-height: 1.85;
}

.founders-sig {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 28px;
  padding-top: 22px;
  border-top: 1px solid rgba(72, 29, 41, 0.09);
  width: 100%;
}

.founders-avatars {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}

.founders-avatars span {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-family: var(--font-display-en);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  background: linear-gradient(135deg, #481d29 0%, #632839 100%);
  color: #e2be76;
  border: 2px solid #ffffff;
  box-shadow: 0 4px 12px rgba(72, 29, 41, 0.16);
}

.founders-avatars span:last-child {
  margin-left: -10px;
  background: linear-gradient(135deg, #a67c35 0%, #7f5a1b 100%);
  color: #ffffff;
}

.founders-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.founders-meta strong {
  font-size: 0.94rem;
  color: #481d29;
  font-weight: 700;
}

.founders-meta span {
  font-size: 0.8rem;
  color: #6b5e64;
}

.founders-foot {
  margin-top: auto;
  padding-top: 28px;
}

.founders-cta {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 0.9rem;
  font-weight: 700;
  color: #481d29;
  transition: color 0.22s ease;
}

.founders-cta-circle {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: #f4ece0;
  color: #481d29;
  transition:
    background-color 0.25s ease,
    color 0.25s ease,
    transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.founders-cta-circle svg {
  width: 16px;
  height: 16px;
}

.founders-cta:hover {
  color: #7f5a1b;
}

.founders-cta:hover .founders-cta-circle {
  background-color: #a67c35;
  color: #272024;
  transform: translateX(4px);
}

.partner-entry-card {
  position: relative;
  background:
    radial-gradient(circle at 92% 10%, rgba(198, 154, 74, 0.24) 0%, transparent 50%),
    linear-gradient(155deg, #481d29 0%, #34131c 100%);
  color: #e8ca89;
  border-radius: 24px;
  border: 1px solid rgba(212, 172, 94, 0.42);
  border-top: 3px solid #a67c35;
  padding: 46px 42px 40px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  box-shadow: 0 22px 50px rgba(38, 11, 20, 0.2);
}

.partner-entry-card h3 {
  margin-top: 16px;
  margin-bottom: 12px;
  font-size: clamp(1.55rem, 2.3vw, 2rem);
  color: #e8ca89;
  line-height: 1.24;
}

html[lang='km'] .partner-entry-card h3 {
  font-size: clamp(1.3rem, 2vw, 1.68rem);
  line-height: 1.5;
}

.partner-entry-card p {
  font-size: 0.91rem;
  color: rgba(232, 202, 137, 0.88);
  line-height: 1.7;
  margin-bottom: 22px;
}

.partner-sectors {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 28px;
}

.partner-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 12px;
  border-radius: 999px;
  background-color: rgba(166, 124, 53, 0.14);
  border: 1px solid rgba(212, 172, 94, 0.4);
  color: #f3d99d;
  font-size: 0.76rem;
  font-weight: 600;
  transition:
    background-color 0.22s ease,
    border-color 0.22s ease,
    color 0.22s ease,
    transform 0.22s ease;
}

.partner-chip svg {
  width: 13px;
  height: 13px;
  color: #e2be76;
  transition: transform 0.22s ease;
}

.partner-chip:hover {
  background-color: rgba(198, 154, 74, 0.28);
  border-color: #e8ca89;
  color: #fae8be;
  transform: translateY(-1px);
}

.partner-chip:hover svg {
  transform: translate(1.5px, -1.5px);
}

.partner-foot {
  margin-top: auto;
}

.partner-cta:hover .btn-icon {
  transform: translateX(3px);
}

/* Scroll reveal for Founders & Partner Gateway */
.reveal-ready .founders-grid[data-reveal] .founders-quote-card {
  opacity: 0;
  transform: translate3d(-72px, 0, 0);
  transition:
    opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
}

.reveal-ready .founders-grid[data-reveal] .partner-entry-card {
  opacity: 0;
  transform: translate3d(72px, 0, 0);
  transition:
    opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.1s,
    transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.1s;
}

.reveal-ready .founders-grid[data-reveal].is-visible .founders-quote-card,
.reveal-ready .founders-grid[data-reveal].is-visible .partner-entry-card {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

/* 10. LATEST NEWS & EVENTS */
.news-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.news-card {
  background-color: #fbf7ee;
  border: 1px solid rgba(166, 124, 53, 0.28);
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.news-card:hover {
  transform: translateY(-4px);
  border-color: #a67c35;
}

.news-img {
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.news-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.news-img.is-poster {
  background: radial-gradient(circle at 50% 35%, #132d54 0%, #081529 100%);
}

.news-img.is-poster img {
  object-fit: contain;
}

.news-body {
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.news-meta {
  display: flex;
  gap: 6px;
  font-size: 0.73rem;
  font-weight: 700;
  color: #7f5a1b;
}

.news-body h3 {
  font-size: 1.08rem;
  color: #481d29;
  line-height: 1.38;
}

.news-body p {
  font-size: 0.84rem;
  color: #52464c;
}

/* 11. FINAL ACTION BLOCK */
.final-cta-box {
  background:
    radial-gradient(circle at 88% 15%, rgba(198, 154, 74, 0.22) 0%, transparent 50%),
    linear-gradient(135deg, #481d29 0%, #34131c 100%);
  color: #e8ca89;
  border-radius: 20px;
  padding: 44px;
  border: 1px solid rgba(212, 172, 94, 0.45);
  border-top: 3px solid #a67c35;
}

.final-cta-head {
  margin-bottom: 28px;
}

.final-cta-head h2 {
  font-size: clamp(1.7rem, 3vw, 2.4rem);
  color: #e8ca89;
  margin: 10px 0 8px;
}

.final-cta-head p {
  color: rgba(232, 202, 137, 0.86);
}

.final-cta-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.final-action-card {
  background-color: rgba(166, 124, 53, 0.12);
  border: 1px solid rgba(212, 172, 94, 0.4);
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  transition: background-color 0.2s ease, transform 0.2s ease, border-color 0.2s ease;
}

.final-action-card:hover {
  background-color: rgba(198, 154, 74, 0.24);
  border-color: #e8ca89;
  transform: translateY(-3px);
}

.final-action-card strong {
  color: #f3d99d;
  font-size: 0.96rem;
}

.final-action-card span {
  font-size: 0.82rem;
  color: rgba(232, 202, 137, 0.86);
}

@media (max-width: 1180px) {
  .news-grid,
  .final-cta-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 1024px) {
  .units-head {
    margin-bottom: 52px;
  }

  .units-editorial {
    gap: 56px;
  }

  .unit-split,
  .unit-split.is-reversed {
    gap: 36px;
  }

  .dining-grid,
  .venues-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .founders-quote-card,
  .partner-entry-card {
    padding: 36px 32px;
  }

  .final-cta-box {
    padding: 36px 30px;
  }
}

@media (max-width: 900px) {
  .story-columns,
  .flagship-grid,
  .founders-grid,
  .impact-showcase {
    grid-template-columns: 1fr;
  }

  .flagship-grid {
    gap: 28px;
  }

  .impact-stage,
  .impact-stage-card {
    min-height: 360px;
  }

  .reveal-ready .impact-showcase[data-reveal]:not(.is-visible) .impact-stage,
  .reveal-ready .impact-showcase[data-reveal]:not(.is-visible) .impact-list,
  .reveal-ready .founders-grid[data-reveal]:not(.is-visible) .founders-quote-card,
  .reveal-ready .founders-grid[data-reveal]:not(.is-visible) .partner-entry-card {
    transform: translate3d(0, 24px, 0);
  }

  .story-section {
    padding: 64px 0;
  }

  .story-columns {
    gap: 24px;
  }

  .story-header {
    margin-bottom: 32px;
  }

  .impact-head {
    margin-bottom: 36px;
  }

  .units-editorial {
    gap: 44px;
  }

  .unit-split,
  .unit-split.is-reversed {
    grid-template-columns: 1fr;
    gap: 22px;
  }

  .unit-split + .unit-split {
    padding-top: 44px;
    border-top: 1px solid rgba(166, 124, 53, 0.26);
  }

  .unit-split .unit-split-media,
  .unit-split.is-reversed .unit-split-media {
    order: -1;
  }

  .unit-split-content {
    max-width: 100%;
  }
}

@media (max-width: 768px) {
  .h-hero-scrim {
    background: linear-gradient(
      180deg,
      rgba(28, 10, 16, 0.44) 0%,
      rgba(28, 10, 16, 0.66) 46%,
      rgba(20, 7, 12, 0.92) 100%
    );
  }

  .h-hero-content {
    text-shadow: 0 2px 18px rgba(10, 3, 6, 0.86), 0 1px 3px rgba(0, 0, 0, 0.72);
  }

  .h-hero-actions .btn {
    text-shadow: none;
  }

  .h-hero-actions .btn-gold {
    color: #ffffff;
    text-shadow: none;
  }

  .h-hero-actions .btn-gold:hover {
    color: #ffffff;
  }

  .h-hero-actions .btn-outline-ivory {
    background-color: rgba(34, 12, 19, 0.56);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
    border-color: rgba(232, 202, 137, 0.84);
    color: #ffffff;
    text-shadow: none;
  }

  .impact-stage-scrim {
    background: linear-gradient(
      180deg,
      rgba(26, 10, 16, 0.14) 0%,
      rgba(26, 10, 16, 0.52) 48%,
      rgba(20, 7, 12, 0.92) 100%
    );
  }
}

@media (max-width: 640px) {
  .h-hero {
    min-height: min(88svh, 660px);
    align-items: flex-end;
    padding: calc(var(--header-offset, 58px) + 52px) 0 42px;
  }

  .h-hero-scroll {
    display: none;
  }

  .h-hero-kicker {
    font-size: 0.72rem;
    letter-spacing: 0.09em;
    color: #f3d697;
    margin-bottom: 10px;
  }

  html[lang='km'] .h-hero-kicker {
    font-size: 0.8rem;
    letter-spacing: 0;
  }

  .h-hero h1 {
    font-size: clamp(1.62rem, 6.8vw, 2.25rem);
    line-height: 1.22;
    margin-bottom: 12px;
  }

  html[lang='km'] .h-hero h1 {
    font-size: clamp(1.26rem, 5.2vw, 1.66rem);
    line-height: 1.62;
    text-wrap: normal;
  }

  .h-hero-desc {
    font-size: 0.92rem;
    line-height: 1.68;
    color: rgba(255, 250, 242, 0.96);
    margin-bottom: 22px;
  }

  html[lang='km'] .h-hero-desc {
    font-size: 0.88rem;
    line-height: 1.84;
  }

  .sec-head {
    margin-bottom: 26px;
    gap: 14px;
  }

  .story-section {
    padding: 50px 0;
  }

  .story-title-row {
    gap: 10px;
  }

  .story-ornament {
    width: 17px;
    height: 17px;
  }

  .story-actions {
    margin-top: 32px;
  }

  .units-head {
    margin-bottom: 38px;
  }

  .units-head-divider {
    margin-top: 28px;
  }

  .units-editorial {
    gap: 40px;
  }

  .unit-split + .unit-split {
    padding-top: 40px;
  }

  .unit-split-desc {
    margin-bottom: 20px;
  }

  .unit-split-btn {
    min-height: 44px;
  }

  .exp-marquee {
    -webkit-mask-image: linear-gradient(
      to right,
      transparent 0%,
      #000000 3%,
      #000000 97%,
      transparent 100%
    );
    mask-image: linear-gradient(
      to right,
      transparent 0%,
      #000000 3%,
      #000000 97%,
      transparent 100%
    );
  }

  .exp-card {
    flex: 0 0 280px;
    width: 280px;
  }

  .exp-group {
    gap: 14px;
    padding-right: 14px;
  }

  .exp-track {
    animation-duration: 38s;
  }

  .dining-grid,
  .venues-grid,
  .news-grid,
  .final-cta-grid {
    grid-template-columns: 1fr;
  }

  .impact-stage,
  .impact-stage-card {
    min-height: 320px;
    border-radius: 18px;
  }

  .impact-row {
    grid-template-columns: 1fr 34px;
    gap: 12px;
    padding: 16px 12px 16px 14px;
  }

  .impact-stage-top {
    padding: 16px 18px 0;
  }

  .impact-stage-body {
    padding: 20px;
  }

  .founders-quote-mark {
    font-size: 6rem;
    right: 18px;
  }

  .final-cta-box,
  .founders-quote-card,
  .partner-entry-card {
    padding: 24px 18px;
    border-radius: 18px;
  }
}

@media (max-width: 480px) {
  .h-hero-actions,
  .story-actions,
  .flagship-actions,
  .head-btn-pair {
    flex-direction: column;
    align-items: stretch;
    width: 100%;
  }

  .h-hero-actions .btn,
  .story-actions .btn,
  .flagship-actions .btn,
  .head-btn-pair .btn,
  .partner-foot,
  .partner-cta {
    width: 100%;
  }

  .flagship-stats {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .flagship-stats > div {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
  }

  .exp-card {
    flex: 0 0 256px;
    width: 256px;
  }

  .exp-overlay {
    padding: 16px;
  }

  .founders-sig {
    align-items: flex-start;
  }
}

@media (max-height: 620px) {
  .h-hero-scroll {
    display: none;
  }
}
</style>
