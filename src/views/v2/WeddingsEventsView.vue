<script setup>
import { watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import { preWeddingCategories } from '@/data/cms/resortExperiencesMedia'
import { useSiteLocale } from '@/composables/useSiteLocale'
import MediaCategoryGallery from '@/components/MediaCategoryGallery.vue'

import heroWeddingImg from '@/assets/images/press/28-nov-2026/06.webp'
import catWeddingImg from '@/assets/images/press/28-nov-2026/08.webp'
import catCorporateImg from '@/assets/images/mice/mice-hero.webp'
import catBirthdayImg from '@/assets/images/Food & Beverage/2. LotusPond (done)/LotusPond Restaurant/IMG_0031.webp'
import catFamilyImg from '@/assets/images/Food & Beverage/5. Kompingpouy Ler (done)/Kamping Pouy/6.webp'
import catBanquetImg from '@/assets/images/harmony-hall/hall-01.webp'

const { isKhmer, t, lp } = useSiteLocale()

const eventCategories = [
  {
    id: 'weddings-engagements',
    image: catWeddingImg,
    title: {
      en: 'Weddings & Engagements',
      km: 'ពិធីមង្គលការ និងពិធីភ្ជាប់ពាក្យ',
    },
    desc: {
      en: 'Timeless Khmer wedding traditions, lakeside engagement ceremonies and grand receptions surrounded by tropical gardens.',
      km: 'ពិធីមង្គលការប្រពៃណីខ្មែរ ពិធីភ្ជាប់ពាក្យមាត់ទឹក និងពិធីជប់លៀងអាពាហ៍ពិពាហ៍ដ៏ឧឡារិកក្នុងសួនធម្មជាតិ។',
    },
    to: '/contact/wedding',
  },
  {
    id: 'corporate-staff-parties',
    image: catCorporateImg,
    title: {
      en: 'Corporate Events & Staff Parties',
      km: 'កម្មវិធីក្រុមហ៊ុន និងពិធីជប់លៀងបុគ្គលិក',
    },
    desc: {
      en: 'Conferences, team retreats, annual appreciation dinners and company celebrations with full AV and resort hospitality.',
      km: 'សន្និសីទ កិច្ចប្រជុំ ដំណើរកម្សាន្តក្រុមការងារ និងពិធីជប់លៀងប្រចាំឆ្នាំសម្រាប់បុគ្គលិក ជាមួយសម្ភារៈសោតទស្សន៍ពេញលេញ។',
    },
    to: '/contact/event',
  },
  {
    id: 'birthday-anniversary',
    image: catBirthdayImg,
    title: {
      en: 'Birthday & Anniversary Celebrations',
      km: 'ពិធីខួបកំណើត និងខួបអាពាហ៍ពិពាហ៍',
    },
    desc: {
      en: 'Warm evening settings by the lotus pond and garden pavilions crafted for milestone birthdays and couple anniversaries.',
      km: 'បរិយាកាសដ៏កក់ក្តៅនាពេលល្ងាចក្បែរស្រះឈូក និងសាលាសួនច្បារ សម្រាប់ខួបកំណើត និងខួបអាពាហ៍ពិពាហ៍ដ៏មានន័យ។',
    },
    to: '/contact/event',
  },
  {
    id: 'family-private-gatherings',
    image: catFamilyImg,
    title: {
      en: 'Family & Private Gatherings',
      km: 'ការជួបជុំគ្រួសារ និងពិធីឯកជន',
    },
    desc: {
      en: 'Intimate lakeside pavilions and private dining spaces designed for reunions, blessings and cherished family moments.',
      km: 'សាលាមាត់ទឹក និងទីកន្លែងឯកជនដ៏ស្ងប់ស្ងាត់ សម្រាប់ការជួបជុំគ្រួសារ ពិធីសូត្រមន្ត និងពេលវេលាដ៏មានតម្លៃ។',
    },
    to: '/contact/event',
  },
  {
    id: 'banquets-special-events',
    image: catBanquetImg,
    title: {
      en: 'Banquets & Special Events',
      km: 'ពិធីលៀងសាយភោជន៍ និងកម្មវិធីពិសេស',
    },
    desc: {
      en: 'Spacious banquet halls and open-air grounds ready for gala dinners, institutional receptions and cultural showcases.',
      km: 'សាលពិធីដ៏ធំទូលាយ និងទីធ្លាធម្មជាតិ សម្រាប់ពិធីលៀងសាយភោជន៍ផ្លូវការ ពិធីស្វាគមន៍ស្ថាប័ន និងកម្មវិធីវប្បធម៌។',
    },
    to: '/contact/event',
  },
]

watchEffect(() => {
  if (typeof document !== 'undefined') {
    const pageName = isKhmer.value
      ? 'ពិធីមង្គលការ កម្មវិធី និងការប្រារព្ធពិធី'
      : 'Weddings, Events & Celebrations'
    document.title = `${pageName} — ${t(globalSettings.brand.name)}`
  }
})
</script>

<template>
  <div class="v2-page we-page">
    <!-- 1. HERO BANNER -->
    <section class="we-hero">
      <div class="we-hero-bg" aria-hidden="true">
        <img
          :src="heroWeddingImg"
          :alt="isKhmer ? 'ពិធីមង្គលការ កម្មវិធី និងការប្រារព្ធពិធី នៅរមណីយដ្ឋាន កោះស្លាកែត' : 'Weddings, Events & Celebrations at Koh Slaket Lifestyle Resort'"
        />
        <div class="we-hero-scrim"></div>
      </div>

      <div class="container we-hero-inner">
        <nav class="we-breadcrumb" aria-label="Breadcrumb">
          <RouterLink :to="lp('')">{{ t(globalSettings.brand.name) }}</RouterLink>
          <span>/</span>
          <span>{{ isKhmer ? 'ពិធីមង្គលការ និងកម្មវិធី' : 'Weddings & Events' }}</span>
        </nav>

        <span class="we-kicker">
          {{ isKhmer ? 'រមណីយដ្ឋាន កោះស្លាកែត · ពិធីមង្គលការ និងកម្មវិធី' : 'Koh Slaket Lifestyle Resort · Weddings & Events' }}
        </span>

        <h1>
          {{
            isKhmer
              ? 'ពិធីមង្គលការ កម្មវិធី និងការប្រារព្ធពិធី'
              : 'Weddings, Events & Celebrations'
          }}
        </h1>

        <p class="we-hero-lead">
          {{
            isKhmer
              ? 'ប្រារព្ធពេលវេលាដ៏វិសេសវិសាលក្នុងជីវិតនៅរមណីយដ្ឋាន កោះស្លាកែត ជាទីកន្លែងដែលមន្តស្នេហ៍វប្បធម៌ខ្មែររួមបញ្ចូលជាមួយសម្រស់ធម្មជាតិដ៏ស្រស់បំព្រង។'
              : "Celebrate life's special moments at Koh Slaket Lifestyle Resort, where Khmer cultural charm meets the beauty of nature."
          }}
        </p>

        <div class="we-hero-actions">
          <RouterLink :to="lp('/contact/event')" class="btn btn-gold">
            {{ isKhmer ? 'រៀបចំកម្មវិធីរបស់អ្នក' : 'Plan Your Event' }} →
          </RouterLink>
          <RouterLink :to="{ path: lp('/contact/wedding'), query: { request: 'quotation' } }" class="btn btn-outline-ivory">
            {{ isKhmer ? 'ស្នើសុំសម្រង់តម្លៃ' : 'Request a Quotation' }}
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 2. EDITORIAL INTRODUCTION -->
    <section class="section we-intro-section">
      <div class="container we-intro-box">
        <span class="we-section-eyebrow">
          {{ isKhmer ? 'ទីតាំងពិសេស និងសេវាកម្មបត់បែន' : 'Distinctive Venues & Tailored Hospitality' }}
        </span>
        <h2>
          {{
            isKhmer
              ? 'រៀបចំគ្រប់កម្មវិធីដ៏មានន័យឱ្យសមស្របតាមតម្រូវការរបស់អ្នក'
              : 'Crafted Around Every Occasion'
          }}
        </h2>
        <p class="we-intro-p">
          {{
            isKhmer
              ? 'ប្រារព្ធពេលវេលាដ៏វិសេសវិសាលក្នុងជីវិតនៅរមណីយដ្ឋាន កោះស្លាកែត ជាទីកន្លែងដែលមន្តស្នេហ៍វប្បធម៌ខ្មែររួមបញ្ចូលជាមួយសម្រស់ធម្មជាតិ។'
              : "Celebrate life's special moments at Koh Slaket Lifestyle Resort, where Khmer cultural charm meets the beauty of nature."
          }}
        </p>
        <p class="we-intro-p">
          {{
            isKhmer
              ? 'ចាប់ពីការជួបជុំគ្រួសារដ៏ស្និទ្ធស្នាល រហូតដល់ពិធីមង្គលការដ៏ឧឡារិក កម្មវិធីក្រុមហ៊ុន និងពិធីជប់លៀងបុគ្គលិក យើងផ្តល់ជូននូវទីតាំងដ៏លេចធ្លោ និងការរៀបចំម្ហូបអាហារដ៏បត់បែន ស្របតាមកម្មវិធីពិសេសរបស់អ្នក។'
              : 'From intimate family gatherings to grand wedding celebrations, corporate events and staff parties, we offer distinctive venues and flexible dining arrangements tailored to your special occasion.'
          }}
        </p>
      </div>
    </section>

    <!-- 3. EVENT CATEGORIES (5 DEDICATED CELEBRATION TYPES) -->
    <section class="section we-categories-section">
      <div class="container">
        <header class="we-sec-head">
          <span class="we-section-eyebrow">
            {{ isKhmer ? 'ប្រភេទកម្មវិធី' : 'Event Categories' }}
          </span>
          <h2>
            {{
              isKhmer
                ? 'កម្មវិធី និងពិធីប្រារព្ធដែលយើងរៀបចំជូន'
                : 'Occasions We Host at Koh Slaket'
            }}
          </h2>
        </header>

        <div class="we-cat-grid">
          <article
            v-for="cat in eventCategories"
            :key="cat.id"
            class="we-cat-card"
          >
            <div class="we-cat-media">
              <img :src="cat.image" :alt="t(cat.title)" loading="lazy" decoding="async" />
            </div>
            <div class="we-cat-body">
              <h3>{{ t(cat.title) }}</h3>
              <p>{{ t(cat.desc) }}</p>
              <RouterLink :to="lp(cat.to)" class="we-cat-link">
                {{ isKhmer ? 'សាកសួរព័ត៌មាន' : 'Enquire Now' }} →
              </RouterLink>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 4. PRE-WEDDING & COMMERCIAL PHOTOGRAPHY -->
    <section id="pre-wedding-photography" class="section we-prewedding-section">
      <div class="container">
        <MediaCategoryGallery
          :eyebrow="{ en: 'Photography & Heritage Backdrops', km: 'វិចិត្រសាលរូបភាពពិធីមង្គលការ និងពាណិជ្ជកម្ម' }"
          :title="{ en: 'Pre-Wedding & Commercial Photography', km: 'ការថតរូប Pre-Wedding និងពាណិជ្ជកម្ម' }"
          :categories="preWeddingCategories"
        />
      </div>
    </section>

    <!-- 7. CALL-TO-ACTION BANNER (ALL 3 REQUIRED CTAs) -->
    <section class="section we-cta-section">
      <div class="container">
        <div class="we-cta-box">
          <span class="we-cta-kicker">
            {{ isKhmer ? 'ចាប់ផ្តើមរៀបចំកម្មវិធីពិសេសរបស់អ្នក' : 'Begin Planning Your Celebration' }}
          </span>
          <h2>
            {{
              isKhmer
                ? 'ត្រៀមខ្លួនរៀបចំពិធីមង្គលការ ឬកម្មវិធីរបស់អ្នកនៅកោះស្លាកែតហើយឬនៅ?'
                : 'Ready to Plan Your Wedding or Event at Koh Slaket?'
            }}
          </h2>
          <p>
            {{
              isKhmer
                ? 'ក្រុមការងាររៀបចំកម្មវិធីរបស់យើងរីករាយនឹងពិភាក្សាអំពីទីតាំង ម៉ឺនុយអាហារ និងសម្រង់តម្លៃដែលសមស្របបំផុតសម្រាប់កម្មវិធីរបស់អ្នក។'
                : 'Our dedicated events team will be delighted to arrange a venue visit, discuss tailored dining options and prepare a customized quotation for your occasion.'
            }}
          </p>

          <div class="we-cta-actions">
            <RouterLink :to="lp('/contact/event')" class="btn btn-gold">
              {{ isKhmer ? 'រៀបចំកម្មវិធីរបស់អ្នក' : 'Plan Your Event' }}
            </RouterLink>
            <RouterLink
              :to="{ path: lp('/contact/wedding'), query: { request: 'quotation' } }"
              class="btn btn-outline-ivory"
            >
              {{ isKhmer ? 'ស្នើសុំសម្រង់តម្លៃ' : 'Request a Quotation' }}
            </RouterLink>
            <RouterLink
              :to="{ path: lp('/contact/event'), query: { team: 'events' } }"
              class="btn btn-outline-ivory"
            >
              {{ isKhmer ? 'ទាក់ទងក្រុមការងារកម្មវិធី' : 'Contact Our Events Team' }}
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.we-page {
  position: relative;
}

/* HERO */
.we-hero {
  position: relative;
  min-height: min(76svh, max(380px, 46vw));
  display: flex;
  align-items: flex-end;
  padding: calc(var(--header-offset, 74px) + 54px) 0 56px;
  background-color: #2f121a;
  color: #ffffff;
  border-bottom: 3px solid #a67c35;
  overflow: hidden;
}

.we-hero-bg {
  position: absolute;
  inset: 0;
}

.we-hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 34%;
}

.we-hero-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(24, 9, 14, 0.24) 0%,
    rgba(24, 9, 14, 0.34) 48%,
    rgba(32, 11, 18, 0.84) 100%
  );
}

.we-hero-inner {
  position: relative;
  z-index: 2;
  max-width: 860px;
  text-shadow: 0 2px 18px rgba(0, 0, 0, 0.45);
}

.we-breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: rgba(247, 242, 232, 0.84);
  margin-bottom: 14px;
  flex-wrap: wrap;
}

.we-breadcrumb a {
  color: #e8ca89;
}

.we-kicker {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #e8ca89;
  margin-bottom: 10px;
}

html[lang='km'] .we-kicker {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.88rem;
}

.we-hero h1 {
  font-size: clamp(2rem, 4.4vw, 3.35rem);
  color: #ffffff;
  line-height: 1.14;
  margin: 0 0 14px;
}

html[lang='km'] .we-hero h1 {
  line-height: 1.48;
  font-size: clamp(1.65rem, 3.6vw, 2.55rem);
}

.we-hero-lead {
  font-size: clamp(0.98rem, 1.5vw, 1.14rem);
  color: rgba(247, 242, 232, 0.94);
  line-height: 1.72;
  max-width: 720px;
  margin: 0 0 26px;
}

.we-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

/* SECTION HEADINGS */
.we-section-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: #8a6424;
  margin-bottom: 10px;
}

.we-section-eyebrow::before,
.we-section-eyebrow::after {
  content: '';
  width: 22px;
  height: 1.5px;
  background-color: #a67c35;
}

html[lang='km'] .we-section-eyebrow {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.88rem;
}

.we-sec-head {
  text-align: center;
  max-width: 760px;
  margin: 0 auto 40px;
}

.we-sec-head h2,
.we-intro-box h2 {
  font-size: clamp(1.6rem, 3vw, 2.35rem);
  color: #481d29;
  line-height: 1.24;
  margin: 0;
}

html[lang='km'] .we-sec-head h2,
html[lang='km'] .we-intro-box h2 {
  line-height: 1.54;
}

/* INTRO SECTION */
.we-intro-section {
  background-color: #faf6ee;
}

.we-intro-box {
  max-width: 820px;
  text-align: center;
}

.we-intro-box h2 {
  margin-bottom: 18px;
}

.we-intro-p {
  font-size: clamp(0.96rem, 1.35vw, 1.08rem);
  color: #3d3136;
  line-height: 1.85;
  margin: 0 auto 14px;
}

.we-intro-p:last-child {
  margin-bottom: 0;
}

/* EVENT CATEGORIES (5 CARDS) */
.we-categories-section {
  background-color: #ffffff;
}

.we-cat-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 24px;
}

.we-cat-card {
  grid-column: span 2;
  display: flex;
  flex-direction: column;
  border-radius: 18px;
  overflow: hidden;
  background: linear-gradient(180deg, #ffffff 0%, #faf6ee 100%);
  border: 1px solid #e6dac3;
  box-shadow: 0 12px 30px rgba(72, 29, 41, 0.07);
  transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
}

/* Balance 5 cards cleanly: 3 on top row, 2 centered/wide on bottom row */
.we-cat-card:nth-child(4),
.we-cat-card:nth-child(5) {
  grid-column: span 3;
}

.we-cat-card:hover {
  transform: translateY(-4px);
  border-color: #c59b49;
  box-shadow: 0 20px 44px rgba(72, 29, 41, 0.13);
}

.we-cat-media {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background-color: #ede4d3;
}

.we-cat-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.we-cat-card:hover .we-cat-media img {
  transform: scale(1.04);
}

.we-cat-body {
  padding: 22px 22px 24px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.we-cat-body h3 {
  font-size: 1.18rem;
  color: #481d29;
  margin: 0 0 10px;
  line-height: 1.32;
}

html[lang='km'] .we-cat-body h3 {
  line-height: 1.56;
}

.we-cat-body p {
  font-size: 0.92rem;
  color: #52464c;
  line-height: 1.72;
  margin: 0 0 16px;
  flex: 1;
}

.we-cat-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.84rem;
  font-weight: 700;
  color: #8a6424;
  transition: color 0.2s ease, transform 0.2s ease;
}

.we-cat-link:hover {
  color: #481d29;
  transform: translateX(2px);
}

/* PRE-WEDDING & COMMERCIAL PHOTOGRAPHY */
.we-prewedding-section {
  background-color: #f6efe2;
  border-top: 1px solid rgba(166, 124, 53, 0.2);
  border-bottom: 1px solid rgba(166, 124, 53, 0.2);
}

/* CTA BANNER */
.we-cta-section {
  background-color: #faf6ee;
}

.we-cta-box {
  padding: clamp(34px, 5vw, 56px) clamp(22px, 4vw, 48px);
  border-radius: 24px;
  background: linear-gradient(150deg, #481d29 0%, #34121c 100%);
  border: 1.5px solid rgba(201, 160, 83, 0.55);
  box-shadow:
    0 24px 60px rgba(38, 11, 20, 0.24),
    inset 0 0 0 8px rgba(72, 29, 41, 0.4),
    inset 0 0 0 9px rgba(201, 160, 83, 0.24);
  text-align: center;
  color: #f7f2e8;
}

.we-cta-kicker {
  display: inline-block;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #e8ca89;
  margin-bottom: 10px;
}

html[lang='km'] .we-cta-kicker {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.88rem;
}

.we-cta-box h2 {
  font-size: clamp(1.5rem, 3vw, 2.25rem);
  color: #ffffff;
  margin: 0 auto 14px;
  max-width: 720px;
  line-height: 1.28;
}

html[lang='km'] .we-cta-box h2 {
  line-height: 1.54;
}

.we-cta-box p {
  font-size: 0.96rem;
  color: rgba(247, 242, 232, 0.88);
  max-width: 680px;
  margin: 0 auto 28px;
  line-height: 1.76;
}

.we-cta-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
}

/* RESPONSIVE */
@media (max-width: 768px) {
  .we-cat-grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .we-cat-card,
  .we-cat-card:nth-child(4),
  .we-cat-card:nth-child(5) {
    grid-column: span 1;
  }

  .we-section-eyebrow::before,
  .we-section-eyebrow::after {
    display: none;
  }

  .we-hero-actions .btn,
  .we-cta-actions .btn {
    width: 100%;
  }
}
</style>
