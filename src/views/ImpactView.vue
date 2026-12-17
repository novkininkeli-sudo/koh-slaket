<script setup>
import { watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import { BaseSectionHeader } from '@/components/base'
import { impactIntro, impactThemes } from '@/data/newsAndImpactData'
import { contactInfo, groupBrand } from '@/data/groupConfig'
import { useLanguage } from '@/composables/useLanguage'
import { applyPageSeo } from '@/utils/seo'

const { lang, t, localizedPath } = useLanguage()

watchEffect(() => {
  applyPageSeo({
    title: lang.value === 'km' ? 'វប្បធម៌ និងផលប៉ះពាល់សហគមន៍' : 'Culture and Community Impact',
    description: t(impactIntro.statement),
    path: localizedPath('/impact'),
    lang: lang.value,
  })
})
</script>

<template>
  <div>
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">{{ lang === 'km' ? 'ផលប៉ះពាល់សង្គម និងបរិស្ថាន' : 'Impact' }}</span>
        <h1>{{ lang === 'km' ? 'វប្បធម៌ សហគមន៍ និងការទទួលខុសត្រូវ' : 'Culture, Community and Responsible Growth' }}</h1>
        <p class="lead">{{ t(impactIntro.statement) }}</p>
      </div>
    </section>

    <section class="section surface-white">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'វិស័យផលប៉ះពាល់ទាំង ៧' : 'Seven Impact Themes'"
          :title="lang === 'km' ? 'របៀបដែល កោះស្លាកែត គ្រុប រួមចំណែកដល់សង្គមកម្ពុជា' : 'How Koh Slaket Group Contributes to Cambodia'"
        />

        <div class="themes-grid">
          <article v-for="item in impactThemes" :key="item.id" class="theme-card">
            <span class="theme-num">{{ item.number }}</span>
            <h2>{{ t(item.title) }}</h2>
            <p class="theme-summary">{{ t(item.summary) }}</p>
            <p class="theme-evidence">{{ t(item.evidence) }}</p>
          </article>
        </div>

        <div class="hdc-strip">
          <div>
            <h3>{{ lang === 'km' ? 'សុខុមាលភាពគ្រួសារ និងកម្មវិធីសហគមន៍' : 'Family Wellbeing & Community Programmes' }}</h3>
            <p>{{ t(groupBrand.hdcEndorsement) }}</p>
          </div>
          <div class="hdc-actions">
            <a
              :href="contactInfo.kouprengpretUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-gold"
            >
              {{ lang === 'km' ? 'ចូលទៅកាន់ KouPrenGPret.com ↗' : 'Visit KouPrenGPret.com ↗' }}
            </a>
            <RouterLink :to="localizedPath('/partnerships')" class="btn btn-outline-ivory">
              {{ lang === 'km' ? 'សហការកម្មវិធីសហគមន៍' : 'Partner on Community Impact' }}
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.surface-white { background-color: #ffffff; }

.themes-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 22px;
}

.theme-card {
  background-color: var(--brand-ivory);
  border: 1px solid var(--brand-border);
  border-top: 3px solid var(--brand-gold-btn);
  border-radius: var(--radius-sm);
  padding: 26px;
}

.theme-num {
  font-family: var(--font-display-en);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--brand-gold);
}

.theme-card h2 {
  font-size: 1.3rem;
  color: var(--brand-burgundy-deep);
  margin: 6px 0 10px;
}

.theme-summary {
  color: var(--brand-charcoal);
  font-size: 0.94rem;
  margin-bottom: 12px;
}

.theme-evidence {
  font-size: 0.84rem;
  color: var(--brand-charcoal-muted);
  padding-top: 10px;
  border-top: 1px solid var(--brand-border);
}

.hdc-strip {
  margin-top: 44px;
  padding: 32px;
  border-radius: var(--radius-md);
  background-color: var(--brand-burgundy-deep);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}

.hdc-strip h3 {
  font-size: 1.45rem;
  color: var(--brand-gold-light);
  margin-bottom: 6px;
}

.hdc-strip p {
  color: rgba(255, 255, 255, 0.9);
  max-width: 560px;
}

.hdc-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

@media (max-width: 780px) {
  .themes-grid { grid-template-columns: 1fr; }
}
</style>
