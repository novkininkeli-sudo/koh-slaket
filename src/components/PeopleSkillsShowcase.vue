<script setup>
import { computed, ref } from 'vue'
import {
  peopleSkillsHeroImage,
  peopleSkillsPhotos,
  peopleSkillsTraining,
} from '@/data/cms/peopleSkillsData'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const { isKhmer, t } = useSiteLocale()

const viewerOpen = ref(false)
const viewerIndex = ref(0)

const viewerItems = computed(() =>
  peopleSkillsPhotos.map((photo) => ({
    id: photo.id,
    src: photo.src,
    alt: t(photo.alt),
    caption: t(photo.caption),
    eyebrow: t(peopleSkillsTraining.eyebrow),
  })),
)

function openPhoto(idx) {
  viewerIndex.value = idx
  viewerOpen.value = true
}
</script>

<template>
  <div class="ps-wrap">
    <!-- 1. CLEAN EDITORIAL INTRO SPLIT -->
    <section class="ps-intro-split">
      <div class="ps-intro-copy">
        <span class="eyebrow">{{ t(peopleSkillsTraining.eyebrow) }}</span>
        <h2>{{ t(peopleSkillsTraining.title) }}</h2>
        <p
          v-for="para in peopleSkillsTraining.introParagraphs"
          :key="para.en"
          class="ps-para"
        >
          {{ t(para) }}
        </p>
      </div>

      <button
        type="button"
        class="ps-featured-media"
        :aria-label="t(peopleSkillsTraining.title)"
        @click="openPhoto(3)"
      >
        <img
          :src="peopleSkillsHeroImage"
          :alt="t(peopleSkillsTraining.title)"
          loading="lazy"
          decoding="async"
        />
        <span class="ps-zoom-chip" aria-hidden="true">
          {{ isKhmer ? 'ពង្រីក' : 'View' }}
        </span>
      </button>
    </section>

    <!-- 2. SIX CORE PILLARS (OPEN, MINIMALIST HAIRLINE GRID) -->
    <section class="ps-pillars-sec">
      <div class="ps-sec-head">
        <span class="ps-kicker">
          {{ isKhmer ? 'កម្មវិធីបណ្ដុះបណ្ដាល' : 'Training Curriculum' }}
        </span>
        <h3>{{ t(peopleSkillsTraining.pillarsHeading) }}</h3>
      </div>

      <div class="ps-pillars-grid">
        <article
          v-for="pillar in peopleSkillsTraining.pillars"
          :key="pillar.id"
          class="ps-pillar-item"
        >
          <h4>{{ t(pillar.title) }}</h4>
          <p>{{ t(pillar.description) }}</p>
        </article>
      </div>
    </section>

    <!-- 3. HUMAN-CENTRED PHILOSOPHY & PULL QUOTE -->
    <section class="ps-quote-sec">
      <p class="ps-phil-intro">{{ t(peopleSkillsTraining.philosophyIntro) }}</p>

      <blockquote class="ps-quote-box">
        <p>“{{ t(peopleSkillsTraining.quote) }}”</p>
        <footer>— {{ t(peopleSkillsTraining.quoteAuthor) }}</footer>
      </blockquote>

      <p class="ps-closing-para">{{ t(peopleSkillsTraining.closingCommitment) }}</p>

      <p class="ps-closing-sig">
        <strong>{{ t(peopleSkillsTraining.closingStatement.label) }}</strong>
        {{ t(peopleSkillsTraining.closingStatement.text) }}
      </p>
    </section>

    <!-- 4. TRAINING MOMENTS PHOTO GALLERY (16 PHOTOS) -->
    <section class="ps-gallery-sec">
      <div class="ps-gallery-head">
        <div>
          <span class="ps-kicker">
            {{ isKhmer ? 'វិចិត្រសាលវគ្គបណ្ដុះបណ្ដាល' : 'Training Moments' }}
          </span>
          <h3>
            {{
              isKhmer
                ? 'រូបភាពសកម្មភាពវគ្គបណ្ដុះបណ្ដាលបុគ្គលិក'
                : 'Inside the Staff Training Session'
            }}
          </h3>
        </div>
        <span class="ps-photo-count">
          {{
            isKhmer
              ? `${peopleSkillsPhotos.length} រូបភាព`
              : `${peopleSkillsPhotos.length} Photos`
          }}
        </span>
      </div>

      <div class="ps-gallery-grid">
        <button
          v-for="(photo, idx) in peopleSkillsPhotos"
          :key="photo.id"
          type="button"
          class="ps-gallery-tile"
          :aria-label="t(photo.alt)"
          @click="openPhoto(idx)"
        >
          <img :src="photo.src" :alt="t(photo.alt)" loading="lazy" decoding="async" />
          <span class="ps-zoom-chip" aria-hidden="true">
            {{ isKhmer ? 'ពង្រីក' : 'View' }}
          </span>
        </button>
      </div>
    </section>

    <BaseVerticalImageViewer
      :open="viewerOpen"
      :items="viewerItems"
      :initial-index="viewerIndex"
      :title="isKhmer ? 'វគ្គបណ្ដុះបណ្ដាលបុគ្គលិកកោះស្លាកែត' : 'Koh Slaket Staff Training'"
      @close="viewerOpen = false"
      @update:index="viewerIndex = $event"
    />
  </div>
</template>

<style scoped>
.ps-wrap {
  display: flex;
  flex-direction: column;
  gap: 64px;
}

/* 1. INTRO SPLIT */
.ps-intro-split {
  display: grid;
  grid-template-columns: 1.12fr 0.95fr;
  gap: clamp(28px, 4.2vw, 58px);
  align-items: center;
}

.ps-intro-copy {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ps-intro-copy h2 {
  font-size: clamp(1.5rem, 2.8vw, 2.25rem);
  color: #481d29;
  line-height: 1.28;
}

html[lang='km'] .ps-intro-copy h2 {
  font-size: clamp(1.28rem, 2.3vw, 1.82rem);
  line-height: 1.56;
}

.ps-para {
  font-size: 0.97rem;
  color: #4a3d42;
  line-height: 1.88;
}

html[lang='km'] .ps-para {
  line-height: 1.98;
}

.ps-featured-media {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  padding: 0;
  border: 1px solid #e6dcc8;
  border-radius: 16px;
  overflow: hidden;
  background-color: #f3ede2;
  cursor: pointer;
  box-shadow: 0 14px 36px rgba(72, 29, 41, 0.08);
}

.ps-featured-media img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  display: block;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.ps-featured-media:hover img {
  transform: scale(1.04);
}

/* 2. SIX CORE PILLARS */
.ps-pillars-sec {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.ps-sec-head {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.ps-kicker {
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #8c6623;
}

html[lang='km'] .ps-kicker {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.88rem;
}

.ps-sec-head h3,
.ps-gallery-head h3 {
  font-size: clamp(1.38rem, 2.4vw, 1.9rem);
  color: #481d29;
  line-height: 1.32;
}

html[lang='km'] .ps-sec-head h3,
html[lang='km'] .ps-gallery-head h3 {
  line-height: 1.52;
}

.ps-pillars-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: 36px;
  row-gap: 34px;
}

.ps-pillar-item {
  padding-top: 18px;
  border-top: 2px solid #a67c35;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ps-pillar-item h4 {
  font-size: 1.08rem;
  color: #481d29;
  line-height: 1.4;
}

.ps-pillar-item p {
  font-size: 0.93rem;
  color: #4e4045;
  line-height: 1.82;
}

html[lang='km'] .ps-pillar-item p {
  line-height: 1.94;
}

/* 3. QUOTE & PHILOSOPHY */
.ps-quote-sec {
  max-width: 860px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.ps-phil-intro,
.ps-closing-para {
  font-size: 0.97rem;
  color: #4a3d42;
  line-height: 1.9;
  text-align: center;
}

.ps-quote-box {
  margin: 4px 0;
  padding: clamp(24px, 3.2vw, 36px) clamp(22px, 3.4vw, 44px);
  border-radius: 16px;
  background-color: #faf6ee;
  border: 1px solid #e6dbc7;
  border-left: 4px solid #a67c35;
  text-align: center;
}

.ps-quote-box p {
  font-family: var(--font-display-en);
  font-size: clamp(1.18rem, 2.1vw, 1.55rem);
  font-weight: 600;
  color: #481d29;
  line-height: 1.55;
  margin-bottom: 12px;
}

html[lang='km'] .ps-quote-box p {
  font-family: var(--font-body-km);
  font-size: clamp(1.04rem, 1.7vw, 1.28rem);
  line-height: 1.85;
}

.ps-quote-box footer {
  font-size: 0.86rem;
  font-weight: 700;
  color: #8c6623;
}

.ps-closing-sig {
  padding-top: 16px;
  border-top: 1px solid #e7decb;
  font-size: 1rem;
  color: #481d29;
  line-height: 1.82;
  text-align: center;
}

.ps-closing-sig strong {
  color: #8c6623;
  margin-right: 4px;
}

/* 4. GALLERY */
.ps-gallery-sec {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.ps-gallery-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  flex-wrap: wrap;
}

.ps-photo-count {
  font-size: 0.86rem;
  font-weight: 700;
  color: #8c6623;
}

.ps-gallery-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

.ps-gallery-tile {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  padding: 0;
  border: 1px solid #e6dcc8;
  border-radius: 12px;
  overflow: hidden;
  background-color: #f3ede2;
  cursor: pointer;
  transition: transform 0.24s ease, box-shadow 0.24s ease, border-color 0.24s ease;
}

.ps-gallery-tile:hover {
  transform: translateY(-3px);
  border-color: #c8a256;
  box-shadow: 0 12px 26px rgba(72, 29, 41, 0.11);
}

.ps-gallery-tile img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  display: block;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.ps-gallery-tile:hover img {
  transform: scale(1.05);
}

.ps-zoom-chip {
  position: absolute;
  right: 10px;
  bottom: 10px;
  padding: 5px 11px;
  border-radius: 999px;
  background: rgba(34, 14, 21, 0.78);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 700;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.ps-featured-media:hover .ps-zoom-chip,
.ps-gallery-tile:hover .ps-zoom-chip {
  background: #a67c35;
  color: #1f0e14;
}

@media (max-width: 1024px) {
  .ps-pillars-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px;
  }

  .ps-gallery-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 860px) {
  .ps-wrap {
    gap: 48px;
  }

  .ps-intro-split {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .ps-featured-media {
    order: -1;
  }
}

@media (max-width: 640px) {
  .ps-pillars-grid {
    grid-template-columns: 1fr;
    gap: 22px;
  }

  .ps-gallery-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .ps-phil-intro,
  .ps-closing-para,
  .ps-closing-sig {
    text-align: left;
  }
}
</style>
