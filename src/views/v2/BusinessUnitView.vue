<script setup>
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import { businessUnits, getBusinessUnitBySlug } from '@/data/cms/businessUnits'
import { useSiteLocale } from '@/composables/useSiteLocale'

const route = useRoute()
const { isKhmer, t, lp } = useSiteLocale()

const unit = computed(() => getBusinessUnitBySlug(route.params.slug) || businessUnits[0])

const relatedUnits = computed(() =>
  (unit.value.relatedUnits || [])
    .map((slug) => getBusinessUnitBySlug(slug))
    .filter(Boolean),
)

watchEffect(() => {
  if (typeof document !== 'undefined' && unit.value) {
    document.title = `${t(unit.value.name)} — ${t(globalSettings.brand.name)}`
  }
})
</script>

<template>
  <div class="unit-template" :style="{ '--unit-accent': unit.accentColor }">
    <!-- MODULE 1: HERO -->
    <section class="u-hero">
      <div class="u-hero-bg" aria-hidden="true">
        <img :src="unit.hero.image" :alt="t(unit.hero.alt)" />
        <div class="u-hero-scrim"></div>
      </div>

      <div class="container u-hero-inner">
        <nav class="u-breadcrumb" aria-label="Breadcrumb">
          <RouterLink :to="lp('')">{{ t(globalSettings.brand.name) }}</RouterLink>
          <span>/</span>
          <RouterLink :to="lp('/business-units')">
            {{ isKhmer ? 'អង្គភាពអាជីវកម្ម' : 'Our Business Units' }}
          </RouterLink>
          <span>/</span>
          <span>Unit {{ unit.unitNumber }}</span>
        </nav>

        <div v-if="unit.logo" class="u-logo-pill">
          <img :src="unit.logo" :alt="t(unit.name)" />
        </div>

        <h1>{{ t(unit.name) }}</h1>
        <p class="u-positioning">{{ t(unit.descriptor) }}</p>
        <p class="u-value-prop">{{ t(unit.hero.valueProp) }}</p>

        <div class="u-hero-actions">
          <a
            v-if="unit.externalUrl"
            :href="unit.externalUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-gold"
          >
            {{ t(unit.ctaLabel) }} ↗
          </a>
          <RouterLink v-else :to="lp(`/contact/${unit.enquiryType}`)" class="btn btn-gold">
            {{ t(unit.ctaLabel) }} →
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- MODULE 2: OVERVIEW (Purpose, Audiences, Role inside the Group, Differentiator) -->
    <section class="section bg-ivory">
      <div class="container">
        <span class="eyebrow">{{ isKhmer ? 'ទិដ្ឋភាពទូទៅ' : 'Overview' }}</span>
        <h2 class="u-sec-title">
          {{ isKhmer ? 'តួនាទី និងគុណតម្លៃក្នុងក្រុមអាជីវកម្ម កោះស្លាកែត' : 'Purpose, audiences and role inside Koh Slaket Group' }}
        </h2>

        <div class="overview-grid">
          <article class="ov-card">
            <h3>{{ isKhmer ? 'គោលបំណង' : 'Purpose' }}</h3>
            <p>{{ t(unit.overview.purpose) }}</p>
          </article>
          <article class="ov-card">
            <h3>{{ isKhmer ? 'អតិថិជនគោលដៅ' : 'Who We Serve' }}</h3>
            <p>{{ t(unit.overview.audiences) }}</p>
          </article>
          <article class="ov-card">
            <h3>{{ isKhmer ? 'តួនាទីក្នុងក្រុមអាជីវកម្ម' : 'Role Inside the Group' }}</h3>
            <p>{{ t(unit.overview.groupRole) }}</p>
          </article>
          <article class="ov-card">
            <h3>{{ isKhmer ? 'ចំណុចពិសេស' : 'What Sets Us Apart' }}</h3>
            <p>{{ t(unit.overview.differentiator) }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- MODULE 3: SERVICES (3 to 6 Editable Service Cards) -->
    <section class="section bg-white">
      <div class="container">
        <span class="eyebrow">{{ isKhmer ? 'សេវាកម្មស្នូល' : 'Core Services' }}</span>
        <h2 class="u-sec-title">
          {{ isKhmer ? 'សេវាកម្ម និងកម្មវិធីសំខាន់ៗ' : 'Services and capabilities' }}
        </h2>

        <div class="services-grid">
          <RouterLink
            v-for="srv in unit.services"
            :key="srv.code"
            :to="lp(srv.to)"
            class="srv-card"
          >
            <span class="srv-code">{{ srv.code }}</span>
            <h3>{{ t(srv.title) }}</h3>
            <p>{{ t(srv.description) }}</p>
            <span class="srv-link">{{ isKhmer ? 'ស្វែងយល់បន្ថែម →' : 'Explore →' }}</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- MODULE 4: FEATURED EXPERIENCES -->
    <section class="section bg-ivory">
      <div class="container">
        <span class="eyebrow">{{ isKhmer ? 'បទពិសោធន៍លេចធ្លោ' : 'Featured Experiences' }}</span>
        <h2 class="u-sec-title">
          {{ isKhmer ? 'កម្មវិធី ទីតាំង និងសេវាកម្មលេចធ្លោ' : 'Highlighted venues, programmes and platforms' }}
        </h2>

        <div class="feat-grid">
          <template v-for="item in unit.featuredExperiences" :key="item.title.en">
            <a
              v-if="item.externalUrl"
              :href="item.externalUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="feat-card"
            >
              <img :src="item.image" :alt="t(item.title)" loading="lazy" />
              <div class="feat-body">
                <span>{{ t(item.meta) }}</span>
                <h3>{{ t(item.title) }} ↗</h3>
              </div>
            </a>
            <RouterLink v-else :to="lp(item.to)" class="feat-card">
              <img :src="item.image" :alt="t(item.title)" loading="lazy" />
              <div class="feat-body">
                <span>{{ t(item.meta) }}</span>
                <h3>{{ t(item.title) }} →</h3>
              </div>
            </RouterLink>
          </template>
        </div>
      </div>
    </section>

    <!-- MODULE 5: PROOF -->
    <section class="section bg-proof">
      <div class="container">
        <span class="eyebrow light">{{ isKhmer ? 'សមិទ្ធផល និងការទទួលស្គាល់' : 'Proof & Verified Facts' }}</span>
        <div class="proof-grid">
          <div v-for="stat in unit.proof" :key="stat.value" class="proof-card">
            <strong>{{ stat.value }}</strong>
            <span>{{ t(stat.label) }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- MODULE 6: GALLERY -->
    <section class="section bg-white">
      <div class="container">
        <span class="eyebrow">{{ isKhmer ? 'វិចិត្រសាលរូបភាព' : 'Gallery' }}</span>
        <h2 class="u-sec-title">{{ isKhmer ? 'រូបភាពបរិយាកាសជាក់ស្តែង' : 'Inside this business unit' }}</h2>

        <div class="gallery-grid">
          <figure v-for="photo in unit.gallery" :key="photo.image + photo.caption.en" class="gal-figure">
            <img :src="photo.image" :alt="t(photo.caption)" loading="lazy" />
            <figcaption>{{ t(photo.caption) }}</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- MODULE 7: RELATED CONTENT -->
    <section class="section bg-ivory">
      <div class="container">
        <span class="eyebrow">{{ isKhmer ? 'អង្គភាពពាក់ព័ន្ធ' : 'Related Across Koh Slaket Group' }}</span>
        <h2 class="u-sec-title">{{ isKhmer ? 'ស្វែងយល់ពីអង្គភាពផ្សេងទៀត' : 'Continue exploring the Group' }}</h2>

        <div class="related-grid">
          <RouterLink
            v-for="rel in relatedUnits"
            :key="rel.slug"
            :to="lp(`/business-units/${rel.slug}`)"
            class="rel-card"
          >
            <span class="rel-num">Unit {{ rel.unitNumber }}</span>
            <h3>{{ t(rel.name) }}</h3>
            <p>{{ t(rel.descriptor) }}</p>
            <span class="rel-cta">{{ t(rel.ctaLabel) }} →</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- MODULE 8: CONTACT (Preselected Unit Enquiry Routed to Responsible Team) -->
    <section class="section bg-white">
      <div class="container">
        <div class="unit-contact-box">
          <div>
            <span class="eyebrow light">{{ t(unit.enquiryOwner) }}</span>
            <h2>
              {{
                isKhmer
                  ? `ទាក់ទងផ្ទាល់ទៅកាន់ ${t(unit.name)}`
                  : `Direct enquiry for ${t(unit.name)}`
              }}
            </h2>
            <p>{{ t(globalSettings.contact.responseSla) }}</p>
          </div>
          <div class="unit-contact-actions">
            <RouterLink :to="lp(`/contact/${unit.enquiryType}`)" class="btn btn-gold">
              {{ isKhmer ? 'បើកទម្រង់សំណួរអង្គភាពនេះ' : 'Open Preselected Enquiry Form' }} →
            </RouterLink>
            <a
              v-if="unit.externalUrl"
              :href="unit.externalUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-outline-ivory"
            >
              {{ t(unit.ctaLabel) }} ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.bg-ivory {
  background-color: #f7f2e8;
}

.bg-white {
  background-color: #ffffff;
}

.bg-proof {
  background-color: var(--unit-accent, #481d29);
  color: #ffffff;
}

.eyebrow.light {
  color: #e2be76;
}

.eyebrow.light::before {
  background-color: #e2be76;
}

.u-sec-title {
  font-size: clamp(1.7rem, 3vw, 2.4rem);
  color: #481d29;
  margin: 10px 0 30px;
}

.u-hero {
  position: relative;
  margin-top: calc(var(--header-offset, 94px) * -1);
  min-height: 60vh;
  display: flex;
  align-items: flex-end;
  padding: calc(var(--header-offset, 94px) + 52px) 0 60px;
  background-color: #2f121a;
  color: #ffffff;
  border-bottom: 3px solid #a67c35;
  overflow: hidden;
}

@media (max-width: 1240px) {
  .u-hero {
    padding: calc(var(--header-offset, 82px) + 42px) 0 50px;
  }
}

.u-hero-bg {
  position: absolute;
  inset: 0;
}

.u-hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.u-hero-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(39, 32, 36, 0.45) 0%, rgba(47, 18, 26, 0.92) 100%);
}

.u-hero-inner {
  position: relative;
  z-index: 2;
  max-width: 820px;
}

.u-breadcrumb {
  display: inline-flex;
  gap: 8px;
  font-size: 0.8rem;
  color: rgba(247, 242, 232, 0.82);
  margin-bottom: 18px;
  flex-wrap: wrap;
}

.u-breadcrumb a:hover {
  color: #e2be76;
}

.u-logo-pill {
  display: inline-flex;
  padding: 8px 16px;
  border-radius: 10px;
  background-color: rgba(255, 255, 255, 0.96);
  margin-bottom: 16px;
}

.u-logo-pill img {
  height: 44px;
  width: auto;
  object-fit: contain;
}

.u-hero h1 {
  font-size: clamp(1.75rem, 4.4vw, 3.4rem);
  color: #ffffff;
  margin-bottom: 10px;
  text-wrap: balance;
}

html[lang='km'] .u-hero h1 {
  font-size: clamp(1.48rem, 3.8vw, 2.7rem);
  line-height: 1.48;
}

.u-positioning {
  font-size: 1.08rem;
  font-weight: 700;
  color: #e2be76;
  margin-bottom: 12px;
}

.u-value-prop {
  font-size: 1rem;
  color: rgba(247, 242, 232, 0.92);
  margin-bottom: 24px;
}

.overview-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.ov-card {
  background-color: #ffffff;
  border: 1px solid #e4d9c5;
  border-left: 3px solid var(--unit-accent, #a67c35);
  border-radius: 12px;
  padding: 24px;
}

.ov-card h3 {
  font-size: 1.2rem;
  color: #481d29;
  margin-bottom: 8px;
}

.ov-card p {
  font-size: 0.92rem;
  color: #4a3f44;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.srv-card {
  background-color: #faf7f1;
  border: 1px solid #e4d9c5;
  border-radius: 14px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.srv-card:hover {
  transform: translateY(-4px);
  border-color: #a67c35;
}

.srv-code {
  font-size: 0.78rem;
  font-weight: 800;
  color: #a67c35;
}

.srv-card h3 {
  font-size: 1.25rem;
  color: #481d29;
}

.srv-card p {
  font-size: 0.88rem;
  color: #52464c;
}

.srv-link {
  margin-top: auto;
  padding-top: 8px;
  font-size: 0.82rem;
  font-weight: 700;
  color: #481d29;
}

.feat-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));
  gap: 22px;
}

.feat-card {
  background-color: #ffffff;
  border: 1px solid #e4d9c5;
  border-radius: 14px;
  overflow: hidden;
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.feat-card:hover {
  transform: translateY(-4px);
  border-color: #a67c35;
}

.feat-card img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

.feat-body {
  padding: 20px;
}

.feat-body span {
  font-size: 0.76rem;
  font-weight: 700;
  color: #7f5a1b;
}

.feat-body h3 {
  font-size: 1.25rem;
  color: #481d29;
  margin-top: 4px;
}

.proof-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr));
  gap: 18px;
  margin-top: 22px;
}

.proof-card {
  padding: 22px;
  border-radius: 12px;
  background-color: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(226, 190, 118, 0.35);
}

.proof-card strong {
  display: block;
  font-family: var(--font-display-en);
  font-size: 1.8rem;
  color: #e2be76;
  margin-bottom: 6px;
}

.proof-card span {
  font-size: 0.86rem;
  color: rgba(247, 242, 232, 0.9);
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr));
  gap: 18px;
}

.gal-figure {
  background-color: #faf7f1;
  border: 1px solid #e4d9c5;
  border-radius: 12px;
  overflow: hidden;
}

.gal-figure img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

.gal-figure figcaption {
  padding: 12px 16px;
  font-size: 0.84rem;
  color: #52464c;
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.rel-card {
  background-color: #ffffff;
  border: 1px solid #e4d9c5;
  border-radius: 14px;
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.rel-card:hover {
  transform: translateY(-3px);
  border-color: #a67c35;
}

.rel-num {
  font-size: 0.74rem;
  font-weight: 700;
  color: #a67c35;
}

.rel-card h3 {
  font-size: 1.2rem;
  color: #481d29;
}

.rel-card p {
  font-size: 0.84rem;
  color: #52464c;
}

.rel-cta {
  margin-top: auto;
  font-size: 0.82rem;
  font-weight: 700;
  color: #481d29;
}

.unit-contact-box {
  background: linear-gradient(135deg, #481d29 0%, #34131c 100%);
  color: #ffffff;
  border-radius: 18px;
  padding: 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}

.unit-contact-box h2 {
  font-size: clamp(1.5rem, 2.8vw, 2.15rem);
  color: #ffffff;
  margin: 10px 0 8px;
}

.unit-contact-box p {
  color: rgba(247, 242, 232, 0.86);
}

.unit-contact-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

@media (max-width: 980px) {
  .services-grid,
  .related-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .u-hero {
    min-height: 52vh;
    padding: calc(var(--header-offset, 82px) + 34px) 0 42px;
  }

  .overview-grid {
    grid-template-columns: 1fr;
  }

  .unit-contact-box {
    padding: 28px 22px;
  }
}

@media (max-width: 640px) {
  .u-hero {
    min-height: auto;
    padding: calc(var(--header-offset, 74px) + 28px) 0 38px;
  }

  .u-positioning {
    font-size: 0.96rem;
  }

  .u-value-prop {
    font-size: 0.92rem;
  }

  .services-grid,
  .related-grid {
    grid-template-columns: 1fr;
  }

  .ov-card,
  .srv-card,
  .rel-card,
  .proof-card {
    padding: 20px 18px;
  }

  .unit-contact-box {
    padding: 24px 18px;
    border-radius: 16px;
  }
}

@media (max-width: 480px) {
  .u-hero-actions .btn,
  .unit-contact-actions,
  .unit-contact-actions .btn {
    width: 100%;
  }

  .unit-contact-actions {
    flex-direction: column;
  }
}
</style>
