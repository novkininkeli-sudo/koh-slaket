<script setup>
import { ref, computed, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { BaseBreadcrumb, BaseSectionHeader } from '@/components/base'
import CentralEnquiryForm from '@/components/CentralEnquiryForm.vue'
import { experiences, getExperienceBySlug, restaurants, venues } from '@/data/experiencesData'
import { useLanguage } from '@/composables/useLanguage'
import { applyPageSeo } from '@/utils/seo'
import { trackEvent } from '@/utils/analytics'

const props = defineProps({
  forcedSlug: {
    type: String,
    default: '',
  },
})

const route = useRoute()
const { lang, t, localizedPath } = useLanguage()

const activeSlug = computed(() => props.forcedSlug || String(route.params.slug || 'dining'))
const exp = computed(() => getExperienceBySlug(activeSlug.value) || experiences[0])

const selectedVenueId = ref('')
const openFaqIdx = ref(0)

const matchingVenues = computed(() => {
  if (exp.value.slug === 'mice') return venues
  if (exp.value.slug === 'weddings') return venues.filter((v) => v.suitableFor.includes('wedding'))
  return []
})

function enquireVenue(venueId) {
  selectedVenueId.value = venueId
  trackEvent('cta_click', { location: 'venue_preselect', venueId })
  const el = document.getElementById('experience-enquiry')
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/**
 * Generates and downloads a structured Venue Fact Sheet (.txt) per Section 8 Venue Content Data Fields.
 */
function downloadVenueFactSheet(v) {
  const lines = [
    `KOH SLAKET LIFESTYLE RESORT — VENUE FACT SHEET`,
    `==================================================`,
    `Venue Name: ${v.name.en} (${v.name.km})`,
    `Classification: ${v.classification.en}`,
    `Summary: ${v.shortDescription.en}`,
    ``,
    `CAPACITIES`,
    `- Standing: ${v.capacities.standing} guests`,
    `- Theatre: ${v.capacities.theatre} guests`,
    `- Classroom: ${v.capacities.classroom} guests`,
    `- Banquet: ${v.capacities.banquet} guests`,
    ``,
    `DIMENSIONS & CEILING HEIGHT`,
    `${v.dimensions.en}`,
    ``,
    `FLOOR PLAN OVERVIEW`,
    `${v.floorPlanNotes.en}`,
    ``,
    `FURNITURE & AUDIOVISUAL EQUIPMENT`,
    `${v.furnitureAndAv.en}`,
    ``,
    `CATERING OPTIONS & FOOD-SERVICE POLICY`,
    `${v.catering.en}`,
    ``,
    `ACCESSIBILITY, PARKING & RESTROOMS`,
    `${v.accessibilityAndParking.en}`,
    ``,
    `CONTACT & BOOKING`,
    `Koh Slaket Group — MICE & Events Desk`,
    `Phone / Telegram: +855 96 8888 811 / +855 16 818 424`,
    `Email: events@kohslaket.com`,
    `Location: National Road 1, Kien Svay District, Kandal Province (20 mins from Phnom Penh)`,
  ]
  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `Koh-Slaket-${v.id}-Fact-Sheet.txt`
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
  trackEvent('factsheet_download', { venueId: v.id })
}

watchEffect(() => {
  const e = exp.value
  applyPageSeo({
    title: t(e.title),
    description: t(e.shortDesc),
    path: localizedPath(e.aliasPath || `/experiences/${e.slug}`),
    lang: lang.value,
    image: e.image,
  })
})
</script>

<template>
  <div class="exp-detail">
    <!-- HERO -->
    <section class="exp-hero">
      <div class="exp-hero-bg" aria-hidden="true">
        <img :src="exp.image" :alt="t(exp.title)" />
        <div class="exp-scrim"></div>
      </div>
      <div class="container exp-hero-inner">
        <BaseBreadcrumb
          :items="[
            { label: lang === 'km' ? 'ទំព័រដើម' : 'Home', to: localizedPath('/') },
            { label: lang === 'km' ? 'បទពិសោធន៍' : 'Experiences', to: localizedPath('/experiences') },
            { label: t(exp.title) },
          ]"
          variant="dark"
        />
        <span class="cat-badge">{{ t(exp.category) }}</span>
        <h1>{{ t(exp.title) }}</h1>
        <p class="exp-lead">{{ t(exp.shortDesc) }}</p>
        <a href="#experience-enquiry" class="btn btn-gold">
          {{ lang === 'km' ? 'សាកសួរ ឬកក់ឥឡូវនេះ' : 'Enquire or Book Now' }} ↓
        </a>
      </div>
    </section>

    <!-- SIX REQUIRED VISITOR QUESTIONS (Section 8 Experience Page Requirements) -->
    <section class="section surface-white">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'ព័ត៌មានសំខាន់ៗសម្រាប់ភ្ញៀវ' : 'Essential Visitor Guide'"
          :title="lang === 'km' ? 'អ្វីដែលអ្នកគួរដឹងមុនពេលមកទស្សនា' : 'Everything You Need to Know'"
        />
        <div class="qa-grid">
          <article class="qa-card">
            <h3>{{ lang === 'km' ? '១. តើវាជាអ្វី?' : '1. What is it?' }}</h3>
            <p>{{ t(exp.answers.whatIsIt) }}</p>
          </article>
          <article class="qa-card">
            <h3>{{ lang === 'km' ? '២. សម្រាប់អ្នកណា?' : '2. Who is it for?' }}</h3>
            <p>{{ t(exp.answers.whoIsItFor) }}</p>
          </article>
          <article class="qa-card">
            <h3>{{ lang === 'km' ? '៣. តើរួមបញ្ចូលអ្វីខ្លះ?' : '3. What is included?' }}</h3>
            <p>{{ t(exp.answers.whatsIncluded) }}</p>
          </article>
          <article class="qa-card">
            <h3>{{ lang === 'km' ? '៤. ធ្វើឡើងនៅទីណា?' : '4. Where does it happen?' }}</h3>
            <p>{{ t(exp.answers.where) }}</p>
          </article>
          <article class="qa-card">
            <h3>{{ lang === 'km' ? '៥. ត្រូវការពេលប៉ុន្មាន?' : '5. How much time is needed?' }}</h3>
            <p>{{ t(exp.answers.duration) }}</p>
          </article>
          <article class="qa-card">
            <h3>{{ lang === 'km' ? '៦. របៀបកក់ ឬសាកសួរ?' : '6. How do you enquire or book?' }}</h3>
            <p>{{ t(exp.answers.howToBook) }}</p>
          </article>
        </div>

        <div v-if="exp.extraDetails?.length" class="extra-details">
          <div v-for="detail in exp.extraDetails" :key="detail.label.en" class="extra-row">
            <strong>{{ t(detail.label) }}</strong>
            <p>{{ t(detail.value) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- DINING: SIX RESTAURANTS DIRECTORY -->
    <section v-if="exp.slug === 'dining'" class="section surface-ivory">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'ភោជនីយដ្ឋានទាំង ៦' : 'Our Six Dining Concepts'"
          :title="lang === 'km' ? 'ជ្រើសរើសភោជនីយដ្ឋាន ឬហាងកាហ្វេ' : 'Explore Individual Restaurants & Menus'"
        />
        <div class="rest-grid">
          <RouterLink
            v-for="r in restaurants"
            :key="r.slug"
            :to="localizedPath(`/restaurants/${r.slug}`)"
            class="rest-card"
          >
            <img :src="r.image" :alt="t(r.name)" loading="lazy" />
            <div class="rest-body">
              <h3>{{ t(r.name) }}</h3>
              <p>{{ t(r.concept) }}</p>
              <span class="rest-meta">{{ t(r.hours) }} · {{ t(r.cuisine) }}</span>
              <span class="rest-cta">{{ lang === 'km' ? 'មើលម៉ឺនុយ និងកក់តុ' : 'View Menu & Reserve' }} →</span>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- ACCOMMODATION: ROOM TYPES & OCCUPANCY -->
    <section v-if="exp.rooms?.length" class="section surface-ivory">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'ជម្រើសបន្ទប់ស្នាក់នៅ' : 'Room Types & Occupancy'"
          :title="lang === 'km' ? 'ប្រភេទបន្ទប់ និងសម្ភារៈបរិក្ខារ' : 'Stays Designed for Calm Nature Escapes'"
        />
        <div class="rooms-grid">
          <article v-for="room in exp.rooms" :key="room.type.en" class="room-card">
            <h3>{{ t(room.type) }}</h3>
            <span class="room-occ">{{ t(room.occupancy) }}</span>
            <p>{{ t(room.amenities) }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- WEDDINGS: PACKAGES & FAQ -->
    <section v-if="exp.packages?.length" class="section surface-ivory">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'កញ្ចប់ពិធីមង្គលការ' : 'Wedding Packages'"
          :title="lang === 'km' ? 'ជម្រើសពិធីមង្គលការ និងការអបអរសាទរ' : 'Curated Ceremonies & Receptions'"
        />
        <div class="rooms-grid">
          <article v-for="pkg in exp.packages" :key="pkg.name.en" class="room-card">
            <h3>{{ t(pkg.name) }}</h3>
            <span class="room-occ">{{ t(pkg.venue) }}</span>
            <p>{{ t(pkg.inclusions) }}</p>
          </article>
        </div>

        <div v-if="exp.faqs?.length" class="faq-block">
          <h3>{{ lang === 'km' ? 'សំណួរដែលសួរញឹកញាប់អំពីពិធីមង្គលការ (FAQ)' : 'Wedding Frequently Asked Questions' }}</h3>
          <div v-for="(faq, idx) in exp.faqs" :key="faq.q.en" class="faq-item">
            <button
              type="button"
              class="faq-btn"
              :aria-expanded="openFaqIdx === idx"
              @click="openFaqIdx = openFaqIdx === idx ? -1 : idx"
            >
              <span>{{ t(faq.q) }}</span>
              <span>{{ openFaqIdx === idx ? '−' : '+' }}</span>
            </button>
            <p v-if="openFaqIdx === idx" class="faq-ans">{{ t(faq.a) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- MICE & WEDDING VENUES (FULL SECTION 8 VENUE CONTENT DATA FIELDS) -->
    <section v-if="matchingVenues.length" class="section surface-white">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'ព័ត៌មានបច្ចេកទេសទីតាំង (Venue Specs)' : 'Venue Specifications & Capacities'"
          :title="lang === 'km' ? 'សាលប្រជុំ សាលពិធី និងទីលានមាត់ទឹក' : 'Compare Venues, Layouts & Facilities'"
        />

        <div class="venues-list">
          <article v-for="v in matchingVenues" :id="v.id" :key="v.id" class="venue-card">
            <div class="venue-top">
              <div class="venue-photo">
                <img :src="v.image" :alt="t(v.name)" loading="lazy" />
                <span class="venue-class">{{ t(v.classification) }}</span>
              </div>
              <div class="venue-head">
                <h3>{{ t(v.name) }}</h3>
                <p class="venue-desc">{{ t(v.shortDescription) }}</p>

                <!-- Standing, Theatre, Classroom & Banquet Capacities -->
                <div class="cap-table" role="region" :aria-label="`${t(v.name)} capacities`">
                  <div class="cap-cell">
                    <span>{{ lang === 'km' ? 'ឈរ (Standing)' : 'Standing' }}</span>
                    <strong>{{ v.capacities.standing }}</strong>
                  </div>
                  <div class="cap-cell">
                    <span>{{ lang === 'km' ? 'រោងកុន (Theatre)' : 'Theatre' }}</span>
                    <strong>{{ v.capacities.theatre }}</strong>
                  </div>
                  <div class="cap-cell">
                    <span>{{ lang === 'km' ? 'ថ្នាក់រៀន (Classroom)' : 'Classroom' }}</span>
                    <strong>{{ v.capacities.classroom }}</strong>
                  </div>
                  <div class="cap-cell">
                    <span>{{ lang === 'km' ? 'ជប់លៀង (Banquet)' : 'Banquet' }}</span>
                    <strong>{{ v.capacities.banquet }}</strong>
                  </div>
                </div>

                <div class="venue-actions">
                  <button type="button" class="btn btn-burgundy" @click="enquireVenue(v.id)">
                    {{ lang === 'km' ? 'សាកសួរអំពីទីតាំងនេះ' : 'Enquire About This Venue' }} →
                  </button>
                  <button type="button" class="btn btn-outline-burgundy" @click="downloadVenueFactSheet(v)">
                    {{ lang === 'km' ? 'ទាញយក Fact Sheet ↓' : 'Download Fact Sheet ↓' }}
                  </button>
                </div>
              </div>
            </div>

            <dl class="venue-specs">
              <div>
                <dt>{{ lang === 'km' ? 'ទំហំ និងកម្ពស់ពិដាន' : 'Dimensions & Ceiling Height' }}</dt>
                <dd>{{ t(v.dimensions) }}</dd>
              </div>
              <div>
                <dt>{{ lang === 'km' ? 'ប្លង់សាល (Floor Plan)' : 'Floor Plan Layout' }}</dt>
                <dd>{{ t(v.floorPlanNotes) }}</dd>
              </div>
              <div>
                <dt>{{ lang === 'km' ? 'សង្ហារិម និងឧបករណ៍ AV' : 'Furniture & Audiovisual Equipment' }}</dt>
                <dd>{{ t(v.furnitureAndAv) }}</dd>
              </div>
              <div>
                <dt>{{ lang === 'km' ? 'ម្ហូបអាហារ និងលក្ខខណ្ឌ' : 'Catering Options & Restrictions' }}</dt>
                <dd>{{ t(v.catering) }}</dd>
              </div>
              <div>
                <dt>{{ lang === 'km' ? 'ភាពងាយស្រួល ចំណត និងបន្ទប់ទឹក' : 'Accessibility, Parking & Restrooms' }}</dt>
                <dd>{{ t(v.accessibilityAndParking) }}</dd>
              </div>
            </dl>
          </article>
        </div>
      </div>
    </section>

    <!-- CENTRAL ENQUIRY FORM (PRESELECTED TO EXPERIENCE / VENUE) -->
    <section id="experience-enquiry" class="section surface-ivory">
      <div class="container form-narrow">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'កក់ ឬសាកសួរព័ត៌មាន' : 'Book or Enquire'"
          :title="lang === 'km' ? `ផ្ញើសំណួរសម្រាប់ ${t(exp.title)}` : `Enquire About ${t(exp.title)}`"
        />
        <CentralEnquiryForm
          :initial-type="exp.enquiryType"
          :preselected-venue="selectedVenueId"
        />
      </div>
    </section>
  </div>
</template>

<style scoped>
.surface-white { background-color: #ffffff; }
.surface-ivory { background-color: var(--brand-ivory); }

.exp-hero {
  position: relative;
  min-height: 410px;
  display: flex;
  align-items: flex-end;
  padding: 64px 0 52px;
  color: #ffffff;
  background-color: #240d14;
  border-bottom: 3px solid var(--brand-gold-btn);
  overflow: hidden;
}

.exp-hero-bg { position: absolute; inset: 0; }
.exp-hero-bg img { width: 100%; height: 100%; object-fit: cover; opacity: 0.45; }
.exp-scrim { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(28, 9, 16, 0.5) 0%, rgba(28, 9, 16, 0.92) 100%); }
.exp-hero-inner { position: relative; z-index: 2; max-width: 820px; }
.cat-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: var(--radius-pill);
  border: 1px solid rgba(226, 190, 118, 0.65);
  color: var(--brand-gold-light);
  font-size: 0.76rem;
  font-weight: 700;
  margin: 12px 0 8px;
}
.exp-hero h1 { font-size: clamp(2rem, 4.2vw, 3.1rem); color: #ffffff; margin-bottom: 12px; }
.exp-lead { color: rgba(255, 255, 255, 0.92); max-width: 680px; margin-bottom: 22px; }

.qa-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.qa-card {
  background-color: var(--brand-ivory);
  border: 1px solid var(--brand-border);
  border-top: 3px solid var(--brand-gold-btn);
  border-radius: var(--radius-sm);
  padding: 22px;
}
.qa-card h3 { font-size: 1.04rem; color: var(--brand-burgundy-deep); margin-bottom: 8px; }
.qa-card p { font-size: 0.9rem; color: var(--brand-charcoal-muted); }

.extra-details {
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.extra-row {
  padding: 16px 20px;
  border-radius: 10px;
  background-color: var(--brand-gold-tint);
  border-left: 4px solid var(--brand-gold-btn);
}
.extra-row strong { display: block; color: var(--brand-burgundy-deep); font-size: 0.92rem; margin-bottom: 4px; }
.extra-row p { font-size: 0.88rem; color: var(--brand-charcoal); }

.rest-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
.rest-card {
  background-color: #ffffff;
  border: 1px solid var(--brand-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-soft);
}
.rest-card img { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; }
.rest-body { padding: 20px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
.rest-body h3 { font-size: 1.18rem; color: var(--brand-burgundy-deep); }
.rest-body p { font-size: 0.88rem; color: var(--brand-charcoal-muted); flex: 1; }
.rest-meta { font-size: 0.78rem; color: var(--brand-gold); font-weight: 700; }
.rest-cta { font-size: 0.86rem; font-weight: 700; color: var(--brand-burgundy-deep); }

.rooms-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.room-card {
  background-color: #ffffff;
  border: 1px solid var(--brand-border);
  border-top: 3px solid var(--brand-burgundy-deep);
  border-radius: var(--radius-sm);
  padding: 24px;
}
.room-card h3 { font-size: 1.15rem; color: var(--brand-burgundy-deep); margin-bottom: 4px; }
.room-occ { display: block; font-size: 0.82rem; font-weight: 700; color: var(--brand-gold); margin-bottom: 10px; }
.room-card p { font-size: 0.9rem; color: var(--brand-charcoal-muted); }

.faq-block {
  margin-top: 42px;
  max-width: 840px;
  margin-left: auto;
  margin-right: auto;
}
.faq-block h3 { font-size: 1.4rem; color: var(--brand-burgundy-deep); margin-bottom: 16px; }
.faq-item {
  background-color: #ffffff;
  border: 1px solid var(--brand-border);
  border-radius: 10px;
  margin-bottom: 10px;
  overflow: hidden;
}
.faq-btn {
  width: 100%;
  text-align: left;
  padding: 16px 20px;
  background: transparent;
  border: none;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  font-weight: 700;
  color: var(--brand-burgundy-deep);
  font-size: 0.96rem;
}
.faq-ans { padding: 0 20px 18px; font-size: 0.92rem; color: var(--brand-charcoal-muted); }

/* VENUE DATA CARDS */
.venues-list { display: flex; flex-direction: column; gap: 28px; }
.venue-card {
  background-color: var(--brand-ivory);
  border: 1px solid var(--brand-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-soft);
}
.venue-top { display: grid; grid-template-columns: 360px 1fr; gap: 28px; padding: 24px; background-color: #ffffff; }
.venue-photo { position: relative; border-radius: 10px; overflow: hidden; aspect-ratio: 16 / 10; }
.venue-photo img { width: 100%; height: 100%; object-fit: cover; }
.venue-class {
  position: absolute;
  left: 10px;
  bottom: 10px;
  padding: 4px 10px;
  border-radius: var(--radius-pill);
  background-color: rgba(38, 11, 20, 0.88);
  color: var(--brand-gold-light);
  font-size: 0.74rem;
  font-weight: 700;
}
.venue-head h3 { font-size: 1.45rem; color: var(--brand-burgundy-deep); margin-bottom: 8px; }
.venue-desc { font-size: 0.94rem; color: var(--brand-charcoal-muted); margin-bottom: 16px; }
.cap-table {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin-bottom: 18px;
}
.cap-cell {
  background-color: var(--brand-ivory);
  border: 1px solid var(--brand-border);
  border-radius: 8px;
  padding: 10px;
  text-align: center;
}
.cap-cell span { display: block; font-size: 0.72rem; color: var(--brand-charcoal-muted); }
.cap-cell strong { font-family: var(--font-display-en); font-size: 1.3rem; color: var(--brand-burgundy-deep); }
.venue-actions { display: flex; flex-wrap: wrap; gap: 10px; }

.venue-specs {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px 24px;
  padding: 22px 24px;
  border-top: 1px solid var(--brand-border);
}
.venue-specs dt { font-size: 0.76rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--brand-gold); margin-bottom: 3px; }
.venue-specs dd { font-size: 0.88rem; color: var(--brand-charcoal); }

.form-narrow { max-width: 820px; }

@media (max-width: 960px) {
  .qa-grid, .rest-grid, .rooms-grid { grid-template-columns: repeat(2, 1fr); }
  .venue-top { grid-template-columns: 1fr; }
}

@media (max-width: 640px) {
  .qa-grid, .rest-grid, .rooms-grid, .venue-specs { grid-template-columns: 1fr; }
  .cap-table { grid-template-columns: repeat(2, 1fr); }
}
</style>
