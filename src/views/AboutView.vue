<script setup>
import { watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import { BaseSectionHeader } from '@/components/base'
import { brand, coreValues, strategicGoals } from '@/data/kohSlaket'
import { useLanguage } from '@/composables/useLanguage'
import { formatIndex, setDocumentTitle } from '@/utils'

const { lang, t } = useLanguage()

watchEffect(() => {
  setDocumentTitle(
    lang.value === 'km'
      ? ['អំពីយើង', brand.wordmarkKm]
      : ['About', `${brand.wordmark} Group`],
  )
})
</script>

<template>
  <div class="about-page">
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">{{ lang === 'km' ? 'អំពីក្រុមអាជីវកម្ម' : 'Brand Foundation' }}</span>
        <h1>{{ lang === 'km' ? 'អំពីក្រុមអាជីវកម្ម កោះស្លាកែត' : 'About Koh Slakèt Group' }}</h1>
        <p class="lead">{{ t(brand.brandIdea) }}</p>
      </div>
    </section>

    <!-- VISION, MISSION & POSITIONING -->
    <section class="section">
      <div class="container">
        <div class="vm-grid">
          <article class="vm-card">
            <span class="eyebrow">{{ lang === 'km' ? 'ចក្ខុវិស័យ' : 'Vision' }}</span>
            <h2>{{ brand.vision.en }}</h2>
            <p class="km-pair font-km">{{ brand.vision.km }}</p>
          </article>

          <article class="vm-card">
            <span class="eyebrow">{{ lang === 'km' ? 'បេសកកម្ម' : 'Mission' }}</span>
            <h2>{{ brand.mission.en }}</h2>
            <p class="km-pair font-km">{{ brand.mission.km }}</p>
          </article>
        </div>

        <div class="positioning-grid">
          <div class="pos-box">
            <h3>{{ lang === 'km' ? 'ទីតាំងម៉ាកក្នុងទីផ្សារ' : 'Brand positioning' }}</h3>
            <p>{{ t(brand.positioning) }}</p>
          </div>
          <div class="pos-box">
            <h3>{{ lang === 'km' ? 'គុណតម្លៃផ្តល់ជូនអតិថិជន' : 'Brand value proposition' }}</h3>
            <p>{{ t(brand.valueProposition) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- SIX CORE VALUES -->
    <section class="section values-section">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'គុណតម្លៃស្នូល' : 'Core Values'"
          :title="
            lang === 'km'
              ? 'គុណតម្លៃទាំង ៦ ដែលដឹកនាំការងាររបស់យើង'
              : 'Six core values that guide how we act'
          "
        />

        <div class="values-grid">
          <article v-for="(val, idx) in coreValues" :key="val.title.en" class="value-card">
            <span class="val-num">{{ formatIndex(idx) }}</span>
            <h3>{{ val.title.en }}</h3>
            <p class="val-km font-km">{{ val.title.km }}</p>
            <p class="val-desc">{{ t(val.behaviour) }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- FIVE STRATEGIC GOALS -->
    <section class="section goals-section">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'គោលដៅយុទ្ធសាស្ត្រ' : 'Strategic Goals'"
          :title="
            lang === 'km'
              ? 'គោលដៅយុទ្ធសាស្ត្រទាំង ៥ របស់កោះស្លាកែត'
              : 'Five strategic goals for lasting impact'
          "
        />

        <div class="goals-list">
          <div v-for="(item, idx) in strategicGoals" :key="item.goal.en" class="goal-row">
            <span class="goal-num">{{ formatIndex(idx) }}</span>
            <div class="goal-title">
              <h3>{{ item.goal.en }}</h3>
              <p class="font-km">{{ item.goal.km }}</p>
            </div>
            <p class="goal-outcome">{{ t(item.outcome) }}</p>
          </div>
        </div>

        <div class="about-cta">
          <RouterLink to="/businesses" class="btn btn-burgundy">
            {{ t(brand.primaryCta) }} →
          </RouterLink>
          <RouterLink to="/contact" class="btn btn-outline-burgundy">
            {{ lang === 'km' ? 'ទាក់ទងមកយើង' : 'Contact us' }}
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.vm-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 26px;
  margin-bottom: 28px;
}

.vm-card {
  background-color: var(--brand-ivory-light);
  border: 1px solid var(--brand-border-strong);
  border-top: 3px solid var(--brand-gold);
  border-radius: var(--radius-sm);
  padding: 34px;
  box-shadow: var(--shadow-soft);
}

.vm-card h2 {
  font-size: 1.45rem;
  color: var(--brand-burgundy);
  margin: 14px 0 12px;
  line-height: 1.4;
}

.km-pair {
  color: var(--brand-charcoal-muted);
  font-size: 0.95rem;
}

.positioning-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 26px;
}

.pos-box {
  background-color: var(--brand-ivory-deep);
  border: 1px solid var(--brand-border);
  border-radius: var(--radius-sm);
  padding: 28px 32px;
}

.pos-box h3 {
  font-size: 1.35rem;
  color: var(--brand-burgundy);
  margin-bottom: 10px;
}

.pos-box p {
  font-size: 0.95rem;
  color: var(--brand-charcoal);
}

.values-section {
  background-color: var(--brand-burgundy);
  color: var(--brand-ivory);
}

.values-section :deep(.base-section-header h2) {
  color: var(--brand-ivory);
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.value-card {
  background-color: rgba(54, 20, 30, 0.65);
  border: 1px solid rgba(166, 124, 53, 0.42);
  border-radius: var(--radius-sm);
  padding: 26px;
}

.val-num {
  display: inline-block;
  font-family: var(--font-display-en);
  font-size: 1.3rem;
  color: var(--brand-gold-light);
  margin-bottom: 8px;
}

.value-card h3 {
  font-size: 1.35rem;
  color: var(--brand-ivory);
}

.val-km {
  font-size: 0.88rem;
  color: var(--brand-gold-light);
  margin: 4px 0 12px;
}

.val-desc {
  font-size: 0.92rem;
  color: rgba(255, 255, 255, 0.92);
}

.goals-section {
  background-color: var(--brand-ivory);
}

.goals-section .section-head h2 {
  color: var(--brand-burgundy);
}

.goals-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 40px;
}

.goal-row {
  display: grid;
  grid-template-columns: 56px 1fr 1.4fr;
  gap: 24px;
  align-items: center;
  background-color: var(--brand-ivory-light);
  border: 1px solid var(--brand-border);
  border-radius: var(--radius-sm);
  padding: 22px 26px;
}

.goal-num {
  font-family: var(--font-display-en);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--brand-gold);
}

.goal-title h3 {
  font-size: 1.2rem;
  color: var(--brand-burgundy);
}

.goal-title p {
  font-size: 0.86rem;
  color: var(--brand-charcoal-muted);
}

.goal-outcome {
  font-size: 0.94rem;
  color: var(--brand-charcoal);
}

.about-cta {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
}

@media (max-width: 900px) {
  .vm-grid,
  .positioning-grid,
  .values-grid,
  .goal-row {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .vm-card,
  .pos-box,
  .value-card,
  .goal-row {
    padding: 20px 18px;
    gap: 14px;
  }
}

@media (max-width: 480px) {
  .about-cta .btn {
    width: 100%;
  }
}
</style>
