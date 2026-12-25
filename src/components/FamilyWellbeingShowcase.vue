<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  allFamilyWellbeingCouples,
  founderCouple,
  roleModelCouples,
} from '@/data/cms/familyWellbeingData'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const { isKhmer, t, lp } = useSiteLocale()

const viewerOpen = ref(false)
const viewerIndex = ref(0)

function coupleFullName(item) {
  const sep = isKhmer.value ? ' និង ' : ' & '
  return `${t(item.husband)}${sep}${t(item.wife)}`
}

function coupleSubtitle(item) {
  if (item.isFounder) {
    return isKhmer.value
      ? 'ស្ថាបនិក និងអគ្គនាយក — គូព្រេងព្រឹទ្ធ (KouPrenGPret)'
      : 'Founders — KouPrenGPret Harmony Center'
  }
  const h = t(item.husbandProfession)
  const w = t(item.wifeProfession)
  if (h && w && h !== w) return `${h} · ${w}`
  return h || w || t(item.date)
}

const viewerItems = computed(() =>
  allFamilyWellbeingCouples.map((item) => ({
    id: `couple-${item.id}`,
    src: item.src,
    alt: coupleFullName(item),
    caption: `${coupleFullName(item)}${t(item.highlight) ? ` — ${t(item.highlight)}` : ''}`,
    eyebrow: item.isFounder
      ? isKhmer.value
        ? 'ស្ថាបនិក · គូព្រេងព្រឹទ្ធ'
        : 'Founders · KouPrenGPret'
      : isKhmer.value
        ? 'គូស្វាមីភរិយាគំរូ · គូព្រេងព្រឹទ្ធ'
        : 'Role Model Couple · KouPrenGPret',
  })),
)

function openCouple(item) {
  const idx = allFamilyWellbeingCouples.findIndex((c) => c.id === item.id)
  viewerIndex.value = idx >= 0 ? idx : 0
  viewerOpen.value = true
}
</script>

<template>
  <div class="fw-wrap">
    <!-- 1. EDITORIAL INTRO + FOUNDER COUPLE SPOTLIGHT -->
    <section class="fw-intro-split">
      <div class="fw-intro-copy">
        <span class="eyebrow">
          {{ isKhmer ? 'គូព្រេងព្រឹទ្ធ · មជ្ឈមណ្ឌលសុខដុមរមនា' : 'KouPrenGPret · Harmony Center' }}
        </span>
        <h2>
          {{
            isKhmer
              ? 'សុខុមាលភាពគ្រួសារ និងគូស្វាមីភរិយាគំរូ'
              : 'Family Wellbeing & Role Model Couples'
          }}
        </h2>
        <p class="fw-lead">
          {{
            isKhmer
              ? 'គាំទ្រជីវិតគូដ៏រឹងមាំ អាជីពប្រកបដោយគោលដៅ និងសុខដុមរមនាគ្រួសារ តាមរយៈគូព្រេងព្រឹទ្ធ និងសុខុមាលភាព កោះស្លាកែត។'
              : 'Supporting stronger couples, purposeful careers and harmonious homes through KouPrenGPret and Koh Slaket Wellness.'
          }}
        </p>
        <p class="fw-body">
          {{
            isKhmer
              ? 'ចាប់តាំងពីខែមករា ឆ្នាំ២០២៣ មក មជ្ឈមណ្ឌលអភិវឌ្ឍន៍សុខដុមរមនា គូព្រេងព្រឹទ្ធ បានប្រមូលផ្ដុំ និងលើកតម្កើងគូស្វាមីភរិយាគំរូជាច្រើនគូ ដើម្បីចែករំលែកបទពិសោធន៍ជីវិតគូ សេចក្ដីស្រឡាញ់ ការគោរព និងតម្លៃគ្រួសារខ្មែរដ៏ល្អផូរផង់ដល់មនុស្សជំនាន់ក្រោយ។'
              : 'Since January 2023, KouPrenGPret Harmony Center has celebrated exemplary Cambodian and international couples — sharing timeless stories of mutual respect, love, leadership and enduring family harmony for future generations.'
          }}
        </p>

        <div class="fw-actions">
          <RouterLink :to="lp('/business-units/harmony-development')" class="fw-btn-primary">
            {{ isKhmer ? 'ស្វែងយល់អំពីគូព្រេងព្រឹទ្ធ' : 'Explore Harmony Center' }}
          </RouterLink>
          <RouterLink :to="lp('/partnerships/social-impact')" class="fw-link">
            {{ isKhmer ? 'សហការជាដៃគូគ្រួសារ និងសង្គម' : 'Partner on Family & Impact' }} →
          </RouterLink>
        </div>
      </div>

      <div v-if="founderCouple" class="fw-founder-col">
        <button
          type="button"
          class="fw-founder-card"
          :aria-label="coupleFullName(founderCouple)"
          @click="openCouple(founderCouple)"
        >
          <div class="fw-photo-frame">
            <img
              :src="founderCouple.src"
              :alt="coupleFullName(founderCouple)"
              loading="eager"
              decoding="async"
            />
            <span class="fw-zoom-chip" aria-hidden="true">
              {{ isKhmer ? 'ពង្រីក' : 'View' }}
            </span>
          </div>
          <div class="fw-founder-meta">
            <span class="fw-founder-badge">
              {{ isKhmer ? 'គូស្វាមីភរិយាស្ថាបនិក · គូព្រេងព្រឹទ្ធ' : 'Founding Couple · KouPrenGPret' }}
            </span>
            <h3 class="fw-founder-names">
              <span>{{ t(founderCouple.husband) }}</span>
              <span class="fw-amp">{{ isKhmer ? 'និង' : '&' }}</span>
              <span>{{ t(founderCouple.wife) }}</span>
            </h3>
          </div>
        </button>
      </div>
    </section>

    <!-- 2. NATURAL-ASPECT EDITORIAL MASONRY GALLERY -->
    <section class="fw-gallery-sec">
      <div class="fw-gallery-head">
        <div>
          <span class="fw-kicker">
            {{ isKhmer ? 'វិចិត្រសាលគូព្រេងព្រឹទ្ធ' : 'KouPrenGPret Portrait Collection' }}
          </span>
          <h3>
            {{
              isKhmer
                ? 'គូស្វាមីភរិយាគំរូក្នុងសុខដុមរមនា'
                : 'Role Model Couples in Harmony'
            }}
          </h3>
        </div>

        <span class="fw-photo-count">
          {{
            isKhmer
              ? `${allFamilyWellbeingCouples.length} រូបភាព`
              : `${allFamilyWellbeingCouples.length} Portraits`
          }}
        </span>
      </div>

      <div class="fw-masonry">
        <button
          v-for="couple in roleModelCouples"
          :key="couple.id"
          type="button"
          class="fw-card"
          :aria-label="coupleFullName(couple)"
          @click="openCouple(couple)"
        >
          <div class="fw-photo-frame">
            <img
              :src="couple.src"
              :alt="coupleFullName(couple)"
              loading="lazy"
              decoding="async"
            />
            <div class="fw-hover-scrim" aria-hidden="true"></div>
            <span class="fw-zoom-chip" aria-hidden="true">
              {{ isKhmer ? 'ពង្រីក' : 'View' }}
            </span>
          </div>

          <div class="fw-card-caption">
            <p class="fw-card-names">
              <span>{{ t(couple.husband) }}</span>
              <span class="fw-amp">{{ isKhmer ? 'និង' : '&' }}</span>
              <span>{{ t(couple.wife) }}</span>
            </p>
            <p v-if="coupleSubtitle(couple)" class="fw-card-sub">
              {{ coupleSubtitle(couple) }}
            </p>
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
          ? 'គូស្វាមីភរិយាគំរូ គូព្រេងព្រឹទ្ធ'
          : 'KouPrenGPret Role Model Couples'
      "
      @close="viewerOpen = false"
      @update:index="viewerIndex = $event"
    />
  </div>
</template>

<style scoped>
.fw-wrap {
  display: flex;
  flex-direction: column;
  gap: 64px;
}

/* 1. EDITORIAL INTRO SPLIT */
.fw-intro-split {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: clamp(28px, 4.5vw, 64px);
  align-items: center;
}

.fw-intro-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}

.fw-intro-copy h2 {
  font-size: clamp(1.55rem, 2.9vw, 2.3rem);
  color: #481d29;
  line-height: 1.26;
}

html[lang='km'] .fw-intro-copy h2 {
  font-size: clamp(1.32rem, 2.3vw, 1.88rem);
  line-height: 1.54;
}

.fw-lead {
  font-weight: 700;
  font-size: 0.98rem;
  color: #7f5a1b;
  line-height: 1.78;
}

.fw-body {
  font-size: 0.96rem;
  color: #4a3d42;
  line-height: 1.9;
}

html[lang='km'] .fw-body {
  line-height: 2;
}

.fw-actions {
  margin-top: 8px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
}

.fw-btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 11px 22px;
  border-radius: 999px;
  background-color: #481d29;
  color: #faf6ee;
  font-size: 0.86rem;
  font-weight: 700;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.fw-btn-primary:hover {
  background-color: #622839;
  transform: translateY(-1px);
}

.fw-link {
  font-size: 0.88rem;
  font-weight: 700;
  color: #481d29;
  transition: color 0.2s ease;
}

.fw-link:hover {
  color: #8c6623;
}

/* FOUNDER SPOTLIGHT CARD */
.fw-founder-col {
  display: flex;
  justify-content: center;
}

.fw-founder-card {
  width: 100%;
  max-width: 390px;
  padding: 12px;
  border-radius: 18px;
  border: 1px solid #e2d5bc;
  background: linear-gradient(180deg, #fcfaf5 0%, #f6efe2 100%);
  box-shadow: 0 18px 42px rgba(72, 29, 41, 0.1);
  cursor: pointer;
  text-align: center;
  transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
}

.fw-founder-card:hover {
  transform: translateY(-4px);
  border-color: #c8a256;
  box-shadow: 0 24px 52px rgba(72, 29, 41, 0.14);
}

.fw-founder-meta {
  padding: 14px 8px 4px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.fw-founder-badge {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #8c6623;
}

html[lang='km'] .fw-founder-badge {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.82rem;
}

.fw-founder-names {
  font-size: 1.05rem;
  font-weight: 700;
  color: #481d29;
  line-height: 1.48;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: baseline;
  gap: 6px;
}

/* 2. GALLERY HEADER */
.fw-gallery-sec {
  display: flex;
  flex-direction: column;
  gap: 26px;
}

.fw-gallery-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  flex-wrap: wrap;
  padding-bottom: 16px;
  border-bottom: 1px solid #ece3d2;
}

.fw-kicker {
  display: block;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #8c6623;
  margin-bottom: 4px;
}

html[lang='km'] .fw-kicker {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.88rem;
}

.fw-gallery-head h3 {
  font-size: clamp(1.38rem, 2.4vw, 1.95rem);
  color: #481d29;
  line-height: 1.3;
}

html[lang='km'] .fw-gallery-head h3 {
  line-height: 1.54;
}

.fw-photo-count {
  padding: 6px 14px;
  border-radius: 999px;
  background-color: #faf6ee;
  border: 1px solid #e4d8c1;
  font-size: 0.82rem;
  font-weight: 700;
  color: #8c6623;
}

/* NATURAL-ASPECT MASONRY WALL (ZERO CROPPING FOR PORTRAIT & LANDSCAPE) */
.fw-masonry {
  column-count: 3;
  column-gap: 20px;
}

.fw-card {
  display: block;
  width: 100%;
  margin: 0 0 20px;
  padding: 0;
  break-inside: avoid;
  -webkit-column-break-inside: avoid;
  page-break-inside: avoid;
  border-radius: 16px;
  border: 1px solid #e8dfd0;
  background-color: #ffffff;
  overflow: hidden;
  text-align: left;
  cursor: pointer;
  box-shadow: 0 6px 20px rgba(72, 29, 41, 0.05);
  transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
}

.fw-card:hover {
  transform: translateY(-4px);
  border-color: #c8a256;
  box-shadow: 0 16px 36px rgba(72, 29, 41, 0.12);
}

.fw-photo-frame {
  position: relative;
  width: 100%;
  overflow: hidden;
  background-color: #f3ede2;
}

.fw-founder-card .fw-photo-frame {
  border-radius: 12px;
}

.fw-photo-frame img {
  width: 100%;
  height: auto;
  display: block;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.fw-card:hover .fw-photo-frame img,
.fw-founder-card:hover .fw-photo-frame img {
  transform: scale(1.035);
}

.fw-hover-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 58%, rgba(36, 13, 21, 0.42) 100%);
  opacity: 0;
  transition: opacity 0.28s ease;
  pointer-events: none;
}

.fw-card:hover .fw-hover-scrim {
  opacity: 1;
}

.fw-zoom-chip {
  position: absolute;
  right: 12px;
  bottom: 12px;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(34, 14, 21, 0.78);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 700;
  transition: background-color 0.2s ease, color 0.2s ease, opacity 0.2s ease;
}

.fw-card:hover .fw-zoom-chip,
.fw-founder-card:hover .fw-zoom-chip {
  background: #a67c35;
  color: #1f0e14;
}

.fw-card-caption {
  padding: 14px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  background-color: #ffffff;
}

.fw-card-names {
  font-size: 0.94rem;
  font-weight: 700;
  color: #481d29;
  line-height: 1.5;
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 5px;
}

html[lang='km'] .fw-card-names {
  font-size: 0.92rem;
  line-height: 1.72;
}

.fw-amp {
  color: #a67c35;
  font-weight: 700;
  font-size: 0.86rem;
}

.fw-card-sub {
  font-size: 0.79rem;
  color: #746469;
  line-height: 1.55;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

html[lang='km'] .fw-card-sub {
  line-height: 1.72;
}

@media (max-width: 1024px) {
  .fw-masonry {
    column-count: 2;
    column-gap: 16px;
  }

  .fw-card {
    margin-bottom: 16px;
  }
}

@media (max-width: 860px) {
  .fw-wrap {
    gap: 48px;
  }

  .fw-intro-split {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .fw-founder-col {
    order: -1;
  }

  .fw-founder-card {
    max-width: 340px;
  }
}

@media (max-width: 560px) {
  .fw-masonry {
    column-count: 1;
  }

  .fw-card-caption {
    padding: 13px 14px 15px;
  }
}
</style>
