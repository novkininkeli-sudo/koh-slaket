<script setup>
import { computed, watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import { businessUnits } from '@/data/cms/businessUnits'
import { diningOutlets, experienceCategories, venues } from '@/data/cms/diningAndVenues'
import { impactPillars, aboutContent } from '@/data/cms/programmesAndPartnerships'
import { newsArticles, getUpcomingEvents } from '@/data/cms/newsEventsAndEnquiries'
import { useSiteLocale } from '@/composables/useSiteLocale'

const { isKhmer, t, lp } = useSiteLocale()

/* Section 10: Maximum 4 current cards; expired events automatically archived */
const latestUpdates = computed(() => {
  const upcoming = getUpcomingEvents().map((ev) => ({
    key: `event-${ev.slug}`,
    badge: { en: 'Upcoming Event', km: 'ព្រឹត្តិការណ៍ខាងមុខ' },
    date: ev.startDate,
    title: ev.title,
    summary: ev.summary,
    image: ev.image,
    to: `/events/${ev.slug}`,
  }))
  const news = newsArticles.map((art) => ({
    key: `news-${art.slug}`,
    badge: art.category,
    date: art.date,
    title: art.title,
    summary: art.summary,
    image: art.image,
    to: `/news/${art.slug}`,
  }))
  return [...upcoming, ...news].slice(0, 4)
})

watchEffect(() => {
  if (typeof document !== 'undefined') {
    document.title = `${t(globalSettings.brand.name)} — ${t(globalSettings.brand.tagline)}`
  }
})
</script>

<template>
  <div class="v2-home">
    <!-- 1. HERO -->
    <section class="h-hero">
      <div class="h-hero-bg" aria-hidden="true">
        <img :src="globalSettings.brand.heroImage" :alt="t(globalSettings.brand.name)" />
        <div class="h-hero-scrim"></div>
      </div>

      <div class="container h-hero-content">
        <span class="h-hero-kicker">
          {{ t(globalSettings.brand.name) }} · {{ t(globalSettings.brand.tagline) }}
        </span>
        <h1>{{ t(globalSettings.brand.homepageHeadline) }}</h1>
        <p class="h-hero-desc">{{ t(globalSettings.brand.descriptor) }}</p>

        <div class="h-hero-actions">
          <RouterLink :to="lp('/experiences')" class="btn btn-gold">
            {{ isKhmer ? 'ស្វែងយល់ពីបទពិសោធន៍' : 'Explore Experiences' }}
          </RouterLink>
          <RouterLink :to="lp('/business-units')" class="btn btn-outline-ivory">
            {{ isKhmer ? 'អង្គភាពអាជីវកម្មទាំង ៥' : 'Our Business Units' }}
          </RouterLink>
          <RouterLink :to="lp('/contact/visit')" class="btn btn-outline-ivory">
            {{ isKhmer ? 'រៀបចំដំណើរទស្សនកិច្ច' : 'Plan Your Visit' }}
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 2. GROUP INTRODUCTION -->
    <section class="section bg-ivory">
      <div class="container intro-grid">
        <div>
          <span class="eyebrow">{{ isKhmer ? 'អំពីក្រុមអាជីវកម្ម' : 'Parent Group' }}</span>
          <h2 class="sec-title">{{ t(globalSettings.brand.promise) }}</h2>
        </div>
        <div class="intro-right">
          <p>{{ t(aboutContent.story.paragraphs[0]) }}</p>
          <p>{{ t(aboutContent.story.paragraphs[2]) }}</p>
          <div class="intro-actions">
            <RouterLink :to="lp('/about/our-story')" class="btn btn-burgundy">
              {{ isKhmer ? 'អានប្រវត្តិរបស់យើង' : 'Read Our Story' }} →
            </RouterLink>
            <RouterLink :to="lp('/partnerships')" class="btn btn-outline-burgundy">
              {{ isKhmer ? 'ដៃគូសហការ និងវិនិយោគ' : 'Partner & Stakeholder Gateway' }}
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. FIVE BUSINESS UNITS (Five Equal Visual Cards) -->
    <section class="section bg-white">
      <div class="container">
        <div class="sec-head">
          <div>
            <span class="eyebrow">{{ isKhmer ? 'អង្គភាពអាជីវកម្មទាំង ៥' : 'Five Business Units' }}</span>
            <h2 class="sec-title">
              {{
                isKhmer
                  ? 'ក្រុមអាជីវកម្មតែមួយ ភ្ជាប់អង្គភាពឯកទេសទាំង ៥'
                  : 'One Group Website. Five Distinct Business Units.'
              }}
            </h2>
          </div>
          <RouterLink :to="lp('/business-units')" class="btn btn-outline-burgundy">
            {{ isKhmer ? 'មើលអង្គភាពទាំង ៥' : 'Compare All Five Units' }} →
          </RouterLink>
        </div>

        <div class="units-grid">
          <article v-for="unit in businessUnits" :key="unit.slug" class="unit-card">
            <RouterLink :to="lp(`/business-units/${unit.slug}`)" class="unit-media">
              <img :src="unit.hero.image" :alt="t(unit.hero.alt)" loading="lazy" />
              <span class="unit-num">Unit {{ unit.unitNumber }}</span>
            </RouterLink>

            <div class="unit-body">
              <h3>
                <RouterLink :to="lp(`/business-units/${unit.slug}`)">
                  {{ t(unit.name) }}
                </RouterLink>
              </h3>
              <p class="unit-descriptor">{{ t(unit.descriptor) }}</p>
              <p class="unit-benefit">{{ t(unit.benefitSummary) }}</p>

              <div class="unit-foot">
                <a
                  v-if="unit.externalUrl"
                  :href="unit.externalUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="unit-cta"
                >
                  {{ t(unit.ctaLabel) }} ↗
                </a>
                <RouterLink v-else :to="lp(`/business-units/${unit.slug}`)" class="unit-cta">
                  {{ t(unit.ctaLabel) }} →
                </RouterLink>
                <RouterLink
                  v-if="unit.externalUrl"
                  :to="lp(`/business-units/${unit.slug}`)"
                  class="unit-secondary-link"
                >
                  {{ isKhmer ? 'ទំព័រអង្គភាព' : 'Unit Profile' }}
                </RouterLink>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 4. SIGNATURE EXPERIENCES -->
    <section class="section bg-ivory">
      <div class="container">
        <div class="sec-head">
          <div>
            <span class="eyebrow">{{ isKhmer ? 'បទពិសោធន៍សំខាន់ៗ' : 'Signature Experiences' }}</span>
            <h2 class="sec-title">
              {{
                isKhmer
                  ? 'ជ្រើសរើសបទពិសោធន៍ដែលសមស្របនឹងតម្រូវការរបស់អ្នក'
                  : 'Designed around every visitor journey'
              }}
            </h2>
          </div>
          <RouterLink :to="lp('/experiences')" class="btn btn-outline-burgundy">
            {{ isKhmer ? 'មើលបទពិសោធន៍ទាំងអស់' : 'Explore All Experiences' }} →
          </RouterLink>
        </div>

        <div class="exp-grid">
          <RouterLink
            v-for="exp in experienceCategories"
            :key="exp.slug"
            :to="lp(`/experiences/${exp.slug}`)"
            class="exp-card"
          >
            <img :src="exp.image" :alt="t(exp.title)" loading="lazy" />
            <div class="exp-overlay">
              <h3>{{ t(exp.title) }}</h3>
              <p>{{ t(exp.shortDesc) }}</p>
            </div>
          </RouterLink>
          <RouterLink :to="lp('/business-units/media-entertainment')" class="exp-card">
            <img src="/images/business-davitra-media.jpg" alt="Media & Productions" loading="lazy" />
            <div class="exp-overlay">
              <h3>{{ isKhmer ? 'ផលិតកម្មភាពយន្ត និងតន្ត្រី' : 'Film & Music Media' }}</h3>
              <p>
                {{
                  isKhmer
                    ? 'សេវាផលិតភាពយន្ត បទចម្រៀងដើម និងទីតាំងថតនៅស្ទូឌីយោ កោះស្លាកែត។'
                    : 'Original Cambodian film, music production and authentic Khmer studio settings.'
                }}
              </p>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 5. FLAGSHIP DESTINATION -->
    <section class="section bg-burgundy">
      <div class="container flagship-grid">
        <div class="flagship-media">
          <img src="/images/hero-koh-slaket.jpg" alt="Koh Slaket Lifestyle Resort in Kien Svay" loading="lazy" />
        </div>
        <div class="flagship-body">
          <span class="eyebrow light">{{ isKhmer ? 'គោលដៅធំរបស់ក្រុមអាជីវកម្ម' : 'Flagship Destination' }}</span>
          <h2 class="sec-title light">{{ isKhmer ? 'រមណីយដ្ឋាន កោះស្លាកែត' : 'Koh Slaket Lifestyle Resort' }}</h2>
          <p class="flagship-lead">{{ t(globalSettings.brand.destinationStatement) }}</p>
          <p class="flagship-desc">
            {{
              isKhmer
                ? 'ស្ថិតនៅស្រុកកៀនស្វាយ ខេត្តកណ្តាល លើផ្ទៃដីប្រមាណ ១០០,០០០ ម៉ែត្រការ៉េ (ចម្ងាយប្រមាណ ២០ នាទីពីភ្នំពេញ) រួមមានខ្ចូសលើទឹក សាលប្រារព្ធពិធី ភោជនីយដ្ឋានទាំង ៦ ការស្នាក់នៅ ទីធ្លាបៃតង និងសុខុមាលភាព។'
                : 'Located in Kien Svay, Kandal across approximately 100,000 m² (approx. 20 minutes from Phnom Penh), featuring floating huts, Khmer architecture, ceremony halls, recreation lawns, lakeside accommodation and wellness spaces.'
            }}
          </p>

          <div class="flagship-stats">
            <div>
              <strong>~100,000 m²</strong>
              <span>{{ isKhmer ? 'ផ្ទៃដីធម្មជាតិ និងទឹក' : 'Nature & Waterways' }}</span>
            </div>
            <div>
              <strong>~20 min</strong>
              <span>{{ isKhmer ? 'ពីរាជធានីភ្នំពេញ' : 'From Phnom Penh' }}</span>
            </div>
            <div>
              <strong>6</strong>
              <span>{{ isKhmer ? 'ភោជនីយដ្ឋាន និងកាហ្វេ' : 'Dining Outlets' }}</span>
            </div>
          </div>

          <div class="flagship-actions">
            <RouterLink :to="lp('/contact/visit')" class="btn btn-gold">
              {{ isKhmer ? 'រៀបចំដំណើរទស្សនកិច្ច' : 'Plan Your Visit' }}
            </RouterLink>
            <RouterLink :to="lp('/business-units/lifestyle-resort')" class="btn btn-outline-ivory">
              {{ isKhmer ? 'មើលព័ត៌មានរមណីយដ្ឋាន' : 'Explore Lifestyle Resort' }} →
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. DIVERSE CULINARY EXPERIENCES (Six Dining Brands) -->
    <section class="section bg-white">
      <div class="container">
        <div class="sec-head">
          <div>
            <span class="eyebrow">{{ isKhmer ? 'បទពិសោធន៍ម្ហូបអាហារដ៏សម្បូរបែប' : 'Diverse Culinary Experiences' }}</span>
            <h2 class="sec-title">
              {{ isKhmer ? 'ភោជនីយដ្ឋាន និងកាហ្វេទាំង ៦ នៅកោះស្លាកែត' : 'Six dining brands by the water' }}
            </h2>
          </div>
          <RouterLink :to="lp('/experiences/dining')" class="btn btn-outline-burgundy">
            {{ isKhmer ? 'មើលភោជនីយដ្ឋានទាំង ៦' : 'All Dining Outlets' }} →
          </RouterLink>
        </div>

        <div class="dining-grid">
          <RouterLink
            v-for="outlet in diningOutlets"
            :key="outlet.slug"
            :to="lp(`/dining/${outlet.slug}`)"
            class="dining-card"
          >
            <div class="dining-img">
              <img :src="outlet.image" :alt="t(outlet.name)" loading="lazy" />
              <span class="dining-order">{{ outlet.order }}</span>
            </div>
            <div class="dining-body">
              <h3>{{ t(outlet.name) }}</h3>
              <p class="dining-cuisine">{{ t(outlet.cuisine) }}</p>
              <p class="dining-concept">{{ t(outlet.concept) }}</p>
              <span class="dining-hours">{{ t(outlet.hours) }}</span>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 7. WEDDINGS, MICE AND CELEBRATIONS -->
    <section class="section bg-ivory">
      <div class="container">
        <div class="sec-head">
          <div>
            <span class="eyebrow">{{ isKhmer ? 'ពិធីមង្គលការ និងកិច្ចប្រជុំស្ថាប័ន' : 'Weddings, MICE & Celebrations' }}</span>
            <h2 class="sec-title">
              {{
                isKhmer
                  ? 'ទីតាំងប្រារព្ធពិធី និងសាលសន្និសីទកណ្តាលធម្មជាតិ'
                  : 'Meaningful weddings, corporate retreats and cultural gatherings'
              }}
            </h2>
          </div>
          <div class="head-btn-pair">
            <RouterLink :to="lp('/contact/wedding')" class="btn btn-burgundy">
              {{ isKhmer ? 'ពិគ្រោះយោបល់ពិធីមង្គលការ' : 'Wedding Enquiry' }}
            </RouterLink>
            <RouterLink :to="lp('/contact/mice')" class="btn btn-outline-burgundy">
              {{ isKhmer ? 'សាកសួរអំពី MICE / កម្មវិធី' : 'MICE & Event Enquiry' }}
            </RouterLink>
          </div>
        </div>

        <div class="venues-grid">
          <RouterLink
            v-for="v in venues"
            :key="v.slug"
            :to="lp(`/venues/${v.slug}`)"
            class="venue-card"
          >
            <img :src="v.image" :alt="t(v.name)" loading="lazy" />
            <div class="venue-body">
              <span class="venue-cat">{{ t(v.category) }}</span>
              <h3>{{ t(v.name) }}</h3>
              <p>{{ t(v.description) }}</p>
              <div class="venue-caps">
                <span v-for="c in v.capacities" :key="c.layout.en">
                  {{ t(c.layout) }}: <strong>{{ c.count }}</strong>
                </span>
              </div>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 8. CULTURE AND IMPACT -->
    <section class="section bg-white">
      <div class="container">
        <div class="sec-head">
          <div>
            <span class="eyebrow">{{ isKhmer ? 'វប្បធម៌ និងផលជះវិជ្ជមាន' : 'Culture & Impact' }}</span>
            <h2 class="sec-title">
              {{
                isKhmer
                  ? 'ឈរលើវប្បធម៌ខ្មែរ កសាងជំនាញ និងសុខដុមរមនាសហគមន៍'
                  : 'Grounded in Khmer culture, local skills and family wellbeing'
              }}
            </h2>
          </div>
          <RouterLink :to="lp('/impact')" class="btn btn-outline-burgundy">
            {{ isKhmer ? 'មើលផលជះទាំង ៥ ផ្នែក' : 'Explore Our Impact' }} →
          </RouterLink>
        </div>

        <div class="impact-grid">
          <RouterLink
            v-for="item in impactPillars"
            :key="item.slug"
            :to="lp(`/impact/${item.slug}`)"
            class="impact-card"
          >
            <h3>{{ t(item.title) }}</h3>
            <p>{{ t(item.summary) }}</p>
            <span class="impact-more">{{ isKhmer ? 'ស្វែងយល់បន្ថែម →' : 'Learn more →' }}</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 9. FOUNDERS AND LEADERSHIP (+ PARTNER GATEWAY ENTRY) -->
    <section class="section bg-ivory">
      <div class="container founders-grid">
        <div class="founders-quote-card">
          <span class="eyebrow">{{ isKhmer ? 'ស្ថាបនិក និងថ្នាក់ដឹកនាំ' : 'Founders & Leadership' }}</span>
          <blockquote>“{{ t(aboutContent.foundersMessage.quote) }}”</blockquote>
          <p class="founders-names">
            <strong>{{ t(aboutContent.teamProfiles[0].name) }}</strong> &amp;
            <strong>{{ t(aboutContent.teamProfiles[1].name) }}</strong>
            <span>— {{ isKhmer ? 'សហស្ថាបនិក ក្រុមអាជីវកម្ម កោះស្លាកែត' : 'Co-Founders, Koh Slaket Group' }}</span>
          </p>
          <RouterLink :to="lp('/about/leadership')" class="btn btn-burgundy">
            {{ isKhmer ? 'មើលប្រវត្តិថ្នាក់ដឹកនាំ' : 'Meet Founders & Leadership' }} →
          </RouterLink>
        </div>

        <div class="partner-entry-card">
          <span class="eyebrow light">{{ isKhmer ? 'ដៃគូសហការ និងវិនិយោគ' : 'Partner & Stakeholder Gateway' }}</span>
          <h3>
            {{
              isKhmer
                ? 'សហការជាមួយក្រុមអាជីវកម្ម កោះស្លាកែត'
                : 'Built for partners, institutions and investors'
            }}
          </h3>
          <p>
            {{
              isKhmer
                ? 'ស្វែងរកព័ត៌មានសហការតាមវិស័យ៖ អប់រំ បដិសណ្ឋារកិច្ច ផលិតកម្ម សុខុមាលភាព អភិវឌ្ឍន៍គ្រួសារ វិនិយោគ និងស្ថាប័នរដ្ឋាភិបាល/អង្គការ។'
                : 'Open sector-specific profiles for education, hospitality, media production, wellness, family development, investment and government/NGO collaboration.'
            }}
          </p>
          <RouterLink :to="lp('/partnerships')" class="btn btn-gold">
            {{ isKhmer ? 'ចូលទៅកាន់ទំព័រដៃគូសហការ' : 'Open Partnerships Gateway' }} →
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 10. LATEST NEWS AND EVENTS (Max 4 Current Cards, Auto-Archived Expired Events) -->
    <section class="section bg-white">
      <div class="container">
        <div class="sec-head">
          <div>
            <span class="eyebrow">{{ isKhmer ? 'ព័ត៌មាន និងព្រឹត្តិការណ៍ថ្មីៗ' : 'Latest News & Events' }}</span>
            <h2 class="sec-title">
              {{ isKhmer ? 'ព័ត៌មាន និងព្រឹត្តិការណ៍បច្ចុប្បន្ន' : 'Current updates across the Group' }}
            </h2>
          </div>
          <RouterLink :to="lp('/news-media')" class="btn btn-outline-burgundy">
            {{ isKhmer ? 'មើលព័ត៌មាន និងព្រឹត្តិការណ៍ទាំងអស់' : 'News & Media Centre' }} →
          </RouterLink>
        </div>

        <div class="news-grid">
          <RouterLink
            v-for="item in latestUpdates"
            :key="item.key"
            :to="lp(item.to)"
            class="news-card"
          >
            <div class="news-img">
              <img :src="item.image" :alt="t(item.title)" loading="lazy" />
            </div>
            <div class="news-body">
              <div class="news-meta">
                <span>{{ t(item.badge) }}</span>
                <span>·</span>
                <time>{{ item.date }}</time>
              </div>
              <h3>{{ t(item.title) }}</h3>
              <p>{{ t(item.summary) }}</p>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 11. FINAL ACTION BLOCK -->
    <section class="section bg-ivory">
      <div class="container">
        <div class="final-cta-box">
          <div class="final-cta-head">
            <span class="eyebrow light">{{ t(globalSettings.brand.name) }}</span>
            <h2>{{ isKhmer ? 'ចាប់ផ្ដើមដំណើររបស់អ្នកជាមួយកោះស្លាកែត' : 'Choose your next step with Koh Slaket Group' }}</h2>
            <p>{{ t(globalSettings.contact.responseSla) }}</p>
          </div>
          <div class="final-cta-grid">
            <RouterLink :to="lp('/contact/visit')" class="final-action-card">
              <strong>{{ isKhmer ? 'រៀបចំដំណើរទស្សនកិច្ច' : 'Plan Your Visit' }} →</strong>
              <span>{{ isKhmer ? 'កក់អាហារដ្ឋាន ខ្ចូសលើទឹក ឬដំណើរកម្សាន្តគ្រួសារ' : 'Dining, floating huts, recreation & family stays' }}</span>
            </RouterLink>
            <RouterLink :to="lp('/contact/mice')" class="final-action-card">
              <strong>{{ isKhmer ? 'សាកសួរអំពីកម្មវិធី / មង្គលការ' : 'Event & Wedding Enquiry' }} →</strong>
              <span>{{ isKhmer ? 'សាលសុខដុមរមនា សន្និសីទ និងពិធីមង្គលការ' : 'Harmony Hall, MICE retreats & Khmer weddings' }}</span>
            </RouterLink>
            <RouterLink :to="lp('/contact/partnership')" class="final-action-card">
              <strong>{{ isKhmer ? 'ដៃគូសហការ និងវិនិយោគ' : 'Partnership Enquiry' }} →</strong>
              <span>{{ isKhmer ? 'កិច្ចសហការអប់រំ ផលិតកម្ម សុខុមាលភាព និងវិនិយោគ' : 'Corporate, education, media, wellness & investment' }}</span>
            </RouterLink>
            <RouterLink :to="lp('/contact/map')" class="final-action-card">
              <strong>{{ isKhmer ? 'ផែនទី និងការធ្វើដំណើរ' : 'Directions & Map' }} →</strong>
              <span>{{ t(globalSettings.contact.address) }}</span>
            </RouterLink>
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

.bg-burgundy {
  background-color: #481d29;
  color: #f7f2e8;
}

.sec-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
  margin-bottom: 36px;
  flex-wrap: wrap;
}

.sec-title {
  font-size: clamp(1.75rem, 3.2vw, 2.55rem);
  color: #481d29;
  margin-top: 10px;
}

.sec-title.light {
  color: #ffffff;
}

.eyebrow.light {
  color: #e2be76;
}

.eyebrow.light::before {
  background-color: #e2be76;
}

/* 1. HERO */
.h-hero {
  position: relative;
  min-height: 78vh;
  display: flex;
  align-items: center;
  padding: 72px 0;
  background-color: #2f121a;
  color: #ffffff;
  overflow: hidden;
}

.h-hero-bg {
  position: absolute;
  inset: 0;
}

.h-hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.h-hero-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(47, 18, 26, 0.88) 0%,
    rgba(72, 29, 41, 0.68) 55%,
    rgba(39, 32, 36, 0.48) 100%
  );
}

.h-hero-content {
  position: relative;
  z-index: 2;
  max-width: 780px;
}

.h-hero-kicker {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #e2be76;
  margin-bottom: 14px;
}

.h-hero h1 {
  font-size: clamp(2.25rem, 5vw, 3.85rem);
  color: #ffffff;
  margin-bottom: 18px;
}

.h-hero-desc {
  font-size: 1.06rem;
  color: rgba(247, 242, 232, 0.94);
  margin-bottom: 30px;
  max-width: 650px;
}

.h-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

/* 2. INTRO */
.intro-grid {
  display: grid;
  grid-template-columns: 0.95fr 1.15fr;
  gap: 44px;
  align-items: start;
}

.intro-right {
  display: flex;
  flex-direction: column;
  gap: 16px;
  color: #3a3035;
}

.intro-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 8px;
}

/* 3. FIVE BUSINESS UNITS */
.units-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 18px;
}

.unit-card {
  background-color: #faf7f1;
  border: 1px solid #e4d9c5;
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}

.unit-card:hover {
  transform: translateY(-4px);
  border-color: #a67c35;
  box-shadow: var(--shadow-hover);
}

.unit-media {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background-color: #481d29;
}

.unit-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.unit-num {
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 3px 9px;
  border-radius: 999px;
  background-color: rgba(72, 29, 41, 0.88);
  color: #e2be76;
  font-size: 0.7rem;
  font-weight: 700;
}

.unit-body {
  padding: 18px;
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 8px;
}

.unit-body h3 {
  font-size: 1.12rem;
  color: #481d29;
  line-height: 1.3;
}

.unit-descriptor {
  font-size: 0.8rem;
  font-weight: 700;
  color: #7f5a1b;
  line-height: 1.45;
}

.unit-benefit {
  font-size: 0.82rem;
  color: #52464c;
  line-height: 1.55;
}

.unit-foot {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid #e7decb;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.unit-cta {
  font-size: 0.82rem;
  font-weight: 700;
  color: #481d29;
}

.unit-cta:hover {
  color: #a67c35;
}

.unit-secondary-link {
  font-size: 0.76rem;
  font-weight: 600;
  color: #7f5a1b;
}

/* 4. SIGNATURE EXPERIENCES */
.exp-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}

.exp-card {
  position: relative;
  border-radius: 14px;
  overflow: hidden;
  aspect-ratio: 4 / 3;
  background-color: #272024;
}

.exp-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.45s ease;
}

.exp-card:hover img {
  transform: scale(1.06);
}

.exp-overlay {
  position: absolute;
  inset: 0;
  padding: 18px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  background: linear-gradient(180deg, rgba(39, 32, 36, 0.08) 25%, rgba(39, 32, 36, 0.86) 100%);
  color: #ffffff;
}

.exp-overlay h3 {
  font-size: 1.2rem;
  color: #ffffff;
  margin-bottom: 4px;
}

.exp-overlay p {
  font-size: 0.8rem;
  color: rgba(247, 242, 232, 0.9);
  line-height: 1.45;
}

/* 5. FLAGSHIP DESTINATION */
.flagship-grid {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 44px;
  align-items: center;
}

.flagship-media {
  border-radius: 16px;
  overflow: hidden;
  border: 2px solid rgba(226, 190, 118, 0.4);
  aspect-ratio: 16 / 10;
}

.flagship-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.flagship-lead {
  font-size: 1.06rem;
  font-weight: 600;
  color: #e2be76;
  margin: 12px 0;
}

.flagship-desc {
  color: rgba(247, 242, 232, 0.88);
  margin-bottom: 22px;
}

.flagship-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  padding: 18px 0;
  border-top: 1px solid rgba(226, 190, 118, 0.25);
  border-bottom: 1px solid rgba(226, 190, 118, 0.25);
  margin-bottom: 24px;
}

.flagship-stats strong {
  display: block;
  font-family: var(--font-display-en);
  font-size: 1.5rem;
  color: #e2be76;
}

.flagship-stats span {
  font-size: 0.78rem;
  color: rgba(247, 242, 232, 0.82);
}

.flagship-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

/* 6. DINING */
.dining-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.dining-card {
  border: 1px solid #e4d9c5;
  border-radius: 14px;
  overflow: hidden;
  background-color: #faf7f1;
  display: flex;
  flex-direction: column;
  transition: transform 0.22s ease, border-color 0.22s ease;
}

.dining-card:hover {
  transform: translateY(-4px);
  border-color: #a67c35;
}

.dining-img {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.dining-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.dining-order {
  position: absolute;
  top: 10px;
  left: 10px;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background-color: rgba(72, 29, 41, 0.9);
  color: #e2be76;
  display: grid;
  place-items: center;
  font-size: 0.75rem;
  font-weight: 700;
}

.dining-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}

.dining-body h3 {
  font-size: 1.32rem;
  color: #481d29;
}

.dining-cuisine {
  font-size: 0.76rem;
  font-weight: 700;
  color: #7f5a1b;
}

.dining-concept {
  font-size: 0.88rem;
  color: #52464c;
}

.dining-hours {
  margin-top: auto;
  padding-top: 10px;
  font-size: 0.78rem;
  color: #6b5e64;
}

/* 7. VENUES */
.head-btn-pair {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.venues-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.venue-card {
  background-color: #ffffff;
  border: 1px solid #e4d9c5;
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.22s ease, border-color 0.22s ease;
}

.venue-card:hover {
  transform: translateY(-4px);
  border-color: #a67c35;
}

.venue-card img {
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

.venue-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.venue-cat {
  font-size: 0.74rem;
  font-weight: 700;
  color: #7f5a1b;
}

.venue-body h3 {
  font-size: 1.3rem;
  color: #481d29;
}

.venue-body p {
  font-size: 0.88rem;
  color: #52464c;
}

.venue-caps {
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid #eee5d4;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 0.78rem;
  color: #481d29;
}

/* 8. IMPACT */
.impact-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
}

.impact-card {
  padding: 22px;
  border-radius: 14px;
  background-color: #faf7f1;
  border: 1px solid #e4d9c5;
  border-top: 3px solid #a67c35;
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.impact-card:hover {
  transform: translateY(-3px);
  border-color: #481d29;
}

.impact-card h3 {
  font-size: 1.18rem;
  color: #481d29;
}

.impact-card p {
  font-size: 0.84rem;
  color: #52464c;
}

.impact-more {
  margin-top: auto;
  font-size: 0.8rem;
  font-weight: 700;
  color: #7f5a1b;
}

/* 9. FOUNDERS & PARTNER GATEWAY */
.founders-grid {
  display: grid;
  grid-template-columns: 1.2fr 0.95fr;
  gap: 28px;
}

.founders-quote-card {
  background-color: #ffffff;
  border: 1px solid #e4d9c5;
  border-top: 3px solid #a67c35;
  border-radius: 16px;
  padding: 36px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 18px;
}

.founders-quote-card blockquote {
  font-family: var(--font-display-en);
  font-size: clamp(1.2rem, 2.2vw, 1.55rem);
  color: #481d29;
  line-height: 1.5;
}

html[lang='km'] .founders-quote-card blockquote {
  font-family: var(--font-body-km);
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.75;
}

.founders-names {
  font-size: 0.9rem;
  color: #52464c;
}

.founders-names strong {
  color: #481d29;
}

.partner-entry-card {
  background: linear-gradient(145deg, #481d29 0%, #31121b 100%);
  color: #f7f2e8;
  border-radius: 16px;
  padding: 36px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
}

.partner-entry-card h3 {
  font-size: 1.65rem;
  color: #ffffff;
}

.partner-entry-card p {
  font-size: 0.92rem;
  color: rgba(247, 242, 232, 0.88);
}

/* 10. LATEST NEWS & EVENTS */
.news-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.news-card {
  background-color: #faf7f1;
  border: 1px solid #e4d9c5;
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.news-card:hover {
  transform: translateY(-4px);
  border-color: #a67c35;
}

.news-img {
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.news-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.news-body {
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.news-meta {
  display: flex;
  gap: 6px;
  font-size: 0.73rem;
  font-weight: 700;
  color: #7f5a1b;
}

.news-body h3 {
  font-size: 1.08rem;
  color: #481d29;
  line-height: 1.38;
}

.news-body p {
  font-size: 0.84rem;
  color: #52464c;
}

/* 11. FINAL ACTION BLOCK */
.final-cta-box {
  background: linear-gradient(135deg, #481d29 0%, #34131c 100%);
  color: #ffffff;
  border-radius: 20px;
  padding: 44px;
  border: 1px solid rgba(226, 190, 118, 0.35);
}

.final-cta-head {
  margin-bottom: 28px;
}

.final-cta-head h2 {
  font-size: clamp(1.7rem, 3vw, 2.4rem);
  color: #ffffff;
  margin: 10px 0 8px;
}

.final-cta-head p {
  color: rgba(247, 242, 232, 0.85);
}

.final-cta-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.final-action-card {
  background-color: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(226, 190, 118, 0.36);
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  transition: background-color 0.2s ease, transform 0.2s ease, border-color 0.2s ease;
}

.final-action-card:hover {
  background-color: rgba(226, 190, 118, 0.18);
  border-color: #e2be76;
  transform: translateY(-3px);
}

.final-action-card strong {
  color: #e2be76;
  font-size: 0.96rem;
}

.final-action-card span {
  font-size: 0.82rem;
  color: rgba(247, 242, 232, 0.86);
}

@media (max-width: 1180px) {
  .units-grid,
  .impact-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .exp-grid,
  .news-grid,
  .final-cta-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 900px) {
  .intro-grid,
  .flagship-grid,
  .founders-grid,
  .dining-grid,
  .venues-grid {
    grid-template-columns: 1fr;
  }

  .units-grid,
  .impact-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .units-grid,
  .exp-grid,
  .impact-grid,
  .news-grid,
  .final-cta-grid {
    grid-template-columns: 1fr;
  }

  .final-cta-box,
  .founders-quote-card,
  .partner-entry-card {
    padding: 26px 20px;
  }
}
</style>
