<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  khmerCultureContent,
  khmerCulturePhotos,
} from '@/data/cms/khmerCultureData'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const { isKhmer, t, lp } = useSiteLocale()

const viewerOpen = ref(false)
const viewerIndex = ref(0)

const leadPhoto = computed(() => khmerCulturePhotos[0] || null)

const viewerItems = computed(() =>
  khmerCulturePhotos.map((photo) => ({
    id: photo.id,
    src: photo.src,
    alt: t(photo.alt),
    caption: t(photo.caption),
    eyebrow: isKhmer.value
      ? 'វប្បធម៌ខ្មែរ · អាពាហ៍ពិពាហ៍ខ្មែរ UNESCO'
      : 'Khmer Culture · UNESCO Khmer Wedding',
  })),
)

function openPhoto(idx) {
  viewerIndex.value = idx
  viewerOpen.value = true
}
</script>

<template>
  <div class="kc-wrap">
    <!-- 1. EDITORIAL INTRO SPLIT + LEAD CEREMONIAL PHOTO -->
    <section class="kc-intro-split">
      <div class="kc-intro-copy">
        <span class="eyebrow">{{ t(khmerCultureContent.eyebrow) }}</span>
        <h2>{{ t(khmerCultureContent.title) }}</h2>
        <p class="kc-lead">{{ t(khmerCultureContent.lead) }}</p>
        <p
          v-for="para in khmerCultureContent.paragraphs"
          :key="para.en"
          class="kc-body"
        >
          {{ t(para) }}
        </p>

        <blockquote class="kc-quote">
          “{{ t(khmerCultureContent.quote) }}”
        </blockquote>

        <div class="kc-actions">
          <RouterLink :to="lp('/partnerships/government-culture')" class="kc-link">
            {{ isKhmer ? 'សហការជាដៃគូសង្គម និងវប្បធម៌' : 'Partner on Culture & Impact' }} →
          </RouterLink>
        </div>
      </div>

      <button
        v-if="leadPhoto"
        type="button"
        class="kc-lead-card"
        :aria-label="t(leadPhoto.alt)"
        @click="openPhoto(0)"
      >
        <div class="kc-lead-frame">
          <img :src="leadPhoto.src" :alt="t(leadPhoto.alt)" loading="eager" decoding="async" />
          <div class="kc-scrim" aria-hidden="true"></div>
          <span class="kc-zoom-chip" aria-hidden="true">
            {{ isKhmer ? 'ពង្រីក' : 'View' }}
          </span>
        </div>
      </button>
    </section>

    <!-- 2. NATURAL-ASPECT MASONRY GALLERY (ALL 22 UNESCO KHMER WEDDING PHOTOS) -->
    <section class="kc-gallery-sec">
      <div class="kc-gallery-head">
        <div>
          <span class="kc-kicker">
            {{ isKhmer ? 'វិចិត្រសាលវប្បធម៌ខ្មែរ' : 'UNESCO Heritage Celebration Gallery' }}
          </span>
          <h3>
            {{
              isKhmer
                ? 'រូបភាពប្រពៃណី «អាពាហ៍ពិពាហ៍ខ្មែរ» នៅកោះស្លាកែត'
                : 'Khmer Wedding Heritage Moments at Koh Slaket'
            }}
          </h3>
        </div>
        <span class="kc-photo-count">
          {{
            isKhmer
              ? `${khmerCulturePhotos.length} រូបភាព`
              : `${khmerCulturePhotos.length} Photos`
          }}
        </span>
      </div>

      <div class="kc-masonry">
        <button
          v-for="(photo, idx) in khmerCulturePhotos"
          :key="photo.id"
          type="button"
          class="kc-tile"
          :aria-label="t(photo.alt)"
          @click="openPhoto(idx)"
        >
          <div class="kc-frame">
            <img :src="photo.src" :alt="t(photo.alt)" loading="lazy" decoding="async" />
            <div class="kc-scrim" aria-hidden="true"></div>
            <span class="kc-zoom-chip" aria-hidden="true">
              {{ isKhmer ? 'ពង្រីក' : 'View' }}
            </span>
          </div>
        </button>
      </div>
    </section>

    <BaseVerticalImageViewer
      :open="viewerOpen"
      :items="viewerItems"
      :initial-index="viewerIndex"
      :title="
        isKhmer
          ? 'អបអរសាទរ «អាពាហ៍ពិពាហ៍ខ្មែរ» UNESCO'
          : 'UNESCO Khmer Wedding Heritage'
      "
      @close="viewerOpen = false"
      @update:index="viewerIndex = $event"
    />
  </div>
</template>

<style scoped>
.kc-wrap {
  display: flex;
  flex-direction: column;
  gap: 56px;
}

/* 1. INTRO SPLIT */
.kc-intro-split {
  display: grid;
  grid-template-columns: 1.1fr 0.95fr;
  gap: clamp(28px, 4.4vw, 60px);
  align-items: center;
}

.kc-intro-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.kc-intro-copy h2 {
  font-size: clamp(1.48rem, 2.7vw, 2.2rem);
  color: #481d29;
  line-height: 1.28;
}

html[lang='km'] .kc-intro-copy h2 {
  font-size: clamp(1.26rem, 2.25vw, 1.8rem);
  line-height: 1.56;
}

.kc-lead {
  font-weight: 700;
  font-size: 0.97rem;
  color: #7f5a1b;
  line-height: 1.78;
}

.kc-body {
  font-size: 0.95rem;
  color: #4a3d42;
  line-height: 1.9;
}

html[lang='km'] .kc-body {
  line-height: 2;
}

.kc-quote {
  margin: 6px 0 4px;
  padding: 14px 18px;
  border-left: 3px solid #a67c35;
  background-color: #faf6ee;
  border-radius: 0 12px 12px 0;
  font-size: 0.94rem;
  font-weight: 600;
  color: #481d29;
  line-height: 1.78;
}

html[lang='km'] .kc-quote {
  line-height: 1.94;
}

.kc-actions {
  margin-top: 6px;
}

.kc-link {
  font-size: 0.88rem;
  font-weight: 700;
  color: #481d29;
  transition: color 0.2s ease;
}

.kc-link:hover {
  color: #8c6623;
}

.kc-lead-card {
  display: block;
  width: 100%;
  padding: 0;
  border: 1px solid #e6dcc8;
  border-radius: 16px;
  overflow: hidden;
  background-color: #f3ede2;
  cursor: pointer;
  box-shadow: 0 16px 38px rgba(72, 29, 41, 0.09);
  transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
}

.kc-lead-card:hover {
  transform: translateY(-3px);
  border-color: #c8a256;
  box-shadow: 0 22px 46px rgba(72, 29, 41, 0.14);
}

.kc-lead-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 2;
  overflow: hidden;
}

.kc-lead-frame img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.kc-lead-card:hover .kc-lead-frame img {
  transform: scale(1.04);
}

/* 2. GALLERY */
.kc-gallery-sec {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.kc-gallery-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  flex-wrap: wrap;
  padding-bottom: 14px;
  border-bottom: 1px solid #ece3d2;
}

.kc-kicker {
  display: block;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #8c6623;
  margin-bottom: 4px;
}

html[lang='km'] .kc-kicker {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.88rem;
}

.kc-gallery-head h3 {
  font-size: clamp(1.35rem, 2.4vw, 1.9rem);
  color: #481d29;
  line-height: 1.32;
}

html[lang='km'] .kc-gallery-head h3 {
  line-height: 1.54;
}

.kc-photo-count {
  padding: 6px 14px;
  border-radius: 999px;
  background-color: #faf6ee;
  border: 1px solid #e4d8c1;
  font-size: 0.82rem;
  font-weight: 700;
  color: #8c6623;
}

/* NATURAL-ASPECT MASONRY WALL (PRESERVES BOTH PORTRAIT & LANDSCAPE) */
.kc-masonry {
  column-count: 3;
  column-gap: 18px;
}

.kc-tile {
  display: block;
  width: 100%;
  margin: 0 0 18px;
  padding: 0;
  break-inside: avoid;
  -webkit-column-break-inside: avoid;
  page-break-inside: avoid;
  border-radius: 14px;
  border: 1px solid #e8dfd0;
  background-color: #f3ede2;
  overflow: hidden;
  cursor: pointer;
  box-shadow: 0 6px 20px rgba(72, 29, 41, 0.06);
  transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
}

.kc-tile:hover {
  transform: translateY(-4px);
  border-color: #c8a256;
  box-shadow: 0 16px 34px rgba(72, 29, 41, 0.13);
}

.kc-frame {
  position: relative;
  width: 100%;
  overflow: hidden;
}

.kc-frame img {
  width: 100%;
  height: auto;
  display: block;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.kc-tile:hover .kc-frame img {
  transform: scale(1.04);
}

.kc-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 58%, rgba(36, 13, 21, 0.38) 100%);
  opacity: 0;
  transition: opacity 0.28s ease;
  pointer-events: none;
}

.kc-tile:hover .kc-scrim,
.kc-lead-card:hover .kc-scrim {
  opacity: 1;
}

.kc-zoom-chip {
  position: absolute;
  right: 12px;
  bottom: 12px;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(34, 14, 21, 0.78);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 700;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.kc-tile:hover .kc-zoom-chip,
.kc-lead-card:hover .kc-zoom-chip {
  background: #a67c35;
  color: #1f0e14;
}

@media (max-width: 1024px) {
  .kc-masonry {
    column-count: 2;
    column-gap: 14px;
  }

  .kc-tile {
    margin-bottom: 14px;
  }
}

@media (max-width: 860px) {
  .kc-wrap {
    gap: 42px;
  }

  .kc-intro-split {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .kc-lead-card {
    order: -1;
  }
}

@media (max-width: 540px) {
  .kc-masonry {
    column-count: 2;
    column-gap: 10px;
  }

  .kc-tile {
    margin-bottom: 10px;
    border-radius: 10px;
  }
}
</style>
