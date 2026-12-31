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
  wellnessRetreatCollection,
} from '@/data/cms/resortExperiencesMedia'
import { useSiteLocale } from '@/composables/useSiteLocale'
import { useScrollReveal } from '@/composables/useScrollReveal'
import MediaCategoryGallery from '@/components/MediaCategoryGallery.vue'
import WellnessRetreatCollection from '@/components/WellnessRetreatCollection.vue'
import FoodBeverageShowcase from '@/components/FoodBeverageShowcase.vue'
import AccommodationShowcase from '@/components/AccommodationShowcase.vue'
import RecreationShowcase from '@/components/RecreationShowcase.vue'
import MiceMondulkiriShowcase from '@/components/MiceMondulkiriShowcase.vue'
import MasterVenueDirectory from '@/components/MasterVenueDirectory.vue'
import diningBuffetImg from '@/assets/images/harmony-hall/hall-04.webp'
import diningSetMenuImg from '@/assets/images/Food & Beverage/2. LotusPond (done)/LotusPond Restaurant/IMG_4563.webp'
import diningFamilyImg from '@/assets/images/Food & Beverage/5. Kompingpouy Ler (done)/Kamping Pouy/4.webp'
import diningCustomImg from '@/assets/images/Food & Beverage/2. LotusPond (done)/LotusPond Restaurant/IMG_0025.webp'

const diningCateringOptions = [
  {
    id: 'buffet-dining',
    image: diningBuffetImg,
    title: {
      en: 'Buffet Dining',
      km: 'អាហារប៊ូហ្វេ (Buffet Dining)',
    },
    desc: {
      en: 'Generous multi-station Khmer and international spreads ideal for large receptions, conferences and staff parties.',
      km: 'ជម្រើសមុខម្ហូបខ្មែរ និងអន្តរជាតិដ៏សម្បូរបែប ស័ក្តិសមបំផុតសម្រាប់ពិធីជប់លៀងធំៗ សន្និសីទ និងកម្មវិធីបុគ្គលិក។',
    },
  },
  {
    id: 'set-menu-dining',
    image: diningSetMenuImg,
    title: {
      en: 'Set Menu Dining',
      km: 'អាហារជាឈុត (Set Menu Dining)',
    },
    desc: {
      en: 'Curated multi-course banquet tables served with attentive Khmer hospitality for weddings and formal occasions.',
      km: 'មុខម្ហូបរៀបចំជាឈុតសម្រាប់តុពិធី ជាមួយសេវាបដិសណ្ឋារកិច្ចដ៏យកចិត្តទុកដាក់ សម្រាប់ពិធីមង្គលការ និងពិធីផ្លូវការ។',
    },
  },
  {
    id: 'cambodian-family-style',
    image: diningFamilyImg,
    title: {
      en: 'Cambodian Family-Style Dining',
      km: 'អាហារបែបគ្រួសារខ្មែរ',
    },
    desc: {
      en: 'Authentic shared Khmer dishes prepared fresh from our kitchens, bringing warmth and togetherness to every table.',
      km: 'មុខម្ហូបខ្មែរប្រពៃណីចម្អិនថ្មីៗសម្រាប់ពិសាជុំគ្នា នាំមកនូវភាពកក់ក្តៅ និងភាពស្និទ្ធស្នាលគ្រប់តុអាហារ។',
    },
  },
  {
    id: 'customized-menus',
    image: diningCustomImg,
    title: {
      en: 'Customized Menus',
      km: 'ម៉ឺនុយតាមតម្រូវការពិសេស',
    },
    desc: {
      en: 'Bespoke culinary selections created in collaboration with our chefs to match your theme, dietary needs and budget.',
      km: 'ការរៀបចំមុខម្ហូបពិសេសសហការជាមួយចុងភៅរបស់យើង ដើម្បីឱ្យស៊ីគ្នានឹងប្រធានបទ របបអាហារ និងថវិការបស់អ្នក។',
    },
  },
]

const route = useRoute()
const { isKhmer, t, lp } = useSiteLocale()
const expRoot = ref(null)
const { revealReady } = useScrollReveal(expRoot, {
  watchSource: () => route.params.category,
})

const photoCountByOutlet = Object.fromEntries(
  foodBeverageCategories.map((c) => [c.slug, c.items.length]),
)

const romdoulCategories = retailsCategories.filter((c) => c.id === 'romdoul-malis-rout')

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
          :style="activeCategory?.heroPosition ? { objectPosition: activeCategory.heroPosition } : undefined"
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
          v-else-if="!activeCategory || !['dining', 'recreation', 'stays'].includes(activeCategory.slug)"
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
        <nav class="ks-editorial-tabs" aria-label="Experience categories">
          <RouterLink
            :to="lp('/experiences')"
            class="ks-editorial-tab"
            :class="{ active: !activeCategory }"
          >
            {{ isKhmer ? 'ទាំងអស់' : 'All Experiences' }}
          </RouterLink>
          <RouterLink
            v-for="cat in experienceCategories"
            :key="cat.slug"
            :to="lp(`/experiences/${cat.slug}`)"
            class="ks-editorial-tab"
            :class="{ active: activeCategory?.slug === cat.slug }"
          >
            {{ t(cat.title) }}
          </RouterLink>
        </nav>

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

        <!-- DINING & CATERING OPTIONS (FLEXIBLE CULINARY ARRANGEMENTS) -->
        <section
          v-if="activeCategory?.slug === 'dining'"
          id="dining-catering-options"
          class="exp-block exp-catering-block"
        >
          <header class="exp-catering-head">
            <span class="exp-catering-eyebrow">
              {{ isKhmer ? 'ជម្រើសម្ហូបអាហារ និងសេវាកម្មបម្រើអាហារ' : 'Dining & Catering Options' }}
            </span>
            <h2>
              {{
                isKhmer
                  ? 'ការរៀបចំម្ហូបអាហារដ៏បត់បែនសម្រាប់គ្រប់កម្មវិធី'
                  : 'Flexible Culinary Arrangements'
              }}
            </h2>
          </header>

          <div class="exp-catering-grid">
            <article
              v-for="opt in diningCateringOptions"
              :key="opt.id"
              class="exp-catering-card"
            >
              <div class="exp-catering-media">
                <img :src="opt.image" :alt="t(opt.title)" loading="lazy" decoding="async" />
              </div>
              <div class="exp-catering-body">
                <h3>{{ t(opt.title) }}</h3>
                <p>{{ t(opt.desc) }}</p>
              </div>
            </article>
          </div>

          <div class="exp-catering-note">
            <span class="exp-catering-note-dot" aria-hidden="true"></span>
            <p>
              {{
                isKhmer
                  ? 'ម៉ឺនុយអាហាររបស់យើងអាចកែសម្រួលទៅតាមប្រភេទកម្មវិធី ចំណង់ចំណូលចិត្តភ្ញៀវ និងកញ្ចប់ថវិការបស់អ្នក។'
                  : 'Our menus can be tailored to suit each occasion, guest preference and budget.'
              }}
            </p>
          </div>
        </section>

        <!-- SIGNATURE RESORT VENUES -->
        <section
          v-if="activeCategory?.slug === 'dining' && venues.length"
          id="signature-resort-venues"
          class="exp-block exp-venues-block"
        >
          <header class="exp-catering-head">
            <span class="exp-catering-eyebrow">
              {{ isKhmer ? 'ទីតាំងរៀបចំកម្មវិធី' : 'Signature Resort Venues' }}
            </span>
            <h2>
              {{
                isKhmer
                  ? 'ស្វែងយល់ពីសាល និងទីធ្លាប្រារព្ធពិធីរបស់យើង'
                  : 'Explore Our Distinctive Venues'
              }}
            </h2>
          </header>

          <div class="exp-venues-grid">
            <RouterLink
              v-for="venue in venues"
              :key="venue.slug"
              :to="lp(`/venues/${venue.slug}`)"
              class="exp-venue-card"
            >
              <div class="exp-venue-media">
                <img :src="venue.image" :alt="t(venue.name)" loading="lazy" decoding="async" />
              </div>
              <div class="exp-venue-body">
                <span class="exp-venue-cat">{{ t(venue.category) }}</span>
                <h3>{{ t(venue.name) }}</h3>
                <span class="exp-venue-more">
                  {{ isKhmer ? 'មើលទីតាំង' : 'View Venue' }} →
                </span>
              </div>
            </RouterLink>
          </div>
        </section>

        <!-- MASTER VENUE DIRECTORY — ALL 7 ZONES (39 VENUES) -->
        <div v-if="activeCategory?.slug === 'dining'" class="exp-block">
          <MasterVenueDirectory />
        </div>

        <!-- MICE VENUES (ALL EXPERIENCES OVERVIEW ONLY) -->
        <div
          v-if="!activeCategory"
          class="exp-block"
        >
          <div class="block-head">
            <h2>
              {{
                isKhmer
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
              v-for="(v, vIdx) in venues"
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

        <!-- MICE & EVENTS: MONDULKIRI GOVERNOR COURTESY VISIT & DELEGATION SHOWCASE -->
        <div v-if="activeCategory?.slug === 'mice-events'" class="exp-block">
          <MiceMondulkiriShowcase />
        </div>

        <!-- STAYS / ACCOMMODATION & RETREAT VILLAS (7 Architectural Residences) -->
        <div v-if="activeCategory?.slug === 'stays'" class="exp-block">
          <AccommodationShowcase />
        </div>

        <!-- RETREATS (Wellness PDF Content Only) -->
        <div v-if="activeCategory?.slug === 'retreats'" class="exp-block">
          <WellnessRetreatCollection embedded />
        </div>

        <!-- RECREATION (Sports Activities) -->
        <div v-if="activeCategory?.slug === 'recreation'" class="exp-block">
          <RecreationShowcase :categories="recreationCategories" />
        </div>

        <!-- CULTURAL EXPERIENCES & RETAILS (C & C Mart + Romdoul Malis Rout) -->
        <template v-if="activeCategory?.slug === 'cultural-experiences'">
          <div class="exp-block">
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

          <div class="exp-block">
            <MediaCategoryGallery
              :title="{ en: 'Romduol Mlis Ruot Souvenir Shop', km: 'រំដួលម្លិះរួត — វត្ថុអនុស្សាវរីយ៍' }"
              :categories="romdoulCategories"
            />
          </div>
        </template>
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
  background: var(--card-surface);
  border: none;
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 10px 26px rgba(72, 29, 41, 0.06);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.e-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 34px rgba(72, 29, 41, 0.12);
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
  border-top: 1px solid rgba(166, 124, 53, 0.24);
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
  background: var(--card-surface);
  border: none;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 10px 28px rgba(72, 29, 41, 0.06);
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

/* DINING & CATERING OPTIONS (FLEXIBLE CULINARY ARRANGEMENTS) */
.exp-catering-block {
  padding: clamp(28px, 4vw, 44px) clamp(18px, 3vw, 32px);
  border-radius: 22px;
  background-color: #faf6ee;
  border: 1px solid #e6dac3;
}

.exp-catering-head {
  text-align: center;
  max-width: 760px;
  margin: 0 auto 32px;
}

.exp-catering-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: #8a6424;
  margin-bottom: 10px;
}

.exp-catering-eyebrow::before,
.exp-catering-eyebrow::after {
  content: '';
  width: 22px;
  height: 1.5px;
  background-color: #a67c35;
}

html[lang='km'] .exp-catering-eyebrow {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.88rem;
}

.exp-catering-head h2 {
  font-size: clamp(1.55rem, 3vw, 2.25rem);
  color: #481d29;
  line-height: 1.24;
  margin: 0;
}

html[lang='km'] .exp-catering-head h2 {
  line-height: 1.54;
}

.exp-catering-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
}

.exp-catering-card {
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  overflow: hidden;
  background-color: #ffffff;
  border: 1px solid #e6dac3;
  box-shadow: 0 10px 26px rgba(72, 29, 41, 0.06);
  transition: transform 0.26s ease, box-shadow 0.26s ease, border-color 0.26s ease;
}

.exp-catering-card:hover {
  transform: translateY(-3px);
  border-color: #c59b49;
  box-shadow: 0 18px 38px rgba(72, 29, 41, 0.12);
}

.exp-catering-media {
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background-color: #ede4d3;
}

.exp-catering-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.exp-catering-body {
  padding: 18px 18px 20px;
  flex: 1;
}

.exp-catering-body h3 {
  font-size: 1.05rem;
  color: #481d29;
  margin: 0 0 8px;
  line-height: 1.38;
}

.exp-catering-body p {
  font-size: 0.88rem;
  color: #52464c;
  line-height: 1.68;
  margin: 0;
}

.exp-catering-note {
  margin-top: 26px;
  padding: 16px 22px;
  border-radius: 14px;
  background: linear-gradient(135deg, #ffffff 0%, #f5ebd7 100%);
  border: 1.5px solid #d9be89;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  text-align: center;
}

.exp-catering-note-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background-color: #a67c35;
  flex-shrink: 0;
}

.exp-catering-note p {
  margin: 0;
  font-size: 0.96rem;
  font-weight: 600;
  color: #481d29;
  line-height: 1.65;
}

/* SIGNATURE RESORT VENUES */
.exp-venues-block {
  padding: clamp(28px, 4vw, 44px) clamp(18px, 3vw, 32px);
  border-radius: 22px;
  background-color: #faf6ee;
  border: 1px solid #e6dac3;
}

.exp-venues-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.exp-venue-card {
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  overflow: hidden;
  background-color: #ffffff;
  border: 1px solid #e6dac3;
  text-decoration: none;
  box-shadow: 0 10px 26px rgba(72, 29, 41, 0.06);
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.exp-venue-card:hover {
  transform: translateY(-4px);
  border-color: #c59b49;
  box-shadow: 0 18px 40px rgba(72, 29, 41, 0.12);
}

.exp-venue-media {
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background-color: #ede4d3;
}

.exp-venue-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.exp-venue-body {
  padding: 18px 20px 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.exp-venue-cat {
  display: block;
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #8a6424;
  margin-bottom: 6px;
  line-height: 1.45;
}

html[lang='km'] .exp-venue-cat {
  text-transform: none;
  letter-spacing: 0.01em;
  font-size: 0.8rem;
}

.exp-venue-body h3 {
  font-size: 1.12rem;
  color: #481d29;
  margin: 0 0 10px;
  line-height: 1.35;
}

.exp-venue-more {
  margin-top: auto;
  font-size: 0.84rem;
  font-weight: 700;
  color: #481d29;
}

@media (max-width: 1024px) {
  .exp-catering-grid,
  .exp-venues-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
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
  .exp-hero {
    min-height: clamp(265px, 42svh, 350px);
    display: flex;
    align-items: flex-end;
    padding: 46px 0 32px;
  }

  .exp-hero-scrim {
    background: linear-gradient(
      180deg,
      rgba(32, 12, 18, 0.38) 0%,
      rgba(30, 11, 17, 0.64) 44%,
      rgba(22, 8, 13, 0.9) 100%
    );
  }

  .exp-hero-inner {
    text-shadow: 0 2px 16px rgba(12, 4, 8, 0.85), 0 1px 3px rgba(0, 0, 0, 0.72);
  }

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
  .card-grid-3,
  .exp-catering-grid,
  .exp-venues-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .exp-catering-eyebrow::before,
  .exp-catering-eyebrow::after {
    display: none;
  }

  .exp-catering-note {
    flex-direction: column;
    padding: 15px 16px;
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
