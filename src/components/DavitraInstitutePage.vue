<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import {
  davitraInstituteContent as di,
  davitraPhotos,
  davitraPhotoCategories,
} from '@/data/cms/davitraInstituteContent'
import { useSiteLocale } from '@/composables/useSiteLocale'
import { useScrollReveal } from '@/composables/useScrollReveal'
import MediaCategoryGallery from '@/components/MediaCategoryGallery.vue'

const { isKhmer, t, lp } = useSiteLocale()
const pageRoot = ref(null)
const { revealReady } = useScrollReveal(pageRoot)

function photoAt(index) {
  return davitraPhotos[index % davitraPhotos.length] || davitraPhotos[0]
}
</script>

<template>
  <div ref="pageRoot" class="di-page" :class="{ 'reveal-ready': revealReady }">
    <!-- HERO -->
    <section class="di-hero has-hero-logo-left">
      <div class="di-hero-bg" aria-hidden="true">
        <img :src="di.heroImage" :alt="t(di.name)" />
        <div class="di-hero-scrim"></div>
      </div>

      <div class="container di-hero-inner">
        <nav class="di-breadcrumb" aria-label="Breadcrumb">
          <RouterLink :to="lp('')">{{ t(globalSettings.brand.name) }}</RouterLink>
          <span>/</span>
          <RouterLink :to="lp('/business-units')">
            {{ isKhmer ? 'អង្គភាពអាជីវកម្ម' : 'Our Business Units' }}
          </RouterLink>
          <span>/</span>
          <span>{{ t(di.name) }}</span>
        </nav>

        <div class="di-hero-lockup">
          <div v-if="di.logo" class="di-hero-logo-wrap">
            <img :src="di.logo" :alt="t(di.name)" class="di-hero-logo-img" />
          </div>

          <h1 class="di-hero-title">{{ t(di.name) }}</h1>

          <div class="di-hero-details">
            <p class="di-motto">{{ t(di.motto) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 1. INSTITUTION PROFILE: ALTERNATING TEXT + PHOTO SPLITS (NO BOXED CARDS) -->
    <section class="section bg-white">
      <div class="container">
        <header class="di-profile-head" data-reveal>
          <span class="di-eyebrow">{{ t(di.name) }}</span>
          <h2 class="di-sec-title">{{ t(di.profileSectionTitle) }}</h2>
          <p class="di-head-motto">{{ t(di.motto) }}</p>
        </header>

        <div class="di-splits">
          <!-- Row 1: Vision (Text Left, Photo Right) -->
          <div class="di-split-row">
            <div class="di-split-text" data-reveal="left" style="--reveal-delay: 90ms">
              <h3>{{ t(di.vision.title) }}</h3>
              <p class="di-body-para">{{ t(di.vision.text) }}</p>
            </div>
            <div class="di-split-media" data-reveal="media">
              <img :src="photoAt(0).src" :alt="t(photoAt(0).label)" loading="lazy" decoding="async" />
            </div>
          </div>

          <!-- Row 2: Mission (Photo Left, Text Right) -->
          <div class="di-split-row is-reversed">
            <div class="di-split-text" data-reveal="right" style="--reveal-delay: 90ms">
              <h3>{{ t(di.mission.title) }}</h3>
              <ul class="di-bullet-list">
                <li v-for="item in di.mission.items" :key="item.en">
                  {{ t(item) }}
                </li>
              </ul>
            </div>
            <div class="di-split-media" data-reveal="media">
              <img :src="photoAt(1).src" :alt="t(photoAt(1).label)" loading="lazy" decoding="async" />
            </div>
          </div>
        </div>

        <!-- 3. Core Values (Open Editorial List — No Boxed Cards) -->
        <div class="di-values-block">
          <h3 class="di-sub-title" data-reveal>{{ t(di.coreValues.title) }}</h3>
          <div class="di-values-list">
            <article
              v-for="(val, idx) in di.coreValues.items"
              :key="val.name.en"
              class="di-val-row"
              data-reveal
              :style="{ '--reveal-delay': `${(idx % 2) * 80}ms` }"
            >
              <div class="di-val-body">
                <h4>{{ t(val.name) }}</h4>
                <p>{{ t(val.desc) }}</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. ACADEMIC & TRAINING PROGRAMS (4 LEVELS — OPEN EDITORIAL + SPLIT PHOTOS) -->
    <section class="section bg-ivory">
      <div class="container">
        <h2 class="di-sec-title" data-reveal>{{ t(di.programsSectionTitle) }}</h2>

        <!-- Davitra International Academy (Levels 1 & 2 — Alternating Splits) -->
        <div class="di-prog-group">
          <h3 class="di-group-heading" data-reveal>{{ t(di.academyGroup.heading) }}</h3>

          <div class="di-splits">
            <div
              v-for="(lvl, lIdx) in di.academyGroup.levels"
              :key="lvl.level.en"
              class="di-split-row"
              :class="{ 'is-reversed': lIdx % 2 === 1 }"
            >
              <div
                class="di-split-text"
                :data-reveal="lIdx % 2 === 1 ? 'right' : 'left'"
                style="--reveal-delay: 90ms"
              >
                <div class="di-prog-head">
                  <h4>{{ t(lvl.level) }}</h4>
                  <span class="di-status-text">{{ t(lvl.status) }}</span>
                </div>
                <dl class="di-dl">
                  <div v-for="d in lvl.details" :key="d.label.en" class="di-dl-row">
                    <dt>{{ t(d.label) }}</dt>
                    <dd>{{ t(d.value) }}</dd>
                  </div>
                </dl>
              </div>
              <div class="di-split-media" data-reveal="media">
                <img
                  :src="photoAt(lIdx + 2).src"
                  :alt="t(lvl.level)"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- Davitra Institute (Levels 3 & 4) -->
        <div class="di-prog-group">
          <h3 class="di-group-heading" data-reveal>{{ t(di.instituteGroup.heading) }}</h3>

          <!-- Level 3: Associate Degree (Text Left, Photo Right + Majors List) -->
          <div class="di-split-row di-assoc-split">
            <div class="di-split-text" data-reveal="left" style="--reveal-delay: 90ms">
              <div class="di-prog-head">
                <h4>{{ t(di.instituteGroup.associateDegree.level) }}</h4>
                <span class="di-status-text">{{ t(di.instituteGroup.associateDegree.status) }}</span>
              </div>
              <p class="di-duration">{{ t(di.instituteGroup.associateDegree.duration) }}</p>
              <p class="di-list-label">{{ t(di.instituteGroup.associateDegree.majorsTitle) }}</p>
              <ol class="di-majors-list">
                <li v-for="(major, idx) in di.instituteGroup.associateDegree.majors" :key="major.en">
                  <span class="di-major-num">{{ idx + 1 < 10 ? `0${idx + 1}` : idx + 1 }}</span>
                  <span>{{ t(major) }}</span>
                </li>
              </ol>
            </div>
            <div class="di-split-media" data-reveal="media">
              <img
                :src="photoAt(4).src"
                :alt="t(di.instituteGroup.associateDegree.level)"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <!-- Level 4: Skills Training Programs (Open 3-Column Editorial Columns) -->
          <div class="di-skills-block">
            <div class="di-prog-head" data-reveal>
              <h4>{{ t(di.instituteGroup.skillsTraining.level) }}</h4>
              <span class="di-status-text">{{ t(di.instituteGroup.skillsTraining.status) }}</span>
            </div>

            <div class="di-tracks-grid">
              <div
                v-for="(track, tIdx) in di.instituteGroup.skillsTraining.tracks"
                :key="track.title.en"
                class="di-track-col"
                data-reveal
                :style="{ '--reveal-delay': `${tIdx * 90}ms` }"
              >
                <h5>{{ t(track.title) }}</h5>
                <ul class="di-bullet-list compact">
                  <li v-for="course in track.courses" :key="course.en">
                    {{ t(course) }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. PHOTO GALLERY -->
    <section class="section bg-white">
      <div class="container">
        <MediaCategoryGallery
          :title="{ en: 'Photo Gallery', km: 'វិចិត្រសាលរូបភាព' }"
          :categories="davitraPhotoCategories"
          :initial-visible="12"
        />
      </div>
    </section>
  </div>
</template>

<style scoped>
.di-page {
  overflow-x: clip;
}

.bg-ivory {
  background-color: #f7f2e8;
}

.bg-white {
  background-color: #ffffff;
}

.di-hero {
  position: relative;
  min-height: min(78svh, max(340px, 46vw));
  display: flex;
  align-items: flex-end;
  padding: calc(var(--header-offset, 74px) + 28px) 0 52px;
  background-color: #2f121a;
  color: #ffffff;
  border-bottom: 3px solid #a67c35;
  overflow: hidden;
}

.di-hero-bg {
  position: absolute;
  inset: 0;
}

.di-hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 42%;
}

.di-hero-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(24, 10, 15, 0.16) 0%,
    rgba(24, 10, 15, 0.28) 44%,
    rgba(32, 11, 18, 0.78) 100%
  );
}

.di-hero-inner {
  position: relative;
  z-index: 2;
  max-width: 1120px;
  text-shadow: 0 2px 16px rgba(0, 0, 0, 0.55);
}

.di-hero-lockup {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  grid-template-areas:
    'logo title'
    'logo details';
  column-gap: clamp(22px, 3.2vw, 44px);
  row-gap: 4px;
  align-items: center;
}

.di-hero-logo-wrap {
  grid-area: logo;
  align-self: center;
  width: clamp(128px, 13.5vw, 178px);
  flex-shrink: 0;
}

.di-hero-logo-img {
  width: 100%;
  height: auto;
  object-fit: contain;
  display: block;
  filter:
    drop-shadow(0 14px 28px rgba(10, 4, 8, 0.72))
    drop-shadow(0 0 14px rgba(255, 250, 236, 0.34));
}

.di-hero-title {
  grid-area: title;
}

.di-hero-details {
  grid-area: details;
  max-width: 720px;
}

.di-breadcrumb {
  display: flex;
  gap: 8px;
  font-size: 0.8rem;
  color: rgba(247, 242, 232, 0.88);
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.di-breadcrumb a:hover {
  color: #e2be76;
}

.di-profile-head {
  text-align: center;
  max-width: 780px;
  margin: 0 auto 64px;
}

.di-inline-logo {
  height: 76px;
  width: auto;
  object-fit: contain;
  margin: 0 auto 18px;
  display: block;
}

.di-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #7f5a1b;
}

.di-eyebrow::before,
.di-eyebrow::after {
  content: '';
  width: 24px;
  height: 1.5px;
  background-color: #a67c35;
}

html[lang='km'] .di-eyebrow {
  letter-spacing: 0.02em;
  text-transform: none;
  font-size: 0.86rem;
}

.di-profile-head .di-sec-title {
  margin: 12px 0 8px;
}

.di-head-motto {
  font-size: clamp(1rem, 1.7vw, 1.14rem);
  font-weight: 700;
  color: #8f6823;
}

.di-hero h1 {
  font-size: clamp(1.85rem, 4.4vw, 3.3rem);
  color: #ffffff;
  margin-bottom: 10px;
}

.di-motto {
  font-size: clamp(1rem, 2vw, 1.25rem);
  font-weight: 700;
  color: #e2be76;
}

.di-sec-title {
  font-size: clamp(1.6rem, 3vw, 2.35rem);
  color: #481d29;
  margin-bottom: 42px;
}

.di-sub-title {
  font-size: clamp(1.35rem, 2.4vw, 1.8rem);
  color: #481d29;
  margin-bottom: 24px;
}

/* ALTERNATING 50/50 EDITORIAL SPLITS (OCIC STYLE — ZERO CARDS) */
.di-splits {
  display: flex;
  flex-direction: column;
  gap: 72px;
}

.di-split-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(32px, 5vw, 72px);
  align-items: center;
}

.di-split-row.is-reversed .di-split-media {
  order: -1;
}

.di-split-text {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.di-split-text h3 {
  font-size: clamp(1.35rem, 2.3vw, 1.8rem);
  color: #481d29;
  line-height: 1.3;
}

.di-body-para {
  font-size: 0.98rem;
  color: #322c30;
  line-height: 1.92;
}

html[lang='km'] .di-body-para {
  line-height: 2;
}

.di-split-media {
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: 4px;
  background-color: #f3ede2;
}

.di-split-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.di-bullet-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.di-bullet-list li {
  position: relative;
  padding-left: 16px;
  font-size: 0.95rem;
  color: #322c30;
  line-height: 1.78;
}

.di-bullet-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 11px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background-color: #a67c35;
}

.di-bullet-list.compact li {
  font-size: 0.9rem;
  line-height: 1.68;
}

/* CORE VALUES — OPEN 2-COLUMN EDITORIAL DIRECTORY (NO BOXED CARDS) */
.di-values-block {
  margin-top: 76px;
  padding-top: 56px;
  border-top: 1px solid rgba(166, 124, 53, 0.28);
}

.di-values-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 52px;
  border-top: 1px solid rgba(166, 124, 53, 0.28);
}

.di-val-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
  padding: 24px 0;
  border-bottom: 1px solid rgba(166, 124, 53, 0.22);
  align-items: start;
}

.di-val-num {
  font-family: var(--font-display-en);
  font-size: 0.92rem;
  font-weight: 700;
  color: #a67c35;
  padding-top: 3px;
}

.di-val-body h4 {
  font-size: 1.18rem;
  color: #481d29;
  margin-bottom: 6px;
  line-height: 1.35;
}

.di-val-body p {
  font-size: 0.93rem;
  color: #463d42;
  line-height: 1.82;
}

/* PROGRAMS */
.di-prog-group {
  margin-bottom: 68px;
}

.di-prog-group:last-child {
  margin-bottom: 0;
}

.di-group-heading {
  font-size: clamp(1.32rem, 2.3vw, 1.75rem);
  color: #481d29;
  margin-bottom: 34px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(166, 124, 53, 0.3);
}

.di-prog-head {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 6px;
}

.di-prog-head h4 {
  font-size: clamp(1.24rem, 2.1vw, 1.55rem);
  color: #481d29;
  line-height: 1.32;
}

.di-status-text {
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #a67c35;
}

html[lang='km'] .di-status-text {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.88rem;
}

.di-duration {
  font-size: 0.9rem;
  font-weight: 700;
  color: #8c6623;
}

.di-dl {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 4px;
}

.di-dl-row dt {
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #8f6823;
}

html[lang='km'] .di-dl-row dt {
  text-transform: none;
  letter-spacing: 0;
  font-size: 0.88rem;
}

.di-dl-row dd {
  font-size: 0.95rem;
  color: #2d2629;
  margin-top: 3px;
  line-height: 1.75;
}

.di-assoc-split {
  margin-bottom: 56px;
}

.di-list-label {
  font-size: 0.84rem;
  font-weight: 700;
  color: #8f6823;
  margin-top: 4px;
}

.di-majors-list {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 20px;
}

.di-majors-list li {
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding: 6px 0;
  border-bottom: 1px solid rgba(166, 124, 53, 0.2);
  font-size: 0.92rem;
  color: #272024;
  line-height: 1.55;
}

.di-major-num {
  font-family: var(--font-display-en);
  font-size: 0.78rem;
  font-weight: 700;
  color: #a67c35;
  flex-shrink: 0;
}

.di-skills-block {
  padding-top: 44px;
  border-top: 1px solid rgba(166, 124, 53, 0.28);
}

.di-tracks-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 36px;
  margin-top: 24px;
}

.di-track-col {
  padding-top: 18px;
  border-top: 2px solid #a67c35;
}

.di-track-col h5 {
  font-size: 1.04rem;
  color: #481d29;
  margin-bottom: 14px;
  line-height: 1.48;
}

@media (max-width: 1024px) {
  .di-tracks-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 860px) {
  .di-hero {
    padding: 48px 0 44px;
  }

  .di-splits {
    gap: 48px;
  }

  .di-split-row {
    grid-template-columns: 1fr;
    gap: 22px;
  }

  .di-split-media,
  .di-split-row.is-reversed .di-split-media {
    order: -1;
  }

  .di-values-list,
  .di-tracks-grid {
    grid-template-columns: 1fr;
  }

  .di-majors-list {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .di-hero {
    min-height: clamp(290px, 46svh, 380px);
    padding: 46px 0 34px;
  }

  .di-hero-scrim {
    background: linear-gradient(
      180deg,
      rgba(32, 12, 18, 0.38) 0%,
      rgba(30, 11, 17, 0.66) 44%,
      rgba(22, 8, 13, 0.92) 100%
    );
  }

  .di-hero-inner {
    text-shadow: 0 2px 16px rgba(12, 4, 8, 0.86), 0 1px 3px rgba(0, 0, 0, 0.72);
  }

  .di-hero-inner .btn {
    text-shadow: none;
  }

  .di-hero-inner .btn-gold {
    color: #ffffff;
  }

  .di-breadcrumb {
    font-size: 0.76rem;
    color: rgba(255, 248, 236, 0.92);
    margin-bottom: 10px;
  }

  .di-hero-lockup {
    column-gap: 20px;
  }

  .di-hero-logo-wrap {
    width: clamp(98px, 15vw, 130px);
  }
}

@media (max-width: 640px) {
  .di-hero {
    min-height: clamp(270px, 44svh, 350px);
    padding: calc(var(--header-offset, 58px) + 20px) 0 30px;
  }

  .di-hero-lockup {
    grid-template-columns: auto minmax(0, 1fr);
    grid-template-areas:
      'logo title'
      'details details';
    column-gap: 14px;
    row-gap: 12px;
    align-items: center;
  }

  .di-hero-logo-wrap {
    width: clamp(72px, 20vw, 90px);
  }

  .di-hero-lockup .di-hero-title {
    margin-bottom: 0;
    font-size: clamp(1.36rem, 5.5vw, 1.84rem);
    line-height: 1.22;
  }

  html[lang='km'] .di-hero-lockup .di-hero-title {
    font-size: clamp(1.18rem, 4.8vw, 1.5rem);
    line-height: 1.54;
    text-wrap: normal;
  }

  .di-hero-details {
    max-width: 100%;
  }

  .di-motto {
    font-size: 0.94rem;
    color: #f3d697;
  }

  .di-profile-head {
    margin-bottom: 36px;
  }

  .di-inline-logo {
    height: 60px;
  }

  .di-values-block {
    margin-top: 44px;
    padding-top: 34px;
  }

  .di-val-row {
    grid-template-columns: 1fr;
    gap: 10px;
    padding: 18px 0;
  }
}

@media (max-width: 480px) {
  .di-hero-actions,
  .di-hero-actions .btn {
    width: 100%;
  }
}
</style>
