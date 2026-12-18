<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import { aboutContent } from '@/data/cms/programmesAndPartnerships'
import { useSiteLocale } from '@/composables/useSiteLocale'

const route = useRoute()
const { isKhmer, t, lp } = useSiteLocale()
const aboutRoot = ref(null)
const revealReady = ref(false)
let revealObserver = null

const subNav = [
  { id: 'our-story', label: { en: 'Our Story', km: 'ប្រវត្តិរបស់យើង' } },
  { id: 'leadership', label: { en: 'Founders & Leadership', km: 'ស្ថាបនិក និងថ្នាក់ដឹកនាំ' } },
  { id: 'vision-values', label: { en: 'Vision, Mission & Values', km: 'ចក្ខុវិស័យ បេសកកម្ម និងគុណតម្លៃ' } },
  { id: 'milestones', label: { en: 'Milestones', km: 'សមិទ្ធផលសំខាន់ៗ' } },
  { id: 'recognition', label: { en: 'Recognition', km: 'ការទទួលស្គាល់' } },
]

function scrollToActiveSection(sectionId, smooth = true) {
  if (typeof document === 'undefined' || !sectionId || sectionId === 'our-story') return
  const target = document.getElementById(sectionId)
  if (!target) return
  target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
}

watch(
  () => route.params.section,
  (sec) => {
    if (sec && sec !== 'our-story') {
      nextTick(() => scrollToActiveSection(sec, true))
    }
  },
)

onMounted(() => {
  const rootEl = aboutRoot.value
  if (rootEl) {
    const targets = Array.from(rootEl.querySelectorAll('[data-reveal]'))
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-visible'))
    } else if (targets.length) {
      revealReady.value = true
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const el = entry.target
            if (entry.isIntersecting) {
              el.classList.add('is-visible')
              if (!el.hasAttribute('data-reveal-repeat')) {
                revealObserver?.unobserve(el)
              }
            } else if (
              el.hasAttribute('data-reveal-repeat') &&
              (entry.boundingClientRect.top > window.innerHeight || entry.boundingClientRect.bottom < 0)
            ) {
              el.classList.remove('is-visible')
            }
          })
        },
        { threshold: 0.14, rootMargin: '0px 0px -48px 0px' },
      )
      targets.forEach((el) => revealObserver.observe(el))
    }
  }
})

onBeforeUnmount(() => {
  revealObserver?.disconnect()
  revealObserver = null
})

watchEffect(() => {
  if (typeof document !== 'undefined') {
    document.title = `${isKhmer.value ? 'អំពីយើង' : 'About'} — ${t(globalSettings.brand.name)}`
  }
})
</script>

<template>
  <div ref="aboutRoot" class="v2-page" :class="{ 'reveal-ready': revealReady }">
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">{{ t(globalSettings.brand.name) }}</span>
        <h1>{{ isKhmer ? 'អំពីក្រុមអាជីវកម្ម កោះស្លាកែត' : 'About Koh Slaket Group' }}</h1>
        <p class="lead">{{ t(globalSettings.brand.descriptor) }}</p>
      </div>
    </section>

    <section class="subnav-bar">
      <div class="container subnav-links">
        <RouterLink
          v-for="item in subNav"
          :key="item.id"
          :to="lp(`/about/${item.id}`)"
          class="sub-pill"
          :class="{ active: (route.params.section || 'our-story') === item.id }"
        >
          {{ t(item.label) }}
        </RouterLink>
      </div>
    </section>

    <!-- OUR STORY (Full-Bleed Banner + Overlapping White Editorial Sheet) -->
    <section id="our-story" class="story-section bg-ivory">
      <div class="story-fullbleed" data-reveal>
        <img
          src="/images/hero-koh-slaket.jpg"
          alt="Koh Slaket Group flagship lakeside destination in Kien Svay"
        />
        <div class="story-fullbleed-scrim" aria-hidden="true"></div>
      </div>

      <div class="container story-sheet-wrap">
        <article class="story-sheet" data-reveal data-reveal-repeat>
          <header class="story-head">
            <span class="story-eyebrow">{{ t(aboutContent.story.eyebrow) }}</span>
            <h2 class="story-heading">{{ t(aboutContent.story.title) }}</h2>
            <span class="story-divider" aria-hidden="true"></span>
          </header>

          <div class="story-columns">
            <div class="story-col">
              <p>{{ t(aboutContent.story.paragraphs[0]) }}</p>
              <p class="story-closing">{{ t(aboutContent.story.paragraphs[2]) }}</p>
            </div>
            <div class="story-col">
              <p>{{ t(aboutContent.story.paragraphs[1]) }}</p>
              <p>{{ t(aboutContent.mission) }}</p>
            </div>
          </div>

          <div class="story-metrics">
            <div class="story-metric">
              <strong>2020</strong>
              <span>{{ isKhmer ? 'ឆ្នាំចាប់ផ្ដើម' : 'Founded in Kien Svay' }}</span>
            </div>
            <div class="story-metric">
              <strong>100,000 m²</strong>
              <span>{{ isKhmer ? 'ទីជម្រកធម្មជាតិមាត់ទឹក' : 'Lakeside Sanctuary' }}</span>
            </div>
            <div class="story-metric">
              <strong>5</strong>
              <span>{{ isKhmer ? 'អង្គភាពអាជីវកម្ម' : 'Distinct Business Units' }}</span>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- FOUNDERS & LEADERSHIP -->
    <section id="leadership" class="section bg-white">
      <div class="container">
        <span class="eyebrow">{{ isKhmer ? 'ស្ថាបនិក និងថ្នាក់ដឹកនាំ' : 'Founders & Leadership' }}</span>
        <h2 class="ab-title">{{ isKhmer ? 'ភាពជាអ្នកដឹកនាំ និងចក្ខុវិស័យស្ថាបនិក' : 'Leadership rooted in Cambodian purpose' }}</h2>
        <blockquote class="ab-quote">“{{ t(aboutContent.foundersMessage.quote) }}”</blockquote>

        <div class="team-grid">
          <article v-for="member in aboutContent.teamProfiles" :key="member.id" class="team-card">
            <div class="team-avatar">
              <span>{{ member.name.en.split(' ').map((n) => n[0]).join('') }}</span>
            </div>
            <div>
              <h3>{{ t(member.name) }}</h3>
              <p class="team-role">{{ t(member.role) }}</p>
              <p class="team-unit">{{ t(member.unit) }}</p>
              <p class="team-bio">{{ t(member.bio) }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- VISION, MISSION & VALUES -->
    <section id="vision-values" class="section bg-ivory">
      <div class="container">
        <span class="eyebrow">{{ isKhmer ? 'ចក្ខុវិស័យ បេសកកម្ម និងគុណតម្លៃ' : 'Vision, Mission & Values' }}</span>
        <h2 class="ab-title">{{ t(globalSettings.brand.promise) }}</h2>

        <div class="vm-grid">
          <article class="vm-box">
            <h3>{{ isKhmer ? 'ចក្ខុវិស័យ (Vision)' : 'Vision' }}</h3>
            <p>{{ t(aboutContent.vision) }}</p>
          </article>
          <article class="vm-box">
            <h3>{{ isKhmer ? 'បេសកកម្ម (Mission)' : 'Mission' }}</h3>
            <p>{{ t(aboutContent.mission) }}</p>
          </article>
        </div>

        <div class="vals-grid">
          <article v-for="(v, idx) in aboutContent.values" :key="v.title.en" class="val-box">
            <span class="val-idx">0{{ idx + 1 }}</span>
            <h4>{{ t(v.title) }}</h4>
            <p>{{ t(v.desc) }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- MILESTONES & RECOGNITION -->
    <section id="milestones" class="section bg-white">
      <div class="container">
        <span class="eyebrow">{{ isKhmer ? 'ដំណើរសមិទ្ធផល' : 'Milestones' }}</span>
        <h2 class="ab-title">{{ isKhmer ? 'ប្រវត្តិសមិទ្ធផលសំខាន់ៗ' : 'Key Group Milestones' }}</h2>
        <div class="timeline">
          <article v-for="m in aboutContent.milestones" :key="m.year" class="tl-item">
            <span class="tl-year">{{ m.year }}</span>
            <div>
              <h3>{{ t(m.title) }}</h3>
              <p>{{ t(m.detail) }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="recognition" class="section bg-ivory">
      <div class="container">
        <span class="eyebrow">{{ isKhmer ? 'ការទទួលស្គាល់' : 'Recognition' }}</span>
        <h2 class="ab-title">{{ isKhmer ? 'កិច្ចសហប្រតិបត្តិការ និងការទទួលស្គាល់សាធារណៈ' : 'Public Cooperation & Recognition' }}</h2>
        <div class="rec-grid">
          <article v-for="r in aboutContent.recognition" :key="r.title.en" class="rec-card">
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

.subnav-bar {
  background-color: #ffffff;
  border-bottom: 1px solid #e4d9c5;
  padding: 14px 0;
}

.subnav-links {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
}

.sub-pill {
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid #dfd3be;
  font-size: 0.82rem;
  font-weight: 600;
  color: #481d29;
}

.sub-pill.active,
.sub-pill:hover {
  background-color: #481d29;
  border-color: #481d29;
  color: #ffffff;
}

.ab-title {
  font-size: clamp(1.7rem, 3vw, 2.4rem);
  color: #481d29;
  margin: 10px 0 24px;
}

.section[id] {
  scroll-margin-top: 104px;
}

/* OUR STORY (Unobstructed Full-Bleed Banner + Open Editorial Text Below) */
.story-section {
  padding: 0 0 88px;
  overflow-x: clip;
}

.story-fullbleed {
  position: relative;
  width: 100%;
  height: clamp(300px, 48vh, 520px);
  overflow: hidden;
  background-color: #2f121a;
}

.story-fullbleed img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 48%;
  transition: transform 1.2s cubic-bezier(0.22, 1, 0.36, 1);
}

.story-fullbleed-scrim {
  display: none;
}

.story-sheet-wrap {
  position: relative;
}

.story-sheet {
  max-width: 980px;
  margin: 0 auto;
  padding: 64px 0 0;
  background-color: transparent;
  border: none;
  border-radius: 0;
  box-shadow: none;
}

.story-head {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 740px;
  margin: 0 auto 38px;
}

.story-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #7f5a1b;
  margin-bottom: 14px;
}

.story-eyebrow::before,
.story-eyebrow::after {
  content: '';
  width: 28px;
  height: 1px;
  background-color: #c9a45c;
}

html[lang='km'] .story-eyebrow {
  letter-spacing: 0.02em;
  text-transform: none;
  font-size: 0.88rem;
}

.story-heading {
  font-size: clamp(1.75rem, 2.9vw, 2.45rem);
  color: #481d29;
  line-height: 1.24;
  letter-spacing: -0.015em;
  text-wrap: balance;
}

html[lang='km'] .story-heading {
  font-size: clamp(1.4rem, 2.4vw, 1.95rem);
  line-height: 1.5;
}

.story-divider {
  display: block;
  width: 52px;
  height: 2px;
  border-radius: 999px;
  background: linear-gradient(90deg, rgba(166, 124, 53, 0.2), #c9a45c, rgba(166, 124, 53, 0.2));
  margin-top: 26px;
}

.story-columns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 48px;
}

.story-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.story-col p {
  font-size: 0.96rem;
  color: #44232d;
  line-height: 1.88;
}

.story-col .story-closing {
  font-weight: 600;
  color: #481d29;
}

html[lang='km'] .story-col p {
  font-size: 0.97rem;
  line-height: 1.95;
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

.ab-quote {
  font-family: var(--font-display-en);
  font-size: clamp(1.25rem, 2.2vw, 1.6rem);
  color: #481d29;
  border-left: 3px solid #a67c35;
  padding-left: 20px;
  margin-bottom: 32px;
  max-width: 820px;
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.team-card {
  display: flex;
  gap: 20px;
  padding: 26px;
  border-radius: 14px;
  background-color: #faf7f1;
  border: 1px solid #e4d9c5;
}

.team-avatar {
  flex-shrink: 0;
  width: 68px;
  height: 68px;
  border-radius: 50%;
  background-color: #481d29;
  color: #e2be76;
  border: 2px solid #a67c35;
  display: grid;
  place-items: center;
  font-family: var(--font-display-en);
  font-size: 1.35rem;
  font-weight: 700;
}

.team-card h3 {
  font-size: 1.3rem;
  color: #481d29;
}

.team-role {
  font-size: 0.84rem;
  font-weight: 700;
  color: #7f5a1b;
  margin-top: 2px;
}

.team-unit {
  font-size: 0.78rem;
  color: #6b5e64;
  margin-bottom: 10px;
}

.team-bio {
  font-size: 0.9rem;
  color: #3a3035;
}

.vm-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.vm-box {
  background-color: #ffffff;
  border: 1px solid #e4d9c5;
  border-top: 3px solid #a67c35;
  border-radius: 14px;
  padding: 26px;
}

.vm-box h3 {
  font-size: 1.3rem;
  color: #481d29;
  margin-bottom: 8px;
}

.vals-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.val-box {
  background-color: #ffffff;
  border: 1px solid #e4d9c5;
  border-radius: 12px;
  padding: 22px;
}

.val-idx {
  font-size: 0.76rem;
  font-weight: 800;
  color: #a67c35;
}

.val-box h4 {
  font-size: 1.15rem;
  color: #481d29;
  margin: 4px 0 6px;
}

.val-box p {
  font-size: 0.88rem;
  color: #52464c;
}

.timeline {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.tl-item {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 20px;
  padding: 22px;
  border-radius: 12px;
  background-color: #faf7f1;
  border: 1px solid #e4d9c5;
  align-items: start;
}

.tl-year {
  font-family: var(--font-display-en);
  font-size: 1.25rem;
  font-weight: 700;
  color: #a67c35;
}

.tl-item h3 {
  font-size: 1.2rem;
  color: #481d29;
  margin-bottom: 4px;
}

.tl-item p {
  font-size: 0.9rem;
  color: #52464c;
}

.rec-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.rec-card {
  background-color: #ffffff;
  border: 1px solid #e4d9c5;
  border-top: 3px solid #481d29;
  border-radius: 14px;
  padding: 26px;
}

.rec-source {
  font-size: 0.76rem;
  font-weight: 700;
  color: #7f5a1b;
}

.rec-card h3 {
  font-size: 1.25rem;
  color: #481d29;
  margin: 6px 0 8px;
}

.rec-card p {
  font-size: 0.9rem;
  color: #52464c;
}

@media (max-width: 960px) {
  .vals-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 900px) {
  .story-columns,
  .team-grid,
  .vm-grid,
  .rec-grid,
  .tl-item {
    grid-template-columns: 1fr;
  }

  .tl-item {
    gap: 8px;
    padding: 18px;
  }

  .story-section {
    padding-bottom: 56px;
  }

  .story-fullbleed {
    height: clamp(220px, 38vh, 300px);
  }

  .story-sheet {
    margin-top: 0;
    padding: 36px 0 0;
  }

  .story-columns {
    gap: 20px;
  }

  .story-head {
    margin-bottom: 26px;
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
  .vals-grid {
    grid-template-columns: 1fr;
  }

  .ab-quote {
    padding-left: 14px;
    margin-bottom: 24px;
  }

  .vm-box,
  .val-box,
  .rec-card {
    padding: 20px 18px;
  }
}

@media (max-width: 540px) {
  .team-card {
    flex-direction: column;
    gap: 14px;
    padding: 20px 18px;
  }

  .team-avatar {
    width: 56px;
    height: 56px;
    font-size: 1.15rem;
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
