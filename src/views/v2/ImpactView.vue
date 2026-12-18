<script setup>
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import { impactPillars } from '@/data/cms/programmesAndPartnerships'
import { useSiteLocale } from '@/composables/useSiteLocale'

const route = useRoute()
const { isKhmer, t, lp } = useSiteLocale()

const activePillar = computed(() =>
  route.params.pillar
    ? impactPillars.find((p) => p.slug === route.params.pillar) || null
    : null,
)

const visiblePillars = computed(() =>
  activePillar.value ? [activePillar.value] : impactPillars,
)

watchEffect(() => {
  if (typeof document !== 'undefined') {
    document.title = `${isKhmer.value ? 'ផលជះវិជ្ជមាន' : 'Impact'} — ${t(globalSettings.brand.name)}`
  }
})
</script>

<template>
  <div class="v2-page">
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">{{ isKhmer ? 'វប្បធម៌ និងផលជះសង្គម' : 'Culture & Impact' }}</span>
        <h1>
          {{
            activePillar
              ? t(activePillar.title)
              : isKhmer
                ? 'ផលជះវិជ្ជមានទាំង ៥ ផ្នែករបស់កោះស្លាកែត'
                : 'Culture, Skills, Family, Community & Environment'
          }}
        </h1>
        <p class="lead">
          {{
            isKhmer
              ? 'រាល់អង្គភាពអាជីវកម្មទាំង ៥ រួមចំណែកលើកតម្កើងវប្បធម៌ខ្មែរ បង្កើតជំនាញក្នុងស្រុក គាំទ្រគ្រួសារ និងថែរក្សាធម្មជាតិ។'
              : 'How our five business units preserve Khmer culture, build local skills, strengthen family wellbeing, support communities and care for nature.'
          }}
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="filter-bar">
          <RouterLink :to="lp('/impact')" class="f-pill" :class="{ active: !activePillar }">
            {{ isKhmer ? 'ផលជះទាំង ៥ ផ្នែក' : 'All 5 Impact Areas' }}
          </RouterLink>
          <RouterLink
            v-for="p in impactPillars"
            :key="p.slug"
            :to="lp(`/impact/${p.slug}`)"
            class="f-pill"
            :class="{ active: activePillar?.slug === p.slug }"
          >
            {{ t(p.title) }}
          </RouterLink>
        </div>

        <div class="impact-list">
          <article v-for="item in visiblePillars" :key="item.slug" class="impact-row">
            <img :src="item.image" :alt="t(item.title)" loading="lazy" />
            <div class="impact-row-body">
              <h2>{{ t(item.title) }}</h2>
              <p class="imp-sum">{{ t(item.summary) }}</p>
              <p class="imp-det">{{ t(item.detail) }}</p>
              <RouterLink :to="lp('/partnerships/government-culture')" class="btn btn-outline-burgundy">
                {{ isKhmer ? 'សហការជាដៃគូសង្គម និងវប្បធម៌' : 'Partner on Culture & Impact' }} →
              </RouterLink>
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
  gap: 8px;
  margin-bottom: 34px;
}

.f-pill {
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid #d7c7ad;
  background-color: #ffffff;
  color: #481d29;
  font-size: 0.84rem;
  font-weight: 600;
}

.f-pill.active,
.f-pill:hover {
  background-color: #481d29;
  border-color: #481d29;
  color: #ffffff;
}

.impact-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.impact-row {
  display: grid;
  grid-template-columns: 340px 1fr;
  background-color: #ffffff;
  border: 1px solid #e4d9c5;
  border-radius: 16px;
  overflow: hidden;
}

.impact-row img {
  width: 100%;
  height: 100%;
  min-height: 240px;
  object-fit: cover;
}

.impact-row-body {
  padding: 30px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.impact-row-body h2 {
  font-size: clamp(1.35rem, 2.8vw, 1.7rem);
  color: #481d29;
}

.imp-sum {
  font-weight: 600;
  color: #7f5a1b;
}

.imp-det {
  color: #4a3f44;
  font-size: 0.94rem;
}

@media (max-width: 1040px) {
  .impact-row {
    grid-template-columns: 280px 1fr;
  }
}

@media (max-width: 860px) {
  .impact-row {
    grid-template-columns: 1fr;
  }

  .impact-row img {
    min-height: 0;
    aspect-ratio: 16 / 10;
  }
}

@media (max-width: 768px) {
  .filter-bar {
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    margin-bottom: 26px;
    padding-bottom: 4px;
  }

  .filter-bar::-webkit-scrollbar {
    display: none;
  }

  .f-pill {
    flex-shrink: 0;
    white-space: nowrap;
  }
}

@media (max-width: 600px) {
  .impact-row-body {
    padding: 22px 18px;
  }
}

@media (max-width: 480px) {
  .impact-row-body .btn {
    width: 100%;
  }
}
</style>
