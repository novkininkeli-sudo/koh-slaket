<script setup>
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import { partnershipSectors } from '@/data/cms/programmesAndPartnerships'
import { useSiteLocale } from '@/composables/useSiteLocale'

const route = useRoute()
const { isKhmer, t, lp } = useSiteLocale()

const activeSectorSlug = computed(() =>
  typeof route.params.sector === 'string' && route.params.sector ? route.params.sector : 'all',
)

const visibleSectors = computed(() => {
  if (activeSectorSlug.value === 'all') return partnershipSectors
  const match = partnershipSectors.filter((s) => s.slug === activeSectorSlug.value)
  return match.length ? match : partnershipSectors
})

watchEffect(() => {
  if (typeof document !== 'undefined') {
    document.title = `${isKhmer.value ? 'ដៃគូសហការ និងវិនិយោគ' : 'Partnerships Gateway'} — ${t(globalSettings.brand.name)}`
  }
})
</script>

<template>
  <div class="v2-page">
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">{{ isKhmer ? 'ដៃគូសហការ និងភាគីពាក់ព័ន្ធ' : 'Partner & Stakeholder Gateway' }}</span>
        <h1>{{ isKhmer ? 'សហការជាមួយក្រុមអាជីវកម្ម កោះស្លាកែត' : 'Partnerships & Institutional Collaboration' }}</h1>
        <p class="lead">
          {{
            isKhmer
              ? 'ជ្រើសរើសវិស័យដែលអ្នកចាប់អារម្មណ៍ ដើម្បីមើលព័ត៌មានសមត្ថភាពអង្គភាព ទម្រង់សហការ និងទាក់ទងផ្ទាល់ទៅក្រុមការងារសាជីវកម្ម។'
              : 'Built as a corporate presentation gateway for investors, education partners, media clients, wellness partners, NGOs and government stakeholders.'
          }}
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <!-- SECTOR FILTERS (Brief V2, Pages 4–5) -->
        <div class="sector-bar">
          <RouterLink
            :to="lp('/partnerships')"
            class="sec-pill"
            :class="{ active: activeSectorSlug === 'all' }"
          >
            {{ isKhmer ? 'គ្រប់វិស័យទាំង ៧' : 'All 7 Partner Sectors' }}
          </RouterLink>
          <RouterLink
            v-for="s in partnershipSectors"
            :key="s.slug"
            :to="lp(`/partnerships/${s.slug}`)"
            class="sec-pill"
            :class="{ active: activeSectorSlug === s.slug }"
          >
            {{ t(s.stakeholder) }}
          </RouterLink>
        </div>

        <div class="sector-grid">
          <article v-for="sec in visibleSectors" :key="sec.slug" class="sector-card">
            <span class="sector-unit">{{ t(sec.linkedUnitName) }}</span>
            <h2>{{ t(sec.stakeholder) }}</h2>
            <p class="sector-summary">{{ t(sec.summary) }}</p>

            <ul class="sector-points">
              <li v-for="pt in sec.details" :key="pt.en">{{ t(pt) }}</li>
            </ul>

            <div class="sector-actions">
              <RouterLink
                :to="{ path: lp('/contact/partnership'), query: { sector: sec.slug } }"
                class="btn btn-burgundy"
              >
                {{ isKhmer ? 'ផ្ញើសំណើសហការ' : 'Submit Partnership Enquiry' }} →
              </RouterLink>
              <RouterLink
                :to="lp(`/business-units/${sec.linkedUnitSlug}`)"
                class="btn btn-outline-burgundy"
              >
                {{ isKhmer ? 'មើលព័ត៌មានអង្គភាព' : 'View Unit Profile' }}
              </RouterLink>
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.sector-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 36px;
}

.sec-pill {
  padding: 9px 15px;
  border-radius: 999px;
  border: 1px solid #d7c7ad;
  background-color: #ffffff;
  color: #481d29;
  font-size: 0.83rem;
  font-weight: 600;
}

.sec-pill.active,
.sec-pill:hover {
  background-color: #481d29;
  border-color: #481d29;
  color: #ffffff;
}

.sector-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.sector-card {
  background-color: #ffffff;
  border: 1px solid #e4d9c5;
  border-top: 3px solid #a67c35;
  border-radius: 16px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-shadow: var(--shadow-soft);
}

.sector-unit {
  font-size: 0.76rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #7f5a1b;
}

.sector-card h2 {
  font-size: clamp(1.25rem, 2.5vw, 1.5rem);
  color: #481d29;
}

.sector-summary {
  font-size: 0.94rem;
  color: #3f353a;
}

.sector-points {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 6px 0 12px;
}

.sector-points li {
  padding: 10px 14px;
  border-radius: 8px;
  background-color: #faf7f1;
  border: 1px solid #ebe2d2;
  font-size: 0.86rem;
  color: #272024;
}

.sector-actions {
  margin-top: auto;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

@media (max-width: 900px) {
  .sector-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .sector-bar {
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    margin-bottom: 26px;
    padding-bottom: 4px;
  }

  .sector-bar::-webkit-scrollbar {
    display: none;
  }

  .sec-pill {
    flex-shrink: 0;
    white-space: nowrap;
  }
}

@media (max-width: 600px) {
  .sector-card {
    padding: 22px 18px;
  }
}

@media (max-width: 480px) {
  .sector-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .sector-actions .btn {
    width: 100%;
  }
}
</style>
