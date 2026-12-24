<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watchEffect } from 'vue'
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
const activeVideo = ref(null)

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

function openVideoModal(video) {
  activeVideo.value = video
  if (typeof document !== 'undefined') {
    document.body.style.overflow = 'hidden'
  }
}

function closeVideoModal() {
  activeVideo.value = null
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
}

function onWindowKeydown(e) {
  if (e.key === 'Escape' && activeVideo.value) {
    closeVideoModal()
  }
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', onWindowKeydown)
  }
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', onWindowKeydown)
  }
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})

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
          <span>{{ t(unit.shortName) }}</span>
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
          <img v-if="unit.logo && !unit.brandCards?.length" :src="unit.logo" :alt="t(unit.name)" class="u-inline-logo" />
          <span class="u-center-eyebrow">{{ t(unit.name) }}</span>
          <h2 class="u-sec-title">
            {{ isKhmer ? 'តួនាទី និងគុណតម្លៃក្នុងក្រុមអាជីវកម្ម កោះស្លាកែត' : 'Purpose, audiences and role inside Koh Slaket Group' }}
          </h2>
          <p class="u-ov-subtitle">{{ t(unit.descriptor) }}</p>
        </header>

        <!-- DUAL BRAND CARDS (e.g. Davitra Media & Koh Slaket Studios) -->
        <div v-if="unit.brandCards?.length" class="brand-cards-grid">
          <article
            v-for="(brand, bIdx) in unit.brandCards"
            :key="brand.id"
            class="brand-card"
            data-reveal="media"
            :style="{ '--reveal-delay': `${bIdx * 100}ms` }"
          >
            <div class="brand-card-logo-stage">
              <img
                :src="brand.logo"
                :alt="t(brand.name)"
                class="brand-card-logo"
                :class="`is-${brand.logoType || 'wide'}`"
                loading="lazy"
              />
            </div>
            <div class="brand-card-body">
              <span v-if="brand.badge" class="brand-card-badge">{{ t(brand.badge) }}</span>
              <h3>{{ t(brand.name) }}</h3>

              <template v-if="brand.paragraphs?.length">
                <p v-for="para in brand.paragraphs" :key="para.en" class="brand-card-para">
                  {{ t(para) }}
                </p>
              </template>
              <p v-else-if="brand.description" class="brand-card-para">{{ t(brand.description) }}</p>

              <div v-if="brand.divisions?.length" class="brand-card-divisions">
                <div v-for="div in brand.divisions" :key="div.id" class="brand-card-division">
                  <h4>{{ t(div.title) }}</h4>
                  <p>{{ t(div.description) }}</p>

                  <div v-if="div.videos?.length" class="brand-video-grid">
                    <template v-for="vid in div.videos" :key="vid.id">
                      <a
                        v-if="vid.openExternal || !vid.embedUrl"
                        :href="vid.url"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="brand-video-tile"
                        :class="`is-${vid.platform}`"
                      >
                        <div class="brand-video-thumb">
                          <img
                            v-if="vid.thumbnail"
                            :src="vid.thumbnail"
                            :alt="t(vid.title)"
                            loading="lazy"
                          />
                          <div v-else class="brand-video-brand-bg" :class="`bg-${vid.platform}`">
                            <span class="brand-video-platform-word">{{ vid.platformLabel }}</span>
                          </div>
                          <span class="brand-video-play" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                              <path d="M8.5 6.2v11.6L18 12 8.5 6.2Z" />
                            </svg>
                          </span>
                          <span class="brand-video-pill">{{ vid.platformLabel }}</span>
                        </div>
                        <span class="brand-video-title">{{ t(vid.title) }}</span>
                      </a>
                      <button
                        v-else
                        type="button"
                        class="brand-video-tile"
                        :class="`is-${vid.platform}`"
                        @click="openVideoModal(vid)"
                      >
                        <div class="brand-video-thumb">
                          <img
                            v-if="vid.thumbnail"
                            :src="vid.thumbnail"
                            :alt="t(vid.title)"
                            loading="lazy"
                          />
                          <div v-else class="brand-video-brand-bg" :class="`bg-${vid.platform}`">
                            <span class="brand-video-platform-word">{{ vid.platformLabel }}</span>
                          </div>
                          <span class="brand-video-play" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                              <path d="M8.5 6.2v11.6L18 12 8.5 6.2Z" />
                            </svg>
                          </span>
                          <span class="brand-video-pill">{{ vid.platformLabel }}</span>
                        </div>
                        <span class="brand-video-title">{{ t(vid.title) }}</span>
                      </button>
                    </template>
                  </div>
                </div>
              </div>

              <div v-if="brand.focusSection" class="brand-card-sub">
                <h4>{{ t(brand.focusSection.title) }}</h4>
                <ul class="brand-card-list">
                  <li v-for="item in brand.focusSection.items" :key="item.en">{{ t(item) }}</li>
                </ul>
              </div>

              <div v-if="brand.noteSection" class="brand-card-note">
                <h4>{{ t(brand.noteSection.title) }}</h4>
                <p>{{ t(brand.noteSection.text) }}</p>
              </div>

              <RouterLink :to="lp(brand.to)" class="brand-card-cta">
                <span>{{ t(brand.ctaLabel) }}</span>
                <em aria-hidden="true">→</em>
              </RouterLink>
            </div>
          </article>
        </div>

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
        <MediaCategoryGallery
          v-if="unit.slug === 'media-entertainment'"
          :title="{ en: 'Recording Studio Gallery', km: 'វិចិត្រសាលរូបភាពស្ទូឌីយោថតសំឡេង' }"
          :categories="recordingStudioCategories"
          :initial-visible="12"
        />
        <template v-else>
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
        </template>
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

    <Teleport to="body">
      <div
        v-if="activeVideo"
        class="ks-video-backdrop"
        role="dialog"
        aria-modal="true"
        :aria-label="t(activeVideo.title)"
        @click.self="closeVideoModal"
      >
        <div
          class="ks-video-dialog"
          :class="{
            'is-portrait': activeVideo.aspect === 'portrait',
            'is-facebook': activeVideo.aspect === 'facebook',
          }"
        >
          <div class="ks-video-head">
            <div class="ks-video-head-meta">
              <span class="ks-video-head-pill">{{ activeVideo.platformLabel }}</span>
              <h3>{{ t(activeVideo.title) }}</h3>
            </div>
            <div class="ks-video-head-actions">
              <a
                :href="activeVideo.url"
                target="_blank"
                rel="noopener noreferrer"
                class="ks-video-ext-btn"
              >
                {{ isKhmer ? `បើកលើ ${activeVideo.platformLabel} ↗` : `Open on ${activeVideo.platformLabel} ↗` }}
              </a>
              <button
                type="button"
                class="ks-video-close"
                :aria-label="isKhmer ? 'បិទវីដេអូ' : 'Close video'"
                @click="closeVideoModal"
              >
                ✕
              </button>
            </div>
          </div>

          <div
            class="ks-video-frame"
            :class="{
              'is-portrait': activeVideo.aspect === 'portrait',
              'is-facebook': activeVideo.aspect === 'facebook',
            }"
          >
            <iframe
              :key="activeVideo.id"
              :src="activeVideo.embedUrl"
              :title="t(activeVideo.title)"
              frameborder="0"
              referrerpolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
              allowfullscreen
            ></iframe>
          </div>
        </div>
      </div>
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
  font-size: clamp(1rem, 1.7vw, 1.14rem);
  font-weight: 700;
  color: #8f6823;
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

.brand-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(22px, 3vw, 34px);
  margin-bottom: 64px;
}

.brand-card {
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  border: 1px solid #e4d9c5;
  border-top: 3px solid #a67c35;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 10px 28px rgba(72, 29, 41, 0.05);
  transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
}

.brand-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 40px rgba(72, 29, 41, 0.11);
  border-color: #c8a256;
}

.brand-card-logo-stage {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 184px;
  padding: 24px 32px;
  background: linear-gradient(180deg, #fcfaf5 0%, #f6efe2 100%);
  border-bottom: 1px solid #efe6d6;
}

.brand-card-logo {
  display: block;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.brand-card:hover .brand-card-logo {
  transform: scale(1.03);
}

.brand-card-logo.is-wide {
  max-height: 92px;
  max-width: min(270px, 84%);
  width: auto;
  height: auto;
}

.brand-card-logo.is-emblem {
  max-height: 148px;
  max-width: min(200px, 76%);
  width: auto;
  height: auto;
}

.brand-card-body {
  padding: 26px 28px 28px;
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 10px;
}

.brand-card-badge {
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #8c6623;
}

html[lang='km'] .brand-card-badge {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.84rem;
}

.brand-card-body h3 {
  font-size: clamp(1.32rem, 2vw, 1.62rem);
  color: #481d29;
  line-height: 1.28;
  margin-bottom: 4px;
}

.brand-card-para {
  font-size: 0.94rem;
  color: #4a3a40;
  line-height: 1.82;
}

html[lang='km'] .brand-card-para {
  line-height: 1.94;
}

.brand-card-sub {
  margin-top: 8px;
  padding-top: 14px;
  border-top: 1px solid #efe6d6;
}

.brand-card-divisions {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 8px;
  padding-top: 14px;
  border-top: 1px solid #efe6d6;
}

.brand-card-division {
  padding: 16px 18px;
  border-radius: 12px;
  background-color: #faf6ee;
  border: 1px solid #ebe1cf;
  border-left: 3px solid #a67c35;
}

.brand-card-division h4 {
  font-size: 1.05rem;
  color: #481d29;
  margin-bottom: 6px;
  line-height: 1.35;
}

.brand-card-division p {
  font-size: 0.91rem;
  color: #4a3a40;
  line-height: 1.76;
}

html[lang='km'] .brand-card-division p {
  line-height: 1.9;
}

.brand-video-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-top: 14px;
}

.brand-video-tile {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 0;
  border: 1px solid #e4d9c5;
  border-radius: 10px;
  overflow: hidden;
  background-color: #ffffff;
  text-align: left;
  cursor: pointer;
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}

.brand-video-tile:hover {
  transform: translateY(-2px);
  border-color: #a67c35;
  box-shadow: 0 10px 22px rgba(72, 29, 41, 0.12);
}

.brand-video-thumb {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background-color: #2c121a;
}

.brand-video-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.3s ease;
}

.brand-video-tile:hover .brand-video-thumb img {
  transform: scale(1.05);
}

.brand-video-brand-bg {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: flex-start;
  padding: 12px;
}

.brand-video-brand-bg.bg-facebook {
  background: linear-gradient(135deg, #163a72 0%, #1877f2 55%, #481d29 100%);
}

.brand-video-brand-bg.bg-tiktok {
  background: linear-gradient(135deg, #111116 0%, #2b1422 55%, #0f3a40 100%);
}

.brand-video-platform-word {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.72);
}

.brand-video-play {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(72, 29, 41, 0.88);
  border: 2px solid #e2be76;
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.32);
  transition: transform 0.22s ease, background-color 0.22s ease;
}

.brand-video-play svg {
  width: 18px;
  height: 18px;
  margin-left: 2px;
}

.brand-video-tile:hover .brand-video-play {
  transform: translate(-50%, -50%) scale(1.08);
  background: #a67c35;
}

.brand-video-pill {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 3px 8px;
  border-radius: 999px;
  background: rgba(24, 12, 16, 0.76);
  color: #f7e6c0;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.brand-video-title {
  padding: 2px 10px 10px;
  font-size: 0.82rem;
  font-weight: 600;
  color: #3a1d26;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.ks-video-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(18, 8, 12, 0.84);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.ks-video-dialog {
  width: min(880px, 100%);
  background: #1f0e14;
  border: 1px solid rgba(226, 190, 118, 0.32);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 28px 64px rgba(0, 0, 0, 0.55);
}

.ks-video-dialog.is-portrait {
  width: min(410px, 100%);
}

.ks-video-dialog.is-facebook {
  width: min(560px, 100%);
}

.ks-video-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 18px;
  border-bottom: 1px solid rgba(226, 190, 118, 0.18);
  color: #ffffff;
}

.ks-video-head-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.ks-video-head-pill {
  flex-shrink: 0;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(226, 190, 118, 0.18);
  color: #e2be76;
  font-size: 0.72rem;
  font-weight: 700;
}

.ks-video-head h3 {
  font-size: 0.94rem;
  font-weight: 600;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ks-video-head-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.ks-video-ext-btn {
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(226, 190, 118, 0.16);
  color: #f3d79b;
  font-size: 0.78rem;
  font-weight: 600;
  white-space: nowrap;
  transition: background-color 0.2s ease;
}

.ks-video-ext-btn:hover {
  background: rgba(226, 190, 118, 0.3);
}

.ks-video-close {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  font-size: 0.95rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s ease;
}

.ks-video-close:hover {
  background: rgba(255, 255, 255, 0.2);
}

.ks-video-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #000000;
}

.ks-video-frame.is-portrait {
  aspect-ratio: 9 / 16;
  height: min(700px, 78vh);
  width: 100%;
}

.ks-video-frame.is-facebook {
  aspect-ratio: auto;
  height: min(600px, 76vh);
  width: 100%;
  background: #ffffff;
}

.ks-video-frame iframe {
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
}

@media (max-width: 520px) {
  .brand-video-grid {
    grid-template-columns: 1fr;
  }
}

.brand-card-sub h4,
.brand-card-note h4 {
  font-family: inherit;
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #8c6623;
  margin-bottom: 10px;
}

html[lang='km'] .brand-card-sub h4,
html[lang='km'] .brand-card-note h4 {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.92rem;
}

.brand-card-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.brand-card-list li {
  position: relative;
  padding-left: 16px;
  font-size: 0.92rem;
  color: #4a3a40;
  line-height: 1.68;
}

.brand-card-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 10px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background-color: #a67c35;
}

.brand-card-note {
  margin-top: 8px;
  padding: 14px 16px;
  border-radius: 10px;
  background-color: #faf6ee;
  border: 1px solid #ebe1cf;
}

.brand-card-note h4 {
  margin-bottom: 6px;
}

.brand-card-note p {
  font-size: 0.9rem;
  color: #4a3a40;
  line-height: 1.74;
}

.brand-card-cta {
  margin-top: auto;
  padding-top: 14px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.9rem;
  font-weight: 700;
  color: #481d29;
  transition: color 0.2s ease, gap 0.2s ease;
}

.brand-card-cta em {
  font-style: normal;
}

.brand-card-cta:hover {
  color: #8c6623;
  gap: 10px;
}

@media (max-width: 768px) {
  .brand-cards-grid {
    grid-template-columns: 1fr;
    margin-bottom: 48px;
  }

  .brand-card-logo-stage {
    height: 164px;
    padding: 20px 24px;
  }

  .brand-card-body {
    padding: 22px 20px 24px;
  }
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
    min-height: 52vh;
    padding: 36px 0 38px;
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
    padding: 28px 0 34px;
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
    gap: 36px;
  }

  .u-sec-head {
    margin-bottom: 28px;
  }

  .srv-row {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 20px 0;
  }

  .proof-item {
    padding-top: 16px;
  }

  .unit-contact-box {
    padding: 28px 20px;
    border-radius: 6px;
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
