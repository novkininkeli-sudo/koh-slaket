<script setup>
import { ref, watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import { businessUnits } from '@/data/cms/businessUnits'
import { useSiteLocale } from '@/composables/useSiteLocale'
import { useScrollReveal } from '@/composables/useScrollReveal'
import buHeroBanner from '@/assets/images/lifestyle-resort/pavilion-courtyard-hero.webp'

const { isKhmer, t, lp } = useSiteLocale()
const pageRoot = ref(null)
const { revealReady } = useScrollReveal(pageRoot)

watchEffect(() => {
  if (typeof document !== 'undefined') {
    document.title = `${isKhmer.value ? 'អង្គភាពអាជីវកម្មទាំង ៥' : 'Our Business Units'} — ${t(globalSettings.brand.name)}`
  }
})
</script>

<template>
  <div ref="pageRoot" class="v2-page bu-index-page" :class="{ 'reveal-ready': revealReady }">
    <section class="page-hero has-photo">
      <div class="page-hero-bg" aria-hidden="true">
        <img :src="buHeroBanner" :alt="t(globalSettings.brand.name)" />
        <div class="page-hero-scrim"></div>
      </div>
      <div class="container page-hero-inner">
        <span class="eyebrow">{{ isKhmer ? 'ស្ថាបត្យកម្មម៉ាក' : 'Brand Architecture' }}</span>
        <h1>{{ isKhmer ? 'អង្គភាពអាជីវកម្មទាំង ៥ របស់កោះស្លាកែត' : 'Our Five Business Units' }}</h1>
        <p class="lead">
          {{
            isKhmer
              ? 'ក្រុមអាជីវកម្ម កោះស្លាកែត ជាម៉ាកមេដែលភ្ជាប់អង្គភាពអាជីវកម្មឯកទេសទាំង ៥ ដោយមានសេវាកម្ម ទំព័រលម្អិត និងក្រុមការងារទទួលខុសត្រូវច្បាស់លាស់។'
              : 'Koh Slaket Group is the parent brand connecting five distinct business units, each with dedicated services, experiences and responsible enquiry teams.'
          }}
        </p>
      </div>
    </section>

    <!-- ALTERNATING 50/50 OCIC EDITORIAL SPLITS — ZERO BOXED CARDS -->
    <section class="section bg-white">
      <div class="container unit-splits">
        <article
          v-for="(unit, idx) in businessUnits"
          :key="unit.slug"
          class="unit-split-row"
          :class="{ 'is-reversed': idx % 2 === 1 }"
        >
          <div
            class="unit-split-text"
            :data-reveal="idx % 2 === 1 ? 'right' : 'left'"
            style="--reveal-delay: 90ms"
          >
            <span class="unit-kicker">{{ t(unit.shortName) }}</span>
            <h2>
              <a
                v-if="unit.externalUrl"
                :href="unit.externalUrl"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ t(unit.name) }}
              </a>
              <RouterLink v-else :to="lp(`/business-units/${unit.slug}`)">
                {{ t(unit.name) }}
              </RouterLink>
            </h2>
            <p class="unit-pos">{{ t(unit.descriptor) }}</p>
            <p class="unit-desc">{{ t(unit.benefitSummary) }}</p>

            <div class="unit-actions">
              <a
                v-if="unit.externalUrl"
                :href="unit.externalUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-burgundy"
              >
                {{ t(unit.ctaLabel) }} ↗
              </a>
              <template v-else>
                <RouterLink :to="lp(`/business-units/${unit.slug}`)" class="btn btn-burgundy">
                  {{ isKhmer ? 'មើលទំព័រអង្គភាព' : 'Explore Unit' }} →
                </RouterLink>
                <RouterLink
                  :to="lp(`/contact/${unit.enquiryType}`)"
                  class="unit-text-link"
                >
                  {{ t(unit.ctaLabel) }} →
                </RouterLink>
              </template>
            </div>
          </div>

          <a
            v-if="unit.externalUrl"
            :href="unit.externalUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="unit-split-media"
            :class="{ 'is-logo-media': unit.hero.isLogo }"
            data-reveal="media"
          >
            <img :src="unit.hero.image" :alt="t(unit.hero.alt)" loading="lazy" />
          </a>
          <RouterLink
            v-else
            :to="lp(`/business-units/${unit.slug}`)"
            class="unit-split-media"
            :class="{ 'is-logo-media': unit.hero.isLogo }"
            data-reveal="media"
          >
            <img :src="unit.hero.image" :alt="t(unit.hero.alt)" loading="lazy" />
          </RouterLink>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.bu-index-page {
  overflow-x: clip;
}

.bu-index-page :deep(.page-hero.has-photo),
.bu-index-page .page-hero.has-photo {
  min-height: min(84svh, max(320px, 50vw));
  padding: 56px 0 42px;
}

.bu-index-page .page-hero-bg img {
  object-position: center 44%;
}

.bg-white {
  background-color: #ffffff;
}

.unit-splits {
  display: flex;
  flex-direction: column;
  gap: 80px;
}

.unit-split-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(32px, 5vw, 72px);
  align-items: center;
}

.unit-split-row.is-reversed .unit-split-media {
  order: -1;
}

.unit-split-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.unit-kicker {
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #8c6623;
}

html[lang='km'] .unit-kicker {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.88rem;
}

.unit-split-text h2 {
  font-size: clamp(1.5rem, 2.8vw, 2.15rem);
  color: #481d29;
  line-height: 1.24;
}

.unit-split-text h2 a:hover {
  color: #8c6623;
}

.unit-pos {
  font-weight: 700;
  font-size: 0.96rem;
  color: #7f5a1b;
}

.unit-desc {
  font-size: 0.96rem;
  color: #4a3d42;
  line-height: 1.88;
}

.unit-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 18px;
  margin-top: 8px;
}

.unit-text-link {
  font-size: 0.88rem;
  font-weight: 700;
  color: #481d29;
  transition: color 0.2s ease;
}

.unit-text-link:hover {
  color: #8c6623;
}

.unit-split-media {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: 4px;
  background-color: #f3eee5;
}

.unit-split-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.unit-split-media:hover img {
  transform: scale(1.035);
}

.unit-split-media.is-logo-media {
  background-color: #ffffff;
  border: 1px solid #eadfce;
  padding: clamp(24px, 4vw, 48px);
  display: flex;
  align-items: center;
  justify-content: center;
}

.unit-split-media.is-logo-media img {
  object-fit: contain;
}

@media (max-width: 860px) {
  .unit-splits {
    gap: 44px;
  }

  .unit-split-row {
    grid-template-columns: 1fr;
    gap: 22px;
  }

  .unit-split-row + .unit-split-row {
    padding-top: 44px;
    border-top: 1px solid rgba(72, 29, 41, 0.1);
  }

  .unit-split-media,
  .unit-split-row.is-reversed .unit-split-media {
    order: -1;
  }
}

@media (max-width: 768px) {
  .bu-index-page :deep(.page-hero.has-photo),
  .bu-index-page .page-hero.has-photo {
    min-height: clamp(275px, 44svh, 360px);
    padding: 46px 0 32px;
  }
}

@media (max-width: 480px) {
  .bu-index-page :deep(.page-hero.has-photo),
  .bu-index-page .page-hero.has-photo {
    min-height: clamp(255px, 42svh, 330px);
    padding: 40px 0 28px;
  }

  .unit-splits {
    gap: 36px;
  }

  .unit-split-row + .unit-split-row {
    padding-top: 36px;
  }

  .unit-actions {
    width: 100%;
    gap: 12px;
  }

  .unit-actions .btn {
    width: 100%;
  }
}
</style>
