<script setup>
import { computed, ref, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import { businessUnits, getBusinessUnitBySlug } from '@/data/cms/businessUnits'
import { wellnessRetreatCollection } from '@/data/cms/resortExperiencesMedia'
import { recordingStudioCategories } from '@/data/cms/davitraMediaContent'
import { useSiteLocale } from '@/composables/useSiteLocale'
import { useScrollReveal } from '@/composables/useScrollReveal'
import WellnessRetreatCollection from '@/components/WellnessRetreatCollection.vue'
import DavitraInstitutePage from '@/components/DavitraInstitutePage.vue'
import MediaCategoryGallery from '@/components/MediaCategoryGallery.vue'

const route = useRoute()
const { isKhmer, t, lp } = useSiteLocale()
const unitRoot = ref(null)

const unit = computed(() => getBusinessUnitBySlug(route.params.slug) || businessUnits[0])
const { revealReady } = useScrollReveal(unitRoot, { watchSource: () => route.params.slug })

const relatedUnits = computed(() =>
  (unit.value.relatedUnits || [])
    .map((slug) => getBusinessUnitBySlug(slug))
    .filter(Boolean),
)

watchEffect(() => {
  if (typeof document !== 'undefined' && unit.value) {
    document.title = `${t(unit.value.name)} — ${t(globalSettings.brand.name)}`
  }
})
</script>

<template>
  <!-- DAVITRA INSTITUTE: STRICTLY USER-PROVIDED CONTENT & PHOTOS -->
  <DavitraInstitutePage v-if="unit.slug === 'davitra-institute'" />

  <!-- KOH SLAKET WELLNESS: STRICTLY WELLNESS PDF CONTENT & PHOTOS -->
  <div
    v-else-if="unit.slug === 'wellness'"
    class="unit-template"
    :style="{ '--unit-accent': unit.accentColor }"
  >
    <section class="u-hero">
      <div class="u-hero-bg" aria-hidden="true">
        <img :src="unit.hero.image" :alt="t(unit.name)" />
        <div class="u-hero-scrim"></div>
      </div>

      <div class="container u-hero-inner">
        <nav class="u-breadcrumb" aria-label="Breadcrumb">
          <RouterLink :to="lp('')">{{ t(globalSettings.brand.name) }}</RouterLink>
          <span>/</span>
          <RouterLink :to="lp('/business-units')">
            {{ isKhmer ? 'អង្គភាពអាជីវកម្ម' : 'Our Business Units' }}
          </RouterLink>
          <span>/</span>
          <span>{{ t(unit.name) }}</span>
        </nav>

        <h1>{{ t(wellnessRetreatCollection.title) }}</h1>
        <p class="u-positioning">{{ t(wellnessRetreatCollection.subtitle) }}</p>
      </div>
    </section>

    <WellnessRetreatCollection :logo="unit.logo" :logo-alt="t(unit.name)" />
  </div>

  <!-- EXTERNAL WEBSITE UNIT (e.g., Kou Preng Pret — Direct External Link Only) -->
  <div v-else-if="unit.externalUrl" class="unit-template unit-ext-page">
    <section class="section bg-white unit-ext-section">
      <div class="container unit-ext-box">
        <img v-if="unit.logo" :src="unit.logo" :alt="t(unit.name)" class="u-inline-logo" />
        <span class="u-center-eyebrow">{{ t(globalSettings.brand.name) }}</span>
        <h1>{{ t(unit.name) }}</h1>
        <p class="unit-ext-url">{{ unit.externalUrl }}</p>
        <a
          :href="unit.externalUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-burgundy"
        >
          {{ t(unit.ctaLabel) }} ↗
        </a>
      </div>
    </section>
  </div>

  <!-- OTHER BUSINESS UNITS -->
  <div
    v-else
    ref="unitRoot"
    class="unit-template"
    :class="{ 'reveal-ready': revealReady }"
    :style="{ '--unit-accent': unit.accentColor }"
  >
    <!-- MODULE 1: HERO -->
    <section class="u-hero">
      <div class="u-hero-bg" aria-hidden="true">
        <img :src="unit.hero.image" :alt="t(unit.hero.alt)" />
        <div class="u-hero-scrim"></div>
      </div>

      <div class="container u-hero-inner">
        <nav class="u-breadcrumb" aria-label="Breadcrumb">
          <RouterLink :to="lp('')">{{ t(globalSettings.brand.name) }}</RouterLink>
          <span>/</span>
          <RouterLink :to="lp('/business-units')">
            {{ isKhmer ? 'អង្គភាពអាជីវកម្ម' : 'Our Business Units' }}
          </RouterLink>
          <span>/</span>
          <span>Unit {{ unit.unitNumber }}</span>
        </nav>

        <h1>{{ t(unit.name) }}</h1>
        <p class="u-positioning">{{ t(unit.descriptor) }}</p>
        <p class="u-value-prop">{{ t(unit.hero.valueProp) }}</p>

        <div class="u-hero-actions">
          <a
            v-if="unit.externalUrl"
            :href="unit.externalUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-gold"
          >
            {{ t(unit.ctaLabel) }} ↗
          </a>
          <RouterLink v-else :to="lp(`/contact/${unit.enquiryType}`)" class="btn btn-gold">
            {{ t(unit.ctaLabel) }} →
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- MODULE 2: OVERVIEW (Clean Alternating Text-and-Photo Editorial Split — No Cards) -->
    <section class="section bg-white">
      <div class="container">
        <header class="u-ov-head" data-reveal>
          <img v-if="unit.logo" :src="unit.logo" :alt="t(unit.name)" class="u-inline-logo" />
          <span class="u-center-eyebrow">{{ t(unit.name) }}</span>
          <h2 class="u-sec-title">
            {{ isKhmer ? 'តួនាទី និងគុណតម្លៃក្នុងក្រុមអាជីវកម្ម កោះស្លាកែត' : 'Purpose, audiences and role inside Koh Slaket Group' }}
          </h2>
          <p class="u-ov-subtitle">{{ t(unit.descriptor) }}</p>
        </header>

        <div class="ov-splits">
          <!-- Row 1: Text Left, Photo Right -->
          <div class="ov-split-row">
            <div class="ov-split-text" data-reveal="left" style="--reveal-delay: 90ms">
              <p class="ov-lead-paragraph">{{ t(unit.overview.purpose) }}</p>
              <div class="ov-para-item">
                <h3>{{ isKhmer ? 'អតិថិជនគោលដៅ' : 'Who We Serve' }}</h3>
                <p>{{ t(unit.overview.audiences) }}</p>
              </div>
            </div>
            <div class="ov-split-media" data-reveal="media">
              <img
                :src="unit.gallery?.[0]?.image || unit.hero.image"
                :alt="unit.gallery?.[0] ? t(unit.gallery[0].caption) : t(unit.name)"
                loading="lazy"
              />
            </div>
          </div>

          <!-- Row 2: Photo Left, Text Right -->
          <div class="ov-split-row is-reversed">
            <div class="ov-split-text" data-reveal="right" style="--reveal-delay: 90ms">
              <div class="ov-para-item">
                <h3>{{ isKhmer ? 'តួនាទីក្នុងក្រុមអាជីវកម្ម' : 'Role Inside the Group' }}</h3>
                <p>{{ t(unit.overview.groupRole) }}</p>
              </div>
              <div class="ov-para-item">
                <h3>{{ isKhmer ? 'ចំណុចពិសេស' : 'What Sets Us Apart' }}</h3>
                <p>{{ t(unit.overview.differentiator) }}</p>
              </div>
            </div>
            <div class="ov-split-media" data-reveal="media">
              <img
                :src="unit.gallery?.[1]?.image || unit.featuredExperiences?.[0]?.image || unit.hero.image"
                :alt="unit.gallery?.[1] ? t(unit.gallery[1].caption) : t(unit.name)"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- MODULE 3: SERVICES (Open Editorial List — No Boxed Cards) -->
    <section class="section bg-ivory">
      <div class="container">
        <div class="u-sec-head" data-reveal>
          <span class="eyebrow">{{ isKhmer ? 'សេវាកម្មស្នូល' : 'Core Services' }}</span>
          <h2 class="u-sec-title">
            {{ isKhmer ? 'សេវាកម្ម និងកម្មវិធីសំខាន់ៗ' : 'Services and capabilities' }}
          </h2>
        </div>

        <div class="services-list">
          <RouterLink
            v-for="(srv, sIdx) in unit.services"
            :key="srv.code"
            :to="lp(srv.to)"
            class="srv-row"
            data-reveal
            :style="{ '--reveal-delay': `${(sIdx % 2) * 90}ms` }"
          >
            <span class="srv-code">{{ srv.code }}</span>
            <div class="srv-content">
              <div class="srv-head">
                <h3>{{ t(srv.title) }}</h3>
                <span class="srv-link-arrow" aria-hidden="true">→</span>
              </div>
              <p>{{ t(srv.description) }}</p>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- MODULE 4: FEATURED EXPERIENCES -->
    <section class="section bg-ivory">
      <div class="container">
        <div class="u-sec-head" data-reveal>
          <span class="eyebrow">{{ isKhmer ? 'បទពិសោធន៍លេចធ្លោ' : 'Featured Experiences' }}</span>
          <h2 class="u-sec-title">
            {{ isKhmer ? 'កម្មវិធី ទីតាំង និងសេវាកម្មលេចធ្លោ' : 'Highlighted venues, programmes and platforms' }}
          </h2>
        </div>

        <div class="feat-grid">
          <template v-for="(item, fIdx) in unit.featuredExperiences" :key="item.title.en">
            <a
              v-if="item.externalUrl"
              :href="item.externalUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="feat-card"
              data-reveal="media"
              :style="{ '--reveal-delay': `${fIdx * 100}ms` }"
            >
              <div class="feat-media">
                <img :src="item.image" :alt="t(item.title)" loading="lazy" />
              </div>
              <div class="feat-body">
                <span>{{ t(item.meta) }}</span>
                <h3>{{ t(item.title) }} <em aria-hidden="true">↗</em></h3>
              </div>
            </a>
            <RouterLink
              v-else
              :to="lp(item.to)"
              class="feat-card"
              data-reveal="media"
              :style="{ '--reveal-delay': `${fIdx * 100}ms` }"
            >
              <div class="feat-media">
                <img :src="item.image" :alt="t(item.title)" loading="lazy" />
              </div>
              <div class="feat-body">
                <span>{{ t(item.meta) }}</span>
                <h3>{{ t(item.title) }} <em aria-hidden="true">→</em></h3>
              </div>
            </RouterLink>
          </template>
        </div>
      </div>
    </section>

    <!-- MODULE 5: PROOF -->
    <section class="section bg-proof">
      <div class="container">
        <span class="eyebrow light">{{ isKhmer ? 'សមិទ្ធផល និងការទទួលស្គាល់' : 'Proof & Verified Facts' }}</span>
        <div class="proof-grid">
          <div v-for="stat in unit.proof" :key="stat.value" class="proof-card">
            <strong>{{ stat.value }}</strong>
            <span>{{ t(stat.label) }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- MODULE 6: GALLERY -->
    <section class="section bg-white">
      <div class="container">
        <MediaCategoryGallery
          v-if="unit.slug === 'media-entertainment'"
          :title="{ en: 'Recording Studio Gallery', km: 'វិចិត្រសាលរូបភាពស្ទូឌីយោថតសំឡេង' }"
          :categories="recordingStudioCategories"
          :initial-visible="12"
        />
        <template v-else>
          <span class="eyebrow" data-reveal>{{ isKhmer ? 'វិចិត្រសាលរូបភាព' : 'Gallery' }}</span>
          <h2 class="u-sec-title" data-reveal>{{ isKhmer ? 'រូបភាពបរិយាកាសជាក់ស្តែង' : 'Inside this business unit' }}</h2>

          <div class="gallery-grid">
            <figure
              v-for="(photo, gIdx) in unit.gallery"
              :key="photo.image + photo.caption.en"
              class="gal-figure"
              data-reveal="media"
              :style="{ '--reveal-delay': `${gIdx * 90}ms` }"
            >
              <img :src="photo.image" :alt="t(photo.caption)" loading="lazy" />
              <figcaption>{{ t(photo.caption) }}</figcaption>
            </figure>
          </div>
        </template>
      </div>
    </section>

    <!-- MODULE 7: RELATED CONTENT -->
    <section class="section bg-ivory">
      <div class="container">
        <span class="eyebrow">{{ isKhmer ? 'អង្គភាពពាក់ព័ន្ធ' : 'Related Across Koh Slaket Group' }}</span>
        <h2 class="u-sec-title">{{ isKhmer ? 'ស្វែងយល់ពីអង្គភាពផ្សេងទៀត' : 'Continue exploring the Group' }}</h2>

        <div class="related-grid">
          <template v-for="rel in relatedUnits" :key="rel.slug">
            <a
              v-if="rel.externalUrl"
              :href="rel.externalUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="rel-card"
            >
              <span class="rel-num">Unit {{ rel.unitNumber }}</span>
              <h3>{{ t(rel.name) }}</h3>
              <p>{{ t(rel.descriptor) }}</p>
              <span class="rel-cta">{{ t(rel.ctaLabel) }} ↗</span>
            </a>
            <RouterLink
              v-else
              :to="lp(`/business-units/${rel.slug}`)"
              class="rel-card"
            >
              <span class="rel-num">Unit {{ rel.unitNumber }}</span>
              <h3>{{ t(rel.name) }}</h3>
              <p>{{ t(rel.descriptor) }}</p>
              <span class="rel-cta">{{ t(rel.ctaLabel) }} →</span>
            </RouterLink>
          </template>
        </div>
      </div>
    </section>

    <!-- MODULE 8: CONTACT (Preselected Unit Enquiry Routed to Responsible Team) -->
    <section class="section bg-white">
      <div class="container">
        <div class="unit-contact-box">
          <div>
            <span class="eyebrow light">{{ t(unit.enquiryOwner) }}</span>
            <h2>
              {{
                isKhmer
                  ? `ទាក់ទងផ្ទាល់ទៅកាន់ ${t(unit.name)}`
                  : `Direct enquiry for ${t(unit.name)}`
              }}
            </h2>
            <p>{{ t(globalSettings.contact.responseSla) }}</p>
          </div>
          <div class="unit-contact-actions">
            <RouterLink :to="lp(`/contact/${unit.enquiryType}`)" class="btn btn-gold">
              {{ isKhmer ? 'បើកទម្រង់សំណួរអង្គភាពនេះ' : 'Open Preselected Enquiry Form' }} →
            </RouterLink>
            <a
              v-if="unit.externalUrl"
              :href="unit.externalUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-outline-ivory"
            >
              {{ t(unit.ctaLabel) }} ↗
            </a>
          </div>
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

.bg-proof {
  background-color: var(--unit-accent, #481d29);
  color: #ffffff;
}

.unit-ext-section {
  min-height: 62vh;
  display: flex;
  align-items: center;
}

.unit-ext-box {
  max-width: 680px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.unit-ext-box h1 {
  font-size: clamp(1.65rem, 3.4vw, 2.5rem);
  color: #481d29;
}

.unit-ext-url {
  font-size: 0.94rem;
  color: #7f5a1b;
  font-weight: 600;
  margin-bottom: 6px;
}

.eyebrow.light {
  color: #e2be76;
}

.eyebrow.light::before {
  background-color: #e2be76;
}

.u-sec-head {
  max-width: 760px;
  margin-bottom: 34px;
}

.u-sec-title {
  font-size: clamp(1.7rem, 3vw, 2.45rem);
  color: #481d29;
  margin: 10px 0 0;
  line-height: 1.24;
  letter-spacing: -0.015em;
}

.u-sec-head + * {
  margin-top: 0;
}

.u-hero {
  position: relative;
  margin-top: calc(var(--header-offset, 94px) * -1);
  min-height: 60vh;
  display: flex;
  align-items: flex-end;
  padding: calc(var(--header-offset, 94px) + 52px) 0 60px;
  background-color: #2f121a;
  color: #ffffff;
  border-bottom: 3px solid #a67c35;
  overflow: hidden;
}

@media (max-width: 1240px) {
  .u-hero {
    padding: calc(var(--header-offset, 82px) + 42px) 0 50px;
  }
}

.u-hero-bg {
  position: absolute;
  inset: 0;
}

.u-hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.u-hero-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(18, 10, 14, 0.14) 0%,
    rgba(18, 10, 14, 0.08) 44%,
    rgba(28, 12, 18, 0.6) 100%
  );
}

.u-hero-inner {
  position: relative;
  z-index: 2;
  max-width: 820px;
  text-shadow: 0 2px 16px rgba(0, 0, 0, 0.55);
}

.u-breadcrumb {
  display: flex;
  gap: 8px;
  font-size: 0.8rem;
  color: rgba(247, 242, 232, 0.82);
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.u-breadcrumb a:hover {
  color: #e2be76;
}

.u-ov-head {
  text-align: center;
  max-width: 780px;
  margin: 0 auto 64px;
}

.u-inline-logo {
  height: 76px;
  width: auto;
  object-fit: contain;
  margin: 0 auto 18px;
  display: block;
}

.u-center-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #7f5a1b;
}

.u-center-eyebrow::before,
.u-center-eyebrow::after {
  content: '';
  width: 24px;
  height: 1.5px;
  background-color: #a67c35;
}

html[lang='km'] .u-center-eyebrow {
  letter-spacing: 0.02em;
  text-transform: none;
  font-size: 0.86rem;
}

.u-ov-head .u-sec-title {
  margin: 12px 0 8px;
}

.u-ov-subtitle {
  font-size: clamp(1rem, 1.7vw, 1.14rem);
  font-weight: 700;
  color: #8f6823;
}

.u-hero h1 {
  font-size: clamp(1.75rem, 4.4vw, 3.4rem);
  color: #ffffff;
  margin-bottom: 10px;
  text-wrap: balance;
}

html[lang='km'] .u-hero h1 {
  font-size: clamp(1.48rem, 3.8vw, 2.7rem);
  line-height: 1.48;
}

.u-positioning {
  font-size: 1.08rem;
  font-weight: 700;
  color: #e2be76;
  margin-bottom: 12px;
}

.u-value-prop {
  font-size: 1rem;
  color: rgba(247, 242, 232, 0.92);
  margin-bottom: 24px;
}

.ov-splits {
  display: flex;
  flex-direction: column;
  gap: 68px;
}

.ov-split-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(32px, 5vw, 72px);
  align-items: center;
}

.ov-split-row.is-reversed .ov-split-media {
  order: -1;
}

.ov-split-text {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.ov-lead-paragraph {
  font-size: clamp(1rem, 1.3vw, 1.1rem);
  color: #3a2029;
  line-height: 1.9;
}

html[lang='km'] .ov-lead-paragraph {
  line-height: 2;
}

.ov-split-media {
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: 4px;
  background-color: #f3eee5;
}

.ov-split-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.ov-para-item h3 {
  font-size: 0.8rem;
  font-family: inherit;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #8c6623;
  margin-bottom: 8px;
}

html[lang='km'] .ov-para-item h3 {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.92rem;
}

.ov-para-item p {
  font-size: 0.96rem;
  color: #4a3a40;
  line-height: 1.88;
}

html[lang='km'] .ov-para-item p {
  line-height: 1.98;
}

.services-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 48px;
  border-top: 1px solid rgba(72, 29, 41, 0.14);
}

.srv-row {
  display: grid;
  grid-template-columns: 42px 1fr;
  gap: 16px;
  padding: 26px 0;
  border-bottom: 1px solid rgba(72, 29, 41, 0.12);
  align-items: start;
  transition: opacity 0.2s ease;
}

.srv-code {
  font-family: var(--font-display-en);
  font-size: 0.95rem;
  font-weight: 700;
  color: #a67c35;
  padding-top: 4px;
}

.srv-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 8px;
}

.srv-content h3 {
  font-size: 1.24rem;
  color: #481d29;
  line-height: 1.35;
  transition: color 0.2s ease;
}

.srv-row:hover .srv-content h3 {
  color: #8c6623;
}

.srv-content p {
  font-size: 0.94rem;
  color: #524349;
  line-height: 1.82;
}

.srv-link-arrow {
  flex-shrink: 0;
  font-size: 1rem;
  color: #a67c35;
  transition: transform 0.2s ease;
}

.srv-row:hover .srv-link-arrow {
  transform: translateX(5px);
}

.feat-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(270px, 100%), 1fr));
  gap: 24px;
}

.feat-card {
  background-color: #ffffff;
  border: 1px solid rgba(166, 124, 53, 0.22);
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 10px 26px rgba(72, 29, 41, 0.05);
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}

.feat-card:hover {
  transform: translateY(-5px);
  border-color: rgba(166, 124, 53, 0.55);
  box-shadow: 0 18px 38px rgba(72, 29, 41, 0.1);
}

.feat-media {
  overflow: hidden;
  background-color: #2f121a;
}

.feat-card img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.feat-card:hover img {
  transform: scale(1.05);
}

.feat-body {
  padding: 20px 22px 22px;
}

.feat-body span {
  display: inline-block;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #8c6623;
}

html[lang='km'] .feat-body span {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.82rem;
}

.feat-body h3 {
  font-size: 1.24rem;
  color: #481d29;
  margin-top: 6px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.feat-body h3 em {
  font-style: normal;
  color: #a67c35;
  transition: transform 0.2s ease;
}

.feat-card:hover .feat-body h3 em {
  transform: translateX(4px);
}

.proof-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr));
  gap: 18px;
  margin-top: 24px;
}

.proof-card {
  padding: 24px 22px;
  border-radius: 16px;
  background: linear-gradient(160deg, rgba(255, 255, 255, 0.11) 0%, rgba(255, 255, 255, 0.04) 100%);
  border: 1px solid rgba(226, 190, 118, 0.3);
}

.proof-card strong {
  display: block;
  font-family: var(--font-display-en);
  font-size: clamp(1.7rem, 2.6vw, 2.05rem);
  color: #e2be76;
  margin-bottom: 6px;
}

.proof-card span {
  font-size: 0.88rem;
  color: rgba(247, 242, 232, 0.92);
  line-height: 1.6;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr));
  gap: 20px;
}

.gal-figure {
  background-color: #faf7f1;
  border: 1px solid #e6dccb;
  border-radius: 16px;
  overflow: hidden;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.gal-figure:hover {
  transform: translateY(-3px);
  box-shadow: 0 14px 30px rgba(72, 29, 41, 0.08);
}

.gal-figure img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.gal-figure:hover img {
  transform: scale(1.04);
}

.gal-figure figcaption {
  padding: 14px 18px;
  font-size: 0.85rem;
  color: #52464c;
  line-height: 1.55;
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.rel-card {
  background-color: #ffffff;
  border: 1px solid #e6dccb;
  border-radius: 16px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  box-shadow: 0 6px 20px rgba(72, 29, 41, 0.04);
  transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
}

.rel-card:hover {
  transform: translateY(-4px);
  border-color: rgba(166, 124, 53, 0.55);
  box-shadow: 0 14px 30px rgba(72, 29, 41, 0.08);
}

.rel-num {
  display: inline-flex;
  align-self: flex-start;
  padding: 3px 10px;
  border-radius: 999px;
  background-color: #f7f1e3;
  font-size: 0.72rem;
  font-weight: 700;
  color: #7f5a1b;
}

.rel-card h3 {
  font-size: 1.2rem;
  color: #481d29;
  margin-top: 4px;
}

.rel-card p {
  font-size: 0.86rem;
  color: #52464c;
  line-height: 1.7;
}

.rel-cta {
  margin-top: auto;
  padding-top: 10px;
  font-size: 0.82rem;
  font-weight: 700;
  color: #481d29;
}

.unit-contact-box {
  background: linear-gradient(135deg, #481d29 0%, #34131c 100%);
  color: #ffffff;
  border-radius: 18px;
  padding: 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}

.unit-contact-box h2 {
  font-size: clamp(1.5rem, 2.8vw, 2.15rem);
  color: #ffffff;
  margin: 10px 0 8px;
}

.unit-contact-box p {
  color: rgba(247, 242, 232, 0.86);
}

.unit-contact-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

@media (max-width: 980px) {
  .related-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 860px) {
  .ov-splits {
    gap: 44px;
  }

  .ov-split-row {
    grid-template-columns: 1fr;
    gap: 22px;
  }

  .ov-split-media,
  .ov-split-row.is-reversed .ov-split-media {
    order: -1;
  }
}

@media (max-width: 768px) {
  .u-hero {
    min-height: 52vh;
    padding: calc(var(--header-offset, 82px) + 34px) 0 42px;
  }

  .services-list {
    grid-template-columns: 1fr;
  }

  .unit-contact-box {
    padding: 28px 22px;
  }
}

@media (max-width: 640px) {
  .u-hero {
    min-height: auto;
    padding: calc(var(--header-offset, 74px) + 28px) 0 38px;
  }

  .u-positioning {
    font-size: 0.96rem;
  }

  .u-ov-head {
    margin-bottom: 42px;
  }

  .u-inline-logo {
    height: 62px;
  }

  .u-value-prop {
    font-size: 0.92rem;
  }

  .related-grid {
    grid-template-columns: 1fr;
  }

  .srv-row {
    grid-template-columns: 32px 1fr;
    gap: 12px;
    padding: 20px 0;
  }

  .rel-card,
  .proof-card {
    padding: 20px 18px;
  }

  .unit-contact-box {
    padding: 24px 18px;
    border-radius: 16px;
  }
}

@media (max-width: 480px) {
  .u-hero-actions .btn,
  .unit-contact-actions,
  .unit-contact-actions .btn {
    width: 100%;
  }

  .unit-contact-actions {
    flex-direction: column;
  }
}
</style>
