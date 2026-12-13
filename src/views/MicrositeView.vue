<script setup>
import { ref, computed, watch, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import MicrositeLayout from '@/components/MicrositeLayout.vue'
import { microsites } from '@/data/microsites'
import { useLanguage } from '@/composables/useLanguage'

const props = defineProps({
  siteId: {
    type: String,
    required: true,
  },
})

const route = useRoute()
const { lang, t } = useLanguage()

const site = computed(() => microsites[props.siteId] || microsites['koh-slaket'])

const currentSection = computed(() => {
  const raw = typeof route.params.section === 'string' ? route.params.section : ''
  if (!raw) return 'home'
  if (raw === site.value.formPageKey) return 'form'
  if (site.value.sections[raw]) return raw
  return 'home'
})

const sectionEntries = computed(() => Object.entries(site.value.sections))
const activeSectionData = computed(() => site.value.sections[currentSection.value] || null)

const formState = ref({
  topic: '',
  name: '',
  phone: '',
  email: '',
  message: '',
})
const submitted = ref(false)

watch(
  () => [props.siteId, currentSection.value],
  () => {
    submitted.value = false
    formState.value = {
      topic: site.value.form.options[0]?.value || '',
      name: '',
      phone: '',
      email: '',
      message: '',
    }
  },
  { immediate: true },
)

function handleSubmit() {
  submitted.value = true
}

watchEffect(() => {
  const s = site.value
  const navMatch = s.nav.find((n) => {
    if (currentSection.value === 'home') return n.path === ''
    if (currentSection.value === 'form') return n.key === s.formPageKey
    return n.key === currentSection.value
  })
  const pageTitle = navMatch && currentSection.value !== 'home' ? `${t(navMatch.label)} — ` : ''
  document.title = `${pageTitle}${t(s.name)} | ${s.domain}`
})
</script>

<template>
  <MicrositeLayout :site="site">
    <Transition name="ms-page" mode="out-in">
      <div :key="`${site.id}-${currentSection}`" class="ms-page-stage">
        <!-- ================================================================
             SUB-PAGE 1: DEDICATED WEBSITE HOME PAGE
             ================================================================ -->
        <template v-if="currentSection === 'home'">
      <section class="ms-hero">
        <div class="ms-hero-bg" aria-hidden="true">
          <img :src="site.hero.image" :alt="t(site.name)" fetchpriority="high" />
          <div class="ms-hero-scrim"></div>
        </div>

        <div class="container ms-hero-inner">
          <div v-if="site.logo" class="ms-hero-logo" :class="`surface-${site.logoSurface}`">
            <img :src="site.logo" :alt="t(site.name)" />
          </div>

          <span class="ms-eyebrow on-dark">{{ t(site.hero.eyebrow) }}</span>
          <h1>{{ t(site.hero.title) }}</h1>
          <p class="ms-hero-sub">{{ t(site.hero.subtitle) }}</p>

          <div class="ms-hero-actions">
            <RouterLink :to="site.hero.primaryAction.to" class="ms-btn ms-btn-primary">
              {{ t(site.hero.primaryAction.label) }} →
            </RouterLink>
            <RouterLink :to="site.hero.secondaryAction.to" class="ms-btn ms-btn-outline-light">
              {{ t(site.hero.secondaryAction.label) }}
            </RouterLink>
          </div>
        </div>
      </section>

      <!-- STATS BAR -->
      <section class="ms-stats-band">
        <div class="container ms-stats-grid">
          <div v-for="(stat, idx) in site.stats" :key="idx" class="ms-stat">
            <strong>{{ stat.value }}</strong>
            <span>{{ t(stat.label) }}</span>
          </div>
        </div>
      </section>

      <!-- FEATURED SECTIONS PREVIEW -->
      <section
        v-for="([secKey, sec], idx) in sectionEntries"
        :key="secKey"
        class="ms-section"
        :class="{ 'alt-surface': idx % 2 === 1 }"
      >
        <div class="container">
          <div class="ms-section-head">
            <div>
              <span class="ms-eyebrow">{{ t(sec.eyebrow) }}</span>
              <h2>{{ t(sec.title) }}</h2>
              <p class="ms-section-lead">{{ t(sec.lead) }}</p>
            </div>
            <RouterLink :to="`${site.basePath}/${secKey}`" class="ms-btn ms-btn-outline">
              {{ lang === 'km' ? 'មើលទំព័រលម្អិត' : 'Open Full Page' }} →
            </RouterLink>
          </div>

          <div class="ms-cards-grid" :class="{ two: sec.items.length === 4 }">
            <article v-for="item in sec.items" :key="item.code" class="ms-card">
              <span class="ms-card-code">{{ item.code }}</span>
              <h3>{{ t(item.title) }}</h3>
              <p>{{ t(item.description) }}</p>
            </article>
          </div>
        </div>
      </section>

      <!-- BOTTOM SITE CTA -->
      <section class="ms-section">
        <div class="container">
          <div class="ms-cta-banner">
            <div>
              <span class="ms-eyebrow on-dark">{{ t(site.form.eyebrow) }}</span>
              <h2>{{ t(site.form.title) }}</h2>
              <p>{{ t(site.form.lead) }}</p>
            </div>
            <RouterLink :to="site.ctaButton.to" class="ms-btn ms-btn-primary">
              {{ t(site.ctaButton.label) }} →
            </RouterLink>
          </div>
        </div>
      </section>
    </template>

    <!-- ================================================================
         SUB-PAGE 2: DEDICATED CONTENT PAGE (Programmes / Films / Music / Wellness...)
         ================================================================ -->
    <template v-else-if="activeSectionData">
      <section class="ms-sub-hero">
        <div class="container">
          <nav class="ms-breadcrumb" aria-label="Breadcrumb">
            <RouterLink :to="site.basePath">{{ t(site.name) }}</RouterLink>
            <span>/</span>
            <span>{{ t(activeSectionData.eyebrow) }}</span>
          </nav>
          <h1>{{ t(activeSectionData.title) }}</h1>
          <p class="ms-sub-lead">{{ t(activeSectionData.lead) }}</p>
        </div>
      </section>

      <section class="ms-section">
        <div class="container">
          <div class="ms-feature-banner">
            <img :src="activeSectionData.image" :alt="t(activeSectionData.title)" />
          </div>

          <div class="ms-cards-grid" :class="{ two: activeSectionData.items.length === 4 }">
            <article v-for="item in activeSectionData.items" :key="item.code" class="ms-card detailed">
              <span class="ms-card-code">{{ item.code }}</span>
              <h2>{{ t(item.title) }}</h2>
              <p>{{ t(item.description) }}</p>
            </article>
          </div>

          <div class="ms-sub-actions">
            <RouterLink :to="site.ctaButton.to" class="ms-btn ms-btn-primary">
              {{ t(site.ctaButton.label) }} →
            </RouterLink>
            <RouterLink :to="site.basePath" class="ms-btn ms-btn-outline">
              ← {{ lang === 'km' ? 'ត្រឡប់ទៅទំព័រដើម' : `Back to ${t(site.name)} Home` }}
            </RouterLink>
          </div>
        </div>
      </section>
    </template>

    <!-- ================================================================
         SUB-PAGE 3: DEDICATED ACTION / FORM PAGE (Visit / Admissions / Booking / Register)
         ================================================================ -->
    <template v-else-if="currentSection === 'form'">
      <section class="ms-sub-hero">
        <div class="container">
          <nav class="ms-breadcrumb" aria-label="Breadcrumb">
            <RouterLink :to="site.basePath">{{ t(site.name) }}</RouterLink>
            <span>/</span>
            <span>{{ t(site.form.eyebrow) }}</span>
          </nav>
          <h1>{{ t(site.form.title) }}</h1>
          <p class="ms-sub-lead">{{ t(site.form.lead) }}</p>
        </div>
      </section>

      <section class="ms-section">
        <div class="container ms-form-grid">
          <div class="ms-form-card">
            <div v-if="submitted" class="ms-thank-you">
              <span class="ms-eyebrow">{{ lang === 'km' ? 'បានទទួលសំណើ' : 'Request Received' }}</span>
              <h2>
                {{
                  lang === 'km'
                    ? `សូមអរគុណសម្រាប់ការទាក់ទងមក ${t(site.name)}`
                    : `Thank you for contacting ${t(site.name)}`
                }}
              </h2>
              <p>
                {{
                  lang === 'km'
                    ? 'ក្រុមការងារទទួលខុសត្រូវរបស់យើងនឹងទាក់ទងត្រឡប់ទៅវិញជាមួយព័ត៌មានលម្អិតក្នុងពេលឆាប់ៗនេះ។'
                    : 'Our dedicated team has received your enquiry and will reply shortly with clear next steps.'
                }}
              </p>
              <button type="button" class="ms-btn ms-btn-primary" @click="submitted = false">
                {{ lang === 'km' ? 'ផ្ញើសំណើថ្មី' : 'Send another request' }}
              </button>
            </div>

            <form v-else class="ms-form" @submit.prevent="handleSubmit">
              <div class="ms-field">
                <label for="ms-topic">{{ lang === 'km' ? 'ប្រធានបទ / សេវាកម្ម' : 'Area of interest' }}</label>
                <select id="ms-topic" v-model="formState.topic" required>
                  <option v-for="opt in site.form.options" :key="opt.value" :value="opt.value">
                    {{ t(opt.label) }}
                  </option>
                </select>
              </div>

              <div class="ms-field-row">
                <div class="ms-field">
                  <label for="ms-name">{{ lang === 'km' ? 'ឈ្មោះពេញ' : 'Full name' }}</label>
                  <input
                    id="ms-name"
                    v-model="formState.name"
                    type="text"
                    required
                    :placeholder="lang === 'km' ? 'បញ្ចូលឈ្មោះរបស់អ្នក' : 'Your full name'"
                  />
                </div>
                <div class="ms-field">
                  <label for="ms-phone">{{ lang === 'km' ? 'លេខទូរស័ព្ទ' : 'Phone number' }}</label>
                  <input
                    id="ms-phone"
                    v-model="formState.phone"
                    type="tel"
                    placeholder="+855 ..."
                  />
                </div>
              </div>

              <div class="ms-field">
                <label for="ms-email">{{ lang === 'km' ? 'អ៊ីមែល' : 'Email address' }}</label>
                <input
                  id="ms-email"
                  v-model="formState.email"
                  type="email"
                  required
                  placeholder="name@example.com"
                />
              </div>

              <div class="ms-field">
                <label for="ms-msg">{{ lang === 'km' ? 'ព័ត៌មានលម្អិត' : 'Message & preferred dates' }}</label>
                <textarea
                  id="ms-msg"
                  v-model="formState.message"
                  rows="4"
                  required
                  :placeholder="lang === 'km' ? 'សរសេរតម្រូវការរបស់អ្នកនៅទីនេះ...' : 'Tell us what you are looking for...'"
                ></textarea>
              </div>

              <button type="submit" class="ms-btn ms-btn-primary">
                {{ t(site.form.submitLabel) }} →
              </button>
            </form>
          </div>

          <aside class="ms-info-card">
            <div v-if="site.logo" class="ms-info-logo" :class="`surface-${site.logoSurface}`">
              <img :src="site.logo" :alt="t(site.name)" />
            </div>
            <h3>{{ t(site.name) }}</h3>
            <p class="ms-info-sub">{{ t(site.subBrand) }}</p>
            <p class="ms-info-domain">{{ site.domain }}</p>
            <hr class="ms-info-hr" />
            <p class="ms-info-note">
              {{
                lang === 'km'
                  ? 'សំណើនីមួយៗត្រូវបានបញ្ជូនផ្ទាល់ទៅកាន់ក្រុមការងារប្រចាំគេហទំព័រនេះ ដើម្បីធានាព័ត៌មានត្រឹមត្រូវ និងរហ័ស។'
                  : 'Your request goes directly to this website’s dedicated team for clear, accurate confirmation.'
              }}
            </p>
          </aside>
        </div>
      </section>
        </template>
      </div>
    </Transition>
  </MicrositeLayout>
</template>

<style scoped>
/* ==========================================================================
   SMOOTH PAGE SWITCH MOTION (Fade + Soft Float)
   ========================================================================== */
.ms-page-enter-active {
  transition:
    opacity 0.34s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.38s cubic-bezier(0.22, 1, 0.36, 1);
}

.ms-page-leave-active {
  transition:
    opacity 0.2s cubic-bezier(0.4, 0, 1, 1),
    transform 0.2s cubic-bezier(0.4, 0, 1, 1);
}

.ms-page-enter-from {
  opacity: 0;
  transform: translate3d(0, 16px, 0);
}

.ms-page-leave-to {
  opacity: 0;
  transform: translate3d(0, -10px, 0);
}

@media (prefers-reduced-motion: reduce) {
  .ms-page-enter-active,
  .ms-page-leave-active {
    transition: none;
  }
}

/* ==========================================================================
   HERO BANNER
   ========================================================================== */
.ms-hero {
  position: relative;
  min-height: 82vh;
  display: flex;
  align-items: center;
  padding: 136px 0 88px;
  background-color: var(--site-primary-deep);
  color: #ffffff;
  overflow: hidden;
}

.ms-hero-bg {
  position: absolute;
  inset: 0;
}

.ms-hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.4;
}

.ms-hero-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    115deg,
    color-mix(in oklab, var(--site-primary-deep) 92%, transparent) 0%,
    color-mix(in oklab, var(--site-primary-deep) 74%, transparent) 55%,
    color-mix(in oklab, var(--site-primary-deep) 60%, transparent) 100%
  );
}

.ms-hero-inner {
  position: relative;
  z-index: 2;
  max-width: 820px;
}

.ms-hero-logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 18px;
  border-radius: 14px;
  background-color: #ffffff;
  border: 1.5px solid rgba(255, 255, 255, 0.45);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.28);
  margin-bottom: 22px;
}

.ms-hero-logo.surface-dark {
  background-color: rgba(30, 7, 16, 0.92);
  border-color: var(--site-accent-on-dark);
}

.ms-hero-logo img {
  max-height: 58px;
  max-width: 210px;
  width: auto;
  object-fit: contain;
}

.ms-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--site-eyebrow);
  margin-bottom: 12px;
}

.ms-eyebrow::before {
  content: '';
  width: 22px;
  height: 2px;
  background-color: currentColor;
}

.ms-eyebrow.on-dark {
  color: var(--site-accent-on-dark);
}

html[lang='km'] .ms-eyebrow {
  text-transform: none;
  letter-spacing: 0.01em;
  font-size: 0.88rem;
}

.ms-hero h1 {
  font-size: clamp(2.25rem, 4.8vw, 3.85rem);
  color: #ffffff;
  line-height: 1.12;
  margin-bottom: 18px;
}

.ms-hero-sub {
  font-size: 1.06rem;
  color: rgba(255, 255, 255, 0.92);
  max-width: 660px;
  margin-bottom: 30px;
}

.ms-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

/* ==========================================================================
   BUTTONS (Themed per microsite)
   ========================================================================== */
.ms-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 13px 26px;
  border-radius: var(--radius-pill);
  font-size: 0.9rem;
  font-weight: 800;
  border: 1.5px solid transparent;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease, color 0.2s ease;
}

.ms-btn:hover {
  transform: translateY(-2px);
}

.ms-btn-primary {
  background-color: var(--site-cta-bg);
  color: var(--site-cta-ink);
  border-color: var(--site-cta-bg);
}

.ms-btn-primary:hover {
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.22);
}

.ms-btn-outline-light {
  background-color: transparent;
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.72);
}

.ms-btn-outline-light:hover {
  background-color: rgba(255, 255, 255, 0.14);
  border-color: #ffffff;
}

.ms-btn-outline {
  background-color: transparent;
  color: var(--site-primary);
  border-color: var(--site-primary);
}

.ms-btn-outline:hover {
  background-color: var(--site-cta-bg);
  border-color: var(--site-cta-bg);
  color: var(--site-cta-ink);
}

/* ==========================================================================
   STATS STRIP
   ========================================================================== */
.ms-stats-band {
  background-color: var(--site-card-bg);
  border-bottom: 1.5px solid var(--site-border);
  padding: 28px 0;
}

.ms-stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.ms-stat {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 6px 12px;
  border-left: 3px solid var(--site-accent-soft);
}

.ms-stat strong {
  font-family: var(--font-display-en);
  font-size: 1.65rem;
  color: var(--site-primary);
  line-height: 1.15;
}

.ms-stat span {
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--site-ink-muted);
}

/* ==========================================================================
   SECTIONS & CARDS
   ========================================================================== */
.ms-section {
  padding: 76px 0;
}

.ms-section.alt-surface {
  background-color: var(--site-alt-bg);
  border-top: 1px solid var(--site-border);
  border-bottom: 1px solid var(--site-border);
}

.ms-section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
  margin-bottom: 36px;
}

.ms-section-head h2 {
  font-size: clamp(1.75rem, 3.2vw, 2.55rem);
  color: var(--site-primary);
  margin-bottom: 10px;
}

.ms-section-lead {
  max-width: 660px;
  font-size: 0.98rem;
  color: var(--site-ink-muted);
}

.ms-cards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.ms-cards-grid.two {
  grid-template-columns: repeat(2, 1fr);
}

.ms-card {
  background-color: var(--site-card-bg);
  border: 1.5px solid var(--site-border);
  border-top: 3px solid var(--site-accent-soft);
  border-radius: var(--radius-md);
  padding: 26px 28px;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.06);
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.ms-card:hover {
  transform: translateY(-3px);
  border-color: var(--site-accent);
}

.ms-card-code {
  display: inline-block;
  font-size: 0.76rem;
  font-weight: 800;
  color: var(--site-eyebrow);
  margin-bottom: 8px;
}

.ms-card h2,
.ms-card h3 {
  font-size: 1.32rem;
  color: var(--site-primary);
  margin-bottom: 10px;
}

.ms-card p {
  font-size: 0.94rem;
  color: var(--site-ink-muted);
}

/* CTA BANNER */
.ms-cta-banner {
  background-color: var(--site-primary-deep);
  color: #ffffff;
  border: 2px solid var(--site-accent-soft);
  border-radius: var(--radius-lg);
  padding: 42px 46px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  flex-wrap: wrap;
}

.ms-cta-banner h2 {
  font-size: clamp(1.6rem, 3vw, 2.25rem);
  color: #ffffff;
  margin-bottom: 8px;
}

.ms-cta-banner p {
  color: rgba(255, 255, 255, 0.9);
  max-width: 600px;
}

/* ==========================================================================
   SUB-PAGE HEADER & FEATURE IMAGE
   ========================================================================== */
.ms-sub-hero {
  background-color: var(--site-primary-deep);
  color: #ffffff;
  padding: 124px 0 56px;
  border-bottom: 3px solid var(--site-accent-soft);
}

.ms-breadcrumb {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--site-accent-on-dark);
  margin-bottom: 14px;
}

.ms-sub-hero h1 {
  font-size: clamp(2rem, 4vw, 3.2rem);
  color: #ffffff;
  margin-bottom: 14px;
}

.ms-sub-lead {
  max-width: 720px;
  font-size: 1.02rem;
  color: rgba(255, 255, 255, 0.92);
}

.ms-feature-banner {
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1.5px solid var(--site-border);
  aspect-ratio: 21 / 8;
  margin-bottom: 36px;
}

.ms-feature-banner img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ms-sub-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 38px;
}

/* ==========================================================================
   SITE-SPECIFIC FORM PAGE
   ========================================================================== */
.ms-form-grid {
  display: grid;
  grid-template-columns: 1.35fr 0.85fr;
  gap: 30px;
  align-items: start;
}

.ms-form-card,
.ms-info-card {
  background-color: var(--site-card-bg);
  border: 1.5px solid var(--site-border);
  border-top: 3px solid var(--site-accent-soft);
  border-radius: var(--radius-md);
  padding: 34px;
}

.ms-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.ms-field-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.ms-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.ms-field label {
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--site-ink);
}

.ms-field input,
.ms-field select,
.ms-field textarea {
  padding: 12px 14px;
  border-radius: 8px;
  border: 1.5px solid var(--site-border);
  background-color: var(--site-page-bg);
  color: var(--site-ink);
  font-size: 0.94rem;
}

.ms-field input:focus,
.ms-field select:focus,
.ms-field textarea:focus {
  outline: 2px solid var(--site-accent);
  outline-offset: 1px;
}

.ms-thank-you {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}

.ms-thank-you h2 {
  font-size: 1.75rem;
  color: var(--site-primary);
}

.ms-thank-you p {
  color: var(--site-ink-muted);
}

.ms-info-logo {
  display: inline-flex;
  padding: 10px 14px;
  border-radius: 10px;
  background-color: #ffffff;
  border: 1px solid var(--site-border);
  margin-bottom: 16px;
}

.ms-info-logo.surface-dark {
  background-color: #260b14;
}

.ms-info-logo img {
  max-height: 52px;
  max-width: 170px;
  object-fit: contain;
}

.ms-info-card h3 {
  font-size: 1.5rem;
  color: var(--site-primary);
  margin-bottom: 4px;
}

.ms-info-sub {
  font-weight: 600;
  color: var(--site-ink-muted);
  margin-bottom: 6px;
}

.ms-info-domain {
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--site-eyebrow);
}

.ms-info-hr {
  border: none;
  border-top: 1px solid var(--site-border);
  margin: 18px 0;
}

.ms-info-note {
  font-size: 0.92rem;
  color: var(--site-ink-muted);
}

@media (max-width: 960px) {
  .ms-stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .ms-cards-grid,
  .ms-cards-grid.two,
  .ms-form-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .ms-field-row {
    grid-template-columns: 1fr;
  }

  .ms-cta-banner {
    padding: 28px 22px;
  }

  .ms-form-card,
  .ms-info-card {
    padding: 24px 20px;
  }
}
</style>
