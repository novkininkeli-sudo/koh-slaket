<script setup>
import { computed, ref, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import { impactPillars } from '@/data/cms/programmesAndPartnerships'
import { useSiteLocale } from '@/composables/useSiteLocale'
import { useScrollReveal } from '@/composables/useScrollReveal'
import PeopleSkillsShowcase from '@/components/PeopleSkillsShowcase.vue'
import KhmerCultureShowcase from '@/components/KhmerCultureShowcase.vue'
import FamilyWellbeingShowcase from '@/components/FamilyWellbeingShowcase.vue'
import CommunityShowcase from '@/components/CommunityShowcase.vue'
import EnvironmentShowcase from '@/components/EnvironmentShowcase.vue'

const route = useRoute()
const { isKhmer, t, lp } = useSiteLocale()
const pageRoot = ref(null)

const activePillar = computed(() =>
  route.params.pillar
    ? impactPillars.find((p) => p.slug === route.params.pillar) || null
    : null,
)

const visiblePillars = computed(() =>
  activePillar.value ? [activePillar.value] : impactPillars,
)

const { revealReady } = useScrollReveal(pageRoot, {
  watchSource: () => route.params.pillar,
})

watchEffect(() => {
  if (typeof document !== 'undefined') {
    document.title = `${isKhmer.value ? 'ផលជះវិជ្ជមាន' : 'Impact'} — ${t(globalSettings.brand.name)}`
  }
})
</script>

<template>
  <div ref="pageRoot" class="v2-page impact-page" :class="{ 'reveal-ready': revealReady }">
    <section class="page-hero has-photo">
      <div class="page-hero-bg" aria-hidden="true">
        <img
          :src="activePillar?.image || impactPillars[impactPillars.length - 1].image"
          :alt="activePillar ? t(activePillar.title) : 'Koh Slaket Impact'"
          :style="{ objectPosition: activePillar?.heroPosition || 'center 60%' }"
        />
        <div class="page-hero-scrim"></div>
      </div>
      <div class="container page-hero-inner">
        <span class="eyebrow">{{ isKhmer ? 'វប្បធម៌ និងផលជះសង្គម' : 'Culture & Impact' }}</span>
        <h1>
          {{
            activePillar
              ? t(activePillar.title)
              : isKhmer
                ? 'ផលជះវិជ្ជមានទាំង ៥ ផ្នែករបស់កោះស្លាកែត'
                : 'Culture, Skills, Family, Community & Environment'
          }}
        </h1>
        <p class="lead">
          {{
            isKhmer
              ? 'រាល់អង្គភាពអាជីវកម្មទាំង ៥ រួមចំណែកលើកតម្កើងវប្បធម៌ខ្មែរ បង្កើតជំនាញក្នុងស្រុក គាំទ្រគ្រួសារ និងថែរក្សាធម្មជាតិ។'
              : 'How our five business units preserve Khmer culture, build local skills, strengthen family wellbeing, support communities and care for nature.'
          }}
        </p>
      </div>
    </section>

    <section class="section bg-white">
      <div class="container">
        <nav class="ks-editorial-tabs" aria-label="Impact areas">
          <RouterLink :to="lp('/impact')" class="ks-editorial-tab" :class="{ active: !activePillar }">
            {{ isKhmer ? 'ផលជះទាំងអស់' : 'All Areas' }}
          </RouterLink>
          <RouterLink
            v-for="p in impactPillars"
            :key="p.slug"
            :to="lp(`/impact/${p.slug}`)"
            class="ks-editorial-tab"
            :class="{ active: activePillar?.slug === p.slug }"
          >
            {{ t(p.title) }}
          </RouterLink>
        </nav>

        <!-- KHMER CULTURE: UNESCO KHMER WEDDING HERITAGE GALLERY -->
        <KhmerCultureShowcase v-if="activePillar?.slug === 'culture'" />

        <!-- PEOPLE & SKILLS: HOSPITALITY TRAINING FEATURE & GALLERY -->
        <PeopleSkillsShowcase v-else-if="activePillar?.slug === 'people-skills'" />

        <!-- FAMILY WELLBEING: KOUPRENGPRET ROLE MODEL COUPLES GALLERY -->
        <FamilyWellbeingShowcase v-else-if="activePillar?.slug === 'family-wellbeing'" />

        <!-- COMMUNITY: LOCAL MARKETS, ARTISANS & GATHERINGS GALLERY -->
        <CommunityShowcase v-else-if="activePillar?.slug === 'community'" />

        <!-- ENVIRONMENT: GREEN CANOPY, WATERWAYS & NATURAL ARCHITECTURE -->
        <EnvironmentShowcase v-else-if="activePillar?.slug === 'environment'" />

        <!-- ALTERNATING 50/50 OCIC EDITORIAL SPLITS — ZERO BOXED CARDS -->
        <div v-else class="impact-splits">
          <article
            v-for="(item, idx) in visiblePillars"
            :key="item.slug"
            class="impact-split-row"
            :class="{ 'is-reversed': idx % 2 === 1 }"
          >
            <div
              class="impact-split-text"
              :data-reveal="idx % 2 === 1 ? 'right' : 'left'"
              style="--reveal-delay: 90ms"
            >
              <h2>{{ t(item.title) }}</h2>
              <p class="imp-sum">{{ t(item.summary) }}</p>
              <p class="imp-det">{{ t(item.detail) }}</p>
              <RouterLink :to="lp('/partnerships/government-culture')" class="imp-link">
                {{ isKhmer ? 'សហការជាដៃគូសង្គម និងវប្បធម៌' : 'Partner on Culture & Impact' }} →
              </RouterLink>
            </div>

            <div class="impact-split-media" data-reveal="media">
              <img
                :src="item.image"
                :alt="t(item.title)"
                :style="{ objectPosition: item.heroPosition || 'center center' }"
                loading="lazy"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.impact-page {
  overflow-x: clip;
}

.impact-page .page-hero.has-photo {
  min-height: clamp(360px, 42vw, 540px);
}

.bg-white {
  background-color: #ffffff;
}

.impact-splits {
  display: flex;
  flex-direction: column;
  gap: 72px;
}

.impact-split-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(32px, 5vw, 72px);
  align-items: center;
}

.impact-split-row.is-reversed .impact-split-media {
  order: -1;
}

.impact-split-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.imp-num {
  font-family: var(--font-display-en);
  font-size: 0.86rem;
  font-weight: 700;
  color: #a67c35;
}

.impact-split-text h2 {
  font-size: clamp(1.45rem, 2.7vw, 2.05rem);
  color: #481d29;
  line-height: 1.26;
}

.imp-sum {
  font-weight: 700;
  font-size: 0.96rem;
  color: #7f5a1b;
  line-height: 1.72;
}

.imp-det {
  color: #4a3f44;
  font-size: 0.96rem;
  line-height: 1.88;
}

.imp-link {
  margin-top: 6px;
  font-size: 0.88rem;
  font-weight: 700;
  color: #481d29;
  transition: color 0.2s ease;
}

.imp-link:hover {
  color: #8c6623;
}

.impact-split-media {
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: 4px;
  background-color: #f3eee5;
}

.impact-split-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

@media (max-width: 860px) {
  .impact-splits {
    gap: 44px;
  }

  .impact-split-row {
    grid-template-columns: 1fr;
    gap: 22px;
  }

  .impact-split-row + .impact-split-row {
    padding-top: 44px;
    border-top: 1px solid rgba(72, 29, 41, 0.1);
  }

  .impact-split-media,
  .impact-split-row.is-reversed .impact-split-media {
    order: -1;
  }
}

@media (max-width: 768px) {
  .impact-page .page-hero.has-photo {
    min-height: clamp(270px, 44svh, 355px);
  }

  .filter-bar {
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    margin-bottom: 28px;
    padding-bottom: 4px;
  }

  .filter-bar::-webkit-scrollbar {
    display: none;
  }

  .f-pill {
    flex-shrink: 0;
    white-space: nowrap;
  }
}

@media (max-width: 640px) {
  .impact-splits {
    gap: 36px;
  }

  .impact-split-row + .impact-split-row {
    padding-top: 36px;
  }
}
</style>
