<script setup>
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { BaseBreadcrumb, BaseSectionHeader } from '@/components/base'
import CentralEnquiryForm from '@/components/CentralEnquiryForm.vue'
import { divisions, getDivisionBySlug } from '@/data/divisionsData'
import { useLanguage } from '@/composables/useLanguage'
import { applyPageSeo } from '@/utils/seo'

const route = useRoute()
const { lang, t, localizedPath } = useLanguage()

const division = computed(() => getDivisionBySlug(String(route.params.slug)) || divisions[0])

const relatedList = computed(() =>
  (division.value.relatedDivisions || [])
    .map((slug) => getDivisionBySlug(slug))
    .filter(Boolean),
)

watchEffect(() => {
  const d = division.value
  applyPageSeo({
    title: `${t(d.name)} — ${t(d.brandName)}`,
    description: t(d.heroValueProp),
    path: localizedPath(`/divisions/${d.slug}`),
    lang: lang.value,
    image: d.heroImage,
  })
})
</script>

<template>
  <div class="division-detail">
    <!-- 1. HERO -->
    <section class="div-hero">
      <div class="div-hero-bg" aria-hidden="true">
        <img :src="division.heroImage" :alt="t(division.name)" />
        <div class="div-hero-scrim"></div>
      </div>

      <div class="container div-hero-inner">
        <BaseBreadcrumb
          :items="[
            { label: lang === 'km' ? 'ទំព័រដើម' : 'Home', to: localizedPath('/') },
            { label: lang === 'km' ? 'ផ្នែកអាជីវកម្ម' : 'Our Divisions', to: localizedPath('/divisions') },
            { label: t(division.name) },
          ]"
          variant="dark"
        />

        <div v-if="division.logo" class="brand-logos">
          <img :src="division.logo" :alt="t(division.brandName)" />
          <img v-if="division.secondaryLogo" :src="division.secondaryLogo" alt="Davitra Media" />
        </div>

        <span class="member-badge">
          {{ division.code }} · {{ lang === 'km' ? 'ផ្នែកមួយនៃ កោះស្លាកែត គ្រុប' : 'Division of Koh Slaket Group' }}
        </span>
        <h1>{{ t(division.name) }}</h1>
        <p class="div-sub-brand">{{ t(division.brandName) }}</p>
        <p class="div-value-prop">{{ t(division.heroValueProp) }}</p>

        <div class="hero-cta">
          <a
            v-if="division.heroCta.externalUrl"
            :href="division.heroCta.externalUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-gold"
          >
            {{ t(division.heroCta.label) }} ↗
          </a>
          <RouterLink v-else :to="localizedPath(division.heroCta.path)" class="btn btn-gold">
            {{ t(division.heroCta.label) }} →
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 2. OVERVIEW (Purpose, Audience, Role in Group, Key Differentiator) -->
    <section class="section surface-white">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'ទិដ្ឋភាពទូទៅ' : 'Division Overview'"
          :title="t(division.brandName)"
        />
        <div class="overview-grid">
          <article class="ov-card">
            <h3>{{ lang === 'km' ? 'គោលបំណង' : 'Purpose' }}</h3>
            <p>{{ t(division.overview.purpose) }}</p>
          </article>
          <article class="ov-card">
            <h3>{{ lang === 'km' ? 'អតិថិជនគោលដៅ' : 'Who We Serve' }}</h3>
            <p>{{ t(division.overview.audience) }}</p>
          </article>
          <article class="ov-card">
            <h3>{{ lang === 'km' ? 'តួនាទីក្នុង កោះស្លាកែត គ្រុប' : 'Role Within the Group' }}</h3>
            <p>{{ t(division.overview.roleInGroup) }}</p>
          </article>
          <article class="ov-card">
            <h3>{{ lang === 'km' ? 'ចំណុចលេចធ្លោ' : 'Key Differentiator' }}</h3>
            <p>{{ t(division.overview.differentiator) }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- OPTIONAL: HDC 3 Pillars / 5 Service Areas / Strategic Goals alignment (Section 2 Governance) -->
    <section v-if="division.frameworkAlignment" class="section surface-ivory">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'រចនាសម្ព័ន្ធប្រតិបត្តិការ HDC' : 'Unified HDC Architecture'"
          :title="t(division.frameworkAlignment.title)"
        />
        <p class="framework-intro">{{ t(division.frameworkAlignment.intro) }}</p>
        <div class="layers-grid">
          <article v-for="layer in division.frameworkAlignment.layers" :key="layer.step" class="layer-card">
            <span class="layer-step">{{ layer.step }}</span>
            <h3>{{ t(layer.label) }}</h3>
            <ul>
              <li v-for="item in layer.items" :key="item.en">{{ t(item) }}</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <!-- 3. SERVICES (3 to 6 service cards with short benefits) -->
    <section class="section" :class="division.frameworkAlignment ? 'surface-white' : 'surface-ivory'">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'សេវាកម្ម និងកម្មវិធី' : 'Services & Programmes'"
          :title="lang === 'km' ? 'អ្វីដែលយើងផ្តល់ជូន' : 'Core Offerings and Benefits'"
        />
        <div class="services-grid">
          <article v-for="(svc, idx) in division.services" :key="svc.title.en" class="svc-card">
            <span class="svc-num">0{{ idx + 1 }}</span>
            <h3>{{ t(svc.title) }}</h3>
            <p>{{ t(svc.benefit) }}</p>
            <RouterLink v-if="svc.path" :to="localizedPath(svc.path)" class="svc-link">
              {{ lang === 'km' ? 'មើលព័ត៌មានលម្អិត' : 'Learn More' }} →
            </RouterLink>
          </article>
        </div>
      </div>
    </section>

    <!-- 4. FEATURED EXPERIENCES -->
    <section class="section surface-white">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'បទពិសោធន៍អាទិភាព' : 'Featured Experiences'"
          :title="lang === 'km' ? 'កម្មវិធី និងទីតាំងសំខាន់ៗ' : 'Priority Programmes, Venues & Productions'"
        />
        <div class="featured-grid">
          <template v-for="feat in division.featuredExperiences" :key="feat.title.en">
            <a
              v-if="feat.externalUrl"
              :href="feat.externalUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="featured-link-card"
            >
              <strong>{{ t(feat.title) }}</strong>
              <span>↗</span>
            </a>
            <RouterLink
              v-else
              :to="localizedPath(feat.path)"
              class="featured-link-card"
            >
              <strong>{{ t(feat.title) }}</strong>
              <span>→</span>
            </RouterLink>
          </template>
        </div>
      </div>
    </section>

    <!-- 5. PROOF (Metrics, Testimonial, Partners) -->
    <section class="section surface-burgundy">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'សមិទ្ធផល និងការជឿទុកចិត្ត' : 'Proof & Recognition'"
          :title="lang === 'km' ? 'ផលប៉ះពាល់ជាក់ស្តែង និងដៃគូសហការ' : 'Milestones, Partners & Feedback'"
        />
        <div class="metrics-grid">
          <div v-for="m in division.proof.metrics" :key="m.label.en" class="metric-box">
            <strong>{{ m.value }}</strong>
            <span>{{ t(m.label) }}</span>
          </div>
        </div>

        <div class="proof-split">
          <blockquote class="proof-quote">
            <p>“{{ t(division.proof.testimonial.quote) }}”</p>
            <footer>— {{ t(division.proof.testimonial.author) }}</footer>
          </blockquote>

          <div class="proof-partners">
            <h4>{{ lang === 'km' ? 'ដៃគូ និងបណ្តាញសហការ' : 'Key Partners & Networks' }}</h4>
            <ul>
              <li v-for="p in division.proof.partners" :key="p.en">{{ t(p) }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. GALLERY -->
    <section class="section surface-ivory">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'វិចិត្រសាលរូបភាព' : 'Curated Gallery'"
          :title="lang === 'km' ? 'ទិដ្ឋភាពជាក់ស្តែង' : 'Inside This Division'"
        />
        <div class="gallery-grid">
          <figure v-for="img in division.gallery" :key="img.src" class="gallery-item">
            <img :src="img.src" :alt="t(img.caption)" loading="lazy" />
            <figcaption>{{ t(img.caption) }}</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- 7. RELATED GROUP EXPERIENCES -->
    <section class="section surface-white">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'ផ្នែកផ្សេងទៀតនៃក្រុមហ៊ុន' : 'Related Group Experiences'"
          :title="lang === 'km' ? 'ស្វែងយល់ពីផ្នែកអាជីវកម្មផ្សេងទៀត' : 'Explore Connected Divisions'"
        />
        <div class="related-grid">
          <RouterLink
            v-for="rel in relatedList"
            :key="rel.slug"
            :to="localizedPath(`/divisions/${rel.slug}`)"
            class="related-card"
          >
            <span>{{ rel.code }} · {{ t(rel.brandName) }}</span>
            <h3>{{ t(rel.name) }}</h3>
            <p>{{ t(rel.homepageSummary) }}</p>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 8. DIVISION-SPECIFIC CONTACT & ENQUIRY ROUTING -->
    <section class="section surface-ivory">
      <div class="container contact-narrow">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'ទំនាក់ទំនងផ្នែកនេះ' : 'Division Enquiry'"
          :title="lang === 'km' ? 'ផ្ញើសំណួរទៅក្រុមការងារទទួលខុសត្រូវ' : `Enquire About ${t(division.brandName)}`"
        />
        <CentralEnquiryForm :initial-type="division.enquiryType" compact />
      </div>
    </section>
  </div>
</template>

<style scoped>
.surface-white { background-color: #ffffff; }
.surface-ivory { background-color: var(--brand-ivory); }
.surface-burgundy { background-color: var(--brand-burgundy-deep); color: #ffffff; }
.surface-burgundy :deep(.base-section-header h2) { color: #ffffff; }

.div-hero {
  position: relative;
  min-height: 460px;
  display: flex;
  align-items: flex-end;
  padding: 68px 0 56px;
  color: #ffffff;
  background-color: #240d14;
  border-bottom: 3px solid var(--brand-gold-btn);
  overflow: hidden;
}

.div-hero-bg {
  position: absolute;
  inset: 0;
}

.div-hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.45;
}

.div-hero-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(36, 13, 20, 0.55) 0%, rgba(36, 13, 20, 0.92) 100%);
}

.div-hero-inner {
  position: relative;
  z-index: 2;
  max-width: 860px;
}

.brand-logos {
  display: inline-flex;
  gap: 12px;
  padding: 8px 14px;
  border-radius: 10px;
  background-color: rgba(255, 255, 255, 0.96);
  margin: 14px 0;
}

.brand-logos img {
  height: 44px;
  width: auto;
  object-fit: contain;
}

.member-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: var(--radius-pill);
  border: 1px solid rgba(226, 190, 118, 0.6);
  color: var(--brand-gold-light);
  font-size: 0.78rem;
  font-weight: 700;
  margin-bottom: 10px;
}

.div-hero h1 {
  font-size: clamp(2rem, 4.2vw, 3.2rem);
  color: #ffffff;
}

.div-sub-brand {
  color: var(--brand-gold-light);
  font-weight: 600;
  font-size: 1.04rem;
  margin: 6px 0 12px;
}

.div-value-prop {
  color: rgba(255, 255, 255, 0.92);
  font-size: 1.04rem;
  max-width: 720px;
  margin-bottom: 22px;
}

.overview-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.ov-card {
  background-color: var(--brand-ivory);
  border: 1px solid var(--brand-border);
  border-top: 3px solid var(--brand-gold-btn);
  border-radius: var(--radius-sm);
  padding: 24px;
}

.ov-card h3 {
  font-size: 1.15rem;
  color: var(--brand-burgundy-deep);
  margin-bottom: 8px;
}

.ov-card p {
  font-size: 0.94rem;
  color: var(--brand-charcoal-muted);
}

.framework-intro {
  max-width: 820px;
  margin: -14px auto 32px;
  text-align: center;
  color: var(--brand-charcoal-muted);
}

.layers-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.layer-card {
  background-color: #ffffff;
  border: 1px solid var(--brand-border);
  border-top: 3px solid var(--brand-burgundy-deep);
  border-radius: var(--radius-sm);
  padding: 24px;
}

.layer-step {
  font-family: var(--font-display-en);
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--brand-gold);
}

.layer-card h3 {
  font-size: 1.1rem;
  color: var(--brand-burgundy-deep);
  margin: 6px 0 12px;
}

.layer-card ul {
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 0.88rem;
  color: var(--brand-charcoal-muted);
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.svc-card {
  background-color: #ffffff;
  border: 1px solid var(--brand-border);
  border-radius: var(--radius-sm);
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  box-shadow: var(--shadow-soft);
}

.svc-num {
  font-family: var(--font-display-en);
  font-weight: 700;
  color: var(--brand-gold);
}

.svc-card h3 {
  font-size: 1.14rem;
  color: var(--brand-burgundy-deep);
}

.svc-card p {
  font-size: 0.9rem;
  color: var(--brand-charcoal-muted);
  flex: 1;
}

.svc-link {
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--brand-burgundy-deep);
  margin-top: 6px;
}

.featured-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.featured-link-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  background-color: var(--brand-ivory);
  border: 1px solid var(--brand-border-strong);
  border-radius: var(--radius-sm);
  color: var(--brand-burgundy-deep);
  font-size: 1rem;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.featured-link-card:hover {
  background-color: var(--brand-gold-tint);
  transform: translateY(-2px);
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 28px;
}

.metric-box {
  background-color: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(226, 190, 118, 0.35);
  border-radius: var(--radius-sm);
  padding: 20px;
  text-align: center;
}

.metric-box strong {
  display: block;
  font-family: var(--font-display-en);
  font-size: 1.65rem;
  color: var(--brand-gold-light);
}

.metric-box span {
  font-size: 0.84rem;
  color: rgba(255, 255, 255, 0.88);
}

.proof-split {
  display: grid;
  grid-template-columns: 1.3fr 0.9fr;
  gap: 24px;
}

.proof-quote,
.proof-partners {
  background-color: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(226, 190, 118, 0.28);
  border-radius: var(--radius-sm);
  padding: 24px;
}

.proof-quote p {
  font-family: var(--font-display-en);
  font-size: 1.15rem;
  margin-bottom: 10px;
}

.proof-quote footer {
  font-size: 0.84rem;
  color: var(--brand-gold-light);
}

.proof-partners h4 {
  color: var(--brand-gold-light);
  margin-bottom: 10px;
  font-size: 1rem;
}

.proof-partners ul {
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 0.9rem;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.gallery-item {
  background-color: #ffffff;
  border: 1px solid var(--brand-border);
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.gallery-item img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

.gallery-item figcaption {
  padding: 12px 16px;
  font-size: 0.86rem;
  color: var(--brand-charcoal-muted);
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.related-card {
  background-color: var(--brand-ivory);
  border: 1px solid var(--brand-border);
  border-radius: var(--radius-sm);
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.related-card span {
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--brand-gold);
}

.related-card h3 {
  font-size: 1.1rem;
  color: var(--brand-burgundy-deep);
}

.related-card p {
  font-size: 0.86rem;
  color: var(--brand-charcoal-muted);
}

.contact-narrow {
  max-width: 820px;
}

@media (max-width: 900px) {
  .overview-grid,
  .layers-grid,
  .services-grid,
  .featured-grid,
  .metrics-grid,
  .proof-split,
  .gallery-grid,
  .related-grid {
    grid-template-columns: 1fr;
  }
}
</style>
