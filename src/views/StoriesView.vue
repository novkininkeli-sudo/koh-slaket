<script setup>
import { ref, computed, watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import { brand, stories } from '@/data/kohSlaket'
import { useLanguage } from '@/composables/useLanguage'

const { lang, t } = useLanguage()
const selectedBusiness = ref('all')

const filterOptions = [
  { id: 'all', label: { en: 'All stories', km: 'រឿងរ៉ាវទាំងអស់' } },
  { id: 'koh-slaket-lifestyle-resort', label: { en: 'Lifestyle Resort', km: 'រមណីយដ្ឋាន' } },
  { id: 'koh-slaket-wellness', label: { en: 'Wellness', km: 'សុខុមាលភាព' } },
  { id: 'davitra-institute', label: { en: 'Davitra Institute', km: 'វិទ្យាស្ថាន ដាវីត្រា' } },
  { id: 'koh-slaket-studios', label: { en: 'Film & Music', km: 'ភាពយន្ត និងតន្ត្រី' } },
  {
    id: 'kouprengpret-harmony-development-center',
    label: { en: 'Harmony Center', km: 'មជ្ឈមណ្ឌលសុខដុមរមនា' },
  },
]

const visibleStories = computed(() => {
  if (selectedBusiness.value === 'all') return stories
  return stories.filter((s) => s.businessSlug === selectedBusiness.value)
})

watchEffect(() => {
  document.title =
    lang.value === 'km'
      ? `រឿងរ៉ាវ — ${brand.wordmarkKm}`
      : `Stories — ${brand.wordmark} Group`
})
</script>

<template>
  <div class="stories-page">
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">
          {{ lang === 'km' ? 'ជីវិត និងវប្បធម៌នៅកោះស្លាកែត' : 'Community & Culture' }}
        </span>
        <h1>{{ lang === 'km' ? 'រឿងរ៉ាវ' : 'Stories' }}</h1>
        <p class="lead">
          {{
            lang === 'km'
              ? 'បទពិសោធន៍ជាក់ស្តែង ភាពយន្ត និងតន្ត្រីខ្មែរ ព្រមទាំងសកម្មភាពសិក្សា និងសុខុមាលភាពនៅទូទាំងអាជីវកម្មទាំងប្រាំមួយ។'
              : 'Real places, Khmer stories and music, restorative retreats and learning moments from across our six businesses.'
          }}
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="filter-bar">
          <button
            v-for="opt in filterOptions"
            :key="opt.id"
            type="button"
            class="filter-btn"
            :class="{ active: selectedBusiness === opt.id }"
            @click="selectedBusiness = opt.id"
          >
            {{ t(opt.label) }}
          </button>
        </div>

        <div class="stories-grid">
          <article v-for="story in visibleStories" :key="story.id" class="story-card">
            <div class="story-media">
              <img :src="story.image" :alt="t(story.title)" loading="lazy" />
            </div>
            <div class="story-body">
              <div class="story-meta">
                <span>{{ t(story.category) }}</span>
                <span>·</span>
                <span>{{ t(story.date) }}</span>
              </div>
              <h2>{{ t(story.title) }}</h2>
              <p>{{ t(story.excerpt) }}</p>
              <div class="story-footer">
                <RouterLink :to="`/businesses/${story.businessSlug}`" class="story-link">
                  {{ story.businessName }} →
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
  margin-bottom: 38px;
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

.filter-btn:hover,
.filter-btn.active {
  background-color: var(--brand-burgundy);
  border-color: var(--brand-burgundy);
  color: var(--brand-ivory);
}

.stories-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 28px;
}

.story-card {
  background-color: var(--brand-ivory-light);
  border: 1px solid var(--brand-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-soft);
}

.story-media {
  aspect-ratio: 16 / 9;
  overflow: hidden;
}

.story-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.story-body {
  padding: 28px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.story-meta {
  display: flex;
  gap: 8px;
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--brand-gold);
  margin-bottom: 10px;
}

.story-body h2 {
  font-size: 1.45rem;
  color: var(--brand-burgundy);
  margin-bottom: 12px;
  line-height: 1.35;
}

.story-body p {
  font-size: 0.94rem;
  color: var(--brand-charcoal-muted);
  margin-bottom: 20px;
}

.story-footer {
  margin-top: auto;
  padding-top: 16px;
  border-top: 1px solid var(--brand-border);
}

.story-link {
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--brand-burgundy);
}

.story-link:hover {
  color: var(--brand-gold);
}

@media (max-width: 820px) {
  .stories-grid {
    grid-template-columns: 1fr;
  }
}
</style>
