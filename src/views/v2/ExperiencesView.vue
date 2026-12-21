<script setup>
import { computed, ref, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import {
  experienceCategories,
  diningOutlets,
  venues,
  getExperienceBySlug,
} from '@/data/cms/diningAndVenues'
import { foodBeverageCategories } from '@/data/cms/lifestyleResortFoodBeverage'
import {
  recreationCategories,
  retailsCategories,
  preWeddingCategories,
  wellnessRetreatCollection,
} from '@/data/cms/resortExperiencesMedia'
import { useSiteLocale } from '@/composables/useSiteLocale'
import { useScrollReveal } from '@/composables/useScrollReveal'
import MediaCategoryGallery from '@/components/MediaCategoryGallery.vue'
import WellnessRetreatCollection from '@/components/WellnessRetreatCollection.vue'
import FoodBeverageShowcase from '@/components/FoodBeverageShowcase.vue'

const route = useRoute()
const { isKhmer, t, lp } = useSiteLocale()
const expRoot = ref(null)
const { revealReady } = useScrollReveal(expRoot, {
  watchSource: () => route.params.category,
})

const photoCountByOutlet = Object.fromEntries(
  foodBeverageCategories.map((c) => [c.slug, c.items.length]),
)

const activeCategory = computed(() =>
  route.params.category ? getExperienceBySlug(route.params.category) : null,
)

const heroBannerImage = computed(
  () => activeCategory.value?.image || experienceCategories[0]?.image || globalSettings.brand.heroImage,
)

watchEffect(() => {
  if (typeof document !== 'undefined') {
    const label = activeCategory.value
      ? t(activeCategory.value.title)
      : isKhmer.value
        ? 'បទពិសោធន៍'
        : 'Experiences'
    document.title = `${label} — ${t(globalSettings.brand.name)}`
  }
})
</script>

<template>
  <div ref="expRoot" class="v2-page exp-page" :class="{ 'reveal-ready': revealReady }">
    <section class="page-hero exp-hero">
      <div class="exp-hero-bg" aria-hidden="true">
        <img
          :src="heroBannerImage"
          :alt="activeCategory ? t(activeCategory.title) : 'Koh Slaket Experiences'"
        />
        <div class="exp-hero-scrim"></div>
      </div>
      <div class="container exp-hero-inner">
        <span class="eyebrow">{{ isKhmer ? 'បទពិសោធន៍នៅកោះស្លាកែត' : 'Experiences' }}</span>
        <h1>
          {{
            activeCategory
              ? t(activeCategory.title)
              : isKhmer
                ? 'បទពិសោធន៍សំខាន់ៗនៅកោះស្លាកែត'
                : 'Signature Experiences'
          }}
        </h1>
        <p
          v-if="activeCategory?.slug === 'retreats'"
          class="lead"
        >
          {{ t(wellnessRetreatCollection.subtitle) }}
        </p>
        <p
          v-else-if="!activeCategory || !['dining', 'weddings', 'recreation', 'stays'].includes(activeCategory.slug)"
          class="lead"
        >
          {{
            activeCategory
              ? t(activeCategory.shortDesc)
              : isKhmer
                ? 'ស្វែងរកភោជនីយដ្ឋាន ពិធីមង្គលការ កិច្ចប្រជុំ MICE ការស្នាក់នៅ ការកម្សាន្ត កម្មវិធីសម្រាក និងវប្បធម៌ខ្មែរ។'
                : 'Reach dining, weddings, MICE, stays, recreation, wellness retreats and cultural experiences within two navigation choices.'
          }}
        </p>
      </div>
    </section>

    <section class="section exp-content-section">
      <div class="container">
        <!-- CATEGORY FILTER TABS -->
        <div class="tabs-bar">
          <RouterLink
            :to="lp('/experiences')"
            class="tab-pill"
            :class="{ active: !activeCategory }"
          >
            {{ isKhmer ? 'បទពិសោធន៍ទាំងអស់' : 'All Experiences' }}
          </RouterLink>
          <RouterLink
            v-for="cat in experienceCategories"
            :key="cat.slug"
            :to="lp(`/experiences/${cat.slug}`)"
            class="tab-pill"
            :class="{ active: activeCategory?.slug === cat.slug }"
          >
            {{ t(cat.title) }}
          </RouterLink>
        </div>

        <!-- DINING OUTLETS -->
        <div v-if="!activeCategory || activeCategory.slug === 'dining'" class="exp-block">
          <div class="block-head">
            <h2>{{ isKhmer ? 'ភោជនីយដ្ឋាន និងកាហ្វេទាំង ៦' : 'Six Dining Outlets' }}</h2>
            <RouterLink :to="lp('/contact/restaurant')" class="btn btn-burgundy">
              {{ isKhmer ? 'កក់តុអាហារ' : 'Reserve a Table' }}
            </RouterLink>
          </div>
          <div class="card-grid-3">
            <RouterLink
              v-for="(outlet, oIdx) in diningOutlets"
              :key="outlet.slug"
              :to="lp(`/dining/${outlet.slug}`)"
              class="e-card"
              data-reveal="media"
              :style="{ '--reveal-delay': `${(oIdx % 3) * 80}ms` }"
            >
              <div class="e-card-media">
                <img
                  :src="outlet.image"
                  :alt="t(outlet.name)"
                  :style="{ objectPosition: outlet.imagePosition || 'center center' }"
                  loading="lazy"
                />
                <span v-if="photoCountByOutlet[outlet.slug]" class="e-photo-badge">
                  {{
                    isKhmer
                      ? `${photoCountByOutlet[outlet.slug]} រូបភាព`
                      : `${photoCountByOutlet[outlet.slug]} Photos`
                  }}
                </span>
              </div>
              <div class="e-body">
                <span class="e-meta">{{ t(outlet.cuisine) }}</span>
                <h3>{{ t(outlet.name) }}</h3>
                <p>{{ t(outlet.concept) }}</p>
                <div class="e-foot e-foot-action">
                  <span>{{ t(outlet.hours) }}</span>
                  <strong class="e-cta-link">
                    {{ isKhmer ? 'មើលម៉ឺនុយ និងរូបភាព' : 'View Menu & Photos' }} →
                  </strong>
                </div>
              </div>
            </RouterLink>
          </div>
        </div>

        <!-- MICE VENUES -->
        <div
          v-if="!activeCategory || activeCategory.slug === 'mice-events'"
          class="exp-block"
        >
          <div class="block-head">
            <h2>
              {{
                activeCategory?.slug === 'mice-events'
                  ? isKhmer
                    ? 'ទីតាំងកិច្ចប្រជុំ សន្និសីទ និងកម្មវិធី (MICE)'
                    : 'MICE & Event Venues'
                  : isKhmer
                    ? 'ទីតាំង MICE និងការស្នាក់នៅ'
                    : 'Venues for MICE & Stays'
              }}
            </h2>
            <RouterLink :to="lp('/contact/mice')" class="btn btn-burgundy">
              {{ isKhmer ? 'សាកសួរអំពីកម្មវិធី' : 'Event Enquiry' }}
            </RouterLink>
          </div>
          <div class="card-grid-3">
            <RouterLink
              v-for="(v, vIdx) in activeCategory?.slug === 'mice-events'
                ? venues.filter((item) => item.slug !== 'floating-huts')
                : venues"
              :key="v.slug"
              :to="lp(`/venues/${v.slug}`)"
              class="e-card"
              data-reveal="media"
              :style="{ '--reveal-delay': `${vIdx * 90}ms` }"
            >
              <img :src="v.image" :alt="t(v.name)" loading="lazy" />
              <div class="e-body">
                <span class="e-meta">{{ t(v.category) }}</span>
                <h3>{{ t(v.name) }}</h3>
                <p>{{ t(v.description) }}</p>
                <span class="e-foot">{{ t(v.dimensions) }}</span>
              </div>
            </RouterLink>
          </div>
        </div>

        <!-- STAYS / FLOATING HUTS (6. Kompingpouy Krom (done) — Photos Only) -->
        <div v-if="activeCategory?.slug === 'stays'" class="exp-block">
          <div class="block-head">
            <h2>
              {{
                isKhmer
                  ? 'កំពីងពួយក្រោម — ខ្ចូសលើទឹក និងការស្នាក់នៅ'
                  : 'Kamping Pouy Krom — Floating Huts & Stays'
              }}
            </h2>
          </div>
          <FoodBeverageShowcase outlet-slug="kamping-pouy-krom" embedded show-all-by-default />
        </div>

        <!-- PRE-WEDDING & COMMERCIAL PHOTOGRAPHY (Weddings Tab — Photos Only) -->
        <div v-if="activeCategory?.slug === 'weddings'" class="exp-block">
          <MediaCategoryGallery
            :title="{ en: 'Pre-Wedding & Commercial Photography', km: 'ការថតរូប Pre-Wedding និងពាណិជ្ជកម្ម' }"
            :categories="preWeddingCategories"
          />
        </div>

        <!-- RETREATS (Wellness PDF Content Only) -->
        <div v-if="activeCategory?.slug === 'retreats'" class="exp-block">
          <WellnessRetreatCollection embedded />
        </div>

        <!-- RECREATION & RETAILS (Sports Activities + C&C Mart + Romdoul Malis Rout — Photos Only) -->
        <template v-if="activeCategory?.slug === 'recreation'">
          <div class="exp-block">
            <MediaCategoryGallery
              :title="{ en: 'Sports Activities', km: 'សកម្មភាពកីឡា និងការកម្សាន្ត' }"
              :categories="recreationCategories"
            />
          </div>

          <div class="exp-block">
            <MediaCategoryGallery
              :title="{ en: 'Retails', km: 'ហាងទំនិញ (Retails)' }"
              :categories="retailsCategories"
            />
          </div>
        </template>

        <!-- CULTURAL EXPERIENCES -->
        <div
          v-if="activeCategory?.slug === 'cultural-experiences'"
          class="exp-block"
        >
          <div class="spotlight-box">
            <img :src="activeCategory.image" :alt="t(activeCategory.title)" />
            <div class="spotlight-text">
              <h2>{{ t(activeCategory.title) }}</h2>
              <p>{{ t(activeCategory.shortDesc) }}</p>
              <p>
                {{
                  isKhmer
                    ? 'ស្វែងយល់ពីការថតរូបឈុតប្រពៃណីខ្មែរ វគ្គចម្អិនម្ហូប តន្ត្រីបុរាណ និងស្ថាបត្យកម្មខ្មែរពិតប្រាកដនៅកោះស្លាកែត។'
                    : 'Experience traditional Khmer costume sessions, Cambodian cooking classes, heritage architecture, live acoustic music and seasonal cultural showcases.'
                }}
              </p>
              <RouterLink :to="lp(`/contact/${activeCategory.enquiryType}`)" class="btn btn-burgundy">
                {{ t(activeCategory.ctaLabel) }} →
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.exp-page {
  position: relative;
}

.exp-hero {
  position: relative;
  z-index: 1;
  overflow: hidden;
}

.exp-content-section {
  position: relative;
  z-index: 1;
}

.exp-hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.exp-hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 45%;
}

.exp-hero-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(18, 10, 14, 0.14) 0%,
    rgba(18, 10, 14, 0.08) 44%,
    rgba(28, 12, 18, 0.6) 100%
  );
}

.exp-hero-inner {
  position: relative;
  z-index: 2;
  text-shadow: 0 2px 16px rgba(0, 0, 0, 0.55);
}

.tabs-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 40px;
}

.tab-pill {
  padding: 9px 16px;
  border-radius: 999px;
  border: 1px solid #d7c7ad;
  background-color: #ffffff;
  color: #481d29;
  font-size: 0.84rem;
  font-weight: 600;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.tab-pill:hover,
.tab-pill.active {
  background-color: #481d29;
  border-color: #481d29;
  color: #ffffff;
}

.exp-block {
  margin-bottom: 56px;
}

.exp-block:last-child {
  margin-bottom: 0;
}

.block-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.block-head h2 {
  font-size: clamp(1.55rem, 2.8vw, 2.2rem);
  color: #481d29;
}

.card-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.e-card {
  background-color: #ffffff;
  border: 1px solid #e4d9c5;
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.e-card:hover {
  transform: translateY(-4px);
  border-color: #a67c35;
}

.e-card-media {
  position: relative;
  overflow: hidden;
  aspect-ratio: 16 / 10;
  background-color: #f3ede2;
}

.e-card-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.e-card:hover .e-card-media img {
  transform: scale(1.04);
}

.e-photo-badge {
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

.e-card > img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

.e-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.e-meta {
  font-size: 0.74rem;
  font-weight: 700;
  color: #7f5a1b;
}

.e-body h3 {
  font-size: 1.25rem;
  color: #481d29;
}

.e-body p {
  font-size: 0.88rem;
  color: #52464c;
}

.e-foot {
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid #efe7d8;
  font-size: 0.78rem;
  color: #6b5e64;
}

.e-foot-action {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.e-cta-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.84rem;
  font-weight: 700;
  color: #481d29;
  transition: color 0.2s ease, transform 0.2s ease;
}

.e-card:hover .e-cta-link {
  color: #7f5a1b;
  transform: translateX(3px);
}

.spotlight-box {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 32px;
  background-color: #ffffff;
  border: 1px solid #e4d9c5;
  border-radius: 16px;
  overflow: hidden;
}

.spotlight-box img {
  width: 100%;
  height: 100%;
  min-height: 280px;
  object-fit: cover;
}

.spotlight-text {
  padding: 32px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}

.spotlight-text h2 {
  font-size: clamp(1.4rem, 3vw, 1.85rem);
  color: #481d29;
}

@media (max-width: 980px) {
  .card-grid-3 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 900px) {
  .spotlight-box {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .spotlight-box img {
    min-height: 0;
    aspect-ratio: 16 / 10;
  }
}

@media (max-width: 768px) {
  .tabs-bar {
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    margin-bottom: 28px;
    padding-bottom: 4px;
  }

  .tabs-bar::-webkit-scrollbar {
    display: none;
  }

  .tab-pill {
    flex-shrink: 0;
    white-space: nowrap;
  }
}

@media (max-width: 640px) {
  .card-grid-3 {
    grid-template-columns: 1fr;
  }

  .exp-block {
    margin-bottom: 40px;
  }

  .spotlight-text {
    padding: 22px 18px;
  }
}

@media (max-width: 480px) {
  .block-head .btn,
  .spotlight-text .btn {
    width: 100%;
  }
}
</style>
