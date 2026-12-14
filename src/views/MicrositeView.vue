<script setup>
import { ref, computed, watch, watchEffect, nextTick, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import MicrositeLayout from '@/components/MicrositeLayout.vue'
import ShowcaseCarousel from '@/components/ShowcaseCarousel.vue'
import {
  BaseButton,
  BaseCard,
  BaseIcon,
  BasePageHero,
  BaseSectionHeader,
  BaseStoryColumns,
} from '@/components/base'
import { microsites } from '@/data/microsites'
import { coreValues } from '@/data/kohSlaket'
import { useLanguage } from '@/composables/useLanguage'
import { findNavLabel, prefersReducedMotion, setDocumentTitle } from '@/utils'

const props = defineProps({
  siteId: {
    type: String,
    required: true,
  },
})

const valueIconNames = [
  'value-harmony',
  'value-heritage',
  'value-care',
  'value-integrity',
  'value-creativity',
  'value-learning',
]

const route = useRoute()
const { t } = useLanguage()

const site = computed(() => microsites[props.siteId] || microsites['koh-slaket'])

const currentSection = computed(() => {
  const subpage = typeof route.params.subpage === 'string' ? route.params.subpage : ''
  if (subpage && site.value.sections[subpage]) return subpage

  const raw = typeof route.params.section === 'string' ? route.params.section : ''
  if (!raw) return 'home'
  if (raw === site.value.formPageKey) return 'form'
  if (raw === 'experiences' && site.value.sections['hospitality-tourism']) {
    return 'hospitality-tourism'
  }
  if (site.value.sections[raw]) return raw
  return 'home'
})

const sectionEntries = computed(() =>
  Object.entries(site.value.sections).filter(([, sec]) => sec.homePreview !== false),
)
const activeSectionData = computed(() => site.value.sections[currentSection.value] || null)

const parentSection = computed(() => {
  const key = activeSectionData.value?.parentKey
  return key && site.value.sections[key] ? { key, data: site.value.sections[key] } : null
})

const subBreadcrumbs = computed(() => {
  if (!activeSectionData.value) return []
  return [
    { label: t(site.value.name), to: site.value.basePath },
    ...(parentSection.value
      ? [
          {
            label: t(parentSection.value.data.storyTitle || parentSection.value.data.eyebrow),
            to: `${site.value.basePath}/${parentSection.value.key}`,
          },
        ]
      : []),
    { label: t(activeSectionData.value.storyTitle || activeSectionData.value.eyebrow) },
  ]
})

const activeHashId = computed(() => (route.hash ? route.hash.slice(1) : ''))

const activeBannerItem = computed(() => {
  if (!activeHashId.value || !activeSectionData.value?.items?.length) return null
  return (
    activeSectionData.value.items.find(
      (item) => item.id === activeHashId.value && item.image,
    ) || null
  )
})

const activeBannerImage = computed(
  () => activeBannerItem.value?.image || activeSectionData.value?.image || '',
)

const activeBannerAlt = computed(() =>
  activeBannerItem.value
    ? t(activeBannerItem.value.title)
    : t(activeSectionData.value?.title),
)

function scrollToHash() {
  if (!activeHashId.value || typeof document === 'undefined') return
  const targetEl = document.getElementById(activeHashId.value)
  if (targetEl) {
    targetEl.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    })
  }
}

onMounted(() => {
  nextTick(scrollToHash)
})

watch(
  () => route.hash,
  () => {
    nextTick(scrollToHash)
  },
)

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
  const matchedLabel = findNavLabel(s.nav, currentSection.value, s.formPageKey)
  const secData = activeSectionData.value
  const labelObj = matchedLabel || (secData ? secData.storyTitle || secData.title : null)
  const pageTitle = labelObj && currentSection.value !== 'home' ? `${t(labelObj)} — ` : ''
  setDocumentTitle(`${pageTitle}${t(s.name)} | ${s.domain}`)
})
</script>

<template>
  <MicrositeLayout :site="site">
    <Transition name="ms-page" mode="out-in" @after-enter="scrollToHash">
      <div :key="`${site.id}-${currentSection}`" class="ms-page-stage">
        <!-- ================================================================
             SUB-PAGE 1: DEDICATED WEBSITE HOME PAGE
             ================================================================ -->
        <template v-if="currentSection === 'home'">
      <BasePageHero
        :image="site.hero.image"
        :image-alt="t(site.name)"
        :title="t(site.hero.title)"
        :subtitle="t(site.hero.subtitle)"
        size="tall"
      >
        <template #actions>
          <BaseButton :to="site.hero.primaryAction.to" variant="hero">
            {{ t('microsite.seeMore') }}
          </BaseButton>
        </template>
      </BasePageHero>

      <!-- FLOATING OVERLAPPING TRUST & CORE VALUES BAR -->
      <section class="ms-trust-dock" :aria-label="t(site.name)">
        <div class="ms-trust-card">
          <div v-for="(val, idx) in coreValues" :key="idx" class="ms-trust-item">
            <BaseIcon :name="valueIconNames[idx] || 'value-harmony'" class="ms-trust-icon" />
            <h3 class="ms-trust-title">{{ t(val.title) }}</h3>
            <p class="ms-trust-desc">{{ t(val.behaviour) }}</p>
          </div>
        </div>
      </section>

      <ShowcaseCarousel
        v-if="site.showcaseSlides?.length"
        :slides="site.showcaseSlides"
        :label="t(site.name)"
      />

      <!-- FEATURED SECTIONS PREVIEW -->
      <section
        v-for="([secKey, sec], idx) in sectionEntries"
        :key="secKey"
        class="ms-section"
        :class="{ 'alt-surface': idx % 2 === 1 }"
      >
        <div class="container">
          <BaseSectionHeader variant="ornament" :title="t(sec.storyTitle || sec.title)" />

          <BaseStoryColumns :section="sec" />

          <div class="ms-editorial-footer">
            <BaseButton :to="`${site.basePath}/${secKey}`" variant="story">
              {{ t('microsite.seeMore') }}
            </BaseButton>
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
            <BaseButton :to="site.ctaButton.to" variant="primary-on-dark" arrow>
              {{ t(site.ctaButton.label) }}
            </BaseButton>
          </div>
        </div>
      </section>
    </template>

    <!-- ================================================================
         SUB-PAGE 2: DEDICATED CONTENT PAGE (Programmes / Films / Music / Wellness...)
         ================================================================ -->
    <template v-else-if="activeSectionData">
      <BasePageHero
        :image="activeBannerImage"
        :image-alt="activeBannerAlt"
        :title="t(activeSectionData.title)"
        :subtitle="t(activeSectionData.lead)"
        :breadcrumbs="subBreadcrumbs"
        size="medium"
      />

      <section class="ms-section">
        <div class="container">
          <BaseSectionHeader
            variant="ornament"
            :title="t(activeSectionData.storyTitle || activeSectionData.title)"
          />

          <BaseStoryColumns :section="activeSectionData" detailed />

          <div v-if="activeSectionData.items?.length" class="ms-directory-grid">
            <BaseCard
              v-for="item in activeSectionData.items"
              :key="item.code"
              :id="item.id || ''"
              :group-id="item.groupId || ''"
              :badge="item.code"
              :title="t(item.title)"
              :description="t(item.description)"
              :image="item.image || ''"
              :to="item.to || null"
              :cta-label="t('microsite.seeMore')"
              aspect-ratio="4/3"
              size="compact"
              :highlighted="Boolean(item.id && activeHashId === item.id)"
            />
          </div>

          <div class="ms-sub-actions">
            <BaseButton
              v-if="parentSection"
              :to="`${site.basePath}/${parentSection.key}`"
              variant="ghost"
              back
            >
              {{ t(parentSection.data.storyTitle || parentSection.data.title) }}
            </BaseButton>
            <BaseButton v-else :to="site.basePath" variant="ghost" back>
              {{ t('microsite.backToHome', { site: t(site.name) }) }}
            </BaseButton>

            <BaseButton
              v-if="activeSectionData.externalUrl"
              :href="activeSectionData.externalUrl"
              external
              variant="primary"
              arrow
            >
              {{ t(activeSectionData.externalLabel || site.ctaButton.label) }}
            </BaseButton>
            <BaseButton
              v-else
              :to="activeSectionData.to || site.ctaButton.to"
              variant="primary"
              arrow
            >
              {{ t(activeSectionData.to ? activeSectionData.actionLabel || site.ctaButton.label : site.ctaButton.label) }}
            </BaseButton>
          </div>
        </div>
      </section>
    </template>

    <!-- ================================================================
         SUB-PAGE 3: DEDICATED ACTION / FORM PAGE (Visit / Admissions / Booking / Register)
         ================================================================ -->
    <template v-else-if="currentSection === 'form'">
      <BasePageHero
        :image="site.hero.image"
        :image-alt="t(site.name)"
        :title="t(site.form.title)"
        :subtitle="t(site.form.lead)"
        :breadcrumbs="[
          { label: t(site.name), to: site.basePath },
          { label: t(site.form.eyebrow) },
        ]"
        size="compact"
      />

      <section class="ms-section">
        <div class="container ms-form-grid">
          <div class="ms-form-card">
            <div v-if="submitted" class="ms-thank-you">
              <span class="ms-eyebrow">{{ t('form.received') }}</span>
              <h2>{{ t('form.thankYouTitle', { site: t(site.name) }) }}</h2>
              <p>{{ t('form.thankYouBody') }}</p>
              <BaseButton variant="primary" @click="submitted = false">
                {{ t('form.sendAnother') }}
              </BaseButton>
            </div>

            <form v-else class="ms-form" @submit.prevent="handleSubmit">
              <div class="ms-field">
                <label for="ms-topic">{{ t('form.topic') }}</label>
                <select id="ms-topic" v-model="formState.topic" required>
                  <option v-for="opt in site.form.options" :key="opt.value" :value="opt.value">
                    {{ t(opt.label) }}
                  </option>
                </select>
              </div>

              <div class="ms-field-row">
                <div class="ms-field">
                  <label for="ms-name">{{ t('form.fullName') }}</label>
                  <input
                    id="ms-name"
                    v-model="formState.name"
                    type="text"
                    required
                    :placeholder="t('form.fullNamePlaceholder')"
                  />
                </div>
                <div class="ms-field">
                  <label for="ms-phone">{{ t('form.phone') }}</label>
                  <input
                    id="ms-phone"
                    v-model="formState.phone"
                    type="tel"
                    placeholder="+855 ..."
                  />
                </div>
              </div>

              <div class="ms-field">
                <label for="ms-email">{{ t('form.email') }}</label>
                <input
                  id="ms-email"
                  v-model="formState.email"
                  type="email"
                  required
                  placeholder="name@example.com"
                />
              </div>

              <div class="ms-field">
                <label for="ms-msg">{{ t('form.message') }}</label>
                <textarea
                  id="ms-msg"
                  v-model="formState.message"
                  rows="4"
                  required
                  :placeholder="t('form.messagePlaceholder')"
                ></textarea>
              </div>

              <BaseButton type="submit" variant="primary" arrow>
                {{ t(site.form.submitLabel) }}
              </BaseButton>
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
            <p class="ms-info-note">{{ t('form.directNote') }}</p>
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

/* ==========================================================================
   FLOATING OVERLAPPING TRUST & CORE VALUES BAR
   ========================================================================== */
.ms-trust-dock {
  position: relative;
  z-index: 6;
  margin-top: -54px;
  padding: 0 24px 12px;
}

.ms-trust-card {
  max-width: 1260px;
  margin: 0 auto;
  background-color: #ffffff;
  border-radius: 6px;
  padding: 30px 16px;
  box-shadow: 0 18px 46px rgba(39, 32, 36, 0.1);
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
}

.ms-trust-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 4px 14px;
}

.ms-trust-icon {
  width: 34px;
  height: 34px;
  color: var(--site-accent);
  margin-bottom: 12px;
  flex-shrink: 0;
}

.ms-trust-title {
  font-family: var(--font-body-en);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--site-ink);
  line-height: 1.35;
  margin-bottom: 8px;
}

html[lang='km'] .ms-trust-title {
  font-family: var(--font-body-km);
  font-size: 0.84rem;
  font-weight: 700;
  letter-spacing: 0;
  text-transform: none;
}

.ms-trust-desc {
  font-size: 0.76rem;
  line-height: 1.55;
  color: var(--site-ink-muted);
  max-width: 185px;
}

html[lang='km'] .ms-trust-desc {
  font-size: 0.8rem;
  line-height: 1.72;
}

/* ==========================================================================
   SECTIONS & CARDS
   ========================================================================== */
.ms-section {
  padding: 76px 0;
}

.ms-section.alt-surface {
  background-color: var(--site-alt-bg);
}

.ms-editorial-footer {
  display: flex;
  justify-content: center;
  margin-top: 42px;
}

/* CTA BANNER */
.ms-cta-banner {
  background-color: var(--site-primary-deep);
  color: #ffffff;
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
   SUB-PAGE DIRECTORY & ACTIONS
   ========================================================================== */
.ms-directory-grid {
  max-width: 1260px;
  margin: 56px auto 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  row-gap: 36px;
  column-gap: 22px;
}

.ms-sub-actions {
  max-width: 1260px;
  margin: 52px auto 0;
  padding-top: 24px;
  border-top: 1px solid color-mix(in oklab, var(--site-primary, #481d29) 10%, transparent);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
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
  border-radius: var(--radius-md);
  padding: 34px;
  box-shadow: 0 12px 32px rgba(39, 32, 36, 0.07);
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

@media (max-width: 1080px) {
  .ms-trust-card {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    row-gap: 28px;
  }

  .ms-directory-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }
}

@media (max-width: 960px) {
  .ms-section {
    padding: 56px 0;
  }

  .ms-cta-banner {
    padding: 34px 28px;
  }

  .ms-form-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .ms-section {
    padding: 44px 0;
  }

  .ms-directory-grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .ms-sub-actions {
    margin-top: 36px;
    padding-top: 18px;
    flex-direction: column-reverse;
    align-items: stretch;
  }

  .ms-trust-dock {
    margin-top: -32px;
    padding: 0 16px 8px;
  }

  .ms-trust-card {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 24px;
    padding: 24px 10px;
  }

  .ms-trust-item {
    padding: 4px 8px;
  }

  .ms-field-row {
    grid-template-columns: 1fr;
  }

  .ms-field input,
  .ms-field select,
  .ms-field textarea {
    font-size: 16px;
  }

  .ms-cta-banner {
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
    padding: 28px 22px;
  }

  .ms-form-card,
  .ms-info-card {
    padding: 24px 20px;
  }
}

@media (max-width: 420px) {
  .ms-trust-card {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding: 20px 8px;
    row-gap: 20px;
  }

  .ms-trust-desc {
    font-size: 0.72rem;
  }

  .ms-cta-banner :deep(.base-btn) {
    width: 100%;
  }
}
</style>
