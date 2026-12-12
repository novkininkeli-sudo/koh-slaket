<script setup>
import { watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import { brand, businesses, brandInvitations, stories } from '@/data/kohSlaket'
import { useLanguage } from '@/composables/useLanguage'

const { lang, t } = useLanguage()

watchEffect(() => {
  document.title =
    lang.value === 'km'
      ? `${brand.wordmarkKm} — ${brand.tagline.km}`
      : `${brand.wordmark} Group — ${brand.tagline.en}`
})
</script>

<template>
  <div class="home-page">
    <!-- OFFICIAL FRAMED CEREMONIAL HERO (Brand Guidelines p. 1, 5, 6, 7) -->
    <section class="hero">
      <div class="hero-photo" aria-hidden="true">
        <img :src="brand.heroImage" alt="" />
        <div class="hero-scrim"></div>
      </div>

      <div class="container hero-container">
        <div class="ceremonial-frame hero-frame">
          <div class="ceremonial-frame-outer">
            <div class="ceremonial-frame-inner hero-inner">
              <!-- Master lockup with generous clear space -->
              <div class="master-wordmark">{{ brand.wordmark }}</div>

              <!-- Homepage headline: Harmony in Life / សុខដុមរមនាក្នុងជីវិត on separate lines -->
              <h1 class="hero-headline">
                <template v-if="lang === 'km'">
                  <span class="headline-primary font-km-display">{{ brand.tagline.km }}</span>
                  <span class="headline-secondary">{{ brand.tagline.en }}</span>
                </template>
                <template v-else>
                  <span class="headline-primary">{{ brand.tagline.en }}</span>
                  <span class="headline-secondary font-km">{{ brand.tagline.km }}</span>
                </template>
              </h1>

              <div class="gold-rule" aria-hidden="true"></div>

              <!-- Official Group Launch Copy (Brand Guidelines p. 7) -->
              <p class="hero-copy">{{ t(brand.launchCopy) }}</p>

              <!-- Required Primary CTA: Explore Our Businesses -->
              <div class="hero-actions">
                <RouterLink to="/businesses" class="btn btn-gold">
                  {{ t(brand.primaryCta) }}
                </RouterLink>
                <RouterLink to="/about" class="btn btn-outline-ivory">
                  {{ lang === 'km' ? 'អំពីក្រុមអាជីវកម្ម' : 'About Koh Slakèt Group' }}
                </RouterLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- GROUP INTRODUCTION & VALUE PROPOSITION -->
    <section class="section intro-section">
      <div class="container intro-grid">
        <div class="intro-left">
          <span class="eyebrow">
            {{ lang === 'km' ? 'អត្តសញ្ញាណម៉ាក' : 'Our Shared Purpose' }}
          </span>
          <h2>
            {{ lang === 'km' ? 'ទុកពេលសម្រាប់អ្វីដែលមានតម្លៃក្នុងជីវិត' : 'Make time for what matters' }}
          </h2>
          <p class="intro-lead">{{ t(brand.groupIntro) }}</p>
        </div>

        <div class="intro-card">
          <div class="intro-block">
            <span class="block-label">{{ lang === 'km' ? 'ចក្ខុវិស័យ' : 'Vision' }}</span>
            <p>{{ t(brand.vision) }}</p>
          </div>
          <div class="intro-divider"></div>
          <div class="intro-block">
            <span class="block-label">{{ lang === 'km' ? 'បេសកកម្ម' : 'Mission' }}</span>
            <p>{{ t(brand.mission) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- SIX BUSINESSES ACROSS FIVE PILLARS -->
    <section class="section businesses-section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">
              {{ lang === 'km' ? 'អាជីវកម្មទាំងប្រាំមួយ' : 'Brand Architecture' }}
            </span>
            <h2>
              {{
                lang === 'km'
                  ? 'អាជីវកម្មទាំង ៦ ក្រោមដំបូលកោះស្លាកែត'
                  : 'Six businesses, one shared purpose'
              }}
            </h2>
          </div>
          <RouterLink to="/businesses" class="btn btn-outline-burgundy">
            {{ t(brand.primaryCta) }} →
          </RouterLink>
        </div>

        <div class="biz-grid">
          <article
            v-for="biz in businesses"
            :key="biz.slug"
            class="biz-card"
            :class="{ featured: biz.featured }"
          >
            <RouterLink :to="`/businesses/${biz.slug}`" class="biz-media">
              <img :src="biz.image" :alt="biz.name" loading="lazy" />
              <span class="pillar-chip">{{ biz.pillarNumber }} · {{ t(biz.pillarLabel) }}</span>
              <span v-if="biz.featured" class="priority-badge card-priority">
                {{ t(biz.featuredLabel) }}
              </span>
            </RouterLink>

            <div class="biz-body">
              <div class="biz-heading">
                <h3>
                  <RouterLink :to="`/businesses/${biz.slug}`">{{ biz.name }}</RouterLink>
                </h3>
                <p v-if="lang === 'km'" class="biz-name-km">{{ biz.nameKm }}</p>
              </div>

              <p class="biz-offer">{{ t(biz.coreOffer) }}</p>

              <div class="offering-chips">
                <span v-for="off in biz.offerings" :key="off.code" class="offering-chip">
                  {{ t(off.title) }}
                </span>
              </div>

              <div class="biz-footer">
                <RouterLink :to="`/businesses/${biz.slug}`" class="biz-action">
                  <span>{{ t(biz.nextAction) }}</span>
                  <span aria-hidden="true">→</span>
                </RouterLink>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- WARM REAL-LIFE INVITATIONS (Brand Guidelines p. 5) -->
    <section class="section invitations-section">
      <div class="container">
        <div class="invitations-head">
          <span class="eyebrow">
            {{ lang === 'km' ? 'បទពិសោធន៍ជាក់ស្តែង' : 'Experience Koh Slakèt' }}
          </span>
          <h2>{{ t(brand.valueProposition) }}</h2>
        </div>

        <div class="invitations-grid">
          <RouterLink
            v-for="inv in brandInvitations"
            :key="inv.businessSlug"
            :to="`/businesses/${inv.businessSlug}`"
            class="invitation-card"
          >
            <span class="inv-label">{{ t(inv.situation) }}</span>
            <p class="inv-quote">“{{ t(inv.text) }}”</p>
            <span class="inv-biz">{{ inv.businessName }} →</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- STORIES PREVIEW -->
    <section class="section stories-section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">{{ lang === 'km' ? 'រឿងរ៉ាវ និងវប្បធម៌' : 'Stories' }}</span>
            <h2>
              {{
                lang === 'km'
                  ? 'រឿងរ៉ាវពីអាជីវកម្ម និងសហគមន៍របស់យើង'
                  : 'Stories grounded in Khmer culture'
              }}
            </h2>
          </div>
          <RouterLink to="/stories" class="btn btn-outline-burgundy">
            {{ lang === 'km' ? 'មើលរឿងរ៉ាវទាំងអស់' : 'View all stories' }} →
          </RouterLink>
        </div>

        <div class="stories-grid">
          <article v-for="story in stories.slice(0, 3)" :key="story.id" class="story-card">
            <div class="story-media">
              <img :src="story.image" :alt="t(story.title)" loading="lazy" />
            </div>
            <div class="story-body">
              <div class="story-meta">
                <span>{{ t(story.category) }}</span>
                <span>·</span>
                <span>{{ t(story.date) }}</span>
              </div>
              <h3>{{ t(story.title) }}</h3>
              <p>{{ t(story.excerpt) }}</p>
              <RouterLink :to="`/businesses/${story.businessSlug}`" class="story-link">
                {{ story.businessName }} →
              </RouterLink>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- CONTACT CALLOUT -->
    <section class="section cta-band">
      <div class="container">
        <div class="ceremonial-frame cta-frame">
          <div class="ceremonial-frame-outer">
            <div class="ceremonial-frame-inner cta-inner">
              <div>
                <span class="eyebrow">
                  {{ lang === 'km' ? 'ទំនាក់ទំនងមកយើង' : 'Connect with Koh Slakèt Group' }}
                </span>
                <h2>
                  {{
                    lang === 'km'
                      ? 'ត្រៀមខ្លួនសម្រាប់ដំណើរទស្សនកិច្ច កម្មវិធី ឬកិច្ចសហការហើយឬនៅ?'
                      : 'Plan a visit, join a programme or partner with us'
                  }}
                </h2>
                <p>
                  {{
                    lang === 'km'
                      ? 'ក្រុមការងាររបស់យើងរីករាយនឹងណែនាំអ្នកទៅកាន់អាជីវកម្មដែលសមស្របតាមតម្រូវការរបស់អ្នក។'
                      : 'Tell us what you are looking for and our team will connect you directly with the right business.'
                  }}
                </p>
              </div>
              <RouterLink to="/contact" class="btn btn-gold">
                {{ lang === 'km' ? 'ទាក់ទងមកយើង' : 'Contact us' }}
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* HERO */
.hero {
  position: relative;
  min-height: 92vh;
  display: flex;
  align-items: center;
  padding: 120px 0 72px;
  background-color: var(--brand-burgundy);
  overflow: hidden;
}

.hero-photo {
  position: absolute;
  inset: 0;
}

.hero-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.34;
}

.hero-scrim {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    circle at center,
    rgba(72, 29, 41, 0.72) 0%,
    rgba(54, 20, 30, 0.92) 100%
  );
}

.hero-container {
  position: relative;
  z-index: 2;
}

.hero-frame {
  max-width: 920px;
  margin: 0 auto;
  background-color: rgba(72, 29, 41, 0.88);
  backdrop-filter: blur(8px);
  box-shadow: 0 24px 64px rgba(24, 9, 14, 0.45);
}

.hero-inner {
  padding: 58px 48px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.master-wordmark {
  font-family: var(--font-display-en);
  font-size: clamp(2.8rem, 6vw, 4.75rem);
  font-weight: 700;
  color: var(--brand-gold-light);
  letter-spacing: 0.015em;
  line-height: 1.05;
  margin-bottom: 14px;
}

.hero-headline {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  margin-bottom: 24px;
}

.headline-primary {
  font-size: clamp(1.65rem, 3.2vw, 2.35rem);
  color: var(--brand-ivory);
  letter-spacing: 0.06em;
  font-weight: 600;
}

.headline-secondary {
  font-size: clamp(1.05rem, 1.8vw, 1.3rem);
  color: rgba(247, 242, 232, 0.84);
  font-weight: 400;
  letter-spacing: 0.04em;
}

.gold-rule {
  width: 72px;
  height: 1px;
  background-color: var(--brand-gold);
  margin-bottom: 24px;
}

.hero-copy {
  max-width: 650px;
  font-size: 1.02rem;
  color: rgba(247, 242, 232, 0.9);
  margin-bottom: 32px;
}

.hero-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  flex-wrap: wrap;
}

/* INTRO */
.intro-section {
  background-color: var(--brand-ivory);
  border-bottom: 1px solid var(--brand-border);
}

.intro-grid {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 48px;
  align-items: center;
}

.intro-left h2 {
  font-size: clamp(1.9rem, 3.4vw, 2.75rem);
  color: var(--brand-burgundy);
  margin: 12px 0 18px;
}

.intro-lead {
  color: var(--brand-charcoal);
  font-size: 1rem;
}

.intro-card {
  background-color: var(--brand-ivory-light);
  border: 1px solid var(--brand-border-strong);
  border-top: 3px solid var(--brand-gold);
  border-radius: var(--radius-sm);
  padding: 32px 34px;
  box-shadow: var(--shadow-soft);
}

.block-label {
  display: inline-block;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--brand-gold);
  margin-bottom: 8px;
}

html[lang='km'] .block-label {
  text-transform: none;
  letter-spacing: 0.02em;
  font-size: 0.86rem;
}

.intro-block p {
  font-size: 0.95rem;
  color: var(--brand-charcoal);
}

.intro-divider {
  height: 1px;
  background-color: var(--brand-border);
  margin: 22px 0;
}

/* BUSINESSES */
.businesses-section {
  background-color: var(--brand-ivory-light);
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 24px;
  margin-bottom: 44px;
  flex-wrap: wrap;
}

.section-head h2 {
  font-size: clamp(1.9rem, 3.4vw, 2.7rem);
  color: var(--brand-burgundy);
  margin-top: 10px;
}

.biz-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 26px;
}

.biz-card {
  background-color: var(--brand-ivory);
  border: 1px solid var(--brand-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-soft);
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.biz-card.featured {
  border-color: var(--brand-gold);
}

.biz-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-hover);
  border-color: var(--brand-gold);
}

.biz-media {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background-color: var(--brand-burgundy);
}

.biz-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.55s ease;
}

.biz-card:hover .biz-media img {
  transform: scale(1.04);
}

.pillar-chip {
  position: absolute;
  bottom: 12px;
  left: 12px;
  padding: 5px 10px;
  border-radius: 3px;
  background-color: rgba(72, 29, 41, 0.88);
  color: var(--brand-ivory);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.card-priority {
  position: absolute;
  top: 12px;
  right: 12px;
}

.biz-body {
  padding: 24px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.biz-heading h3 {
  font-size: 1.45rem;
  color: var(--brand-burgundy);
  margin-bottom: 4px;
}

.biz-name-km {
  font-size: 0.86rem;
  color: var(--brand-gold);
  margin-bottom: 6px;
}

.biz-offer {
  font-size: 0.9rem;
  color: var(--brand-charcoal-muted);
  margin: 8px 0 16px;
}

.offering-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-bottom: 20px;
}

.offering-chip {
  font-size: 0.75rem;
  font-weight: 500;
  padding: 4px 9px;
  border-radius: 3px;
  background-color: var(--brand-ivory-light);
  border: 1px solid var(--brand-border);
  color: var(--brand-charcoal);
}

.biz-footer {
  margin-top: auto;
  padding-top: 16px;
  border-top: 1px solid var(--brand-border);
}

.biz-action {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--brand-burgundy);
  transition: color 0.2s ease;
}

.biz-action:hover {
  color: var(--brand-gold);
}

/* INVITATIONS */
.invitations-section {
  background-color: var(--brand-burgundy);
  color: var(--brand-ivory);
}

.invitations-head {
  max-width: 780px;
  margin-bottom: 42px;
}

.invitations-head h2 {
  font-size: clamp(1.55rem, 2.8vw, 2.15rem);
  color: var(--brand-ivory);
  margin-top: 14px;
  font-weight: 500;
  line-height: 1.45;
}

.invitations-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.invitation-card {
  background-color: rgba(54, 20, 30, 0.65);
  border: 1px solid rgba(166, 124, 53, 0.42);
  border-radius: var(--radius-sm);
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition: border-color 0.25s ease, transform 0.25s ease, background-color 0.25s ease;
}

.invitation-card:hover {
  border-color: var(--brand-gold-light);
  background-color: rgba(92, 39, 54, 0.55);
  transform: translateY(-4px);
}

.inv-label {
  font-size: 0.74rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--brand-gold-light);
}

html[lang='km'] .inv-label {
  text-transform: none;
  letter-spacing: 0.02em;
  font-size: 0.84rem;
}

.inv-quote {
  font-family: var(--font-display-en);
  font-size: 1.15rem;
  line-height: 1.5;
  color: var(--brand-ivory);
}

html[lang='km'] .inv-quote {
  font-family: var(--font-body-km);
  font-size: 0.96rem;
}

.inv-biz {
  margin-top: auto;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--brand-gold-light);
}

/* STORIES */
.stories-section {
  background-color: var(--brand-ivory);
}

.stories-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 26px;
}

.story-card {
  background-color: var(--brand-ivory-light);
  border: 1px solid var(--brand-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.story-media {
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.story-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.story-body {
  padding: 24px;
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

.story-body h3 {
  font-size: 1.3rem;
  color: var(--brand-burgundy);
  margin-bottom: 10px;
  line-height: 1.35;
}

.story-body p {
  font-size: 0.9rem;
  color: var(--brand-charcoal-muted);
  margin-bottom: 18px;
}

.story-link {
  margin-top: auto;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--brand-burgundy);
}

.story-link:hover {
  color: var(--brand-gold);
}

/* CTA BAND */
.cta-band {
  background-color: var(--brand-ivory-deep);
}

.cta-inner {
  padding: 44px 48px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  flex-wrap: wrap;
}

.cta-inner h2 {
  font-size: clamp(1.6rem, 3vw, 2.3rem);
  color: var(--brand-ivory);
  margin: 12px 0 10px;
  max-width: 660px;
}

.cta-inner p {
  color: rgba(247, 242, 232, 0.84);
  max-width: 600px;
  font-size: 0.95rem;
}

@media (max-width: 1024px) {
  .biz-grid,
  .stories-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .invitations-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .hero-inner {
    padding: 36px 22px;
  }

  .intro-grid,
  .biz-grid,
  .invitations-grid,
  .stories-grid {
    grid-template-columns: 1fr;
  }

  .cta-inner {
    padding: 32px 24px;
  }
}
</style>
