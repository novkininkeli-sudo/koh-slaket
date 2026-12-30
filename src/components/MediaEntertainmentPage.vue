<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import { davitraMediaAssets, recordingStudioPhotos } from '@/data/cms/davitraMediaContent'
import { useSiteLocale } from '@/composables/useSiteLocale'
import { useScrollReveal } from '@/composables/useScrollReveal'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'
import davitraMediaHeroLogo from '@/assets/images/media-entertainment/davitra-media-hero-logo.webp'
import kohSlaketStudiosHeroLogo from '@/assets/images/media-entertainment/koh-slaket-studios-hero-logo.webp'

const props = defineProps({
  unit: {
    type: Object,
    required: true,
  },
})

const { isKhmer, t, lp } = useSiteLocale()
const route = useRoute()
const isDavitraMediaView = computed(() => route.query.brand === 'davitra-media')
const pageRoot = ref(null)
const { revealReady } = useScrollReveal(pageRoot)

const davitraBrand = computed(
  () => props.unit.brandCards?.find((b) => b.id === 'davitra-media') || null,
)
const studiosBrand = computed(
  () => props.unit.brandCards?.find((b) => b.id === 'koh-slaket-studios') || null,
)

const songMvDiv = computed(
  () => davitraBrand.value?.divisions?.find((d) => d.id === 'song-mv') || null,
)
const eduClipDiv = computed(
  () => davitraBrand.value?.divisions?.find((d) => d.id === 'educational-funny-clip') || null,
)

// Tilted 3-card fan showcase items (strictly real Davitra Media assets)
const fanPosters = computed(() => {
  const mv1 = songMvDiv.value?.videos?.[0]
  const mv2 = songMvDiv.value?.videos?.[1]
  return [
    {
      id: 'fan-left',
      slot: 'is-left',
      image: mv1?.thumbnail || davitraMediaAssets.studioConsole,
      label: { en: 'Video Lyrics', km: 'វីដេអូអត្ថបទចម្រៀង' },
      title: mv1?.title || { en: 'Song & MV', km: 'បទចម្រៀង និង MV' },
      to: `/business-units/${props.unit.slug}/song-mv`,
    },
    {
      id: 'fan-right',
      slot: 'is-right',
      image: davitraMediaAssets.studioHall,
      label: { en: 'Short Clips', km: 'វីដេអូខ្លីៗ' },
      title: eduClipDiv.value?.title || { en: 'Educational & Funny Clip', km: 'វីដេអូអប់រំ និងកំប្លែងខ្លី' },
      to: `/business-units/${props.unit.slug}/educational-funny-clip`,
    },
    {
      id: 'fan-center',
      slot: 'is-center',
      image: mv2?.thumbnail || davitraMediaAssets.studioHero,
      label: { en: 'Official MV', km: 'វីដេអូចម្រៀងផ្លូវការ' },
      title: mv2?.title || { en: 'Davitra Media', km: 'ដាវីត្រា មេឌា' },
      to: `/business-units/${props.unit.slug}/song-mv`,
    },
  ]
})

// Cinema poster row (click into category page to view & play videos)
const posterShowcase = computed(() => {
  const items = []
  if (songMvDiv.value?.videos?.[1]) {
    items.push({
      id: 'poster-mv-2',
      image: songMvDiv.value.videos[1].thumbnail,
      tag: { en: 'Official MV', km: 'MV ផ្លូវការ' },
      category: { en: 'Song & MV', km: 'បទចម្រៀង និង MV' },
      title: songMvDiv.value.videos[1].title,
      to: `/business-units/${props.unit.slug}/song-mv`,
    })
  }
  if (songMvDiv.value?.videos?.[0]) {
    items.push({
      id: 'poster-mv-1',
      image: songMvDiv.value.videos[0].thumbnail,
      tag: { en: 'Video Lyrics', km: 'Video Lyrics' },
      category: { en: 'Song & MV', km: 'បទចម្រៀង និង MV' },
      title: songMvDiv.value.videos[0].title,
      to: `/business-units/${props.unit.slug}/song-mv`,
    })
  }
  if (eduClipDiv.value?.videos?.[0]) {
    items.push({
      id: 'poster-fb',
      image: eduClipDiv.value.videos[0].thumbnail || davitraMediaAssets.studioHall,
      tag: { en: 'Facebook', km: 'Facebook' },
      category: { en: 'Educational & Funny Clip', km: 'វីដេអូអប់រំ និងកំប្លែងខ្លី' },
      title: eduClipDiv.value.videos[0].title,
      to: `/business-units/${props.unit.slug}/educational-funny-clip`,
    })
  }
  if (eduClipDiv.value?.videos?.[1]) {
    items.push({
      id: 'poster-tt',
      image: eduClipDiv.value.videos[1].thumbnail || davitraMediaAssets.studioVocal,
      tag: { en: 'TikTok', km: 'TikTok' },
      category: { en: 'Educational & Funny Clip', km: 'វីដេអូអប់រំ និងកំប្លែងខ្លី' },
      title: eduClipDiv.value.videos[1].title,
      to: `/business-units/${props.unit.slug}/educational-funny-clip`,
    })
  }
  if (studiosBrand.value) {
    items.push({
      id: 'poster-studios',
      image: davitraMediaAssets.studioConsole,
      tag: { en: 'In Development', km: 'កំពុងអភិវឌ្ឍ' },
      category: { en: 'Film Production', km: 'ការផលិតភាពយន្ត' },
      title: studiosBrand.value.name,
      to: studiosBrand.value.to || '/partnerships/production',
    })
  }
  return items
})

// Recording Studio Gallery (dark cinema strip + vertical viewer)
const showAllStudio = ref(false)
const visibleStudioPhotos = computed(() =>
  showAllStudio.value ? recordingStudioPhotos : recordingStudioPhotos.slice(0, 8),
)

const viewerOpen = ref(false)
const viewerIndex = ref(0)
const studioViewerItems = computed(() =>
  recordingStudioPhotos.map((item) => ({
    id: item.id,
    src: item.src,
    alt: t(item.label),
    caption: t(item.label),
    eyebrow: isKhmer.value
      ? 'ស្ទូឌីយោថតសំឡេងដាវីត្រា — ថតសំឡេង និងផលិតតន្ត្រី'
      : 'Davitra Sound Recording Studios — Sound Recording & Music Production',
  })),
)

function openStudioPhoto(idx) {
  viewerIndex.value = idx
  viewerOpen.value = true
}
</script>

<template>
  <div ref="pageRoot" class="cin-page" :class="{ 'reveal-ready': revealReady }">
    <!-- 1. FULL-BLEED CENTERED CINEMA HERO -->
    <section class="cin-hero">
      <div class="cin-hero-bg" aria-hidden="true">
        <img :src="unit.hero.image" :alt="t(unit.hero.alt)" />
        <div class="cin-hero-scrim" />
      </div>

      <div class="container cin-hero-inner">
        <nav class="cin-breadcrumb" aria-label="Breadcrumb">
          <RouterLink :to="lp('')">{{ t(globalSettings.brand.name) }}</RouterLink>
          <span>/</span>
          <RouterLink :to="lp('/business-units')">
            {{ isKhmer ? 'អង្គភាពអាជីវកម្ម' : 'Our Business Units' }}
          </RouterLink>
          <span>/</span>
          <span>{{ t(unit.shortName) }}</span>
        </nav>

        <div class="cin-hero-lockup" aria-label="Davitra Media and Koh Slaket Studios">
          <a href="#davitra-media" class="cin-lockup-item" aria-label="Davitra Media">
            <img
              :src="davitraMediaHeroLogo"
              alt="Davitra Media"
              class="cin-logo-img is-davitra"
            />
          </a>
          <span class="cin-lockup-divider" aria-hidden="true" />
          <a href="#koh-slaket-studios" class="cin-lockup-item" aria-label="Koh Slaket Studios">
            <img
              :src="kohSlaketStudiosHeroLogo"
              alt="Koh Slaket Studios"
              class="cin-logo-img is-studios"
            />
          </a>
        </div>

        <span class="cin-hero-kicker">
          {{
            isDavitraMediaView
              ? isKhmer
                ? 'ដាវីត្រា ចម្រៀង'
                : 'DAVITRA MEDIA'
              : isKhmer
                ? 'កោះស្លាកែតស្ទូឌីយោ'
                : 'KOH SLAKET STUDIOS'
          }}
        </span>

        <h1 class="cin-hero-title">{{ t(unit.name) }}</h1>
        <p class="cin-hero-sub">{{ t(unit.descriptor) }}</p>

        <div class="cin-hero-cta">
          <RouterLink :to="lp(`/business-units/${unit.slug}/all`)" class="cin-gold-btn">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8.5 6.8v10.4c0 .7.78 1.12 1.38.74l8.15-5.2a.88.88 0 0 0 0-1.48l-8.15-5.2a.88.88 0 0 0-1.38.74Z" />
            </svg>
            <span>{{ isKhmer ? 'ទស្សនាស្នាដៃវីដេអូ' : 'Watch Productions' }}</span>
          </RouterLink>
        </div>

        <nav class="cin-hero-cats" :aria-label="isKhmer ? 'ប្រភេទផលិតកម្ម' : 'Production categories'">
          <RouterLink :to="lp(`/business-units/${unit.slug}/song-mv`)">
            {{ isKhmer ? 'បទចម្រៀង និង MV' : 'Song & MV' }}
          </RouterLink>
          <RouterLink :to="lp(`/business-units/${unit.slug}/educational-funny-clip`)">
            {{ isKhmer ? 'វីដេអូអប់រំ និងកំប្លែងខ្លី' : 'Educational & Funny Clip' }}
          </RouterLink>
          <a href="#koh-slaket-studios">
            {{ isKhmer ? 'កោះស្លាកែតស្ទូឌីយោ' : 'Koh Slaket Studios' }}
          </a>
          <a href="#recording-studio">
            {{ isKhmer ? 'ស្ទូឌីយោថតសំឡេងដាវីត្រា' : 'Davitra Sound Recording Studios' }}
          </a>
        </nav>
      </div>
    </section>

    <!-- 2. TILTED 3-POSTER FAN SPOTLIGHT (DAVITRA MEDIA) -->
    <section v-if="davitraBrand" id="davitra-media" class="cin-section cin-spotlight bg-white">
      <div class="cin-ambient-glow" aria-hidden="true" />
      <div class="container cin-spotlight-grid">
        <div class="cin-fan-stage" data-reveal="left">
          <RouterLink
            v-for="poster in fanPosters"
            :key="poster.id"
            :to="lp(poster.to)"
            class="cin-fan-card"
            :class="poster.slot"
          >
            <img :src="poster.image" :alt="t(poster.title)" loading="lazy" />
            <div class="cin-fan-overlay">
              <span class="cin-fan-tag">{{ t(poster.label) }}</span>
              <strong>{{ t(poster.title) }}</strong>
            </div>
          </RouterLink>
        </div>

        <div class="cin-spotlight-copy" data-reveal="right" style="--reveal-delay: 80ms">
          <img
            v-if="davitraBrand.logo"
            :src="davitraBrand.logo"
            :alt="t(davitraBrand.name)"
            class="cin-davitra-inline-logo"
            loading="lazy"
          />
          <span class="cin-eyebrow">{{ t(davitraBrand.badge) }}</span>
          <h2>{{ t(davitraBrand.name) }}</h2>
          <p v-for="para in davitraBrand.paragraphs" :key="para.en" class="cin-copy-para">
            {{ t(para) }}
          </p>

          <div class="cin-spotlight-actions">
            <RouterLink :to="lp(`/business-units/${unit.slug}/song-mv`)" class="cin-gold-btn">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8.5 6.8v10.4c0 .7.78 1.12 1.38.74l8.15-5.2a.88.88 0 0 0 0-1.48l-8.15-5.2a.88.88 0 0 0-1.38.74Z" />
              </svg>
              <span>{{ isKhmer ? 'ចូលមើលវីដេអូ' : 'Watch Now' }}</span>
            </RouterLink>
            <RouterLink :to="lp(davitraBrand.to)" class="cin-ghost-btn">
              {{ t(davitraBrand.ctaLabel) }} →
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. STUDIO & BRAND EMBLEM STRIP -->
    <section class="cin-brand-strip">
      <div class="container cin-brand-strip-inner" data-reveal>
        <RouterLink :to="lp(`/business-units/${unit.slug}/all`)" class="cin-strip-brand">
          <img
            v-if="davitraBrand?.logo"
            :src="davitraBrand.logo"
            :alt="t(davitraBrand.name)"
            class="cin-strip-logo-wide"
          />
        </RouterLink>

        <a href="#koh-slaket-studios" class="cin-strip-brand">
          <img
            v-if="studiosBrand?.logo"
            :src="studiosBrand.logo"
            :alt="t(studiosBrand.name)"
            class="cin-strip-logo-emblem"
          />
          <span class="cin-strip-wordmark">KOH SLAKET STUDIOS</span>
        </a>

        <RouterLink :to="lp(`/business-units/${unit.slug}/song-mv`)" class="cin-strip-text-mark">
          <strong>SONG &amp; MV</strong>
          <small>{{ isKhmer ? 'បទចម្រៀងដើម' : 'ORIGINAL KHMER MUSIC' }}</small>
        </RouterLink>

        <RouterLink :to="lp(`/business-units/${unit.slug}/educational-funny-clip`)" class="cin-strip-text-mark">
          <strong>SHORT CLIPS</strong>
          <small>{{ isKhmer ? 'អប់រំ និងកំប្លែងខ្លី' : 'EDUCATIONAL & COMEDY' }}</small>
        </RouterLink>
      </div>
    </section>

    <!-- 4. FEATURED PRODUCTIONS POSTER ROW (CLICK IN TO WATCH VIDEOS) -->
    <section class="cin-section cin-posters-sec bg-white">
      <div class="container">
        <div class="cin-row-head" data-reveal>
          <div>
            <span class="cin-eyebrow">{{ isKhmer ? 'ស្នាដៃលេចធ្លោ' : 'Featured Productions' }}</span>
            <h2>{{ isKhmer ? 'បទចម្រៀង MV និងវីដេអូខ្លីៗ' : 'Davitra Media Productions' }}</h2>
          </div>
          <RouterLink :to="lp(`/business-units/${unit.slug}/all`)" class="cin-row-link">
            {{ isKhmer ? 'មើលទាំងអស់' : 'View All Videos' }} →
          </RouterLink>
        </div>

        <div class="cin-poster-row">
          <RouterLink
            v-for="(item, idx) in posterShowcase"
            :key="item.id"
            :to="lp(item.to)"
            class="cin-poster-card"
            data-reveal="media"
            :style="{ '--reveal-delay': `${idx * 70}ms` }"
          >
            <img :src="item.image" :alt="t(item.title)" loading="lazy" />
            <div class="cin-poster-scrim" aria-hidden="true" />
            <span class="cin-poster-tag">{{ t(item.tag) }}</span>
            <span class="cin-poster-play" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M8.5 6.8v10.4c0 .7.78 1.12 1.38.74l8.15-5.2a.88.88 0 0 0 0-1.48l-8.15-5.2a.88.88 0 0 0-1.38.74Z" />
              </svg>
            </span>
            <div class="cin-poster-info">
              <span class="cin-poster-cat">{{ t(item.category) }}</span>
              <h3>{{ t(item.title) }}</h3>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 5. KOH SLAKET STUDIOS — FILM & MEDIA PRODUCTION IN DEVELOPMENT -->
    <section v-if="studiosBrand" id="koh-slaket-studios" class="cin-section cin-studios-sec bg-ivory">
      <div class="container cin-studios-grid">
        <div class="cin-studios-story" data-reveal="left">
          <div class="cin-studios-head">
            <img
              :src="studiosBrand.logo"
              :alt="t(studiosBrand.name)"
              class="cin-studios-emblem"
              loading="lazy"
            />
            <div>
              <span class="cin-eyebrow">{{ t(studiosBrand.badge) }}</span>
              <h2>{{ t(studiosBrand.name) }}</h2>
            </div>
          </div>

          <div class="cin-studios-paras">
            <p v-for="para in studiosBrand.paragraphs" :key="para.en" class="cin-copy-para">
              {{ t(para) }}
            </p>
          </div>

          <div v-if="studiosBrand.noteSection" class="cin-note-bar">
            <span class="cin-note-title">{{ t(studiosBrand.noteSection.title) }}</span>
            <p>{{ t(studiosBrand.noteSection.text) }}</p>
          </div>

          <div class="cin-spotlight-actions">
            <RouterLink :to="lp(studiosBrand.to)" class="cin-gold-btn">
              <span>{{ t(studiosBrand.ctaLabel) }} →</span>
            </RouterLink>
          </div>
        </div>

        <div class="cin-studios-focus" data-reveal="right" style="--reveal-delay: 80ms">
          <div v-if="studiosBrand.focusSection" class="cin-focus-panel">
            <span class="cin-eyebrow">{{ t(studiosBrand.focusSection.title) }}</span>
            <ul class="cin-focus-list">
              <li v-for="(item, idx) in studiosBrand.focusSection.items" :key="item.en">
                <span class="cin-focus-num">0{{ idx + 1 }}</span>
                <span>{{ t(item) }}</span>
              </li>
            </ul>
          </div>

          <div v-if="unit.proof?.length" class="cin-proof-mini">
            <div v-for="stat in unit.proof" :key="stat.value" class="cin-proof-cell">
              <strong>{{ stat.value }}</strong>
              <span>{{ t(stat.label) }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. RECORDING STUDIO GALLERY -->
    <section id="recording-studio" class="cin-section cin-studio-gallery bg-white">
      <div class="container">
        <div class="cin-row-head" data-reveal>
          <div>
            <span class="cin-eyebrow">
              {{ isKhmer ? 'ថតសំឡេង និងផលិតតន្ត្រី' : 'Sound Recording & Music Production' }}
            </span>
            <h2>
              {{ isKhmer ? 'ស្ទូឌីយោថតសំឡេងដាវីត្រា' : 'Davitra Sound Recording Studios' }}
            </h2>
          </div>
          <span class="cin-count-meta">
            {{ recordingStudioPhotos.length }} {{ isKhmer ? 'រូបភាព' : 'Photos' }}
          </span>
        </div>

        <div class="cin-studio-grid">
          <button
            v-for="(photo, idx) in visibleStudioPhotos"
            :key="photo.id"
            type="button"
            class="cin-studio-tile"
            data-reveal="media"
            :style="{ '--reveal-delay': `${(idx % 4) * 50}ms` }"
            @click="openStudioPhoto(idx)"
          >
            <img :src="photo.src" :alt="t(photo.label)" loading="lazy" decoding="async" />
          </button>
        </div>

        <div v-if="recordingStudioPhotos.length > 8" class="cin-gallery-more">
          <button type="button" class="cin-ghost-btn" @click="showAllStudio = !showAllStudio">
            {{
              showAllStudio
                ? isKhmer
                  ? 'បង្ហាញតិចជាងមុន'
                  : 'Show Fewer Photos'
                : isKhmer
                  ? `មើលរូបភាពទាំងអស់ (${recordingStudioPhotos.length})`
                  : `View All ${recordingStudioPhotos.length} Photos`
            }}
          </button>
        </div>
      </div>
    </section>

    <!-- 7. EXECUTIVE BOTTOM CTA -->
    <section class="cin-section cin-bottom-sec bg-ivory">
      <div class="container">
        <div class="cin-bottom-box" data-reveal>
          <span class="cin-eyebrow">{{ t(unit.enquiryOwner) }}</span>
          <h2>
            {{
              isKhmer
                ? 'សហការផលិតកម្មជាមួយពួកយើង'
                : 'COLLABORATE WITH OUR STUDIO'
            }}
          </h2>
          <p>{{ t(globalSettings.contact.responseSla) }}</p>
          <div class="cin-bottom-actions">
            <RouterLink :to="lp(`/contact/${unit.enquiryType}`)" class="cin-gold-btn">
              <span>{{ isKhmer ? 'ពិភាក្សាអំពីគម្រោង' : 'Discuss a Project' }} →</span>
            </RouterLink>
            <RouterLink :to="lp('/partnerships/production')" class="cin-ghost-btn">
              {{ isKhmer ? 'សហការផ្នែកផលិតកម្ម' : 'Production Partnerships' }} →
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <BaseVerticalImageViewer
      :open="viewerOpen"
      :items="studioViewerItems"
      :initial-index="viewerIndex"
      :title="isKhmer ? 'ស្ទូឌីយោថតសំឡេងដាវីត្រា — ថតសំឡេង និងផលិតតន្ត្រី' : 'Davitra Sound Recording Studios — Sound Recording & Music Production'"
      @close="viewerOpen = false"
      @update:index="viewerIndex = $event"
    />
  </div>
</template>

<style scoped>
/* WARM IVORY, CHAMPAGNE-GOLD & DEEP BURGUNDY BRAND THEME */
.cin-page {
  color: var(--brand-charcoal);
  overflow-x: clip;
}

.bg-white {
  background-color: #ffffff;
}

.bg-ivory {
  background-color: #f7f2e8;
}

.cin-section {
  position: relative;
  padding: clamp(56px, 7vw, 88px) 0;
}

.cin-eyebrow {
  display: inline-block;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #8a6424;
  margin-bottom: 10px;
}

.cin-bottom-box .cin-eyebrow {
  color: #e8ca89;
}

html[lang='km'] .cin-eyebrow {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.86rem;
}

/* Signature Brushed Antique Gold Button */
.cin-gold-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 46px;
  padding: 11px 28px;
  border-radius: 999px;
  background: linear-gradient(135deg, #c69a4a 0%, #a67c35 100%);
  color: #272024;
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  text-decoration: none;
  box-shadow: 0 10px 24px rgba(166, 124, 53, 0.28);
  transition: transform 0.22s ease, box-shadow 0.22s ease, filter 0.22s ease;
}

.cin-gold-btn svg {
  width: 16px;
  height: 16px;
}

.cin-gold-btn:hover {
  transform: translateY(-2px);
  filter: brightness(1.05);
  box-shadow: 0 14px 28px rgba(166, 124, 53, 0.36);
}

.cin-ghost-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 46px;
  padding: 11px 24px;
  border-radius: 999px;
  border: 1.5px solid #a67c35;
  background: rgba(251, 247, 239, 0.85);
  color: #481d29;
  font-size: 0.88rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.22s ease, border-color 0.22s ease, color 0.22s ease, box-shadow 0.22s ease;
}

.cin-ghost-btn:hover {
  background: linear-gradient(135deg, #c69a4a 0%, #a67c35 100%);
  border-color: #a67c35;
  color: #272024;
  box-shadow: 0 10px 22px rgba(166, 124, 53, 0.24);
}

.cin-bottom-box .cin-ghost-btn {
  background: transparent;
  border-color: rgba(212, 172, 94, 0.78);
  color: #f3d99d;
}

.cin-bottom-box .cin-ghost-btn:hover {
  background: rgba(166, 124, 53, 0.24);
  border-color: #e8ca89;
  color: #fae8be;
  box-shadow: none;
}

/* 1. CENTERED HERO */
.cin-hero {
  position: relative;
  min-height: min(82svh, 680px);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: 64px 0 44px;
  background-color: var(--brand-burgundy-deep);
  color: #ffffff;
  border-bottom: 3px solid #a67c35;
  overflow: hidden;
}

.cin-hero-bg {
  position: absolute;
  inset: 0;
}

.cin-hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 42%;
  transform: scale(1.03);
}

.cin-hero-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(32, 12, 18, 0.28) 0%,
    rgba(32, 12, 18, 0.24) 40%,
    rgba(38, 14, 22, 0.82) 100%
  );
}

.cin-hero-inner {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 920px;
}

.cin-hero-lockup {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: clamp(18px, 2.6vw, 28px);
  padding: 12px clamp(20px, 2.8vw, 30px);
  margin-bottom: 18px;
  border-radius: 20px;
  background: linear-gradient(
    135deg,
    rgba(72, 29, 41, 0.88) 0%,
    rgba(52, 19, 29, 0.8) 100%
  );
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(226, 190, 118, 0.48);
  box-shadow:
    0 16px 38px rgba(24, 8, 13, 0.38),
    inset 0 1px 0 rgba(255, 245, 220, 0.08);
}

.cin-lockup-item {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), filter 0.24s ease;
}

.cin-lockup-item:hover {
  transform: translateY(-2px) scale(1.03);
  filter: brightness(1.06);
}

.cin-lockup-divider {
  width: 1px;
  height: 52px;
  flex-shrink: 0;
  background: linear-gradient(
    180deg,
    rgba(226, 190, 118, 0) 0%,
    rgba(226, 190, 118, 0.68) 50%,
    rgba(226, 190, 118, 0) 100%
  );
}

.cin-logo-img {
  display: block;
  width: auto;
  object-fit: contain;
  filter: drop-shadow(0 4px 14px rgba(0, 0, 0, 0.55));
}

.cin-logo-img.is-davitra {
  height: clamp(38px, 4.4vw, 52px);
}

.cin-logo-img.is-studios {
  height: clamp(62px, 6.8vw, 84px);
}

.cin-breadcrumb {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 0.78rem;
  color: rgba(247, 242, 232, 0.84);
  margin-bottom: 14px;
}

.cin-breadcrumb a:hover {
  color: #e2be76;
}

.cin-hero-kicker {
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: #e2be76;
  margin-bottom: 12px;
}

html[lang='km'] .cin-hero-kicker {
  letter-spacing: 0.04em;
  text-transform: none;
  font-size: 0.88rem;
}

.cin-hero-title {
  font-size: clamp(2.1rem, 5.2vw, 4.1rem);
  line-height: 1.12;
  letter-spacing: 0.02em;
  color: #ffffff;
  text-shadow: 0 2px 18px rgba(0, 0, 0, 0.48);
  margin: 0 0 14px;
}

html[lang='km'] .cin-hero-title {
  font-size: clamp(1.5rem, 3.6vw, 2.75rem);
  line-height: 1.56;
  letter-spacing: 0;
  font-weight: 400;
}

.cin-hero-sub {
  max-width: 620px;
  font-size: clamp(0.94rem, 1.3vw, 1.06rem);
  color: rgba(255, 250, 242, 0.92);
  line-height: 1.7;
  margin: 0 0 28px;
}

.cin-hero-cta {
  margin-bottom: 26px;
}

.cin-hero-cats {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px 28px;
  padding-top: 6px;
}

.cin-hero-cats a {
  font-size: 0.88rem;
  font-weight: 600;
  color: rgba(247, 242, 232, 0.9);
  text-decoration: none;
  position: relative;
  padding: 4px 2px;
  transition: color 0.2s ease;
}

.cin-hero-cats a::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1.5px;
  background: #e2be76;
  transform: scaleX(0);
  transition: transform 0.22s ease;
}

.cin-hero-cats a:hover {
  color: #f6e1b2;
}

.cin-hero-cats a:hover::after {
  transform: scaleX(1);
}

/* 2. TILTED 3-POSTER FAN SPOTLIGHT */
.cin-ambient-glow {
  position: absolute;
  top: 50%;
  left: 26%;
  width: min(520px, 80vw);
  height: min(520px, 80vw);
  transform: translate(-50%, -50%);
  background: radial-gradient(
    circle,
    rgba(198, 154, 74, 0.2) 0%,
    rgba(235, 219, 187, 0.28) 46%,
    transparent 74%
  );
  pointer-events: none;
}

.cin-spotlight-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: clamp(36px, 5vw, 72px);
  align-items: center;
}

.cin-fan-stage {
  position: relative;
  height: 360px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cin-fan-card {
  position: absolute;
  width: 215px;
  aspect-ratio: 3 / 4;
  border-radius: 14px;
  overflow: hidden;
  background: #36141e;
  box-shadow: 0 18px 40px rgba(72, 29, 41, 0.18);
  border: 1px solid rgba(166, 124, 53, 0.35);
  text-decoration: none;
  transition:
    transform 0.38s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.35s ease,
    border-color 0.3s ease;
}

.cin-fan-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.cin-fan-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 4px;
  padding: 14px;
  background: linear-gradient(180deg, transparent 38%, rgba(28, 10, 16, 0.88) 100%);
}

.cin-fan-tag {
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #e2be76;
}

.cin-fan-overlay strong {
  font-size: 0.82rem;
  font-weight: 600;
  color: #ffffff;
  line-height: 1.38;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.cin-fan-card.is-left {
  transform: translate(-112px, -8px) rotate(-11deg) scale(0.92);
  z-index: 1;
}

.cin-fan-card.is-right {
  transform: translate(112px, -18px) rotate(10deg) scale(0.92);
  z-index: 1;
}

.cin-fan-card.is-center {
  transform: translate(0, 26px) scale(1.02);
  z-index: 3;
  border-color: rgba(226, 190, 118, 0.55);
}

.cin-fan-card.is-left:hover {
  transform: translate(-124px, -18px) rotate(-7deg) scale(0.99);
  z-index: 4;
  border-color: #e2be76;
}

.cin-fan-card.is-right:hover {
  transform: translate(124px, -26px) rotate(6deg) scale(0.99);
  z-index: 4;
  border-color: #e2be76;
}

.cin-fan-card.is-center:hover {
  transform: translate(0, 16px) scale(1.06);
  border-color: #a67c35;
  box-shadow: 0 24px 50px rgba(72, 29, 41, 0.26);
}

.cin-davitra-inline-logo {
  height: 44px;
  width: auto;
  object-fit: contain;
  display: block;
  margin-bottom: 14px;
  filter: drop-shadow(0 4px 12px rgba(72, 29, 41, 0.12));
}

.cin-spotlight-copy h2 {
  font-size: clamp(1.75rem, 3.2vw, 2.55rem);
  color: #481d29;
  margin: 0 0 16px;
  line-height: 1.2;
}

html[lang='km'] .cin-spotlight-copy h2 {
  font-size: clamp(1.36rem, 2.4vw, 2rem);
  line-height: 1.58;
  font-weight: 400;
}

.cin-copy-para {
  font-size: 0.96rem;
  color: #4a3d42;
  line-height: 1.86;
  margin: 0 0 14px;
}

html[lang='km'] .cin-copy-para {
  line-height: 1.98;
}

.cin-spotlight-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  margin-top: 24px;
}

/* 3. BRAND EMBLEM STRIP */
.cin-brand-strip {
  padding: 28px 0;
  border-top: 1px solid rgba(166, 124, 53, 0.28);
  border-bottom: 1px solid rgba(166, 124, 53, 0.28);
  background: rgba(235, 219, 187, 0.56);
}

.cin-brand-strip-inner {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
  align-items: center;
}

.cin-strip-brand,
.cin-strip-text-mark {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 12px;
  text-decoration: none;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.cin-strip-brand:hover,
.cin-strip-text-mark:hover {
  background: rgba(166, 124, 53, 0.12);
  transform: translateY(-2px);
}

.cin-strip-logo-wide {
  height: 36px;
  width: auto;
  object-fit: contain;
  display: block;
  filter: drop-shadow(0 3px 8px rgba(72, 29, 41, 0.12));
}

.cin-strip-logo-emblem {
  width: 50px;
  height: 50px;
  object-fit: contain;
  filter: drop-shadow(0 3px 8px rgba(72, 29, 41, 0.12));
}

.cin-strip-wordmark {
  font-family: var(--font-display-en);
  font-size: 0.88rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #481d29;
}

.cin-strip-text-mark {
  flex-direction: column;
  gap: 2px;
  text-align: center;
}

.cin-strip-text-mark strong {
  font-family: var(--font-display-en);
  font-size: 1.02rem;
  letter-spacing: 0.18em;
  color: #481d29;
}

.cin-strip-text-mark small {
  font-size: 0.64rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: #8a6424;
}

html[lang='km'] .cin-strip-text-mark small {
  letter-spacing: 0;
  font-size: 0.76rem;
}

/* 4. FEATURED PRODUCTIONS POSTER ROW */
.cin-row-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 28px;
}

.cin-row-head h2 {
  font-size: clamp(1.5rem, 2.6vw, 2.15rem);
  color: #481d29;
  margin: 0;
}

html[lang='km'] .cin-row-head h2 {
  font-size: clamp(1.24rem, 2vw, 1.72rem);
  line-height: 1.56;
  font-weight: 400;
}

.cin-row-link {
  font-size: 0.88rem;
  font-weight: 700;
  color: #8a6424;
  text-decoration: none;
  transition: color 0.2s ease, transform 0.2s ease;
}

.cin-row-link:hover {
  color: #481d29;
  transform: translateX(3px);
}

.cin-poster-row {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 18px;
}

.cin-poster-card {
  position: relative;
  display: block;
  aspect-ratio: 3 / 4;
  border-radius: 12px;
  overflow: hidden;
  background: #36141e;
  text-decoration: none;
  box-shadow: 0 14px 32px rgba(72, 29, 41, 0.14);
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.28s ease;
}

.cin-poster-card:hover {
  transform: translateY(-6px) scale(1.02);
  box-shadow: 0 20px 42px rgba(72, 29, 41, 0.22), 0 0 0 1.5px #a67c35;
}

.cin-poster-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.cin-poster-card:hover img {
  transform: scale(1.07);
}

.cin-poster-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(28, 10, 16, 0.08) 0%,
    rgba(28, 10, 16, 0.08) 44%,
    rgba(36, 13, 20, 0.9) 100%
  );
}

.cin-poster-tag {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(72, 29, 41, 0.84);
  backdrop-filter: blur(6px);
  border: 1px solid rgba(226, 190, 118, 0.48);
  color: #f6e4bc;
  font-size: 0.68rem;
  font-weight: 700;
}

.cin-poster-play {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) scale(0.88);
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(72, 29, 41, 0.9);
  border: 1.5px solid #e2be76;
  color: #f6e1b2;
  display: grid;
  place-items: center;
  opacity: 0;
  transition: opacity 0.24s ease, transform 0.24s ease;
}

.cin-poster-play svg {
  width: 19px;
  height: 19px;
  margin-left: 2px;
}

.cin-poster-card:hover .cin-poster-play {
  opacity: 1;
  transform: translate(-50%, -50%) scale(1);
}

.cin-poster-info {
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 14px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.cin-poster-cat {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #e2be76;
}

html[lang='km'] .cin-poster-cat {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.74rem;
}

.cin-poster-info h3 {
  font-size: 0.92rem;
  font-weight: 600;
  color: #ffffff;
  line-height: 1.4;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

html[lang='km'] .cin-poster-info h3 {
  font-size: 0.88rem;
  line-height: 1.62;
}

/* 5. KOH SLAKET STUDIOS FEATURE */
.cin-studios-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: clamp(32px, 5vw, 68px);
  align-items: start;
}

.cin-studios-head {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-bottom: 22px;
}

.cin-studios-emblem {
  width: 78px;
  height: 78px;
  object-fit: contain;
  flex-shrink: 0;
}

.cin-studios-head h2 {
  font-size: clamp(1.65rem, 2.8vw, 2.3rem);
  color: #481d29;
  margin: 0;
  line-height: 1.22;
}

html[lang='km'] .cin-studios-head h2 {
  font-size: clamp(1.28rem, 2.2vw, 1.82rem);
  line-height: 1.56;
  font-weight: 400;
}

.cin-note-bar {
  margin-top: 18px;
  padding: 14px 0 14px 18px;
  border-left: 2.5px solid #a67c35;
}

.cin-note-title {
  display: block;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #8a6424;
  margin-bottom: 6px;
}

html[lang='km'] .cin-note-title {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.84rem;
}

.cin-note-bar p {
  font-size: 0.92rem;
  color: #4a3d42;
  line-height: 1.75;
  margin: 0;
}

.cin-studios-focus {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.cin-focus-panel {
  padding: 28px;
  border-radius: 16px;
  background: var(--card-surface);
  border: none;
  box-shadow: var(--shadow-soft);
}

.cin-focus-list {
  list-style: none;
  margin: 8px 0 0;
  padding: 0;
  border-top: 1px solid rgba(166, 124, 53, 0.24);
}

.cin-focus-list li {
  display: flex;
  align-items: baseline;
  gap: 14px;
  padding: 13px 0;
  border-bottom: 1px solid rgba(166, 124, 53, 0.18);
  font-size: 0.94rem;
  color: #3f3137;
  line-height: 1.55;
}

.cin-focus-list li:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.cin-focus-num {
  font-family: var(--font-display-en);
  font-size: 0.84rem;
  font-weight: 700;
  color: #8a6424;
  flex-shrink: 0;
}

.cin-proof-mini {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.cin-proof-cell {
  padding: 16px;
  border-radius: 12px;
  background: var(--card-surface);
  box-shadow: var(--shadow-soft);
  border-top: 2px solid #a67c35;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.cin-proof-cell strong {
  font-family: var(--font-display-en);
  font-size: 1.28rem;
  color: #481d29;
  line-height: 1.2;
}

.cin-proof-cell span {
  font-size: 0.78rem;
  color: #52464c;
  line-height: 1.5;
}

/* 6. RECORDING STUDIO GALLERY */
.cin-count-meta {
  font-size: 0.82rem;
  font-weight: 700;
  color: #8a6424;
}

.cin-studio-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

.cin-studio-tile {
  position: relative;
  aspect-ratio: 4 / 3;
  padding: 0;
  border: none;
  border-radius: 10px;
  overflow: hidden;
  background: var(--card-surface-solid, #f3e8d2);
  box-shadow: 0 10px 26px rgba(72, 29, 41, 0.08);
  cursor: pointer;
  transition: transform 0.24s ease, box-shadow 0.24s ease;
}

.cin-studio-tile:hover {
  transform: translateY(-3px);
  box-shadow: 0 16px 34px rgba(72, 29, 41, 0.16);
}

.cin-studio-tile img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.cin-studio-tile:hover img {
  transform: scale(1.06);
}

.cin-gallery-more {
  margin-top: 28px;
  display: flex;
  justify-content: center;
}

/* 7. EXECUTIVE BOTTOM CTA BOX */
.cin-bottom-box {
  background:
    radial-gradient(circle at 88% 15%, rgba(198, 154, 74, 0.22) 0%, transparent 50%),
    linear-gradient(135deg, #481d29 0%, #34131c 100%);
  border-radius: 20px;
  border: 1px solid rgba(212, 172, 94, 0.42);
  border-top: 3px solid #a67c35;
  padding: clamp(32px, 5vw, 52px);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.cin-bottom-box h2 {
  font-size: clamp(1.55rem, 3vw, 2.3rem);
  letter-spacing: 0.04em;
  color: #e8ca89;
  margin: 0 0 12px;
}

html[lang='km'] .cin-bottom-box h2 {
  letter-spacing: 0;
  font-size: clamp(1.3rem, 2.2vw, 1.85rem);
  line-height: 1.58;
  font-weight: 400;
}

.cin-bottom-box p {
  max-width: 640px;
  font-size: 0.94rem;
  color: rgba(232, 202, 137, 0.88);
  margin: 0 0 28px;
  line-height: 1.75;
}

.cin-bottom-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px;
}

/* RESPONSIVE */
@media (max-width: 1100px) {
  .cin-poster-row {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .cin-brand-strip-inner {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 900px) {
  .cin-spotlight-grid,
  .cin-studios-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .cin-spotlight-copy {
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .cin-spotlight-actions {
    justify-content: center;
  }

  .cin-studio-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .cin-hero .cin-gold-btn {
    color: #ffffff;
    text-shadow: none;
  }
}

@media (max-width: 680px) {
  .cin-hero {
    min-height: clamp(320px, 56svh, 460px);
    padding: 42px 0 34px;
  }

  .cin-hero-scrim {
    background: linear-gradient(
      180deg,
      rgba(32, 12, 18, 0.4) 0%,
      rgba(30, 11, 17, 0.66) 44%,
      rgba(24, 9, 14, 0.9) 100%
    );
  }

  .cin-hero-inner {
    text-shadow: 0 2px 16px rgba(10, 3, 6, 0.86);
  }

  .cin-hero-lockup {
    gap: 16px;
    padding: 10px 18px;
    border-radius: 16px;
  }

  .cin-lockup-divider {
    height: 42px;
  }

  .cin-logo-img.is-davitra {
    height: 34px;
  }

  .cin-logo-img.is-studios {
    height: 56px;
  }

  .cin-spotlight {
    overflow-x: clip;
  }

  .cin-fan-stage {
    height: 290px;
    overflow: hidden;
  }

  .cin-fan-card {
    width: 162px;
  }

  .cin-fan-card.is-left {
    transform: translate(-84px, -6px) rotate(-10deg) scale(0.92);
  }

  .cin-fan-card.is-right {
    transform: translate(84px, -14px) rotate(9deg) scale(0.92);
  }

  .cin-fan-card.is-center {
    transform: translate(0, 18px) scale(1);
  }

  .cin-poster-row {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: 14px;
    padding-bottom: 6px;
    scrollbar-width: none;
  }

  .cin-poster-row::-webkit-scrollbar {
    display: none;
  }

  .cin-poster-card {
    flex: 0 0 64vw;
    max-width: 240px;
    scroll-snap-align: start;
  }

  .cin-proof-mini {
    grid-template-columns: 1fr;
  }

  .cin-brand-strip-inner {
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
}

@media (max-width: 480px) {
  .cin-studios-head {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .cin-studios-emblem {
    width: 64px;
    height: 64px;
  }

  .cin-brand-strip-inner {
    grid-template-columns: 1fr;
  }
}
</style>
