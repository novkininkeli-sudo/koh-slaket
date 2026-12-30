<script setup>
import { computed, nextTick, onMounted, ref, watch, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import { businessUnits, getBusinessUnitBySlug } from '@/data/cms/businessUnits'
import { wellnessRetreatCollection } from '@/data/cms/resortExperiencesMedia'
import { useSiteLocale } from '@/composables/useSiteLocale'
import { useScrollReveal } from '@/composables/useScrollReveal'
import WellnessRetreatCollection from '@/components/WellnessRetreatCollection.vue'
import DavitraInstitutePage from '@/components/DavitraInstitutePage.vue'
import MediaEntertainmentPage from '@/components/MediaEntertainmentPage.vue'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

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

const galleryViewerOpen = ref(false)
const galleryViewerIndex = ref(0)

const wellnessVideoRef = ref(null)
const isVideoReady = ref(false)

function ensureWellnessVideoPlays() {
  if (unit.value?.slug !== 'wellness') return
  nextTick(() => {
    const el = wellnessVideoRef.value
    if (!el) return
    el.muted = true
    const p = el.play()
    if (p && typeof p.catch === 'function') {
      p.catch(() => {})
    }
  })
}

onMounted(() => {
  ensureWellnessVideoPlays()
})

watch(
  () => unit.value?.slug,
  (slug) => {
    if (slug === 'wellness') {
      isVideoReady.value = false
      ensureWellnessVideoPlays()
    }
  },
)

const galleryViewerItems = computed(() =>
  (unit.value.gallery || []).map((photo, idx) => ({
    id: `${unit.value.slug}-gal-${idx}`,
    src: photo.image,
    alt: t(photo.caption),
    caption: t(photo.caption),
    eyebrow: t(unit.value.name),
  })),
)

function openGalleryViewer(idx) {
  galleryViewerIndex.value = idx
  galleryViewerOpen.value = true
}

function closeGalleryViewer() {
  galleryViewerOpen.value = false
}

watchEffect(() => {
  if (typeof document !== 'undefined' && unit.value) {
    document.title = `${t(unit.value.name)} — ${t(globalSettings.brand.name)}`
  }
})
</script>

<template>
  <!-- DAVITRA INSTITUTE: STRICTLY USER-PROVIDED CONTENT & PHOTOS -->
  <DavitraInstitutePage v-if="unit.slug === 'davitra-institute'" />

  <!-- DAVITRA MEDIA & KOH SLAKET STUDIOS: BESPOKE EDITORIAL MEDIA PAGE -->
  <MediaEntertainmentPage v-else-if="unit.slug === 'media-entertainment'" :unit="unit" />

  <!-- KOH SLAKET WELLNESS: STRICTLY WELLNESS PDF CONTENT & PHOTOS -->
  <div
    v-else-if="unit.slug === 'wellness'"
    class="unit-template"
    :style="{ '--unit-accent': unit.accentColor }"
  >
    <section class="u-hero u-hero-video-section has-hero-logo-left is-wellness-hero">
      <div class="u-hero-bg" aria-hidden="true">
        <img :src="unit.hero.image" :alt="t(unit.name)" class="u-hero-poster-fallback" />
        <video
          ref="wellnessVideoRef"
          class="u-hero-video"
          :class="{ 'is-ready': isVideoReady }"
          src="/videos/wellness-hero.mp4"
          :poster="unit.hero.image"
          autoplay
          muted
          loop
          playsinline
          preload="auto"
          @canplay="isVideoReady = true"
          @playing="isVideoReady = true"
        />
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

        <div class="u-hero-lockup is-wide-logo">
          <div v-if="unit.logo" class="u-hero-logo-plaque">
            <img :src="unit.logo" :alt="t(unit.name)" class="u-hero-logo-wide" />
          </div>

          <h1 class="u-hero-title">{{ t(wellnessRetreatCollection.title) }}</h1>

          <div class="u-hero-details">
            <p class="u-positioning">{{ t(wellnessRetreatCollection.subtitle) }}</p>
          </div>
        </div>
      </div>
    </section>

    <WellnessRetreatCollection />
  </div>

  <!-- EXTERNAL WEBSITE UNIT (e.g., KouPrenGPret — Direct External Link Only) -->
  <div v-else-if="unit.externalUrl" class="unit-template unit-ext-page">
    <section class="section bg-white unit-ext-section">
      <div class="container unit-ext-box">
        <img v-if="unit.logo" :src="unit.logo" :alt="t(unit.name)" class="u-inline-logo" />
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
    <section
      class="u-hero"
      :class="{ 'has-hero-logo-left': unit.logo && unit.heroLogoPosition === 'left' }"
    >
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
          <span>{{ t(unit.shortName) }}</span>
        </nav>

        <div v-if="unit.logo && unit.heroLogoPosition === 'left'" class="u-hero-lockup">
          <div class="u-hero-logo-wrap">
            <img :src="unit.logo" :alt="t(unit.name)" class="u-hero-logo" />
          </div>

          <h1 class="u-hero-title">{{ t(unit.name) }}</h1>

          <div class="u-hero-details">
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
        </div>

        <template v-else>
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
        </template>
      </div>
    </section>

    <!-- MODULE 2: OVERVIEW (Clean Alternating Text-and-Photo Editorial Split — No Cards) -->
    <section class="section bg-white">
      <div class="container">
        <header class="u-ov-head" data-reveal>
          <img
            v-if="unit.logo && unit.heroLogoPosition !== 'left'"
            :src="unit.logo"
            :alt="t(unit.name)"
            class="u-inline-logo"
          />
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

    <!-- MODULE 4: FEATURED EXPERIENCES (Open Editorial Photo Columns — No Boxed Cards) -->
    <section class="section bg-white">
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
              class="feat-item"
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
              class="feat-item"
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

    <!-- MODULE 5: PROOF (Open Hairline Editorial Metrics) -->
    <section class="section bg-proof">
      <div class="container">
        <span class="eyebrow light" data-reveal>{{ isKhmer ? 'សមិទ្ធផល និងការទទួលស្គាល់' : 'Proof & Verified Facts' }}</span>
        <div class="proof-grid">
          <div
            v-for="(stat, pIdx) in unit.proof"
            :key="stat.value"
            class="proof-item"
            :class="{ 'is-long-val': String(stat.value || '').length > 12 }"
            data-reveal
            :style="{ '--reveal-delay': `${pIdx * 80}ms` }"
          >
            <strong>{{ stat.value }}</strong>
            <span>{{ t(stat.label) }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- MODULE 6: GALLERY (Open Editorial Photography + Vertical Lightbox) -->
    <section class="section bg-white">
      <div class="container">
        <div class="u-sec-head" data-reveal>
          <span class="eyebrow">{{ isKhmer ? 'វិចិត្រសាលរូបភាព' : 'Gallery' }}</span>
          <h2 class="u-sec-title">{{ isKhmer ? 'រូបភាពបរិយាកាសជាក់ស្តែង' : 'Inside this business unit' }}</h2>
        </div>

        <div class="gallery-grid">
          <figure
            v-for="(photo, gIdx) in unit.gallery"
            :key="photo.image + photo.caption.en"
            class="gal-figure"
            role="button"
            tabindex="0"
            data-reveal="media"
            :style="{ '--reveal-delay': `${gIdx * 90}ms` }"
            @click="openGalleryViewer(gIdx)"
            @keydown.enter.prevent="openGalleryViewer(gIdx)"
            @keydown.space.prevent="openGalleryViewer(gIdx)"
          >
            <div class="gal-media">
              <img :src="photo.image" :alt="t(photo.caption)" loading="lazy" />
            </div>
            <figcaption>{{ t(photo.caption) }}</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- MODULE 7: RELATED CONTENT (Open Editorial Showcases With Real Visuals — Zero Boxed Cards) -->
    <section class="section bg-ivory">
      <div class="container">
        <div class="u-sec-head" data-reveal>
          <span class="eyebrow">{{ isKhmer ? 'អង្គភាពពាក់ព័ន្ធ' : 'Related Across Koh Slaket Group' }}</span>
          <h2 class="u-sec-title">{{ isKhmer ? 'ស្វែងយល់ពីអង្គភាពផ្សេងទៀត' : 'Continue exploring the Group' }}</h2>
        </div>

        <div class="related-grid">
          <template v-for="(rel, rIdx) in relatedUnits" :key="rel.slug">
            <a
              v-if="rel.externalUrl"
              :href="rel.externalUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="rel-item"
              data-reveal="media"
              :style="{ '--reveal-delay': `${rIdx * 100}ms` }"
            >
              <div class="rel-media" :class="{ 'is-logo-media': rel.hero.isLogo }">
                <img :src="rel.hero.image" :alt="t(rel.hero.alt)" loading="lazy" />
              </div>
              <div class="rel-body">
                <span class="rel-kicker">{{ t(rel.shortName) }}</span>
                <h3>{{ t(rel.name) }}</h3>
                <p>{{ t(rel.descriptor) }}</p>
                <span class="rel-cta">
                  {{ t(rel.ctaLabel) }} <em aria-hidden="true">↗</em>
                </span>
              </div>
            </a>
            <RouterLink
              v-else
              :to="lp(`/business-units/${rel.slug}`)"
              class="rel-item"
              data-reveal="media"
              :style="{ '--reveal-delay': `${rIdx * 100}ms` }"
            >
              <div class="rel-media" :class="{ 'is-logo-media': rel.hero.isLogo }">
                <img :src="rel.hero.image" :alt="t(rel.hero.alt)" loading="lazy" />
              </div>
              <div class="rel-body">
                <span class="rel-kicker">{{ t(rel.shortName) }}</span>
                <h3>{{ t(rel.name) }}</h3>
                <p>{{ t(rel.descriptor) }}</p>
                <span class="rel-cta">
                  {{ t(rel.ctaLabel) }} <em aria-hidden="true">→</em>
                </span>
              </div>
            </RouterLink>
          </template>
        </div>
      </div>
    </section>

    <!-- MODULE 8: CONTACT (Preselected Unit Enquiry Routed to Responsible Team) -->
    <section class="section bg-white">
      <div class="container">
        <div class="unit-contact-box" data-reveal>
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

    <BaseVerticalImageViewer
      :open="galleryViewerOpen"
      :items="galleryViewerItems"
      :initial-index="galleryViewerIndex"
      :title="t(unit.name)"
      @close="closeGalleryViewer"
    />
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

.unit-ext-box .u-inline-logo {
  height: clamp(128px, 28vw, 176px);
  width: auto;
  margin-bottom: 8px;
  filter: drop-shadow(0 12px 24px rgba(72, 29, 41, 0.14));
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
  margin-bottom: 40px;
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
  min-height: min(84svh, max(340px, 50vw));
  display: flex;
  align-items: flex-end;
  padding: 56px 0 48px;
  background-color: #2f121a;
  color: #ffffff;
  border-bottom: 3px solid #a67c35;
  overflow: hidden;
}

@media (max-width: 1240px) {
  .u-hero {
    padding: 44px 0 42px;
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
  object-position: center 46%;
}

.u-hero-poster-fallback {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.u-hero-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center center;
  display: block;
  opacity: 0;
  transition: opacity 0.65s ease;
}

.u-hero-video.is-ready {
  opacity: 1;
}

.u-hero-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(18, 10, 14, 0.04) 0%,
    rgba(18, 10, 14, 0.05) 52%,
    rgba(24, 10, 15, 0.64) 100%
  );
}

.u-hero-inner {
  position: relative;
  z-index: 2;
  max-width: 820px;
  text-shadow: 0 2px 16px rgba(0, 0, 0, 0.55);
}

.u-hero.has-hero-logo-left .u-hero-scrim {
  background: linear-gradient(
    180deg,
    rgba(20, 8, 12, 0.14) 0%,
    rgba(20, 8, 12, 0.28) 46%,
    rgba(22, 8, 13, 0.78) 100%
  );
}

.u-hero.has-hero-logo-left .u-hero-inner {
  max-width: 1120px;
}

.u-hero-lockup {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  grid-template-areas:
    'logo title'
    'logo details';
  column-gap: clamp(24px, 3.4vw, 46px);
  row-gap: 4px;
  align-items: start;
}

.u-hero-logo-wrap {
  grid-area: logo;
  align-self: center;
  width: clamp(134px, 15vw, 196px);
  height: clamp(134px, 15vw, 196px);
  border-radius: 50%;
  padding: 4px;
  background: linear-gradient(
    145deg,
    rgba(248, 228, 174, 0.96) 0%,
    rgba(182, 136, 56, 0.86) 52%,
    rgba(232, 202, 137, 0.94) 100%
  );
  box-shadow:
    0 18px 42px rgba(12, 4, 8, 0.56),
    0 0 0 6px rgba(232, 202, 137, 0.16),
    0 0 28px rgba(226, 190, 118, 0.24);
  flex-shrink: 0;
}

.u-hero-logo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
  display: block;
}

.u-hero-lockup.is-wide-logo {
  align-items: center;
}

.u-hero-logo-plaque {
  grid-area: logo;
  align-self: center;
  width: clamp(192px, 21vw, 272px);
  padding: 15px 20px;
  border-radius: 16px;
  background: linear-gradient(
    155deg,
    rgba(255, 252, 245, 0.96) 0%,
    rgba(246, 237, 220, 0.93) 100%
  );
  border: 1.5px solid rgba(232, 202, 137, 0.88);
  box-shadow:
    0 18px 42px rgba(12, 4, 8, 0.48),
    0 0 0 5px rgba(232, 202, 137, 0.16),
    inset 0 1px 0 rgba(255, 255, 255, 0.92);
  flex-shrink: 0;
}

.u-hero-logo-wide {
  width: 100%;
  height: auto;
  object-fit: contain;
  display: block;
}

.is-wellness-hero .u-hero-title {
  margin-bottom: 6px;
}

.is-wellness-hero .u-positioning {
  margin-bottom: 0;
}

.u-hero-title {
  grid-area: title;
}

.u-hero-details {
  grid-area: details;
  max-width: 740px;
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
  overflow: visible;
}

.u-inline-logo {
  height: 84px;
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
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.84rem;
  font-weight: 600;
}

.u-ov-head .u-sec-title {
  margin: 12px 0 8px;
}

html[lang='km'] .u-ov-head .u-sec-title {
  font-size: clamp(1.18rem, 2.3vw, 1.82rem);
  line-height: 1.65;
  font-weight: 400;
}

.u-ov-subtitle {
  display: block;
  font-size: clamp(1rem, 1.7vw, 1.14rem);
  font-weight: 700;
  line-height: 1.58;
  color: #8f6823;
  white-space: normal;
  overflow: visible;
  overflow-wrap: break-word;
}

html[lang='km'] .u-ov-subtitle {
  font-size: clamp(0.9rem, 1.4vw, 1.02rem);
  font-weight: 600;
  line-height: 1.78;
}

.u-hero h1 {
  font-size: clamp(1.75rem, 4.4vw, 3.4rem);
  color: #ffffff;
  margin-bottom: 10px;
  text-wrap: balance;
}

html[lang='km'] .u-hero h1 {
  font-size: clamp(1.32rem, 3.2vw, 2.35rem);
  line-height: 1.62;
  font-weight: 400;
}

.u-positioning {
  font-size: 1.08rem;
  font-weight: 700;
  color: #e2be76;
  margin-bottom: 12px;
}

html[lang='km'] .u-positioning {
  font-size: 0.96rem;
  font-weight: 600;
  line-height: 1.65;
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
  border-top: 1px solid rgba(166, 124, 53, 0.28);
}

.srv-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  padding: 26px 0;
  border-bottom: 1px solid rgba(166, 124, 53, 0.22);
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

html[lang='km'] .srv-content h3,
html[lang='km'] .feat-body h3,
html[lang='km'] .rel-body h3 {
  font-size: 1.04rem;
  line-height: 1.62;
  font-weight: 400;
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
  grid-template-columns: repeat(auto-fit, minmax(min(290px, 100%), 1fr));
  gap: clamp(26px, 3.2vw, 40px);
}

.feat-item {
  display: flex;
  flex-direction: column;
}

.feat-media {
  overflow: hidden;
  border-radius: 4px;
  background-color: #f3eee5;
  aspect-ratio: 16 / 10;
}

.feat-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.feat-item:hover .feat-media img {
  transform: scale(1.045);
}

.feat-body {
  padding-top: 16px;
}

.feat-body span {
  display: inline-block;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #8c6623;
}

html[lang='km'] .feat-body span {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.84rem;
}

.feat-body h3 {
  font-size: 1.26rem;
  color: #481d29;
  margin-top: 6px;
  line-height: 1.35;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  transition: color 0.2s ease;
}

.feat-item:hover .feat-body h3 {
  color: #8c6623;
}

.feat-body h3 em {
  font-style: normal;
  color: #a67c35;
  flex-shrink: 0;
  transition: transform 0.22s ease;
}

.feat-item:hover .feat-body h3 em {
  transform: translateX(5px);
}

.proof-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(210px, 100%), 1fr));
  gap: clamp(24px, 3vw, 40px);
  margin-top: 28px;
}

.proof-item {
  padding-top: 22px;
  border-top: 1px solid rgba(212, 172, 94, 0.52);
}

.proof-item strong {
  display: block;
  font-family: var(--font-display-en);
  font-size: clamp(1.85rem, 2.8vw, 2.25rem);
  font-weight: 700;
  color: #e8ca89;
  margin-bottom: 8px;
  line-height: 1.15;
}

.proof-item.is-long-val strong {
  font-size: clamp(1.08rem, 1.45vw, 1.38rem);
  white-space: nowrap;
  line-height: 1.35;
}

.proof-item span {
  display: block;
  font-size: 0.9rem;
  color: rgba(232, 202, 137, 0.9);
  line-height: 1.65;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));
  gap: clamp(24px, 3vw, 34px);
}

.gal-figure {
  cursor: pointer;
  display: flex;
  flex-direction: column;
}

.gal-media {
  overflow: hidden;
  border-radius: 4px;
  background-color: #f3eee5;
  aspect-ratio: 16 / 10;
}

.gal-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.gal-figure:hover .gal-media img {
  transform: scale(1.045);
}

.gal-figure figcaption {
  padding-top: 12px;
  font-size: 0.88rem;
  color: #524349;
  line-height: 1.6;
  transition: color 0.2s ease;
}

.gal-figure:hover figcaption {
  color: #481d29;
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(26px, 3.4vw, 42px);
}

.rel-item {
  display: flex;
  flex-direction: column;
}

.rel-media {
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: 4px;
  background-color: #ebe3d5;
}

.rel-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.rel-media.is-logo-media {
  background-color: #ffffff;
  border: 1px solid rgba(72, 29, 41, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 22px;
}

.rel-media.is-logo-media img {
  object-fit: contain;
}

.rel-item:hover .rel-media img {
  transform: scale(1.045);
}

.rel-item:hover .rel-media.is-logo-media img {
  transform: scale(1.03);
}

.rel-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding-top: 18px;
}

.rel-kicker {
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #8c6623;
}

html[lang='km'] .rel-kicker {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.84rem;
}

.rel-body h3 {
  font-size: 1.28rem;
  color: #481d29;
  margin-top: 8px;
  line-height: 1.32;
  transition: color 0.2s ease;
}

.rel-item:hover .rel-body h3 {
  color: #8c6623;
}

.rel-body p {
  font-size: 0.9rem;
  color: #524349;
  line-height: 1.75;
  margin-top: 8px;
}

html[lang='km'] .rel-body p {
  line-height: 1.9;
}

.rel-cta {
  margin-top: auto;
  padding-top: 16px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  align-self: flex-start;
  font-size: 0.86rem;
  font-weight: 700;
  color: #481d29;
  border-bottom: 1px solid rgba(72, 29, 41, 0.24);
  padding-bottom: 3px;
  transition: color 0.2s ease, border-color 0.2s ease;
}

.rel-cta em {
  font-style: normal;
  color: #a67c35;
  transition: transform 0.22s ease;
}

.rel-item:hover .rel-cta {
  color: #8c6623;
  border-bottom-color: #a67c35;
}

.rel-item:hover .rel-cta em {
  transform: translateX(4px);
}

.unit-contact-box {
  background: linear-gradient(135deg, #481d29 0%, #34131c 100%);
  color: #ffffff;
  border-radius: 6px;
  border-top: 3px solid #a67c35;
  padding: 44px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}

.unit-contact-box h2 {
  font-size: clamp(1.5rem, 2.8vw, 2.15rem);
  color: #e8ca89;
  margin: 10px 0 8px;
}

.unit-contact-box p {
  color: rgba(232, 202, 137, 0.88);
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
    min-height: clamp(300px, 48svh, 400px);
    padding: 46px 0 34px;
  }

  .u-hero-scrim {
    background: linear-gradient(
      180deg,
      rgba(32, 12, 18, 0.38) 0%,
      rgba(30, 11, 17, 0.66) 44%,
      rgba(22, 8, 13, 0.92) 100%
    );
  }

  .u-hero-inner {
    text-shadow: 0 2px 16px rgba(12, 4, 8, 0.86), 0 1px 3px rgba(0, 0, 0, 0.72);
  }

  .u-hero.has-hero-logo-left .u-hero-scrim {
    background: linear-gradient(
      180deg,
      rgba(32, 12, 18, 0.42) 0%,
      rgba(30, 11, 17, 0.68) 44%,
      rgba(22, 8, 13, 0.92) 100%
    );
  }

  .u-hero-lockup {
    column-gap: 20px;
  }

  .u-hero-logo-wrap {
    width: clamp(104px, 16vw, 132px);
    height: clamp(104px, 16vw, 132px);
  }

  .u-hero-logo-plaque {
    width: clamp(150px, 24vw, 198px);
    padding: 11px 14px;
    border-radius: 13px;
  }

  .u-hero-inner .btn {
    text-shadow: none;
  }

  .u-hero-inner .btn-gold {
    color: #ffffff;
  }

  .u-breadcrumb {
    font-size: 0.76rem;
    color: rgba(255, 248, 236, 0.92);
    margin-bottom: 10px;
  }

  .u-hero-actions .btn-outline-ivory {
    background-color: rgba(34, 12, 19, 0.56);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
    border-color: rgba(232, 202, 137, 0.84);
    color: #faebc6;
  }

  .services-list {
    grid-template-columns: 1fr;
  }

  .unit-contact-box {
    padding: 28px 20px;
  }
}

@media (max-width: 640px) {
  .u-hero {
    min-height: clamp(280px, 46svh, 370px);
    padding: 40px 0 30px;
  }

  .u-hero-lockup {
    grid-template-columns: auto minmax(0, 1fr);
    grid-template-areas:
      'logo title'
      'details details';
    column-gap: 14px;
    row-gap: 12px;
    align-items: center;
  }

  .u-hero-logo-wrap {
    width: clamp(78px, 21vw, 96px);
    height: clamp(78px, 21vw, 96px);
    padding: 3px;
    box-shadow:
      0 10px 24px rgba(12, 4, 8, 0.56),
      0 0 0 4px rgba(232, 202, 137, 0.16);
  }

  .u-hero-logo-plaque {
    width: clamp(112px, 31vw, 136px);
    padding: 9px 11px;
    border-radius: 12px;
    box-shadow:
      0 10px 24px rgba(12, 4, 8, 0.48),
      0 0 0 3px rgba(232, 202, 137, 0.16),
      inset 0 1px 0 rgba(255, 255, 255, 0.9);
  }

  .u-hero-lockup .u-hero-title {
    margin-bottom: 0;
    font-size: clamp(1.36rem, 5.5vw, 1.84rem);
    line-height: 1.22;
  }

  .u-hero-lockup.is-wide-logo .u-hero-title {
    font-size: clamp(1.26rem, 5.1vw, 1.68rem);
  }

  html[lang='km'] .u-hero-lockup .u-hero-title {
    font-size: clamp(1.16rem, 4.7vw, 1.48rem);
    line-height: 1.56;
    text-wrap: normal;
  }

  html[lang='km'] .u-hero-lockup.is-wide-logo .u-hero-title {
    font-size: clamp(1.06rem, 4.2vw, 1.38rem);
    line-height: 1.52;
  }

  .u-hero-details {
    max-width: 100%;
  }

  .u-hero h1 {
    font-size: clamp(1.52rem, 6.2vw, 2.08rem);
    line-height: 1.24;
    margin-bottom: 8px;
  }

  html[lang='km'] .u-hero h1 {
    font-size: clamp(1.22rem, 5vw, 1.56rem);
    line-height: 1.62;
    text-wrap: normal;
  }

  .u-positioning {
    font-size: 0.94rem;
    color: #f3d697;
    margin-bottom: 10px;
  }

  .u-ov-head {
    margin-bottom: 36px;
  }

  .u-center-eyebrow {
    gap: 0;
    font-size: clamp(0.66rem, 2.9vw, 0.74rem);
    letter-spacing: 0.08em;
    white-space: normal;
    line-height: 1.5;
    text-wrap: balance;
  }

  .u-center-eyebrow::before,
  .u-center-eyebrow::after {
    display: none;
  }

  html[lang='km'] .u-center-eyebrow {
    font-size: clamp(0.74rem, 3.2vw, 0.84rem);
    letter-spacing: 0;
  }

  .u-inline-logo {
    height: 60px;
  }

  .u-value-prop {
    font-size: 0.9rem;
    line-height: 1.7;
    color: rgba(255, 250, 242, 0.96);
    margin-bottom: 20px;
  }

  .proof-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px 16px;
  }

  .related-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .u-sec-head {
    margin-bottom: 24px;
  }

  .srv-row {
    grid-template-columns: 1fr;
    gap: 10px;
    padding: 18px 0;
  }

  .proof-item {
    padding-top: 14px;
  }

  .proof-item.is-long-val {
    grid-column: 1 / -1;
  }

  .proof-item.is-long-val strong {
    font-size: clamp(1.06rem, 5.1vw, 1.65rem);
    white-space: nowrap;
  }

  .unit-contact-box {
    padding: 24px 18px;
    border-radius: 12px;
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
