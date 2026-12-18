<script setup>
import { watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import { businessUnits } from '@/data/cms/businessUnits'
import { useSiteLocale } from '@/composables/useSiteLocale'

const { isKhmer, t, lp } = useSiteLocale()

watchEffect(() => {
  if (typeof document !== 'undefined') {
    document.title = `${isKhmer.value ? 'អង្គភាពអាជីវកម្មទាំង ៥' : 'Our Business Units'} — ${t(globalSettings.brand.name)}`
  }
})
</script>

<template>
  <div class="v2-page">
    <section class="page-hero">
      <div class="container">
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

    <section class="section">
      <div class="container unit-stack">
        <article v-for="unit in businessUnits" :key="unit.slug" class="unit-row">
          <RouterLink :to="lp(`/business-units/${unit.slug}`)" class="unit-row-img">
            <img :src="unit.hero.image" :alt="t(unit.hero.alt)" loading="lazy" />
            <span class="unit-badge">Unit {{ unit.unitNumber }}</span>
          </RouterLink>
          <div class="unit-row-body">
            <div class="unit-head">
              <h2>
                <RouterLink :to="lp(`/business-units/${unit.slug}`)">{{ t(unit.name) }}</RouterLink>
              </h2>
              <p class="unit-pos">{{ t(unit.descriptor) }}</p>
            </div>
            <p class="unit-desc">{{ t(unit.benefitSummary) }}</p>

            <div class="unit-services-chips">
              <span v-for="srv in unit.services" :key="srv.code">{{ t(srv.title) }}</span>
            </div>

            <div class="unit-row-actions">
              <RouterLink :to="lp(`/business-units/${unit.slug}`)" class="btn btn-burgundy">
                {{ isKhmer ? 'មើលទំព័រអង្គភាព' : 'Explore Unit Page' }} →
              </RouterLink>
              <a
                v-if="unit.externalUrl"
                :href="unit.externalUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-outline-burgundy"
              >
                {{ t(unit.ctaLabel) }} ↗
              </a>
              <RouterLink
                v-else
                :to="lp(`/contact/${unit.enquiryType}`)"
                class="btn btn-outline-burgundy"
              >
                {{ t(unit.ctaLabel) }}
              </RouterLink>
            </div>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.unit-stack {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.unit-row {
  display: grid;
  grid-template-columns: 360px 1fr;
  background-color: #ffffff;
  border: 1px solid #e4d9c5;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: var(--shadow-soft);
}

.unit-row-img {
  position: relative;
  min-height: 260px;
  background-color: #481d29;
}

.unit-row-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.unit-badge {
  position: absolute;
  top: 14px;
  left: 14px;
  padding: 4px 12px;
  border-radius: 999px;
  background-color: rgba(72, 29, 41, 0.9);
  color: #e2be76;
  font-size: 0.74rem;
  font-weight: 700;
}

.unit-row-body {
  padding: 30px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.unit-head h2 {
  font-size: clamp(1.35rem, 2.8vw, 1.75rem);
  color: #481d29;
  margin-bottom: 4px;
}

.unit-pos {
  font-weight: 700;
  font-size: 0.9rem;
  color: #7f5a1b;
}

.unit-desc {
  color: #463c41;
  font-size: 0.95rem;
}

.unit-services-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.unit-services-chips span {
  font-size: 0.78rem;
  font-weight: 600;
  padding: 5px 11px;
  border-radius: 999px;
  background-color: #f7f2e8;
  border: 1px solid #e2d5bf;
  color: #481d29;
}

.unit-row-actions {
  margin-top: auto;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

@media (max-width: 1080px) {
  .unit-row {
    grid-template-columns: 300px 1fr;
  }
}

@media (max-width: 900px) {
  .unit-row {
    grid-template-columns: 1fr;
  }

  .unit-row-img {
    min-height: 0;
    aspect-ratio: 16 / 10;
  }
}

@media (max-width: 600px) {
  .unit-row-body {
    padding: 22px 18px;
  }
}

@media (max-width: 480px) {
  .unit-row-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .unit-row-actions .btn {
    width: 100%;
  }
}
</style>
