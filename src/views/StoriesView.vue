<script setup>
import { ref, computed, watchEffect } from 'vue'
import { BaseCard } from '@/components/base'
import { brand, stories } from '@/data/kohSlaket'
import { useLanguage } from '@/composables/useLanguage'
import { setDocumentTitle } from '@/utils/theme'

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
  setDocumentTitle(
    lang.value === 'km'
      ? ['រឿងរ៉ាវ', brand.wordmarkKm]
      : ['Stories', `${brand.wordmark} Group`],
  )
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
          <BaseCard
            v-for="story in visibleStories"
            :key="story.id"
            :image="story.image"
            :meta="`${t(story.category)} · ${t(story.date)}`"
            :title="t(story.title)"
            title-tag="h2"
            :description="t(story.excerpt)"
            :to="`/businesses/${story.businessSlug}`"
            :cta-label="story.businessName"
            aspect-ratio="16/9"
            surface="ivory"
          />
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

@media (max-width: 820px) {
  .stories-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .filter-bar {
    gap: 8px;
    margin-bottom: 28px;
  }

  .filter-btn {
    padding: 8px 13px;
    font-size: 0.8rem;
  }
}
</style>
