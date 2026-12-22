<script setup>
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import { venues, getVenueBySlug } from '@/data/cms/diningAndVenues'
import { harmonyHallCategories } from '@/data/cms/resortExperiencesMedia'
import { useSiteLocale } from '@/composables/useSiteLocale'
import FoodBeverageShowcase from '@/components/FoodBeverageShowcase.vue'
import MediaCategoryGallery from '@/components/MediaCategoryGallery.vue'

const route = useRoute()
const { isKhmer, t, lp } = useSiteLocale()

const venue = computed(() => getVenueBySlug(route.params.slug) || venues[0])

watchEffect(() => {
  if (typeof document !== 'undefined' && venue.value) {
    document.title = `${t(venue.value.name)} — ${t(globalSettings.brand.name)}`
  }
})
</script>

<template>
  <div class="v2-page">
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">{{ t(venue.category) }}</span>
        <h1>{{ t(venue.name) }}</h1>
        <p v-if="venue.slug !== 'harmony-hall'" class="lead">{{ t(venue.description) }}</p>
      </div>
    </section>

    <section v-if="venue.slug === 'floating-huts'" class="section">
      <div class="container">
        <FoodBeverageShowcase outlet-slug="kamping-pouy-krom" embedded show-all-by-default />
      </div>
    </section>

    <section v-else-if="venue.slug === 'harmony-hall'" class="section">
      <div class="container">
        <MediaCategoryGallery :categories="harmonyHallCategories" :initial-visible="24" />
      </div>
    </section>

    <section v-else class="section">
      <div class="container venue-grid">
        <div>
          <img :src="venue.image" :alt="t(venue.name)" class="v-img" />

          <h2 class="v-h2">{{ isKhmer ? 'សមត្ថភាពទទួលភ្ញៀវតាមទម្រង់រៀបចំ' : 'Capacities by Layout' }}</h2>
          <div class="cap-table">
            <div v-for="c in venue.capacities" :key="c.layout.en" class="cap-row">
              <span>{{ t(c.layout) }}</span>
              <strong>{{ c.count }} {{ isKhmer ? 'នាក់' : 'guests' }}</strong>
            </div>
          </div>

          <div class="v-specs">
            <article class="v-spec-card">
              <h3>{{ isKhmer ? 'ទំហំទីតាំង' : 'Dimensions' }}</h3>
              <p>{{ t(venue.dimensions) }}</p>
            </article>
            <article class="v-spec-card">
              <h3>{{ isKhmer ? 'បរិក្ខារ និងបច្ចេកទេស' : 'Equipment' }}</h3>
              <p>{{ t(venue.equipment) }}</p>
            </article>
            <article class="v-spec-card">
              <h3>{{ isKhmer ? 'សេវាអាហារ' : 'Catering' }}</h3>
              <p>{{ t(venue.catering) }}</p>
            </article>
            <article class="v-spec-card">
              <h3>{{ isKhmer ? 'ច្រកចូល និងចំណត' : 'Accessibility & Parking' }}</h3>
              <p>{{ t(venue.accessibility) }}</p>
            </article>
          </div>
        </div>

        <aside class="v-side">
          <div class="v-cta-card">
            <h3>{{ isKhmer ? 'សាកសួរព័ត៌មាន ឬកក់ទីតាំង' : 'Enquire About This Venue' }}</h3>
            <p>
              {{
                isKhmer
                  ? 'ក្រុមការងាររៀបចំកម្មវិធី និងពិធីមង្គលការរបស់យើងរីករាយនឹងផ្តល់ជូនតម្លៃកញ្ចប់ និងកាលវិភាគទស្សនកិច្ចទីតាំងផ្ទាល់។'
                  : 'Our Events and Wedding teams can confirm availability, floor plans, catering options and site visits.'
              }}
            </p>
            <RouterLink :to="lp('/contact/wedding')" class="btn btn-burgundy v-full">
              {{ isKhmer ? 'សាកសួរអំពីពិធីមង្គលការ' : 'Wedding Consultation' }} →
            </RouterLink>
            <RouterLink :to="lp('/contact/mice')" class="btn btn-outline-burgundy v-full">
              {{ isKhmer ? 'សាកសួរអំពី MICE / សន្និសីទ' : 'MICE & Corporate Event' }} →
            </RouterLink>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>

<style scoped>
.venue-grid {
  display: grid;
  grid-template-columns: 1.4fr 0.8fr;
  gap: 36px;
  align-items: start;
}

.v-img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 16px;
  margin-bottom: 28px;
}

.v-h2 {
  font-size: clamp(1.35rem, 2.6vw, 1.65rem);
  color: #481d29;
  margin-bottom: 14px;
}

.cap-table {
  background: var(--card-surface);
  border: none;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 24px;
  box-shadow: 0 8px 22px rgba(72, 29, 41, 0.05);
}

.cap-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 8px 16px;
  padding: 14px 18px;
  border-bottom: 1px solid #efe7d8;
}

.cap-row:last-child {
  border-bottom: none;
}

.cap-row strong {
  color: #481d29;
}

.v-specs {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.v-spec-card {
  background: var(--card-surface);
  border: none;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 8px 22px rgba(72, 29, 41, 0.05);
}

.v-spec-card h3 {
  font-size: 1.1rem;
  color: #481d29;
  margin-bottom: 6px;
}

.v-spec-card p {
  font-size: 0.9rem;
  color: #52464c;
}

.v-cta-card {
  background: var(--card-surface);
  border: none;
  border-radius: 14px;
  padding: 26px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-shadow: 0 8px 22px rgba(72, 29, 41, 0.05);
}

.v-cta-card h3 {
  font-size: 1.35rem;
  color: #481d29;
}

.v-cta-card p {
  font-size: 0.9rem;
  color: #52464c;
}

.v-full {
  width: 100%;
}

@media (max-width: 960px) {
  .venue-grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}

@media (max-width: 640px) {
  .v-specs {
    grid-template-columns: 1fr;
  }

  .v-spec-card,
  .v-cta-card {
    padding: 20px 18px;
  }

  .cap-row {
    padding: 12px 14px;
  }
}
</style>
