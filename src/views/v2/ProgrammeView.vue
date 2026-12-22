<script setup>
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import { programmes, getProgrammeBySlug } from '@/data/cms/programmesAndPartnerships'
import { useSiteLocale } from '@/composables/useSiteLocale'

const route = useRoute()
const { isKhmer, t, lp } = useSiteLocale()

const programme = computed(() => getProgrammeBySlug(route.params.slug) || programmes[0])

watchEffect(() => {
  if (typeof document !== 'undefined' && programme.value) {
    document.title = `${t(programme.value.title)} — ${t(globalSettings.brand.name)}`
  }
})
</script>

<template>
  <div class="v2-page">
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">{{ t(programme.unitName) }}</span>
        <h1>{{ t(programme.title) }}</h1>
        <p class="lead">{{ t(programme.objectives) }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container prog-grid">
        <div>
          <img :src="programme.image" :alt="t(programme.title)" class="p-img" />

          <h2 class="p-h2">{{ isKhmer ? 'លទ្ធផលដែលអ្នកចូលរួមទទួលបាន' : 'Programme Outcomes' }}</h2>
          <ul class="p-outcomes">
            <li v-for="o in programme.outcomes" :key="o.en">{{ t(o) }}</li>
          </ul>

          <div class="p-cards">
            <article class="p-card">
              <h3>{{ isKhmer ? 'អ្នកចូលរួមគោលដៅ' : 'Audience' }}</h3>
              <p>{{ t(programme.audience) }}</p>
            </article>
            <article class="p-card">
              <h3>{{ isKhmer ? 'អ្វីដែលរួមបញ្ចូល' : 'Inclusions' }}</h3>
              <p>{{ t(programme.inclusions) }}</p>
            </article>
          </div>
        </div>

        <aside class="p-side">
          <div class="p-box">
            <h3>{{ isKhmer ? 'ព័ត៌មានកម្មវិធី' : 'Programme Details' }}</h3>
            <dl class="p-dl">
              <dt>{{ isKhmer ? 'រយៈពេល' : 'Duration' }}</dt>
              <dd>{{ t(programme.duration) }}</dd>
              <dt>{{ isKhmer ? 'កាលវិភាគ' : 'Schedule' }}</dt>
              <dd>{{ t(programme.schedule) }}</dd>
              <dt>{{ isKhmer ? 'គ្រូបង្គោល / អ្នកដឹកនាំ' : 'Facilitator' }}</dt>
              <dd>{{ t(programme.facilitator) }}</dd>
              <dt>{{ isKhmer ? 'ព័ត៌មានតម្លៃ' : 'Fees & Enrolment' }}</dt>
              <dd>{{ t(programme.priceDisplayRule) }}</dd>
            </dl>
            <RouterLink
              :to="lp(`/contact/${programme.enquiryType}`)"
              class="btn btn-burgundy p-full"
            >
              {{ t(programme.ctaLabel) }} →
            </RouterLink>
            <a
              v-if="programme.unitSlug === 'harmony-development'"
              href="https://www.kouprengpret.com/"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-outline-burgundy p-full"
            >
              {{ t(programme.unitName) }} ↗
            </a>
            <RouterLink
              v-else
              :to="lp(`/business-units/${programme.unitSlug}`)"
              class="btn btn-outline-burgundy p-full"
            >
              {{ t(programme.unitName) }}
            </RouterLink>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>

<style scoped>
.prog-grid {
  display: grid;
  grid-template-columns: 1.4fr 0.85fr;
  gap: 36px;
  align-items: start;
}

.p-img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 16px;
  margin-bottom: 28px;
}

.p-h2 {
  font-size: clamp(1.35rem, 2.6vw, 1.65rem);
  color: #481d29;
  margin-bottom: 14px;
}

.p-outcomes {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 24px;
}

.p-outcomes li {
  padding: 14px 18px;
  background: var(--card-surface);
  border: none;
  border-radius: 10px;
  box-shadow: 0 8px 22px rgba(72, 29, 41, 0.05);
}

.p-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.p-card {
  background: var(--card-surface);
  border: none;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 8px 22px rgba(72, 29, 41, 0.05);
}

.p-card h3 {
  font-size: 1.15rem;
  color: #481d29;
  margin-bottom: 6px;
}

.p-card p {
  font-size: 0.9rem;
  color: #52464c;
}

.p-box {
  background: var(--card-surface);
  border: none;
  border-radius: 14px;
  padding: 26px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-shadow: 0 8px 22px rgba(72, 29, 41, 0.05);
}

.p-box h3 {
  font-size: 1.3rem;
  color: #481d29;
}

.p-dl dt {
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #7f5a1b;
  margin-top: 10px;
}

.p-dl dd {
  font-size: 0.9rem;
  color: #272024;
  margin-top: 2px;
}

.p-full {
  width: 100%;
}

@media (max-width: 960px) {
  .prog-grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}

@media (max-width: 640px) {
  .p-cards {
    grid-template-columns: 1fr;
  }

  .p-card,
  .p-box {
    padding: 20px 18px;
  }
}
</style>
