<script setup>
import { ref, computed, watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import { brand, pillarCategories, businesses } from '@/data/kohSlaket'
import { useLanguage } from '@/composables/useLanguage'
import { setDocumentTitle } from '@/utils/theme'

const { lang, t } = useLanguage()
const activePillar = ref('all')

const filteredBusinesses = computed(() => {
  if (activePillar.value === 'all') return businesses
  return businesses.filter((b) => b.pillarId === activePillar.value)
})

watchEffect(() => {
  setDocumentTitle(
    lang.value === 'km'
      ? ['អាជីវកម្មរបស់យើង', brand.wordmarkKm]
      : ['Our Businesses', `${brand.wordmark} Group`],
  )
})
</script>

<template>
  <div class="businesses-page">
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">{{ lang === 'km' ? 'រចនាសម្ព័ន្ធម៉ាក' : 'Brand Architecture' }}</span>
        <h1>{{ lang === 'km' ? 'អាជីវកម្មរបស់យើង' : 'Our Businesses' }}</h1>
        <p class="lead">{{ t(brand.launchCopy) }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <!-- 5-PILLAR FILTER BAR -->
        <div class="filter-bar" role="tablist" aria-label="Filter by pillar">
          <button
            v-for="cat in pillarCategories"
            :key="cat.id"
            type="button"
            role="tab"
            :aria-selected="activePillar === cat.id"
            class="filter-btn"
            :class="{ active: activePillar === cat.id, priority: cat.featured }"
            @click="activePillar = cat.id"
          >
            {{ t(cat.label) }}
          </button>
        </div>

        <!-- BUSINESSES LIST -->
        <div class="biz-list">
          <article
            v-for="biz in filteredBusinesses"
            :key="biz.slug"
            class="biz-row"
            :class="{ featured: biz.featured }"
          >
            <RouterLink :to="`/businesses/${biz.slug}`" class="biz-row-media">
              <img :src="biz.image" :alt="biz.name" loading="lazy" />
            </RouterLink>

            <div class="biz-row-body">
              <div class="biz-row-meta">
                <span class="pillar-label">{{ biz.pillarNumber }} · {{ t(biz.pillarLabel) }}</span>
                <span v-if="biz.featured" class="priority-badge">{{ t(biz.featuredLabel) }}</span>
                <span class="endorsement">{{ t(brand.endorsement) }}</span>
              </div>

              <h2>
                <RouterLink :to="`/businesses/${biz.slug}`">{{ biz.name }}</RouterLink>
              </h2>
              <p v-if="lang === 'km'" class="biz-km">{{ biz.nameKm }}</p>
              <p class="biz-desc">{{ t(biz.coreOffer) }}</p>

              <div class="offerings-grid">
                <div v-for="off in biz.offerings" :key="off.code" class="offering-box">
                  <span class="off-code">{{ off.code }}</span>
                  <div>
                    <h3>{{ t(off.title) }}</h3>
                    <p>{{ t(off.description) }}</p>
                  </div>
                </div>
              </div>

              <div class="biz-row-actions">
                <RouterLink :to="`/businesses/${biz.slug}`" class="btn btn-burgundy">
                  {{ lang === 'km' ? 'មើលព័ត៌មានលម្អិត' : 'View details' }} →
                </RouterLink>
                <RouterLink
                  :to="{ path: '/contact', query: { business: biz.slug } }"
                  class="btn btn-outline-burgundy"
                >
                  {{ t(biz.nextAction) }}
                </RouterLink>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 40px;
}

.filter-btn {
  padding: 9px 16px;
  border-radius: 4px;
  border: 1px solid var(--brand-border-strong);
  background-color: var(--brand-ivory-light);
  color: var(--brand-charcoal);
  font-size: 0.84rem;
  font-weight: 600;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.filter-btn.priority {
  border-color: var(--brand-gold);
}

.filter-btn:hover,
.filter-btn.active {
  background-color: var(--brand-burgundy);
  border-color: var(--brand-burgundy);
  color: var(--brand-ivory);
}

.biz-list {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.biz-row {
  display: grid;
  grid-template-columns: 380px 1fr;
  background-color: var(--brand-ivory-light);
  border: 1px solid var(--brand-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-soft);
}

.biz-row.featured {
  border-color: var(--brand-gold);
}

.biz-row-media {
  min-height: 280px;
  background-color: var(--brand-burgundy);
  overflow: hidden;
}

.biz-row-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.biz-row:hover .biz-row-media img {
  transform: scale(1.03);
}

.biz-row-body {
  padding: 32px 34px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.biz-row-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.pillar-label {
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--brand-gold);
}

html[lang='km'] .pillar-label {
  text-transform: none;
  letter-spacing: 0.02em;
  font-size: 0.84rem;
}

.endorsement {
  margin-left: auto;
  font-size: 0.76rem;
  color: var(--brand-charcoal-muted);
}

.biz-row-body h2 {
  font-size: clamp(1.65rem, 2.8vw, 2.2rem);
  color: var(--brand-burgundy);
}

.biz-km {
  color: var(--brand-gold);
  font-size: 0.92rem;
  margin-top: -8px;
}

.biz-desc {
  color: var(--brand-charcoal);
  font-size: 0.96rem;
}

.offerings-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin: 4px 0 8px;
}

.offering-box {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  background-color: var(--brand-ivory);
  border: 1px solid var(--brand-border);
  border-radius: var(--radius-sm);
  padding: 14px;
}

.off-code {
  flex-shrink: 0;
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--brand-gold);
  padding-top: 3px;
}

.offering-box h3 {
  font-family: var(--font-body-en);
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--brand-burgundy);
  margin-bottom: 3px;
}

html[lang='km'] .offering-box h3 {
  font-family: var(--font-body-km);
}

.offering-box p {
  font-size: 0.83rem;
  color: var(--brand-charcoal-muted);
  line-height: 1.5;
}

.biz-row-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 6px;
}

@media (max-width: 980px) {
  .biz-row {
    grid-template-columns: 1fr;
  }

  .biz-row-media {
    min-height: 0;
    aspect-ratio: 16 / 10;
  }

  .endorsement {
    margin-left: 0;
  }
}

@media (max-width: 640px) {
  .offerings-grid {
    grid-template-columns: 1fr;
  }

  .biz-row-body {
    padding: 24px 20px;
  }
}

@media (max-width: 480px) {
  .biz-row-actions .btn {
    width: 100%;
  }
}
</style>
