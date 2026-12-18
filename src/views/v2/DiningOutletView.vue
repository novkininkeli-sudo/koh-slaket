<script setup>
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import { diningOutlets, getDiningOutletBySlug } from '@/data/cms/diningAndVenues'
import { useSiteLocale } from '@/composables/useSiteLocale'

const route = useRoute()
const { isKhmer, t, lp } = useSiteLocale()

const outlet = computed(() => getDiningOutletBySlug(route.params.slug) || diningOutlets[0])
const otherOutlets = computed(() => diningOutlets.filter((d) => d.slug !== outlet.value.slug))

watchEffect(() => {
  if (typeof document !== 'undefined' && outlet.value) {
    document.title = `${t(outlet.value.name)} — ${t(globalSettings.brand.name)}`
  }
})
</script>

<template>
  <div class="v2-page">
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">{{ isKhmer ? 'ភោជនីយដ្ឋាននៅកោះស្លាកែត' : 'Dining Outlet' }}</span>
        <h1>{{ t(outlet.name) }}</h1>
        <p class="lead">{{ t(outlet.concept) }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container outlet-layout">
        <div class="outlet-main">
          <div class="outlet-hero-img">
            <img :src="outlet.image" :alt="t(outlet.name)" />
          </div>

          <h2>{{ isKhmer ? 'បទពិសោធន៍ម្ហូបអាហារ' : 'Culinary Concept' }}</h2>
          <p class="outlet-desc">{{ t(outlet.description) }}</p>

          <h3>{{ isKhmer ? 'មុខម្ហូបពិសេសប្រចាំហាង' : 'Signature Dishes' }}</h3>
          <ul class="dish-list">
            <li v-for="dish in outlet.signatureDishes" :key="dish.en">{{ t(dish) }}</li>
          </ul>

          <h3>{{ isKhmer ? 'ម៉ឺនុយអាហារ និងភេសជ្ជៈ' : 'Food & Drink Menu Overview' }}</h3>
          <div class="menu-grid">
            <div v-for="sec in outlet.menuSections" :key="sec.category.en" class="menu-card">
              <strong>{{ t(sec.category) }}</strong>
              <p>{{ t(sec.summary) }}</p>
            </div>
          </div>

          <h3>{{ isKhmer ? 'រូបភាពបរិយាកាស' : 'Gallery' }}</h3>
          <div class="gal-row">
            <figure v-for="g in outlet.gallery" :key="g.image" class="gal-item">
              <img :src="g.image" :alt="t(g.caption)" loading="lazy" />
              <figcaption>{{ t(g.caption) }}</figcaption>
            </figure>
          </div>
        </div>

        <aside class="outlet-sidebar">
          <div class="info-card">
            <h3>{{ isKhmer ? 'ព័ត៌មានសម្រាប់ភ្ញៀវ' : 'Visitor & Booking Info' }}</h3>
            <dl class="info-dl">
              <dt>{{ isKhmer ? 'ប្រភេទម្ហូប' : 'Cuisine' }}</dt>
              <dd>{{ t(outlet.cuisine) }}</dd>
              <dt>{{ isKhmer ? 'ម៉ោងបើកបម្រើ' : 'Opening Hours' }}</dt>
              <dd>{{ t(outlet.hours) }}</dd>
              <dt>{{ isKhmer ? 'ទីតាំង' : 'Location' }}</dt>
              <dd>{{ t(outlet.location) }}</dd>
              <dt>{{ isKhmer ? 'ទូរស័ព្ទ' : 'Phone' }}</dt>
              <dd><a :href="`tel:${outlet.phone}`">{{ outlet.phone }}</a></dd>
              <dt>{{ isKhmer ? 'វិធីកក់តុ' : 'Reservation' }}</dt>
              <dd>{{ t(outlet.reservationMethod) }}</dd>
            </dl>
            <RouterLink
              :to="{ path: lp('/contact/restaurant'), query: { outlet: outlet.slug } }"
              class="btn btn-burgundy full-btn"
            >
              {{ isKhmer ? 'កក់តុនៅទីនេះ' : 'Reserve a Table' }} →
            </RouterLink>
          </div>

          <div class="other-card">
            <h4>{{ isKhmer ? 'ភោជនីយដ្ឋានផ្សេងទៀត' : 'Other Dining Outlets' }}</h4>
            <ul>
              <li v-for="o in otherOutlets" :key="o.slug">
                <RouterLink :to="lp(`/dining/${o.slug}`)">
                  {{ o.order }} · {{ t(o.name) }} →
                </RouterLink>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>

<style scoped>
.outlet-layout {
  display: grid;
  grid-template-columns: 1.4fr 0.85fr;
  gap: 36px;
  align-items: start;
}

.outlet-hero-img {
  border-radius: 16px;
  overflow: hidden;
  margin-bottom: 28px;
  aspect-ratio: 16 / 9;
}

.outlet-hero-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.outlet-main h2 {
  font-size: clamp(1.4rem, 2.8vw, 1.8rem);
  color: #481d29;
  margin-bottom: 12px;
}

.outlet-main h3 {
  font-size: clamp(1.18rem, 2.2vw, 1.35rem);
  color: #481d29;
  margin: 28px 0 12px;
}

.outlet-desc {
  color: #3f353a;
  font-size: 0.98rem;
}

.dish-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dish-list li {
  padding: 12px 16px;
  border-radius: 10px;
  background-color: #ffffff;
  border: 1px solid #e4d9c5;
  border-left: 3px solid #a67c35;
}

.menu-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.menu-card {
  padding: 18px;
  border-radius: 12px;
  background-color: #ffffff;
  border: 1px solid #e4d9c5;
}

.menu-card strong {
  color: #481d29;
  display: block;
  margin-bottom: 4px;
}

.menu-card p {
  font-size: 0.88rem;
  color: #52464c;
}

.gal-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.gal-item {
  background-color: #ffffff;
  border: 1px solid #e4d9c5;
  border-radius: 10px;
  overflow: hidden;
}

.gal-item img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

.gal-item figcaption {
  padding: 8px 10px;
  font-size: 0.78rem;
  color: #52464c;
}

.info-card,
.other-card {
  background-color: #ffffff;
  border: 1px solid #e4d9c5;
  border-top: 3px solid #a67c35;
  border-radius: 14px;
  padding: 24px;
  margin-bottom: 20px;
}

.info-card h3,
.other-card h4 {
  font-size: 1.25rem;
  color: #481d29;
  margin-bottom: 14px;
}

.info-dl dt {
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #7f5a1b;
  margin-top: 12px;
}

.info-dl dd {
  font-size: 0.9rem;
  color: #272024;
  margin-top: 2px;
  overflow-wrap: anywhere;
}

.full-btn {
  width: 100%;
  margin-top: 20px;
}

.other-card ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.other-card a {
  font-size: 0.9rem;
  font-weight: 600;
  color: #481d29;
}

.other-card a:hover {
  color: #a67c35;
}

@media (max-width: 960px) {
  .outlet-layout {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}

@media (max-width: 768px) {
  .gal-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .menu-grid {
    grid-template-columns: 1fr;
  }

  .info-card,
  .other-card {
    padding: 20px 18px;
  }
}

@media (max-width: 480px) {
  .gal-row {
    grid-template-columns: 1fr;
  }
}
</style>
