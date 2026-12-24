<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import { davitraMediaAssets, recordingStudioCategories } from '@/data/cms/davitraMediaContent'
import { useSiteLocale } from '@/composables/useSiteLocale'
import { useScrollReveal } from '@/composables/useScrollReveal'
import MediaCategoryGallery from '@/components/MediaCategoryGallery.vue'

const props = defineProps({
  unit: {
    type: Object,
    required: true,
  },
})

const { isKhmer, t, lp } = useSiteLocale()
const pageRoot = ref(null)
const { revealReady } = useScrollReveal(pageRoot)

const davitraBrand = computed(
  () => props.unit.brandCards?.find((b) => b.id === 'davitra-media') || null,
)
const studiosBrand = computed(
  () => props.unit.brandCards?.find((b) => b.id === 'koh-slaket-studios') || null,
)

const davitraDivisions = computed(() =>
  (davitraBrand.value?.divisions || []).map((div) => ({
    id: div.id,
    image: div.coverImage || davitraMediaAssets.studioConsole,
    badge: {
      en: `${div.videos?.length || 0} Videos`,
      km: `${div.videos?.length || 0} វីដេអូ`,
    },
    meta: div.kicker || { en: 'Davitra Media', km: 'ដាវីត្រា មេឌា' },
    title: div.title,
    desc: div.description,
    footMeta: div.metaLine || {
      en: 'Davitra Media Productions',
      km: 'ស្នាដៃផលិតកម្ម ដាវីត្រា មេឌា',
    },
    ctaLabel: { en: 'View Videos', km: 'មើលវីដេអូ' },
    to: `/business-units/${props.unit.slug}/${div.id}`,
  })),
)
</script>

<template>
  <div ref="pageRoot" class="me-page" :class="{ 'reveal-ready': revealReady }">
    <!-- 1. CINEMATIC HERO -->
    <section class="me-hero">
      <div class="me-hero-bg" aria-hidden="true">
        <img :src="unit.hero.image" :alt="t(unit.hero.alt)" />
        <div class="me-hero-scrim" />
      </div>

      <div class="container me-hero-inner">
        <nav class="me-breadcrumb" aria-label="Breadcrumb">
          <RouterLink :to="lp('')">{{ t(globalSettings.brand.name) }}</RouterLink>
          <span>/</span>
          <RouterLink :to="lp('/business-units')">
            {{ isKhmer ? 'អង្គភាពអាជីវកម្ម' : 'Our Business Units' }}
          </RouterLink>
          <span>/</span>
          <span>{{ t(unit.shortName) }}</span>
        </nav>

        <h1>{{ t(unit.name) }}</h1>
        <p class="me-positioning">{{ t(unit.descriptor) }}</p>
        <p class="me-value-prop">{{ t(unit.hero.valueProp) }}</p>

        <div class="me-hero-actions">
          <RouterLink :to="lp(`/contact/${unit.enquiryType}`)" class="btn btn-gold">
            {{ t(unit.ctaLabel) }} →
          </RouterLink>
          <a href="#davitra-productions" class="btn btn-outline-ivory">
            {{ isKhmer ? 'ទស្សនាស្នាដៃវីដេអូ' : 'Explore Productions' }} ↓
          </a>
        </div>
      </div>
    </section>

    <!-- 2. DAVITRA MEDIA — OPEN EDITORIAL HEADER + SIX DINING OUTLETS STYLE VIDEO CARDS -->
    <section v-if="davitraBrand" id="davitra-productions" class="section bg-white">
      <div class="container">
        <div class="me-brand-banner" data-reveal>
          <div class="me-brand-identity">
            <img
              :src="davitraBrand.logo"
              :alt="t(davitraBrand.name)"
              class="me-logo-wide"
              loading="lazy"
            />
            <span class="eyebrow">{{ t(davitraBrand.badge) }}</span>
            <h2>{{ t(davitraBrand.name) }}</h2>
          </div>

          <div class="me-brand-intro-copy">
            <p
              v-for="para in davitraBrand.paragraphs"
              :key="para.en"
              class="me-lead-para"
            >
              {{ t(para) }}
            </p>
            <div class="me-brand-actions">
              <RouterLink :to="lp(davitraBrand.to)" class="btn btn-burgundy">
                {{ t(davitraBrand.ctaLabel) }} →
              </RouterLink>
              <RouterLink
                :to="lp(`/business-units/${unit.slug}/all`)"
                class="me-text-link"
              >
                {{ isKhmer ? 'មើលវីដេអូទាំងអស់' : 'View All Videos' }} →
              </RouterLink>
            </div>
          </div>
        </div>

        <div class="me-prod-grid">
          <RouterLink
            v-for="(card, cIdx) in davitraDivisions"
            :key="card.id"
            :to="lp(card.to)"
            class="me-card"
            data-reveal="media"
            :style="{ '--reveal-delay': `${cIdx * 90}ms` }"
          >
            <div class="me-card-media">
              <img :src="card.image" :alt="t(card.title)" loading="lazy" />
              <span class="me-card-badge">{{ t(card.badge) }}</span>
            </div>
            <div class="me-card-body">
              <span class="me-card-meta">{{ t(card.meta) }}</span>
              <h3>{{ t(card.title) }}</h3>
              <p>{{ t(card.desc) }}</p>
              <div class="me-card-foot">
                <span>{{ t(card.footMeta) }}</span>
                <strong class="me-card-cta">{{ t(card.ctaLabel) }} →</strong>
              </div>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 3. KOH SLAKET STUDIOS — DEDICATED OPEN EDITORIAL SPLIT -->
    <section v-if="studiosBrand" id="koh-slaket-studios" class="section bg-ivory">
      <div class="container">
        <div class="me-studios-grid">
          <div class="me-studios-story" data-reveal="left">
            <div class="me-studios-head">
              <img
                :src="studiosBrand.logo"
                :alt="t(studiosBrand.name)"
                class="me-logo-emblem"
                loading="lazy"
              />
              <div>
                <span class="eyebrow">{{ t(studiosBrand.badge) }}</span>
                <h2>{{ t(studiosBrand.name) }}</h2>
              </div>
            </div>

            <div class="me-studios-paras">
              <p v-for="para in studiosBrand.paragraphs" :key="para.en">
                {{ t(para) }}
              </p>
            </div>

            <div v-if="studiosBrand.noteSection" class="me-upcoming-callout">
              <span class="me-callout-label">{{ t(studiosBrand.noteSection.title) }}</span>
              <p>{{ t(studiosBrand.noteSection.text) }}</p>
            </div>

            <div class="me-studios-actions">
              <RouterLink :to="lp(studiosBrand.to)" class="btn btn-burgundy">
                {{ t(studiosBrand.ctaLabel) }} →
              </RouterLink>
            </div>
          </div>

          <div class="me-studios-aside" data-reveal="right" style="--reveal-delay: 90ms">
            <div class="me-studios-photo">
              <img
                :src="davitraMediaAssets.studioConsole"
                :alt="t(studiosBrand.name)"
                loading="lazy"
              />
            </div>

            <div v-if="studiosBrand.focusSection" class="me-focus-block">
              <h3>{{ t(studiosBrand.focusSection.title) }}</h3>
              <ul class="me-focus-list">
                <li v-for="(item, idx) in studiosBrand.focusSection.items" :key="item.en">
                  <span class="me-focus-num">0{{ idx + 1 }}</span>
                  <span>{{ t(item) }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. PROOF & MILESTONES BAND -->
    <section v-if="unit.proof?.length" class="section me-proof-band">
      <div class="container">
        <span class="eyebrow light" data-reveal>
          {{ isKhmer ? 'សមិទ្ធផល និងការទទួលស្គាល់' : 'Proof & Verified Facts' }}
        </span>
        <div class="me-proof-grid">
          <div
            v-for="(stat, pIdx) in unit.proof"
            :key="stat.value"
            class="me-proof-item"
            data-reveal
            :style="{ '--reveal-delay': `${pIdx * 80}ms` }"
          >
            <strong>{{ stat.value }}</strong>
            <span>{{ t(stat.label) }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. RECORDING STUDIO GALLERY -->
    <section class="section bg-white">
      <div class="container">
        <MediaCategoryGallery
          :title="{ en: 'Recording Studio Gallery', km: 'វិចិត្រសាលរូបភាពស្ទូឌីយោថតសំឡេង' }"
          :categories="recordingStudioCategories"
          :initial-visible="8"
        />
      </div>
    </section>

    <!-- 6. DIRECT PRODUCTION ENQUIRY -->
    <section class="section bg-ivory">
      <div class="container">
        <div class="me-contact-box" data-reveal>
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
          <div class="me-contact-actions">
            <RouterLink :to="lp(`/contact/${unit.enquiryType}`)" class="btn btn-gold">
              {{ isKhmer ? 'ពិភាក្សាអំពីគម្រោង' : 'Discuss a Project' }} →
            </RouterLink>
            <RouterLink :to="lp('/partnerships/production')" class="btn btn-outline-ivory">
              {{ isKhmer ? 'សហការផ្នែកផលិតកម្ម' : 'Production Partnerships' }} →
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.me-page {
  overflow-x: clip;
}

/* 1. HERO */
.me-hero {
  position: relative;
  min-height: min(78svh, max(340px, 46vw));
  display: flex;
  align-items: flex-end;
  padding: 56px 0 52px;
  background-color: #2f121a;
  color: #ffffff;
  border-bottom: 3px solid #a67c35;
  overflow: hidden;
}

.me-hero-bg {
  position: absolute;
  inset: 0;
}

.me-hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 46%;
}

.me-hero-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(18, 10, 14, 0.08) 0%,
    rgba(18, 10, 14, 0.14) 48%,
    rgba(24, 10, 15, 0.72) 100%
  );
}

.me-hero-inner {
  position: relative;
  z-index: 2;
  max-width: 820px;
  text-shadow: 0 2px 16px rgba(0, 0, 0, 0.55);
}

.me-breadcrumb {
  display: flex;
  gap: 8px;
  font-size: 0.8rem;
  color: rgba(247, 242, 232, 0.82);
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.me-breadcrumb a:hover {
  color: #e2be76;
}

.me-hero h1 {
  font-size: clamp(1.9rem, 4.4vw, 3.3rem);
  color: #ffffff;
  margin-bottom: 12px;
}

html[lang='km'] .me-hero h1 {
  font-size: clamp(1.36rem, 3vw, 2.3rem);
  line-height: 1.62;
  font-weight: 400;
}

.me-positioning {
  font-size: 1.06rem;
  font-weight: 600;
  color: #e2be76;
  margin-bottom: 10px;
}

.me-value-prop {
  font-size: 0.98rem;
  color: rgba(247, 242, 232, 0.9);
  margin-bottom: 24px;
  max-width: 700px;
}

.me-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

/* 2. DAVITRA MEDIA BANNER + SIX DINING OUTLETS STYLE CARDS */
.me-brand-banner {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: clamp(28px, 5vw, 64px);
  align-items: end;
  padding-bottom: 40px;
  margin-bottom: 40px;
  border-bottom: 1px solid rgba(166, 124, 53, 0.24);
}

.me-brand-identity {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.me-logo-wide {
  height: clamp(54px, 6vw, 72px);
  width: auto;
  max-width: 240px;
  object-fit: contain;
  margin-bottom: 6px;
}

.me-brand-identity h2 {
  font-size: clamp(1.7rem, 3vw, 2.45rem);
  color: #481d29;
  line-height: 1.2;
}

html[lang='km'] .me-brand-identity h2 {
  font-size: clamp(1.32rem, 2.3vw, 1.92rem);
  line-height: 1.58;
  font-weight: 400;
}

.me-brand-intro-copy {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.me-lead-para {
  font-size: 0.98rem;
  color: #443138;
  line-height: 1.88;
  margin: 0;
}

html[lang='km'] .me-lead-para {
  line-height: 1.98;
}

.me-brand-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 18px;
}

.me-text-link {
  font-size: 0.88rem;
  font-weight: 700;
  color: #481d29;
  transition: color 0.2s ease, transform 0.2s ease;
}

.me-text-link:hover {
  color: #7f5a1b;
  transform: translateX(2px);
}

.me-prod-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(22px, 3vw, 32px);
}

.me-card {
  background: var(--card-surface);
  border: none;
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  text-decoration: none;
  box-shadow: 0 10px 26px rgba(72, 29, 41, 0.06);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.me-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 34px rgba(72, 29, 41, 0.12);
}

.me-card-media {
  position: relative;
  overflow: hidden;
  aspect-ratio: 16 / 10;
  background-color: #f3ede2;
}

.me-card-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.me-card:hover .me-card-media img {
  transform: scale(1.04);
}

.me-card-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 4px 10px;
  border-radius: 999px;
  background-color: rgba(34, 14, 21, 0.78);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  border: 1px solid rgba(226, 190, 118, 0.45);
  color: #f7f2e8;
  font-size: 0.72rem;
  font-weight: 700;
}

.me-card-body {
  padding: 22px 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.me-card-meta {
  font-size: 0.74rem;
  font-weight: 700;
  color: #7f5a1b;
}

.me-card-body h3 {
  font-size: 1.32rem;
  color: #481d29;
  margin: 0;
}

html[lang='km'] .me-card-body h3 {
  font-size: 1.12rem;
  line-height: 1.62;
}

.me-card-body p {
  font-size: 0.9rem;
  color: #52464c;
  line-height: 1.72;
  margin: 0;
}

html[lang='km'] .me-card-body p {
  line-height: 1.88;
}

.me-card-foot {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid rgba(166, 124, 53, 0.24);
  font-size: 0.78rem;
  color: #6b5e64;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.me-card-cta {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.86rem;
  font-weight: 700;
  color: #481d29;
  transition: color 0.2s ease, transform 0.2s ease;
}

.me-card:hover .me-card-cta {
  color: #7f5a1b;
  transform: translateX(3px);
}

/* 3. KOH SLAKET STUDIOS — OPEN EDITORIAL SPLIT */
.me-studios-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  gap: clamp(32px, 5vw, 68px);
  align-items: start;
}

.me-studios-story {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.me-studios-head {
  display: flex;
  align-items: center;
  gap: 18px;
}

.me-logo-emblem {
  width: 82px;
  height: 82px;
  object-fit: contain;
  flex-shrink: 0;
}

.me-studios-head h2 {
  font-size: clamp(1.65rem, 2.8vw, 2.3rem);
  color: #481d29;
  margin-top: 4px;
  line-height: 1.22;
}

html[lang='km'] .me-studios-head h2 {
  font-size: clamp(1.26rem, 2.2vw, 1.82rem);
  line-height: 1.58;
  font-weight: 400;
}

.me-studios-paras {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.me-studios-paras p {
  font-size: 0.96rem;
  color: #3f2d34;
  line-height: 1.88;
  margin: 0;
}

html[lang='km'] .me-studios-paras p {
  line-height: 1.98;
}

.me-upcoming-callout {
  padding: 16px 0 16px 20px;
  border-left: 3px solid #a67c35;
}

.me-callout-label {
  display: block;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #8a6424;
  margin-bottom: 6px;
}

html[lang='km'] .me-callout-label {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.86rem;
}

.me-upcoming-callout p {
  font-size: 0.92rem;
  color: #481d29;
  line-height: 1.78;
  margin: 0;
}

.me-studios-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.me-studios-aside {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.me-studios-photo {
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 16px 38px rgba(72, 29, 41, 0.1);
}

.me-studios-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.me-focus-block h3 {
  font-family: var(--font-body-en);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #8a6424;
  margin-bottom: 14px;
}

html[lang='km'] .me-focus-block h3 {
  font-family: var(--font-body-km);
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.92rem;
}

.me-focus-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid rgba(166, 124, 53, 0.28);
}

.me-focus-list li {
  display: flex;
  align-items: baseline;
  gap: 14px;
  padding: 13px 0;
  border-bottom: 1px solid rgba(166, 124, 53, 0.22);
  font-size: 0.94rem;
  color: #3f2d34;
  line-height: 1.55;
}

.me-focus-num {
  font-family: var(--font-display-en);
  font-size: 0.84rem;
  font-weight: 700;
  color: #a67c35;
  flex-shrink: 0;
}

/* 4. PROOF BAND */
.me-proof-band {
  background:
    radial-gradient(circle at 84% 20%, rgba(198, 154, 74, 0.18) 0%, transparent 52%),
    linear-gradient(135deg, #481d29 0%, #37131e 100%);
  color: #f7f2e8;
  border-top: 2px solid #a67c35;
  border-bottom: 2px solid #a67c35;
}

.me-proof-grid {
  margin-top: 28px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 28px;
}

.me-proof-item {
  padding-top: 18px;
  border-top: 1px solid rgba(226, 190, 118, 0.32);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.me-proof-item strong {
  font-family: var(--font-display-en);
  font-size: clamp(1.65rem, 3vw, 2.3rem);
  color: #e8ca89;
  line-height: 1.15;
}

.me-proof-item span {
  font-size: 0.9rem;
  color: rgba(247, 242, 232, 0.86);
  line-height: 1.65;
}

/* 6. DIRECT CONTACT BOX */
.me-contact-box {
  background:
    radial-gradient(circle at 90% 18%, rgba(198, 154, 74, 0.2) 0%, transparent 50%),
    linear-gradient(135deg, #481d29 0%, #36131e 100%);
  color: #f7f2e8;
  border-radius: 18px;
  padding: clamp(28px, 4vw, 44px);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}

.me-contact-box h2 {
  font-size: clamp(1.45rem, 2.6vw, 2.05rem);
  color: #f3ddb0;
  margin: 10px 0 8px;
}

.me-contact-box p {
  font-size: 0.92rem;
  color: rgba(247, 242, 232, 0.84);
  margin: 0;
  max-width: 540px;
}

.me-contact-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

/* RESPONSIVE */
@media (max-width: 960px) {
  .me-brand-banner,
  .me-studios-grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .me-studios-aside {
    order: -1;
  }
}

@media (max-width: 768px) {
  .me-hero {
    min-height: 50vh;
    padding: 36px 0 38px;
  }

  .me-prod-grid,
  .me-proof-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}

@media (max-width: 640px) {
  .me-hero {
    min-height: auto;
    padding: 28px 0 34px;
  }

  .me-studios-head {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .me-logo-emblem {
    width: 68px;
    height: 68px;
  }
}
</style>
