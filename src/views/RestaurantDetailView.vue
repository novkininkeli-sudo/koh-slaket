<script setup>
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { BaseBreadcrumb, BaseSectionHeader } from '@/components/base'
import VenueMediaShowcase from '@/components/VenueMediaShowcase.vue'
import CentralEnquiryForm from '@/components/CentralEnquiryForm.vue'
import { restaurants, getRestaurantBySlug } from '@/data/experiencesData'
import { SITE_URL } from '@/data/groupConfig'
import { useLanguage } from '@/composables/useLanguage'
import { applyPageSeo } from '@/utils/seo'

const route = useRoute()
const { lang, t, localizedPath } = useLanguage()

const restaurant = computed(
  () => getRestaurantBySlug(String(route.params.slug)) || restaurants[0],
)

const otherRestaurants = computed(() =>
  restaurants.filter((r) => r.slug !== restaurant.value.slug),
)

watchEffect(() => {
  const r = restaurant.value
  applyPageSeo({
    title: t(r.name),
    description: t(r.concept),
    path: localizedPath(`/restaurants/${r.slug}`),
    lang: lang.value,
    image: r.image,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Restaurant',
      name: r.name.en,
      servesCuisine: r.cuisine.en,
      description: r.concept.en,
      image: `${SITE_URL}${r.image}`,
      url: `${SITE_URL}/en/restaurants/${r.slug}`,
      telephone: '+855-16-818-424',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'National Road 1, Phum Dey Eth Koh Phos, Khum Dey Eth',
        addressLocality: 'Kien Svay District',
        addressRegion: 'Kandal Province',
        addressCountry: 'KH',
      },
    },
  })
})
</script>

<template>
  <div class="restaurant-page">
    <section class="rest-hero">
      <div class="rest-hero-bg" aria-hidden="true">
        <img :src="restaurant.image" :alt="t(restaurant.name)" />
        <div class="rest-scrim"></div>
      </div>
      <div class="container rest-hero-inner">
        <BaseBreadcrumb
          :items="[
            { label: lang === 'km' ? 'ទំព័រដើម' : 'Home', to: localizedPath('/') },
            { label: lang === 'km' ? 'ភោជនីយដ្ឋាន' : 'Dining', to: localizedPath('/experiences/dining') },
            { label: t(restaurant.name) },
          ]"
          variant="dark"
        />
        <h1>{{ t(restaurant.name) }}</h1>
        <p class="rest-lead">{{ t(restaurant.concept) }}</p>
        <a href="#reserve-table" class="btn btn-gold">
          {{ lang === 'km' ? 'កក់តុភោជនីយដ្ឋាន' : 'Reserve a Table' }} ↓
        </a>
      </div>
    </section>

    <!-- ESSENTIAL RESTAURANT DETAILS (Section 8: Concept, cuisine, signature dishes, hours, location, seating) -->
    <section class="section surface-white">
      <div class="container">
        <div class="details-grid">
          <div class="info-card">
            <h3>{{ lang === 'km' ? 'ព័ត៌មានភោជនីយដ្ឋាន' : 'Dining Essentials' }}</h3>
            <dl class="info-dl">
              <div>
                <dt>{{ lang === 'km' ? 'ប្រភេទម្ហូប (Cuisine)' : 'Cuisine' }}</dt>
                <dd>{{ t(restaurant.cuisine) }}</dd>
              </div>
              <div>
                <dt>{{ lang === 'km' ? 'ម៉ោងបើកបម្រើ' : 'Opening Hours' }}</dt>
                <dd>{{ t(restaurant.hours) }}</dd>
              </div>
              <div>
                <dt>{{ lang === 'km' ? 'ទីតាំង' : 'Location' }}</dt>
                <dd>{{ t(restaurant.location) }}</dd>
              </div>
              <div>
                <dt>{{ lang === 'km' ? 'កន្លែងអង្គុយ និងចំណុះ' : 'Seating & Atmosphere' }}</dt>
                <dd>{{ t(restaurant.seating) }}</dd>
              </div>
            </dl>
          </div>

          <div class="dishes-card">
            <h3>{{ lang === 'km' ? 'មុខម្ហូបលេចធ្លោ (Signature Dishes)' : 'Signature Dishes & Highlights' }}</h3>
            <ul class="dishes-list">
              <li v-for="dish in restaurant.signatureDishes" :key="dish.en">
                {{ t(dish) }}
              </li>
            </ul>
          </div>
        </div>

        <VenueMediaShowcase
          :menus="restaurant.menus"
          :gallery="restaurant.gallery"
          :gallery-title="restaurant.name"
        />
      </div>
    </section>

    <!-- TABLE RESERVATION FORM (PRESELECTED RESTAURANT) -->
    <section id="reserve-table" class="section surface-ivory">
      <div class="container form-narrow">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'ការកក់តុ' : 'Table Reservation'"
          :title="lang === 'km' ? `កក់តុនៅ ${t(restaurant.name)}` : `Reserve a Table at ${t(restaurant.name)}`"
        />
        <CentralEnquiryForm
          initial-type="restaurant"
          :preselected-restaurant="restaurant.slug"
          compact
        />
      </div>
    </section>

    <!-- OTHER RESTAURANTS -->
    <section class="section surface-white">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'ជម្រើសអាហារផ្សេងទៀត' : 'More Culinary Venues'"
          :title="lang === 'km' ? 'ស្វែងយល់ពីភោជនីយដ្ឋានផ្សេងទៀតនៅកោះស្លាកែត' : 'Explore Other Koh Slaket Restaurants'"
        />
        <div class="other-grid">
          <RouterLink
            v-for="r in otherRestaurants"
            :key="r.slug"
            :to="localizedPath(`/restaurants/${r.slug}`)"
            class="other-card"
          >
            <strong>{{ t(r.name) }}</strong>
            <span>{{ t(r.shortFocus) }}</span>
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.surface-white { background-color: #ffffff; }
.surface-ivory { background-color: var(--brand-ivory); }

.rest-hero {
  position: relative;
  min-height: 410px;
  display: flex;
  align-items: flex-end;
  padding: 64px 0 52px;
  color: #ffffff;
  background-color: #240d14;
  border-bottom: 3px solid var(--brand-gold-btn);
  overflow: hidden;
}
.rest-hero-bg { position: absolute; inset: 0; }
.rest-hero-bg img { width: 100%; height: 100%; object-fit: cover; opacity: 0.48; }
.rest-scrim { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(28, 9, 16, 0.48) 0%, rgba(28, 9, 16, 0.92) 100%); }
.rest-hero-inner { position: relative; z-index: 2; max-width: 820px; }
.rest-hero h1 { font-size: clamp(2rem, 4.2vw, 3.1rem); color: #ffffff; margin: 12px 0; }
.rest-lead { color: rgba(255, 255, 255, 0.92); max-width: 680px; margin-bottom: 22px; }

.details-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
.info-card, .dishes-card {
  background-color: var(--brand-ivory);
  border: 1px solid var(--brand-border);
  border-top: 3px solid var(--brand-gold-btn);
  border-radius: var(--radius-sm);
  padding: 26px;
}
.info-card h3, .dishes-card h3 { font-size: 1.25rem; color: var(--brand-burgundy-deep); margin-bottom: 16px; }
.info-dl { display: flex; flex-direction: column; gap: 12px; }
.info-dl dt { font-size: 0.76rem; font-weight: 700; text-transform: uppercase; color: var(--brand-gold); }
.info-dl dd { font-size: 0.94rem; color: var(--brand-charcoal); }

.dishes-list { list-style: none; display: flex; flex-direction: column; gap: 10px; }
.dishes-list li {
  padding: 12px 14px;
  border-radius: 8px;
  background-color: #ffffff;
  border: 1px solid var(--brand-border);
  font-size: 0.92rem;
  color: var(--brand-charcoal);
}

.form-narrow { max-width: 820px; }

.other-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 14px; }
.other-card {
  background-color: var(--brand-ivory);
  border: 1px solid var(--brand-border);
  border-radius: var(--radius-sm);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.other-card strong { color: var(--brand-burgundy-deep); font-size: 0.98rem; }
.other-card span { font-size: 0.8rem; color: var(--brand-charcoal-muted); }

@media (max-width: 900px) {
  .details-grid { grid-template-columns: 1fr; }
  .other-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 520px) {
  .other-grid { grid-template-columns: 1fr; }
}
</style>
