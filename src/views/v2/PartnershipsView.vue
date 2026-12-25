<script setup>
import { computed, ref, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import partnershipsHeroImg from '@/assets/images/partnerships/partnerships-hero.webp'
import { partnershipSectors } from '@/data/cms/programmesAndPartnerships'
import { useSiteLocale } from '@/composables/useSiteLocale'
import { useScrollReveal } from '@/composables/useScrollReveal'
import RecognitionGalleryShowcase from '@/components/RecognitionGalleryShowcase.vue'

const route = useRoute()
const { isKhmer, t, lp } = useSiteLocale()
const pageRoot = ref(null)

const sectorTabLabels = {
  education: { en: 'Education', km: 'អប់រំ' },
  corporate: { en: 'Hospitality & Tourism', km: 'បដិសណ្ឋារកិច្ច' },
  production: { en: 'Media & Creative', km: 'ផលិតកម្ម' },
  wellness: { en: 'Wellness', km: 'សុខុមាលភាព' },
  'social-impact': { en: 'Family & Social', km: 'គ្រួសារ និងសង្គម' },
  investment: { en: 'Investors', km: 'វិនិយោគិន' },
  'government-culture': { en: 'Government & Culture', km: 'រដ្ឋាភិបាល និងវប្បធម៌' },
}

const activeSectorSlug = computed(() =>
  typeof route.params.sector === 'string' && route.params.sector ? route.params.sector : 'all',
)

const visibleSectors = computed(() => {
  if (activeSectorSlug.value === 'all') return partnershipSectors
  const match = partnershipSectors.filter((s) => s.slug === activeSectorSlug.value)
  return match.length ? match : partnershipSectors
})

const { revealReady } = useScrollReveal(pageRoot, {
  watchSource: () => route.params.sector,
})

watchEffect(() => {
  if (typeof document !== 'undefined') {
    document.title = `${isKhmer.value ? 'ដៃគូសហការ និងវិនិយោគ' : 'Partnerships Gateway'} — ${t(globalSettings.brand.name)}`
  }
})
</script>

<template>
  <div ref="pageRoot" class="v2-page partner-page" :class="{ 'reveal-ready': revealReady }">
    <section class="page-hero has-photo partner-hero">
      <div class="page-hero-bg" aria-hidden="true">
        <img
          :src="partnershipsHeroImg"
          :alt="t(globalSettings.brand.name)"
          style="object-position: center 50%"
        />
        <div class="page-hero-scrim"></div>
      </div>
      <div class="container page-hero-inner">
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

    <section class="section bg-white">
      <div class="container">
        <nav class="ks-editorial-tabs" aria-label="Partner sectors">
          <RouterLink
            :to="lp('/partnerships')"
            class="ks-editorial-tab"
            :class="{ active: activeSectorSlug === 'all' }"
          >
            {{ isKhmer ? 'គ្រប់វិស័យ' : 'All Sectors' }}
          </RouterLink>
          <RouterLink
            v-for="s in partnershipSectors"
            :key="s.slug"
            :to="lp(`/partnerships/${s.slug}`)"
            class="ks-editorial-tab"
            :class="{ active: activeSectorSlug === s.slug }"
          >
            {{ t(sectorTabLabels[s.slug] || s.stakeholder) }}
          </RouterLink>
        </nav>

        <!-- OPEN AIRY EDITORIAL DIRECTORY — ZERO HEAVY CARDS -->
        <div class="sector-list" :class="{ 'is-single': visibleSectors.length === 1 }">
          <article
            v-for="(sec, sIdx) in visibleSectors"
            :key="sec.slug"
            class="sector-item"
            data-reveal
            :style="{ '--reveal-delay': `${(sIdx % 2) * 85}ms` }"
          >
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
              <a
                v-if="sec.linkedUnitSlug === 'harmony-development'"
                href="https://www.kouprengpret.com/"
                target="_blank"
                rel="noopener noreferrer"
                class="sector-link"
              >
                {{ isKhmer ? 'ចូលមើល KouPrengPret.com ↗' : 'Visit KouPrengPret.com ↗' }}
              </a>
              <RouterLink
                v-else
                :to="lp(`/business-units/${sec.linkedUnitSlug}`)"
                class="sector-link"
              >
                {{ isKhmer ? 'មើលព័ត៌មានអង្គភាព' : 'View Unit Profile' }} →
              </RouterLink>
            </div>
          </article>
        </div>

        <!-- OFFICIAL MOU GALLERIES (MINISTRY OF CULTURE & FINE ARTS + MINISTRY OF INFORMATION) -->
        <div v-if="activeSectorSlug === 'government-culture'" class="partner-mou-sec">
          <div class="partner-mou-head">
            <span class="eyebrow">
              {{ isKhmer ? 'កិច្ចសហប្រតិបត្តិការផ្លូវការជាមួយក្រសួង' : 'Official Ministerial Cooperation' }}
            </span>
            <h2>
              {{
                isKhmer
                  ? 'រូបភាពពិធីចុះអនុស្សរណៈ (MoU) ជាមួយក្រសួងវប្បធម៌ និងវិចិត្រសិល្បៈ និងក្រសួងព័ត៌មាន'
                  : 'MoU Signing Ceremonies — Ministry of Culture & Fine Arts & Ministry of Information'
              }}
            </h2>
          </div>
          <RecognitionGalleryShowcase />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.partner-page {
  overflow-x: clip;
}

.partner-hero {
  min-height: clamp(380px, 54vh, 520px);
}

.bg-white {
  background-color: #ffffff;
}

.sector-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 56px;
  row-gap: 52px;
}

.sector-list.is-single {
  grid-template-columns: 1fr;
  max-width: 860px;
}

.partner-mou-sec {
  margin-top: 56px;
  padding-top: 44px;
  border-top: 1px solid #ece3d2;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.partner-mou-head {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.partner-mou-head h2 {
  font-size: clamp(1.38rem, 2.5vw, 1.95rem);
  color: #481d29;
  line-height: 1.32;
  margin: 0;
}

html[lang='km'] .partner-mou-head h2 {
  line-height: 1.56;
}

.sector-item {
  padding-top: 26px;
  border-top: 2px solid #a67c35;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sector-unit {
  font-size: 0.76rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #8c6623;
}

html[lang='km'] .sector-unit {
  text-transform: none;
  letter-spacing: 0.01em;
  font-size: 0.86rem;
}

.sector-item h2 {
  font-size: clamp(1.32rem, 2.4vw, 1.68rem);
  color: #481d29;
  line-height: 1.3;
}

.sector-summary {
  font-size: 0.96rem;
  color: #3f353a;
  line-height: 1.84;
}

.sector-points {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 4px 0 12px;
}

.sector-points li {
  position: relative;
  padding-left: 16px;
  font-size: 0.92rem;
  color: #4a3f44;
  line-height: 1.72;
}

.sector-points li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 11px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background-color: #a67c35;
}

.sector-actions {
  margin-top: auto;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  padding-top: 8px;
}

.sector-link {
  font-size: 0.88rem;
  font-weight: 700;
  color: #481d29;
  transition: color 0.2s ease;
}

.sector-link:hover {
  color: #8c6623;
}

@media (max-width: 900px) {
  .sector-list {
    grid-template-columns: 1fr;
    row-gap: 40px;
  }
}

@media (max-width: 768px) {
  .partner-hero {
    min-height: clamp(275px, 44svh, 360px);
  }

  .partner-mou-sec {
    margin-top: 40px;
    padding-top: 32px;
  }

  .sector-bar {
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    margin-bottom: 28px;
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

@media (max-width: 480px) {
  .sector-actions .btn {
    width: 100%;
  }
}
</style>
