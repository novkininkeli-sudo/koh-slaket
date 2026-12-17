<script setup>
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import CentralEnquiryForm from '@/components/CentralEnquiryForm.vue'
import { contactInfo, groupBrand } from '@/data/groupConfig'
import { useLanguage } from '@/composables/useLanguage'
import { applyPageSeo } from '@/utils/seo'
import { trackEvent } from '@/utils/analytics'

const route = useRoute()
const { lang, t, localizedPath } = useLanguage()

const initialType = computed(() => {
  const paramType = typeof route.params.enquiryType === 'string' ? route.params.enquiryType : ''
  const queryType = typeof route.query.type === 'string' ? route.query.type : ''
  return paramType || queryType || 'visit'
})

const preselectedVenue = computed(() =>
  typeof route.query.venue === 'string' ? route.query.venue : '',
)

const preselectedRestaurant = computed(() =>
  typeof route.query.restaurant === 'string' ? route.query.restaurant : '',
)

watchEffect(() => {
  applyPageSeo({
    title: lang.value === 'km' ? 'ទំនាក់ទំនង និងសាកសួរព័ត៌មាន' : 'Contact & Central Enquiry',
    description:
      lang.value === 'km'
        ? 'ទាក់ទង កោះស្លាកែត គ្រុប សម្រាប់ការកក់តុភោជនីយដ្ឋាន ពិធីមង្គលការ MICE ការស្នាក់នៅ ភាពជាដៃគូ ឬផលិតកម្មមេឌា។'
        : 'Contact Koh Slaket Group for visits, restaurant reservations, weddings, MICE events, accommodation, partnerships, careers and media production.',
    path: localizedPath(route.params.enquiryType ? `/contact/${route.params.enquiryType}` : '/contact'),
    lang: lang.value,
  })
})
</script>

<template>
  <div class="contact-page">
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">{{ lang === 'km' ? 'ប្រព័ន្ធទំនាក់ទំនងរួម' : 'Central Enquiry System' }}</span>
        <h1>{{ lang === 'km' ? 'ទំនាក់ទំនង កោះស្លាកែត គ្រុប' : 'Contact Koh Slaket Group' }}</h1>
        <p class="lead">
          {{
            lang === 'km'
              ? 'ជ្រើសរើសប្រភេទសំណួររបស់អ្នក ដើម្បីបញ្ជូនផ្ទាល់ទៅក្រុមការងារទទួលខុសត្រូវ។ យើងឆ្លើយតបរាល់សំណួរក្នុងរយៈពេល ១ ថ្ងៃធ្វើការ។'
              : 'Select your enquiry type below to display relevant details and route directly to the responsible team. We respond within one business day.'
          }}
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container contact-grid">
        <CentralEnquiryForm
          :initial-type="initialType"
          :preselected-venue="preselectedVenue"
          :preselected-restaurant="preselectedRestaurant"
        />

        <aside class="sidebar">
          <div class="info-box">
            <span class="eyebrow">{{ lang === 'km' ? 'ព័ត៌មានទំនាក់ទំនងផ្ទាល់' : 'Direct Contact Details' }}</span>
            <h2>{{ t(groupBrand.name) }}</h2>
            <p class="addr">{{ t(contactInfo.address) }}</p>
            <p class="hrs">{{ t(contactInfo.hours) }}</p>

            <ul class="direct-list">
              <li v-for="ph in contactInfo.phones" :key="ph.display">
                <span>{{ t(ph.label) }}</span>
                <a
                  :href="ph.href"
                  @click="trackEvent('phone_click', { phone: ph.display, location: 'contact_sidebar' })"
                >
                  {{ ph.display }}
                </a>
              </li>
              <li>
                <span>{{ lang === 'km' ? 'អ៊ីមែលផ្លូវការ' : 'Official Email' }}</span>
                <a :href="`mailto:${contactInfo.email}`">{{ contactInfo.email }}</a>
              </li>
              <li>
                <span>Telegram</span>
                <a
                  :href="contactInfo.telegramUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  @click="trackEvent('telegram_click', { location: 'contact_sidebar' })"
                >
                  {{ lang === 'km' ? 'ជជែកតាម Telegram ↗' : 'Message on Telegram ↗' }}
                </a>
              </li>
            </ul>

            <a
              :href="contactInfo.mapsDirectionsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-outline-burgundy full-w"
              @click="trackEvent('directions_click', { location: 'contact_sidebar' })"
            >
              {{ lang === 'km' ? 'បើក Google Maps ↗' : 'Get Directions (Google Maps) ↗' }}
            </a>
          </div>

          <div class="info-box careers-box">
            <h3>{{ lang === 'km' ? 'ឱកាសការងារ (Careers)' : 'Careers at Koh Slaket Group' }}</h3>
            <p>
              {{
                lang === 'km'
                  ? 'យើងស្វាគមន៍បុគ្គលិកមានទេពកោសល្យក្នុងវិស័យបដិសណ្ឋារកិច្ច ម្ហូបអាហារ សុខុមាលភាព អប់រំ និងប្រព័ន្ធផ្សព្វផ្សាយ។ សូមផ្ញើប្រវត្តិរូបសង្ខេបទៅកាន់អ៊ីមែលរបស់យើង។'
                  : 'We welcome Cambodian talent across hospitality, culinary arts, wellness, education and creative production. Send your CV and area of interest to our team.'
              }}
            </p>
            <a :href="`mailto:${contactInfo.email}?subject=Careers%20Enquiry`" class="inline-cta">
              {{ contactInfo.email }} →
            </a>
          </div>

          <div class="map-box">
            <iframe
              :src="contactInfo.mapsEmbedUrl"
              title="Koh Slaket Group Location Map"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>

<style scoped>
.contact-grid {
  display: grid;
  grid-template-columns: 1.3fr 0.85fr;
  gap: 30px;
  align-items: start;
}

.sidebar {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.info-box {
  background-color: #ffffff;
  border: 1px solid var(--brand-border);
  border-top: 3px solid var(--brand-gold-btn);
  border-radius: var(--radius-md);
  padding: 26px;
  box-shadow: var(--shadow-soft);
}

.info-box h2 {
  font-size: 1.45rem;
  color: var(--brand-burgundy-deep);
  margin: 8px 0 10px;
}

.info-box h3 {
  font-size: 1.18rem;
  color: var(--brand-burgundy-deep);
  margin-bottom: 8px;
}

.addr { font-size: 0.9rem; color: var(--brand-charcoal); margin-bottom: 6px; }
.hrs { font-size: 0.84rem; color: var(--brand-gold); font-weight: 700; margin-bottom: 18px; }

.direct-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 18px;
}

.direct-list li {
  display: flex;
  flex-direction: column;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--brand-border);
}

.direct-list span {
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--brand-charcoal-muted);
}

.direct-list a {
  font-weight: 700;
  color: var(--brand-burgundy-deep);
  font-size: 0.96rem;
}

.full-w { width: 100%; }

.careers-box p { font-size: 0.88rem; color: var(--brand-charcoal-muted); margin-bottom: 10px; }
.inline-cta { font-weight: 700; font-size: 0.88rem; color: var(--brand-burgundy-deep); }

.map-box {
  border-radius: var(--radius-md);
  overflow: hidden;
  border: 1px solid var(--brand-border);
}

.map-box iframe {
  width: 100%;
  height: 240px;
  border: 0;
  display: block;
}

@media (max-width: 960px) {
  .contact-grid { grid-template-columns: 1fr; }
}
</style>
