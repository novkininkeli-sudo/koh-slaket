<script setup>
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import {
  experienceCategories,
  diningOutlets,
  venues,
  getExperienceBySlug,
} from '@/data/cms/diningAndVenues'
import { programmes } from '@/data/cms/programmesAndPartnerships'
import { useSiteLocale } from '@/composables/useSiteLocale'

const route = useRoute()
const { isKhmer, t, lp } = useSiteLocale()

const activeCategory = computed(() =>
  route.params.category ? getExperienceBySlug(route.params.category) : null,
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
  <div class="v2-page">
    <section class="page-hero">
      <div class="container">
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
        <p class="lead">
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

    <section class="section">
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
              v-for="outlet in diningOutlets"
              :key="outlet.slug"
              :to="lp(`/dining/${outlet.slug}`)"
              class="e-card"
            >
              <img :src="outlet.image" :alt="t(outlet.name)" loading="lazy" />
              <div class="e-body">
                <span class="e-meta">{{ t(outlet.cuisine) }}</span>
                <h3>{{ t(outlet.name) }}</h3>
                <p>{{ t(outlet.concept) }}</p>
                <span class="e-foot">{{ t(outlet.hours) }}</span>
              </div>
            </RouterLink>
          </div>
        </div>

        <!-- WEDDINGS, MICE & STAYS VENUES -->
        <div
          v-if="
            !activeCategory ||
            ['weddings', 'mice-events', 'stays'].includes(activeCategory.slug)
          "
          class="exp-block"
        >
          <div class="block-head">
            <h2>
              {{
                activeCategory?.slug === 'weddings'
                  ? isKhmer
                    ? 'ទីតាំងពិធីមង្គលការ និងការគាំទ្រជីវិតគូ'
                    : 'Wedding Venues & Marriage-Support Value'
                  : activeCategory?.slug === 'stays'
                    ? isKhmer
                      ? 'ខ្ចូសលើទឹក និងការស្នាក់នៅ'
                      : 'Floating Huts & Lakeside Stays'
                    : isKhmer
                      ? 'ទីតាំងពិធីមង្គលការ MICE និងការស្នាក់នៅ'
                      : 'Venues for Weddings, MICE & Stays'
              }}
            </h2>
            <RouterLink
              :to="lp(activeCategory?.slug === 'weddings' ? '/contact/wedding' : '/contact/mice')"
              class="btn btn-burgundy"
            >
              {{
                activeCategory?.slug === 'weddings'
                  ? isKhmer
                    ? 'ពិគ្រោះយោបល់ពិធីមង្គលការ'
                    : 'Wedding Consultation'
                  : isKhmer
                    ? 'សាកសួរអំពីកម្មវិធី'
                    : 'Event Enquiry'
              }}
            </RouterLink>
          </div>
          <div class="card-grid-3">
            <RouterLink
              v-for="v in venues"
              :key="v.slug"
              :to="lp(`/venues/${v.slug}`)"
              class="e-card"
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

        <!-- RETREATS & PROGRAMMES -->
        <div
          v-if="!activeCategory || activeCategory.slug === 'retreats'"
          class="exp-block"
        >
          <div class="block-head">
            <h2>{{ isKhmer ? 'កម្មវិធីសម្រាក និងវគ្គសិក្សា' : 'Retreats & Guided Programmes' }}</h2>
            <RouterLink :to="lp('/contact/wellness')" class="btn btn-burgundy">
              {{ isKhmer ? 'កក់កម្មវិធីសម្រាក' : 'Book a Retreat' }}
            </RouterLink>
          </div>
          <div class="card-grid-3">
            <RouterLink
              v-for="p in programmes"
              :key="p.slug"
              :to="lp(`/programmes/${p.slug}`)"
              class="e-card"
            >
              <img :src="p.image" :alt="t(p.title)" loading="lazy" />
              <div class="e-body">
                <span class="e-meta">{{ t(p.unitName) }}</span>
                <h3>{{ t(p.title) }}</h3>
                <p>{{ t(p.objectives) }}</p>
                <span class="e-foot">{{ t(p.duration) }}</span>
              </div>
            </RouterLink>
          </div>
        </div>

        <!-- RECREATION & CULTURAL EXPERIENCES -->
        <div
          v-if="
            activeCategory &&
            ['recreation', 'cultural-experiences'].includes(activeCategory.slug)
          "
          class="exp-block"
        >
          <div class="spotlight-box">
            <img :src="activeCategory.image" :alt="t(activeCategory.title)" />
            <div class="spotlight-text">
              <h2>{{ t(activeCategory.title) }}</h2>
              <p>{{ t(activeCategory.shortDesc) }}</p>
              <p v-if="activeCategory.slug === 'recreation'">
                {{
                  isKhmer
                    ? 'រីករាយនឹងទីធ្លាបៃតងធំទូលាយ ជិះកង់មាត់ទឹក ខ្ចូសគ្រួសារ និងហាងលក់ទំនិញ C & C Mart និង Romdoul Malis Rout នៅរមណីយដ្ឋាន កោះស្លាកែត។'
                    : 'Enjoy shaded family lawns, waterside walkways, cycling, floating huts, C & C Mart and Romdoul Malis Rout Cambodian craft boutique across our 100,000 m² grounds.'
                }}
              </p>
              <p v-else>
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

.e-card img {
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
