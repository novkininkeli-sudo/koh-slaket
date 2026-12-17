<script setup>
import { ref, computed, watchEffect, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { BaseSectionHeader } from '@/components/base'
import { groupBrand, foundersData, contactInfo } from '@/data/groupConfig'
import { divisions } from '@/data/divisionsData'
import {
  experiences,
  signatureEightSlugs,
  restaurants,
  resortModules,
} from '@/data/experiencesData'
import { impactIntro, impactThemes, getCurrentHomepageNews } from '@/data/newsAndImpactData'
import { useLanguage } from '@/composables/useLanguage'
import { applyPageSeo, buildLocalBusinessSchema } from '@/utils/seo'
import { prefersReducedMotion } from '@/utils/theme'
import { trackEvent } from '@/utils/analytics'

const { lang, t, localizedPath } = useLanguage()

/* Rotating high-quality stills for Hero (Section 5 - Section 1 visual direction) */
const heroSlides = [
  {
    src: '/images/hero-koh-slaket.jpg',
    alt: {
      en: 'Khmer waterfront architecture and nature at Koh Slaket Lifestyle Resort',
      km: 'ស្ថាបត្យកម្មខ្មែរ និងធម្មជាតិមាត់ទឹកនៅ រមណីយដ្ឋាន កោះស្លាកែត',
    },
  },
  {
    src: '/images/lotuspond-pavilion.jpg',
    alt: {
      en: 'Lotus Pond dining pavilion overlooking water gardens',
      km: 'ភោជនីយដ្ឋាន ស្រះឈូក មើលឃើញសួនទឹកធម្មជាតិ',
    },
  },
  {
    src: '/images/lertek-sunset.jpg',
    alt: {
      en: 'LERTEK over-water dining atmosphere at dusk',
      km: 'បរិយាកាសភោជនីយដ្ឋានលើទឹក LERTEK នាពេលល្ងាច',
    },
  },
  {
    src: '/images/pillar-harmony.jpg',
    alt: {
      en: 'Couples, families and cultural harmony at Koh Slaket',
      km: 'គូស្វាមីភរិយា គ្រួសារ និងសុខដុមរមនាវប្បធម៌នៅកោះស្លាកែត',
    },
  },
]

const activeHeroIdx = ref(0)
let heroTimer = null

onMounted(() => {
  if (!prefersReducedMotion()) {
    heroTimer = window.setInterval(() => {
      activeHeroIdx.value = (activeHeroIdx.value + 1) % heroSlides.length
    }, 6500)
  }
})

onUnmounted(() => {
  if (heroTimer) window.clearInterval(heroTimer)
})

const signatureExperiences = computed(() =>
  signatureEightSlugs
    .map((slug) => experiences.find((e) => e.slug === slug))
    .filter(Boolean),
)

const eventCategories = [
  { en: 'Khmer weddings', km: 'ពិធីមង្គលការខ្មែរ' },
  { en: 'Micro weddings', km: 'អាពាហ៍ពិពាហ៍ខ្នាតតូច' },
  { en: 'Corporate meetings', km: 'កិច្ចប្រជុំក្រុមហ៊ុន' },
  { en: 'Conferences and seminars', km: 'សន្និសីទ និងសិក្ខាសាលា' },
  { en: 'Incentive programmes', km: 'កម្មវិធីលើកទឹកចិត្តបុគ្គលិក' },
  { en: 'Leadership and family retreats', km: 'កម្មវិធីថ្នាក់ដឹកនាំ និងគ្រួសារ' },
  { en: 'Private celebrations', km: 'ពិធីជប់លៀងឯកជន' },
  { en: 'Film and production events', km: 'កម្មវិធីភាពយន្ត និងផលិតកម្ម' },
]

/* Section 10: Show 3 or 4 current items only (expired events automatically excluded) */
const currentNews = computed(() => getCurrentHomepageNews(4))

watchEffect(() => {
  applyPageSeo({
    title:
      lang.value === 'km'
        ? 'កន្លែងដែលវប្បធម៌ ធម្មជាតិ និងជីវិតជួបជុំគ្នា'
        : 'Where Culture, Nature and Life Come Together',
    description: t(groupBrand.officialDescriptor),
    path: localizedPath('/'),
    lang: lang.value,
    image: '/images/hero-koh-slaket.jpg',
    schema: buildLocalBusinessSchema(),
  })
})
</script>

<template>
  <div class="home-page">
    <!-- ================================================================
         SECTION 1: HERO
         ================================================================ -->
    <section class="hero-section" :aria-label="t(groupBrand.name)">
      <div class="hero-media" aria-hidden="true">
        <img
          v-for="(slide, idx) in heroSlides"
          :key="slide.src"
          :src="slide.src"
          :alt="t(slide.alt)"
          class="hero-slide-img"
          :class="{ active: idx === activeHeroIdx }"
          :fetchpriority="idx === 0 ? 'high' : undefined"
        />
        <div class="hero-scrim"></div>
      </div>

      <div class="container hero-content">
        <span class="hero-eyebrow">{{ t(groupBrand.brandPromise) }}</span>
        <h1>
          {{
            lang === 'km'
              ? 'កន្លែងដែលវប្បធម៌ ធម្មជាតិ និងជីវិតជួបជុំគ្នា'
              : 'Where Culture, Nature and Life Come Together'
          }}
        </h1>
        <p class="hero-copy">
          {{
            lang === 'km'
              ? 'កោះស្លាកែត គ្រុប គឺជាក្រុមហ៊ុនអភិវឌ្ឍន៍ និងរបៀបរស់នៅកម្ពុជា ដែលបង្កើតបទពិសោធន៍ប្រកបដោយអត្ថន័យ លើវិស័យបដិសណ្ឋារកិច្ច ទេសចរណ៍ ការអប់រំ សុខុមាលភាព ប្រព័ន្ធផ្សព្វផ្សាយ និងការអភិវឌ្ឍគ្រួសារ។'
              : 'Koh Slaket Group is a Cambodian lifestyle and development group creating meaningful experiences across hospitality, tourism, education, wellness, media and family development.'
          }}
        </p>

        <div class="hero-actions">
          <RouterLink
            :to="localizedPath('/experiences')"
            class="btn btn-gold"
            @click="trackEvent('cta_click', { location: 'hero_experiences' })"
          >
            {{ lang === 'km' ? 'ស្វែងយល់ពីបទពិសោធន៍' : 'Explore Our Experiences' }}
          </RouterLink>
          <RouterLink
            :to="localizedPath('/divisions')"
            class="btn btn-outline-ivory"
            @click="trackEvent('cta_click', { location: 'hero_divisions' })"
          >
            {{ lang === 'km' ? 'ស្វែងយល់ពីផ្នែកអាជីវកម្ម' : 'Discover Our Divisions' }}
          </RouterLink>
          <RouterLink
            :to="localizedPath('/contact/visit')"
            class="btn btn-outline-ivory"
            @click="trackEvent('cta_click', { location: 'hero_plan_visit' })"
          >
            {{ lang === 'km' ? 'រៀបចំដំណើរទស្សនកិច្ច' : 'Plan Your Visit' }}
          </RouterLink>
        </div>

        <div class="hero-dots" role="tablist" :aria-label="lang === 'km' ? 'រូបភាពទំព័រដើម' : 'Hero slides'">
          <button
            v-for="(slide, idx) in heroSlides"
            :key="`dot-${slide.src}`"
            type="button"
            class="hero-dot"
            :class="{ active: idx === activeHeroIdx }"
            :aria-label="`Slide ${idx + 1}`"
            :aria-selected="idx === activeHeroIdx"
            @click="activeHeroIdx = idx"
          ></button>
        </div>
      </div>
    </section>

    <!-- ================================================================
         SECTION 2: WELCOME TO KOH SLAKET GROUP
         ================================================================ -->
    <section class="section surface-white">
      <div class="container welcome-grid">
        <div class="welcome-copy">
          <span class="eyebrow">
            {{ lang === 'km' ? 'ស្វាគមន៍មកកាន់ កោះស្លាកែត គ្រុប' : 'Welcome to Koh Slaket Group' }}
          </span>
          <h2>
            {{
              lang === 'km'
                ? 'ធុរកិច្ចដែលលើកកម្ពស់ជីវិត ថែរក្សាវប្បធម៌ និងកសាងសុខដុមរមនា'
                : 'Enriching Lives, Preserving Culture and Building Harmony'
            }}
          </h2>
          <p v-for="(para, idx) in foundersData.welcomeParagraphs" :key="idx" class="welcome-p">
            {{ t(para) }}
          </p>
          <div class="section-actions">
            <RouterLink :to="localizedPath('/about')" class="btn btn-burgundy">
              {{ lang === 'km' ? 'រឿងរ៉ាវរបស់យើង' : 'Our Story' }} →
            </RouterLink>
          </div>
        </div>

        <div class="welcome-visual">
          <img
            src="/images/lotuspond-pavilion.jpg"
            :alt="lang === 'km' ? 'បរិវេណស្រះឈូក កោះស្លាកែត' : 'Koh Slaket lotus pond pavilion'"
            loading="lazy"
          />
          <div class="welcome-badge">
            <strong>{{ t(groupBrand.name) }}</strong>
            <span>{{ t(contactInfo.shortAddress) }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ================================================================
         SECTION 3: OUR FIVE DIVISIONS
         ================================================================ -->
    <section class="section surface-ivory">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'រចនាសម្ព័ន្ធក្រុមហ៊ុន' : 'Our Five Divisions'"
          :title="
            lang === 'km'
              ? 'ផ្នែកអាជីវកម្មទាំង ៥ ក្រោមគោលបំណងរួមតែមួយ'
              : 'Five Connected Divisions Under One Purpose'
          "
        />

        <div class="divisions-grid">
          <article v-for="div in divisions" :key="div.slug" class="division-card">
            <div class="division-media">
              <img :src="div.heroImage" :alt="t(div.name)" loading="lazy" />
              <span class="division-code">{{ div.code }}</span>
            </div>
            <div class="division-body">
              <span class="division-brand">{{ t(div.brandName) }}</span>
              <h3>{{ t(div.name) }}</h3>
              <p>{{ t(div.homepageSummary) }}</p>
              <div class="division-footer">
                <a
                  v-if="div.externalUrl"
                  :href="div.externalUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-cta"
                  @click="trackEvent('external_click', { destination: 'kouprengpret_homepage_division' })"
                >
                  {{ t(div.homepageAction) }} ↗
                </a>
                <RouterLink
                  v-else
                  :to="localizedPath(`/divisions/${div.slug}`)"
                  class="text-cta"
                >
                  {{ t(div.homepageAction) }} →
                </RouterLink>
                <RouterLink
                  v-if="div.externalUrl"
                  :to="localizedPath(`/divisions/${div.slug}`)"
                  class="secondary-link"
                >
                  {{ lang === 'km' ? 'អំពីផ្នែកនេះ' : 'Division Profile' }}
                </RouterLink>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- ================================================================
         SECTION 4: SIGNATURE EXPERIENCES (8 EXPERIENCES)
         ================================================================ -->
    <section class="section surface-white">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'បទពិសោធន៍លេចធ្លោ' : 'Signature Experiences'"
          :title="
            lang === 'km'
              ? 'បទពិសោធន៍ប្រកបដោយអត្ថន័យសម្រាប់គ្រប់ឱកាស'
              : 'Meaningful Ways to Connect, Celebrate and Grow'
          "
        />
        <p class="section-intro">
          {{
            lang === 'km'
              ? 'មិនថាអ្នកកំពុងរៀបចំដំណើរកម្សាន្តគ្រួសារ ពិធីមង្គលការដ៏គួរឱ្យចងចាំ កម្មវិធីសម្រាកលំហែថ្នាក់ដឹកនាំ ឬអាហារវប្បធម៌ទេ កោះស្លាកែតផ្តល់ជូនវិធីដ៏មានន័យក្នុងការភ្ជាប់ទំនាក់ទំនង អបអរសាទរ និងរីកចម្រើន។'
              : 'Whether you are planning a family day out, a memorable wedding, a leadership retreat or a cultural dining experience, Koh Slaket offers meaningful ways to connect, celebrate and grow.'
          }}
        </p>

        <div class="experiences-grid">
          <RouterLink
            v-for="exp in signatureExperiences"
            :key="exp.slug"
            :to="localizedPath(exp.aliasPath || `/experiences/${exp.slug}`)"
            class="exp-card"
          >
            <div class="exp-img-wrap">
              <img :src="exp.image" :alt="t(exp.title)" loading="lazy" />
              <span class="exp-cat">{{ t(exp.category) }}</span>
            </div>
            <div class="exp-body">
              <h3>{{ t(exp.title) }}</h3>
              <p>{{ t(exp.shortDesc) }}</p>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- ================================================================
         SECTION 5: FLAGSHIP DESTINATION (KOH SLAKET LIFESTYLE RESORT)
         ================================================================ -->
    <section class="section surface-burgundy">
      <div class="container">
        <div class="flagship-head">
          <div>
            <span class="eyebrow on-dark">
              {{ lang === 'km' ? 'គោលដៅទេសចរណ៍ស្នូល' : 'Flagship Destination' }}
            </span>
            <h2 class="on-dark-title">
              {{ lang === 'km' ? 'រមណីយដ្ឋាន កោះស្លាកែត (Koh Slaket Lifestyle Resort)' : 'Koh Slaket Lifestyle Resort' }}
            </h2>
            <p class="destination-tagline">{{ t(groupBrand.destinationStatement) }}</p>
            <p class="flagship-copy">
              {{
                lang === 'km'
                  ? 'មានទីតាំងនៅស្រុកកៀនស្វាយ ខេត្តកណ្ដាល ជិតរាជធានីភ្នំពេញ រមណីយដ្ឋាន កោះស្លាកែត គឺជាគោលដៅទេសចរណ៍បែបធម្មជាតិ ដែលរួមបញ្ចូលវប្បធម៌ខ្មែរ ទេសភាពមាត់ទឹក ភោជនីយដ្ឋានចម្រុះ ពិធីអបអរសាទរ ការកម្សាន្ត និងបទពិសោធន៍ប្រកបដោយអត្ថន័យសម្រាប់គូស្នេហ៍ គ្រួសារ ស្ថាប័ន និងសហគមន៍។'
                  : 'Located in Kien Svay, Kandal Province, Koh Slaket Lifestyle Resort is a nature-inspired destination close to Phnom Penh. The resort brings together Khmer culture, waterfront landscapes, diverse culinary concepts, celebrations, recreation and meaningful experiences for couples, families, organisations and communities.'
              }}
            </p>
          </div>

          <div class="flagship-ctas">
            <RouterLink :to="localizedPath('/destinations/lifestyle-resort')" class="btn btn-gold">
              {{ lang === 'km' ? 'ស្វែងយល់ពីរមណីយដ្ឋាន' : 'Explore the Resort' }}
            </RouterLink>
            <RouterLink :to="localizedPath('/experiences/dining')" class="btn btn-outline-ivory">
              {{ lang === 'km' ? 'មើលបទពិសោធន៍ភោជនីយដ្ឋាន' : 'View Dining Experiences' }}
            </RouterLink>
            <RouterLink :to="localizedPath('/contact/event-enquiry')" class="btn btn-outline-ivory">
              {{ lang === 'km' ? 'រៀបចំកម្មវិធី' : 'Plan an Event' }}
            </RouterLink>
          </div>
        </div>

        <div class="modules-grid">
          <RouterLink
            v-for="mod in resortModules"
            :key="mod.title.en"
            :to="localizedPath(mod.path)"
            class="module-card"
          >
            <h3>{{ t(mod.title) }}</h3>
            <p>{{ t(mod.desc) }}</p>
            <span class="module-arrow" aria-hidden="true">→</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- ================================================================
         SECTION 6: DIVERSE CULINARY EXPERIENCES (6 DINING BRANDS)
         ================================================================ -->
    <section class="section surface-ivory">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'រសជាតិម្ហូបអាហារចម្រុះ' : 'Diverse Culinary Experiences'"
          :title="
            lang === 'km'
              ? 'ភោជនីយដ្ឋាន និងហាងកាហ្វេទាំង ៦ ជុំវិញធម្មជាតិ'
              : 'Six Distinctive Dining Concepts Surrounded by Nature'
          "
        />
        <p class="section-intro">
          {{
            lang === 'km'
              ? 'ស្វែងយល់ពីបណ្តុំភោជនីយដ្ឋានដ៏លេចធ្លោ ចាប់ពីម្ហូបខ្មែរ និងភោជនីយដ្ឋានមាត់ទឹក រហូតដល់ហាងកាហ្វេ អាហារគ្រួសារ និងបទពិសោធន៍អាហារក្នុងធម្មជាតិ។'
              : 'Discover a collection of distinctive dining concepts, from Khmer flavours and waterfront dining to cafés, casual family meals and destination experiences surrounded by nature.'
          }}
        </p>

        <div class="dining-grid">
          <RouterLink
            v-for="rest in restaurants"
            :key="rest.slug"
            :to="localizedPath(`/restaurants/${rest.slug}`)"
            class="dining-card"
          >
            <div class="dining-media">
              <img :src="rest.image" :alt="t(rest.name)" loading="lazy" />
            </div>
            <div class="dining-body">
              <h3>{{ t(rest.name) }}</h3>
              <p>{{ t(rest.shortFocus) }}</p>
              <span class="dining-hours">{{ t(rest.hours) }}</span>
            </div>
          </RouterLink>
        </div>

        <div class="section-actions center">
          <RouterLink :to="localizedPath('/experiences/dining')" class="btn btn-burgundy">
            {{ lang === 'km' ? 'មើលភោជនីយដ្ឋានទាំងអស់' : 'Explore All Restaurants' }}
          </RouterLink>
          <RouterLink
            :to="localizedPath('/contact/restaurant')"
            class="btn btn-outline-burgundy"
            @click="trackEvent('reservation_click', { location: 'homepage_dining' })"
          >
            {{ lang === 'km' ? 'កក់តុភោជនីយដ្ឋាន' : 'Reserve a Table' }}
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- ================================================================
         SECTION 7: WEDDINGS, MICE AND CELEBRATIONS
         ================================================================ -->
    <section class="section surface-white">
      <div class="container events-split">
        <div class="events-copy">
          <span class="eyebrow">
            {{ lang === 'km' ? 'ពិធីមង្គលការ MICE និងការអបអរសាទរ' : 'Weddings, MICE and Celebrations' }}
          </span>
          <h2>
            {{
              lang === 'km'
                ? 'កម្មវិធីប្រកបដោយអត្ថន័យនៅគោលដៅខ្មែរដ៏លេចធ្លោ'
                : 'Meaningful Events in a Distinctive Cambodian Destination'
            }}
          </h2>
          <p class="events-lead">
            {{
              lang === 'km'
                ? 'ចាប់ពីពិធីមង្គលការខ្មែរដ៏កក់ក្តៅ និងការជួបជុំគ្រួសារ រហូតដល់សន្និសីទ កម្មវិធីក្រុមហ៊ុន និងព្រឹត្តិការណ៍ខ្នាតធំ ទីតាំង និងក្រុមការងារវិជ្ជាជីវៈរបស់យើងបង្កើតបទពិសោធន៍ប្រកបដោយគោលបំណង គួរឱ្យចងចាំ និងមានតម្លៃវប្បធម៌។'
                : 'From intimate Khmer weddings and family celebrations to conferences, corporate retreats and large-scale events, our venues and professional team create experiences that are purposeful, memorable and culturally meaningful.'
            }}
          </p>

          <ul class="event-chips">
            <li v-for="cat in eventCategories" :key="cat.en">{{ t(cat) }}</li>
          </ul>

          <div class="section-actions">
            <RouterLink
              :to="localizedPath('/contact/event-enquiry')"
              class="btn btn-burgundy"
              @click="trackEvent('cta_click', { location: 'homepage_events' })"
            >
              {{ lang === 'km' ? 'សាកសួរអំពីការរៀបចំកម្មវិធី' : 'Enquire About an Event' }} →
            </RouterLink>
            <RouterLink :to="localizedPath('/events/weddings')" class="btn btn-outline-burgundy">
              {{ lang === 'km' ? 'ពិធីមង្គលការ' : 'Weddings' }}
            </RouterLink>
            <RouterLink :to="localizedPath('/experiences/mice')" class="btn btn-outline-burgundy">
              {{ lang === 'km' ? 'សាលប្រជុំ និង MICE' : 'MICE & Venues' }}
            </RouterLink>
          </div>
        </div>

        <div class="events-collage">
          <img
            src="/images/lotuspond-lanterns.jpg"
            :alt="lang === 'km' ? 'ពិធីជប់លៀង និងមង្គលការមាត់ស្រះឈូក' : 'Waterfront wedding and celebration lighting'"
            loading="lazy"
          />
          <img
            src="/images/lertek-gatherings.jpg"
            :alt="lang === 'km' ? 'ការជួបជុំក្រុមហ៊ុន និងគ្រួសារ' : 'Corporate and family gatherings'"
            loading="lazy"
          />
        </div>
      </div>
    </section>

    <!-- ================================================================
         SECTION 8: CULTURE AND COMMUNITY IMPACT
         ================================================================ -->
    <section class="section surface-ivory">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'វប្បធម៌ និងផលប៉ះពាល់សហគមន៍' : 'Culture and Community Impact'"
          :title="
            lang === 'km'
              ? 'ថែរក្សាអត្តសញ្ញាណខ្មែរ និងពង្រឹងសហគមន៍'
              : 'Experiencing, Appreciating and Passing on Khmer Heritage'
          "
        />
        <p class="section-intro">{{ t(impactIntro.statement) }}</p>

        <div class="impact-grid">
          <article v-for="theme in impactThemes" :key="theme.id" class="impact-pill-card">
            <span class="impact-num">{{ theme.number }}</span>
            <h3>{{ t(theme.title) }}</h3>
            <p>{{ t(theme.summary) }}</p>
          </article>
        </div>

        <div class="section-actions center">
          <RouterLink :to="localizedPath('/impact')" class="btn btn-outline-burgundy">
            {{ lang === 'km' ? 'ស្វែងយល់បន្ថែមពីផលប៉ះពាល់សង្គម' : 'Explore Our Impact' }} →
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- ================================================================
         SECTION 9: FOUNDERS MESSAGE
         ================================================================ -->
    <section class="section surface-white">
      <div class="container">
        <div class="ceremonial-frame founders-frame">
          <div class="ceremonial-frame-outer">
            <div class="ceremonial-frame-inner founders-inner">
              <span class="eyebrow">{{ lang === 'km' ? 'សារពីស្ថាបនិក' : 'Founders’ Message' }}</span>
              <blockquote class="founders-quote">
                “{{ t(foundersData.quote) }}”
              </blockquote>
              <div class="founders-meta">
                <div>
                  <strong>{{ t(foundersData.names) }}</strong>
                  <span>{{ t(foundersData.role) }}</span>
                </div>
                <RouterLink :to="localizedPath('/about#founders')" class="btn btn-gold">
                  {{ lang === 'km' ? 'ស្គាល់ស្ថាបនិករបស់យើង' : 'Meet Our Founders' }} →
                </RouterLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ================================================================
         SECTION 10: NEWS AND STORIES (3–4 current non-expired items)
         ================================================================ -->
    <section class="section surface-ivory">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'ព័ត៌មាន និងរឿងរ៉ាវ' : 'News and Stories'"
          :title="lang === 'km' ? 'បច្ចុប្បន្នភាព និងព្រឹត្តិការណ៍ថ្មីៗ' : 'Latest Updates, Cultural Events and Stories'"
        />

        <div class="news-grid">
          <RouterLink
            v-for="item in currentNews"
            :key="item.slug"
            :to="localizedPath(`/news/${item.slug}`)"
            class="news-card"
          >
            <div class="news-media">
              <img :src="item.image" :alt="t(item.title)" loading="lazy" />
              <span class="news-cat">{{ t(item.category) }}</span>
            </div>
            <div class="news-body">
              <span class="news-date">{{ t(item.displayDate) }}</span>
              <h3>{{ t(item.title) }}</h3>
              <p>{{ t(item.excerpt) }}</p>
            </div>
          </RouterLink>
        </div>

        <div class="section-actions center">
          <RouterLink :to="localizedPath('/news')" class="btn btn-outline-burgundy">
            {{ lang === 'km' ? 'មើលព័ត៌មាន និងព្រឹត្តិការណ៍ទាំងអស់' : 'View All News & Events' }} →
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- ================================================================
         SECTION 11: FINAL CALL TO ACTION (4 ACTIONS)
         ================================================================ -->
    <section class="section final-cta-section">
      <div class="container final-cta-inner">
        <span class="eyebrow on-dark">
          {{ lang === 'km' ? 'ចាប់ផ្តើមដំណើររបស់អ្នក' : 'Start Your Journey' }}
        </span>
        <h2>
          {{
            lang === 'km'
              ? 'ស្វែងរកបទពិសោធន៍កោះស្លាកែតសម្រាប់អ្នក'
              : 'Discover Your Koh Slaket Experience'
          }}
        </h2>
        <p>
          {{
            lang === 'km'
              ? 'អញ្ជើញមកពិសាអាហារ អបអរសាទរពេលវេលាសំខាន់ រៀបចំកម្មវិធី សម្រាកលំហែ ឬស្វែងរកឱកាសសហការជាដៃគូជាមួយ កោះស្លាកែត គ្រុប។'
              : 'Visit for a meal, celebrate an important moment, organise an event, enjoy a retreat or explore opportunities to partner with Koh Slaket Group.'
          }}
        </p>

        <div class="final-cta-actions">
          <RouterLink
            :to="localizedPath('/contact/visit')"
            class="btn btn-gold"
            @click="trackEvent('cta_click', { location: 'final_cta_visit' })"
          >
            {{ lang === 'km' ? 'រៀបចំដំណើរទស្សនកិច្ច' : 'Plan Your Visit' }}
          </RouterLink>
          <RouterLink
            :to="localizedPath('/contact/event-enquiry')"
            class="btn btn-outline-ivory"
            @click="trackEvent('cta_click', { location: 'final_cta_events' })"
          >
            {{ lang === 'km' ? 'សាកសួរអំពីកម្មវិធី' : 'Enquire About Events' }}
          </RouterLink>
          <RouterLink
            :to="localizedPath('/partnerships')"
            class="btn btn-outline-ivory"
            @click="trackEvent('cta_click', { location: 'final_cta_partner' })"
          >
            {{ lang === 'km' ? 'សហការជាដៃគូ' : 'Partner With Us' }}
          </RouterLink>
          <a
            :href="contactInfo.mapsDirectionsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-outline-ivory"
            @click="trackEvent('directions_click', { location: 'final_cta' })"
          >
            {{ lang === 'km' ? 'ទទួលផែនទីធ្វើដំណើរ ↗' : 'Get Directions ↗' }}
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.surface-white {
  background-color: #ffffff;
}

.surface-ivory {
  background-color: var(--brand-ivory);
}

.surface-burgundy {
  background-color: var(--brand-burgundy-deep);
  color: #ffffff;
}

.on-dark {
  color: var(--brand-gold-light);
}

.on-dark::before {
  background-color: var(--brand-gold-light);
}

.on-dark-title {
  color: #ffffff;
  font-size: clamp(1.9rem, 3.6vw, 2.75rem);
  margin: 10px 0 12px;
}

.section-intro {
  max-width: 780px;
  margin: -18px auto 38px;
  text-align: center;
  color: var(--brand-charcoal-muted);
  font-size: 1rem;
}

.section-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 28px;
}

.section-actions.center {
  justify-content: center;
}

/* SECTION 1: HERO */
.hero-section {
  position: relative;
  min-height: clamp(560px, 76vh, 720px);
  display: flex;
  align-items: center;
  color: #ffffff;
  background-color: #240d14;
  overflow: hidden;
  padding: 72px 0 64px;
}

.hero-media {
  position: absolute;
  inset: 0;
}

.hero-slide-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 1.1s ease;
}

.hero-slide-img.active {
  opacity: 1;
}

.hero-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    105deg,
    rgba(28, 9, 16, 0.88) 0%,
    rgba(28, 9, 16, 0.72) 48%,
    rgba(28, 9, 16, 0.38) 100%
  );
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: var(--container-max);
}

.hero-eyebrow {
  display: inline-block;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--brand-gold-light);
  margin-bottom: 14px;
}

html[lang='km'] .hero-eyebrow {
  text-transform: none;
  letter-spacing: 0.01em;
  font-size: 0.92rem;
}

.hero-content h1 {
  font-size: clamp(2.25rem, 4.8vw, 3.9rem);
  color: #ffffff;
  max-width: 780px;
  margin-bottom: 18px;
  text-shadow: 0 2px 18px rgba(0, 0, 0, 0.35);
}

.hero-copy {
  max-width: 660px;
  font-size: 1.06rem;
  color: rgba(255, 255, 255, 0.94);
  margin-bottom: 28px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.hero-dots {
  display: flex;
  gap: 8px;
  margin-top: 34px;
}

.hero-dot {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  border: none;
  background-color: rgba(255, 255, 255, 0.42);
  transition: width 0.25s ease, background-color 0.2s ease;
}

.hero-dot.active {
  width: 28px;
  background-color: var(--brand-gold-btn);
}

/* SECTION 2: WELCOME */
.welcome-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.95fr;
  gap: 48px;
  align-items: center;
}

.welcome-copy h2 {
  font-size: clamp(1.8rem, 3.2vw, 2.55rem);
  color: var(--brand-burgundy-deep);
  margin: 12px 0 18px;
}

.welcome-p {
  color: var(--brand-charcoal-muted);
  margin-bottom: 14px;
  font-size: 1rem;
}

.welcome-visual {
  position: relative;
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-card);
  aspect-ratio: 4 / 3;
}

.welcome-visual img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.welcome-badge {
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 16px;
  padding: 14px 18px;
  border-radius: 10px;
  background-color: rgba(38, 11, 20, 0.88);
  backdrop-filter: blur(8px);
  color: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.welcome-badge strong {
  color: var(--brand-gold-light);
  font-size: 0.96rem;
}

.welcome-badge span {
  font-size: 0.82rem;
  color: rgba(255, 255, 255, 0.86);
}

/* SECTION 3: FIVE DIVISIONS */
.divisions-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.division-card {
  background-color: #ffffff;
  border: 1px solid var(--brand-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-soft);
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.division-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-hover);
}

.division-media {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.division-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.division-code {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 4px 10px;
  border-radius: var(--radius-pill);
  background-color: rgba(38, 11, 20, 0.86);
  color: var(--brand-gold-light);
  font-size: 0.76rem;
  font-weight: 700;
}

.division-body {
  padding: 22px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.division-brand {
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--brand-gold);
  margin-bottom: 6px;
}

.division-body h3 {
  font-size: 1.24rem;
  color: var(--brand-burgundy-deep);
  margin-bottom: 10px;
}

.division-body p {
  font-size: 0.9rem;
  color: var(--brand-charcoal-muted);
  flex: 1;
  margin-bottom: 16px;
}

.division-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-top: 12px;
  border-top: 1px solid var(--brand-border);
}

.text-cta {
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--brand-burgundy-deep);
}

.text-cta:hover {
  color: var(--brand-gold);
}

.secondary-link {
  font-size: 0.78rem;
  color: var(--brand-charcoal-muted);
  text-decoration: underline;
}

/* SECTION 4: SIGNATURE EXPERIENCES */
.experiences-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.exp-card {
  background-color: var(--brand-ivory);
  border: 1px solid var(--brand-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.exp-card:hover {
  transform: translateY(-4px);
  border-color: var(--brand-gold);
  box-shadow: var(--shadow-card);
}

.exp-img-wrap {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
}

.exp-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.exp-cat {
  position: absolute;
  left: 10px;
  bottom: 10px;
  padding: 3px 10px;
  border-radius: var(--radius-pill);
  background-color: rgba(38, 11, 20, 0.85);
  color: var(--brand-gold-light);
  font-size: 0.72rem;
  font-weight: 700;
}

.exp-body {
  padding: 16px;
}

.exp-body h3 {
  font-size: 1.06rem;
  color: var(--brand-burgundy-deep);
  margin-bottom: 6px;
}

.exp-body p {
  font-size: 0.84rem;
  color: var(--brand-charcoal-muted);
  line-height: 1.58;
}

/* SECTION 5: FLAGSHIP DESTINATION */
.flagship-head {
  display: grid;
  grid-template-columns: 1.4fr 0.8fr;
  gap: 32px;
  align-items: end;
  margin-bottom: 40px;
}

.destination-tagline {
  font-family: var(--font-display-en);
  font-size: 1.15rem;
  color: var(--brand-gold-light);
  margin-bottom: 12px;
}

.flagship-copy {
  color: rgba(255, 255, 255, 0.88);
  font-size: 0.96rem;
}

.flagship-ctas {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.modules-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.module-card {
  position: relative;
  padding: 20px;
  border-radius: 12px;
  background-color: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(226, 190, 118, 0.3);
  transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}

.module-card:hover {
  background-color: rgba(255, 255, 255, 0.12);
  border-color: var(--brand-gold-light);
  transform: translateY(-3px);
}

.module-card h3 {
  font-size: 1.02rem;
  color: var(--brand-gold-light);
  margin-bottom: 8px;
}

.module-card p {
  font-size: 0.84rem;
  color: rgba(255, 255, 255, 0.86);
  padding-right: 18px;
}

.module-arrow {
  position: absolute;
  right: 16px;
  bottom: 14px;
  color: var(--brand-gold-light);
  font-weight: 700;
}

/* SECTION 6: CULINARY */
.dining-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.dining-card {
  background-color: #ffffff;
  border: 1px solid var(--brand-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-soft);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.dining-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-hover);
}

.dining-media {
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.dining-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.dining-body {
  padding: 18px 20px;
}

.dining-body h3 {
  font-size: 1.18rem;
  color: var(--brand-burgundy-deep);
  margin-bottom: 6px;
}

.dining-body p {
  font-size: 0.88rem;
  color: var(--brand-charcoal-muted);
  margin-bottom: 10px;
}

.dining-hours {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--brand-gold);
}

/* SECTION 7: EVENTS & MICE */
.events-split {
  display: grid;
  grid-template-columns: 1.15fr 0.95fr;
  gap: 44px;
  align-items: center;
}

.events-copy h2 {
  font-size: clamp(1.8rem, 3.2vw, 2.5rem);
  color: var(--brand-burgundy-deep);
  margin: 12px 0 14px;
}

.events-lead {
  color: var(--brand-charcoal-muted);
  margin-bottom: 20px;
}

.event-chips {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.event-chips li {
  padding: 6px 13px;
  border-radius: var(--radius-pill);
  background-color: var(--brand-ivory);
  border: 1px solid var(--brand-border-strong);
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--brand-burgundy-deep);
}

.events-collage {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.events-collage img {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-card);
}

/* SECTION 8: IMPACT */
.impact-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}

.impact-pill-card {
  background-color: #ffffff;
  border: 1px solid var(--brand-border);
  border-top: 3px solid var(--brand-gold-btn);
  border-radius: var(--radius-sm);
  padding: 20px;
}

.impact-num {
  font-family: var(--font-display-en);
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--brand-gold);
  display: block;
  margin-bottom: 6px;
}

.impact-pill-card h3 {
  font-size: 1.05rem;
  color: var(--brand-burgundy-deep);
  margin-bottom: 8px;
}

.impact-pill-card p {
  font-size: 0.84rem;
  color: var(--brand-charcoal-muted);
}

/* SECTION 9: FOUNDERS QUOTE */
.founders-inner {
  padding: clamp(28px, 4.5vw, 52px);
}

.founders-quote {
  font-family: var(--font-display-en);
  font-size: clamp(1.35rem, 2.5vw, 1.95rem);
  line-height: 1.48;
  color: #ffffff;
  margin: 18px 0 28px;
}

html[lang='km'] .founders-quote {
  font-family: var(--font-body-km);
  font-size: clamp(1.1rem, 2vw, 1.4rem);
  font-weight: 500;
  line-height: 1.8;
}

.founders-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}

.founders-meta strong {
  display: block;
  font-size: 1.08rem;
  color: var(--brand-gold-light);
}

.founders-meta span {
  font-size: 0.86rem;
  color: rgba(255, 255, 255, 0.85);
}

/* SECTION 10: NEWS */
.news-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.news-card {
  background-color: #ffffff;
  border: 1px solid var(--brand-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-soft);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.news-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-hover);
}

.news-media {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.news-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.news-cat {
  position: absolute;
  left: 10px;
  top: 10px;
  padding: 3px 10px;
  border-radius: var(--radius-pill);
  background-color: rgba(38, 11, 20, 0.88);
  color: var(--brand-gold-light);
  font-size: 0.72rem;
  font-weight: 700;
}

.news-body {
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.news-date {
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--brand-gold);
}

.news-body h3 {
  font-size: 1.04rem;
  color: var(--brand-burgundy-deep);
  line-height: 1.35;
}

.news-body p {
  font-size: 0.84rem;
  color: var(--brand-charcoal-muted);
}

/* SECTION 11: FINAL CTA */
.final-cta-section {
  background: linear-gradient(135deg, #2d0f18 0%, var(--brand-burgundy) 100%);
  color: #ffffff;
  text-align: center;
}

.final-cta-inner {
  max-width: 860px;
}

.final-cta-inner h2 {
  font-size: clamp(1.9rem, 3.8vw, 2.9rem);
  color: #ffffff;
  margin: 12px 0 14px;
}

.final-cta-inner p {
  color: rgba(255, 255, 255, 0.9);
  font-size: 1.04rem;
  margin-bottom: 28px;
}

.final-cta-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
}

@media (max-width: 1080px) {
  .experiences-grid,
  .modules-grid,
  .impact-grid,
  .news-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .divisions-grid,
  .dining-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .flagship-head {
    grid-template-columns: 1fr;
  }

  .flagship-ctas {
    flex-direction: row;
    flex-wrap: wrap;
  }
}

@media (max-width: 820px) {
  .welcome-grid,
  .events-split {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}

@media (max-width: 600px) {
  .divisions-grid,
  .experiences-grid,
  .modules-grid,
  .dining-grid,
  .impact-grid,
  .news-grid,
  .events-collage {
    grid-template-columns: 1fr;
  }

  .hero-actions .btn,
  .final-cta-actions .btn {
    width: 100%;
  }
}
</style>
