<script setup>
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { brand, businesses, getBusinessBySlug } from '@/data/kohSlaket'
import { useLanguage } from '@/composables/useLanguage'

const route = useRoute()
const { lang, t } = useLanguage()

const biz = computed(() => getBusinessBySlug(route.params.slug) || businesses[0])

const siblingBusinesses = computed(() =>
  businesses.filter((b) => b.slug !== biz.value.slug),
)

watchEffect(() => {
  if (biz.value) {
    document.title = `${biz.value.name} — ${brand.wordmark} Group`
  }
})
</script>

<template>
  <div class="detail-page">
    <!-- BUSINESS HERO: Leads with business identity, endorsement in secondary position (p. 4 & 7) -->
    <section class="detail-hero">
      <div class="detail-hero-bg" aria-hidden="true">
        <img :src="biz.image" :alt="biz.name" />
        <div class="detail-hero-scrim"></div>
      </div>

      <div class="container detail-hero-inner">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <RouterLink to="/">
            {{ lang === 'km' ? '← ទំព័រដើម កោះស្លាកែត' : '← Koh Slakèt Hub' }}
          </RouterLink>
          <span>/</span>
          <RouterLink to="/businesses">
            {{ lang === 'km' ? 'អាជីវកម្មរបស់យើង' : 'Our Businesses' }}
          </RouterLink>
          <span>/</span>
          <span>{{ biz.pillarNumber }} · {{ t(biz.pillarLabel) }}</span>
        </nav>

        <div v-if="biz.logo" class="detail-brand-logo" :class="`surface-${biz.logoSurface || 'light'}`">
          <img :src="biz.logo" :alt="`${biz.name} logo`" />
        </div>

        <div class="hero-badges">
          <span class="endorsement-pill">{{ t(brand.endorsement) }}</span>
          <span v-if="biz.featured" class="priority-badge">{{ t(biz.featuredLabel) }}</span>
        </div>

        <h1>{{ biz.name }}</h1>
        <p v-if="lang === 'km'" class="hero-km">{{ biz.nameKm }}</p>
        <p class="hero-offer">{{ t(biz.coreOffer) }}</p>

        <div class="hero-cta">
          <RouterLink
            :to="{ path: '/contact', query: { business: biz.slug } }"
            class="btn btn-gold"
          >
            {{ t(biz.nextAction) }}
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- INVITATION & AUDIENCE BAR -->
    <section class="invitation-bar">
      <div class="container inv-bar-grid">
        <div>
          <span class="bar-label">{{ lang === 'km' ? 'ការអញ្ជើញ' : 'Experience' }}</span>
          <p class="bar-quote">“{{ t(biz.invitation) }}”</p>
        </div>
        <div>
          <span class="bar-label">
            {{ lang === 'km' ? 'សម្រាប់អតិថិជនគោលដៅ' : 'Designed for' }}
          </span>
          <p class="bar-audience">{{ t(biz.audience) }}</p>
        </div>
      </div>
    </section>

    <!-- OFFERINGS & PROGRAMMES -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">{{ biz.pillarNumber }} · {{ t(biz.pillarLabel) }}</span>
          <h2>
            {{
              lang === 'km'
                ? 'សេវាកម្ម និងកម្មវិធីសំខាន់ៗ'
                : 'Key offerings and programmes'
            }}
          </h2>
        </div>

        <div
          class="offerings-detail-grid"
          :class="{ single: biz.offerings.length === 1, two: biz.offerings.length === 2 }"
        >
          <article v-for="off in biz.offerings" :key="off.code" class="detail-card">
            <span class="code-badge">{{ off.code }}</span>
            <h3>{{ t(off.title) }}</h3>
            <p class="card-desc">{{ t(off.description) }}</p>

            <ul v-if="off.subItems?.length" class="sub-list">
              <li v-for="(item, idx) in off.subItems" :key="idx">{{ t(item) }}</li>
            </ul>
          </article>
        </div>

        <p v-if="biz.note" class="official-note">{{ t(biz.note) }}</p>

        <!-- NEXT ACTION CARD -->
        <div class="ceremonial-frame next-action-box">
          <div class="ceremonial-frame-outer">
            <div class="ceremonial-frame-inner next-action-inner">
              <div>
                <span class="eyebrow">{{ t(brand.endorsement) }}</span>
                <h3>{{ biz.name }}</h3>
                <p>{{ t(biz.nextAction) }}</p>
              </div>
              <RouterLink
                :to="{ path: '/contact', query: { business: biz.slug } }"
                class="btn btn-gold"
              >
                {{ lang === 'km' ? 'ផ្ញើសំណួរឥឡូវនេះ' : 'Enquire now' }} →
              </RouterLink>
            </div>
          </div>
        </div>

        <!-- OTHER BUSINESSES -->
        <div class="other-section">
          <h3>
            {{
              lang === 'km'
                ? 'ស្វែងយល់ពីអាជីវកម្មផ្សេងទៀតនៃកោះស្លាកែត'
                : 'More from Koh Slakèt Group'
            }}
          </h3>
          <div class="other-grid">
            <RouterLink
              v-for="other in siblingBusinesses"
              :key="other.slug"
              :to="`/businesses/${other.slug}`"
              class="other-card"
            >
              <span class="other-pillar">{{ other.pillarNumber }} · {{ t(other.pillarLabel) }}</span>
              <strong>{{ other.name }}</strong>
              <span>{{ t(other.nextAction) }} →</span>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.detail-hero {
  position: relative;
  min-height: 62vh;
  display: flex;
  align-items: flex-end;
  padding: 140px 0 68px;
  background-color: var(--brand-burgundy);
  color: var(--brand-ivory);
  border-bottom: 3px solid var(--brand-gold);
  overflow: hidden;
}

.detail-hero-bg {
  position: absolute;
  inset: 0;
}

.detail-hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.42;
}

.detail-hero-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(72, 29, 41, 0.65) 0%,
    rgba(54, 20, 30, 0.92) 100%
  );
}

.detail-hero-inner {
  position: relative;
  z-index: 2;
  max-width: 820px;
}

.breadcrumb {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 0.84rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 16px;
}

.breadcrumb a:hover {
  color: var(--brand-gold-light);
}

.detail-brand-logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 18px;
  border-radius: 12px;
  background-color: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(242, 204, 120, 0.55);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.25);
  margin-bottom: 18px;
}

.detail-brand-logo.surface-dark {
  background-color: rgba(36, 9, 19, 0.92);
}

.detail-brand-logo img {
  max-height: 62px;
  max-width: 210px;
  width: auto;
  height: auto;
  object-fit: contain;
}

.hero-badges {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.endorsement-pill {
  padding: 4px 11px;
  border-radius: 3px;
  border: 1px solid rgba(166, 124, 53, 0.75);
  background-color: rgba(54, 20, 30, 0.7);
  color: var(--brand-gold-light);
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.08em;
}

.detail-hero h1 {
  font-size: clamp(2.2rem, 4.6vw, 3.6rem);
  color: var(--brand-ivory);
  margin-bottom: 8px;
}

.hero-km {
  color: var(--brand-gold-light);
  font-size: 1.05rem;
  margin-bottom: 12px;
}

.hero-offer {
  font-size: 1.06rem;
  color: rgba(255, 255, 255, 0.94);
  max-width: 680px;
  margin-bottom: 26px;
}

.invitation-bar {
  background-color: var(--brand-ivory-deep);
  border-bottom: 1px solid var(--brand-border);
  padding: 28px 0;
}

.inv-bar-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 32px;
}

.bar-label {
  display: block;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--brand-gold);
  margin-bottom: 6px;
}

html[lang='km'] .bar-label {
  text-transform: none;
  letter-spacing: 0.02em;
  font-size: 0.84rem;
}

.bar-quote {
  font-family: var(--font-display-en);
  font-size: 1.35rem;
  color: var(--brand-burgundy);
}

html[lang='km'] .bar-quote {
  font-family: var(--font-body-km);
  font-size: 1.02rem;
  font-weight: 600;
}

.bar-audience {
  color: var(--brand-charcoal);
  font-size: 0.96rem;
}

.section-head {
  margin-bottom: 36px;
}

.section-head h2 {
  font-size: clamp(1.85rem, 3.2vw, 2.55rem);
  color: var(--brand-burgundy);
  margin-top: 10px;
}

.offerings-detail-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
  margin-bottom: 28px;
}

.offerings-detail-grid.single {
  grid-template-columns: 1fr;
}

.offerings-detail-grid.two {
  grid-template-columns: repeat(2, 1fr);
}

.detail-card {
  background-color: var(--brand-ivory-light);
  border: 1px solid var(--brand-border);
  border-top: 3px solid var(--brand-gold);
  border-radius: var(--radius-sm);
  padding: 28px;
  box-shadow: var(--shadow-soft);
}

.code-badge {
  display: inline-block;
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--brand-gold);
  margin-bottom: 8px;
}

.detail-card h3 {
  font-size: 1.4rem;
  color: var(--brand-burgundy);
  margin-bottom: 10px;
}

.card-desc {
  font-size: 0.94rem;
  color: var(--brand-charcoal-muted);
}

.sub-list {
  list-style: none;
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px solid var(--brand-border);
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 10px;
}

.sub-list li {
  position: relative;
  padding: 10px 12px 10px 26px;
  background-color: var(--brand-ivory);
  border: 1px solid var(--brand-border);
  border-radius: 4px;
  font-size: 0.88rem;
  color: var(--brand-charcoal);
}

.sub-list li::before {
  content: '';
  position: absolute;
  left: 12px;
  top: 18px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--brand-gold);
}

.official-note {
  background-color: var(--brand-gold-tint);
  border-left: 3px solid var(--brand-gold);
  padding: 14px 18px;
  font-size: 0.88rem;
  color: var(--brand-burgundy);
  margin-bottom: 36px;
}

.next-action-box {
  margin: 36px 0 64px;
}

.next-action-inner {
  padding: 34px 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}

.next-action-inner h3 {
  font-size: 1.75rem;
  color: var(--brand-ivory);
  margin: 8px 0 6px;
}

.next-action-inner p {
  color: rgba(255, 255, 255, 0.92);
}

.other-section h3 {
  font-size: 1.65rem;
  color: var(--brand-burgundy);
  margin-bottom: 22px;
}

.other-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.other-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 20px 22px;
  background-color: var(--brand-ivory-light);
  border: 1px solid var(--brand-border);
  border-radius: var(--radius-sm);
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.other-card:hover {
  border-color: var(--brand-gold);
  transform: translateY(-3px);
}

.other-pillar {
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--brand-gold);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

html[lang='km'] .other-pillar {
  text-transform: none;
  letter-spacing: 0.02em;
}

.other-card strong {
  font-family: var(--font-display-en);
  font-size: 1.2rem;
  color: var(--brand-burgundy);
}

.other-card span:last-child {
  font-size: 0.82rem;
  color: var(--brand-charcoal-muted);
}

@media (max-width: 900px) {
  .inv-bar-grid,
  .offerings-detail-grid,
  .offerings-detail-grid.two,
  .other-grid {
    grid-template-columns: 1fr;
  }

  .next-action-inner {
    padding: 26px 22px;
  }
}
</style>
