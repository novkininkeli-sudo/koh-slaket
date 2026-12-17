<script setup>
import { watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import { BaseSectionHeader } from '@/components/base'
import { groupBrand, contactInfo } from '@/data/groupConfig'
import { resortModules, restaurants } from '@/data/experiencesData'
import { useLanguage } from '@/composables/useLanguage'
import { applyPageSeo, buildLocalBusinessSchema } from '@/utils/seo'
import { trackEvent } from '@/utils/analytics'

const { lang, t, localizedPath } = useLanguage()

watchEffect(() => {
  applyPageSeo({
    title:
      lang.value === 'km'
        ? 'រមណីយដ្ឋាន កោះស្លាកែត — គោលដៅទេសចរណ៍ស្នូល'
        : 'Koh Slaket Lifestyle Resort — Flagship Destination',
    description: t(groupBrand.destinationStatement),
    path: localizedPath('/destinations/lifestyle-resort'),
    lang: lang.value,
    image: '/images/hero-koh-slaket.jpg',
    schema: buildLocalBusinessSchema(),
  })
})
</script>

<template>
  <div class="destination-page">
    <section class="dest-hero">
      <div class="dest-hero-bg" aria-hidden="true">
        <img src="/images/hero-koh-slaket.jpg" :alt="lang === 'km' ? 'រមណីយដ្ឋាន កោះស្លាកែត' : 'Koh Slaket Lifestyle Resort'" />
        <div class="dest-scrim"></div>
      </div>
      <div class="container dest-hero-inner">
        <span class="eyebrow on-dark">
          {{ lang === 'km' ? 'គោលដៅទេសចរណ៍ស្នូល' : 'Flagship Destination' }}
        </span>
        <h1>{{ lang === 'km' ? 'រមណីយដ្ឋាន កោះស្លាកែត' : 'Koh Slaket Lifestyle Resort' }}</h1>
        <p class="dest-statement">{{ t(groupBrand.destinationStatement) }}</p>
        <p class="dest-lead">
          {{
            lang === 'km'
              ? 'មានទីតាំងនៅស្រុកកៀនស្វាយ ខេត្តកណ្ដាល ប្រមាណ ២០ នាទីពីរាជធានីភ្នំពេញ តាមបណ្ដោយផ្លូវជាតិលេខ ១ — ប្រមូលផ្តុំវប្បធម៌ខ្មែរ ទេសភាពមាត់ទឹក ភោជនីយដ្ឋាន ៦ ប្រភេទ ពិធីមង្គលការ MICE សុខុមាលភាព និងការកម្សាន្តគ្រួសារ។'
              : 'Located in Kien Svay, Kandal Province approximately 20 minutes from Phnom Penh along National Road 1 — bringing together Khmer culture, waterfront landscapes, six culinary concepts, weddings, MICE, wellness and family recreation.'
          }}
        </p>
        <div class="dest-actions">
          <RouterLink :to="localizedPath('/contact/visit')" class="btn btn-gold">
            {{ lang === 'km' ? 'រៀបចំដំណើរទស្សនកិច្ច' : 'Plan Your Visit' }}
          </RouterLink>
          <RouterLink :to="localizedPath('/experiences/dining')" class="btn btn-outline-ivory">
            {{ lang === 'km' ? 'មើលភោជនីយដ្ឋាន' : 'View Dining Experiences' }}
          </RouterLink>
          <RouterLink :to="localizedPath('/contact/event-enquiry')" class="btn btn-outline-ivory">
            {{ lang === 'km' ? 'រៀបចំកម្មវិធី / MICE' : 'Plan an Event' }}
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 8 RESORT CONTENT MODULES -->
    <section class="section surface-white">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'អ្វីៗគ្រប់យ៉ាងនៅក្នុងគោលដៅតែមួយ' : 'Destination Highlights'"
          :title="lang === 'km' ? 'ផ្នែកសំខាន់ៗទាំង ៨ នៃរមណីយដ្ឋាន កោះស្លាកែត' : 'Eight Ways to Experience Koh Slaket Lifestyle Resort'"
        />
        <div class="mod-grid">
          <RouterLink
            v-for="(mod, idx) in resortModules"
            :key="mod.title.en"
            :to="localizedPath(mod.path)"
            class="mod-card"
          >
            <span class="mod-num">0{{ idx + 1 }}</span>
            <h3>{{ t(mod.title) }}</h3>
            <p>{{ t(mod.desc) }}</p>
            <span class="mod-go">{{ lang === 'km' ? 'ស្វែងយល់បន្ថែម' : 'Explore' }} →</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- SIX DINING VENUES -->
    <section class="section surface-ivory">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'ភោជនីយដ្ឋាន និងហាងកាហ្វេ' : 'Culinary Collection'"
          :title="lang === 'km' ? 'ភោជនីយដ្ឋានទាំង ៦ នៅកោះស្លាកែត' : 'Six Distinct Dining Venues'"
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
              <p>{{ t(r.shortFocus) }}</p>
              <span>{{ t(r.hours) }}</span>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- LOCATION, MAP & FUTURE PROPERTIES -->
    <section class="section surface-white">
      <div class="container map-grid">
        <div>
          <span class="eyebrow">{{ lang === 'km' ? 'ទីតាំង និងការធ្វើដំណើរ' : 'Location & Directions' }}</span>
          <h2>{{ lang === 'km' ? 'ត្រឹមតែ ២០ នាទីពីរាជធានីភ្នំពេញ' : 'Just 20 Minutes From Phnom Penh' }}</h2>
          <p class="map-address">{{ t(contactInfo.address) }}</p>
          <p class="map-hours">{{ t(contactInfo.hours) }}</p>

          <div class="map-actions">
            <a
              :href="contactInfo.mapsDirectionsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-burgundy"
              @click="trackEvent('directions_click', { location: 'destination_page' })"
            >
              {{ lang === 'km' ? 'បើក Google Maps ↗' : 'Get Directions on Google Maps ↗' }}
            </a>
            <a
              :href="contactInfo.phones[0].href"
              class="btn btn-outline-burgundy"
              @click="trackEvent('phone_click', { phone: contactInfo.phones[0].display, location: 'destination_page' })"
            >
              {{ contactInfo.phones[0].display }}
            </a>
          </div>

          <div class="future-box">
            <h3>{{ lang === 'km' ? 'គម្រោងអភិវឌ្ឍន៍គោលដៅនាពេលអនាគត' : 'Future Properties & Destination Expansion' }}</h3>
            <p>
              {{
                lang === 'km'
                  ? 'កោះស្លាកែត គ្រុប កំពុងបន្តអភិវឌ្ឍជំហានបន្ទាប់នៃកន្លែងស្នាក់នៅមាត់ទឹក មជ្ឈមណ្ឌលសុខុមាលភាព និងគោលដៅវប្បធម៌ថ្មីៗនៅកម្ពុជា។ ដៃគូ និងវិនិយោគិនអាចទាក់ទងការិយាល័យភាពជាដៃគូរបស់យើង។'
                  : 'Koh Slaket Group continues to plan next-phase waterfront accommodation, expanded wellness facilities and future Cambodian cultural destinations. Partners and investors are welcome to connect with our Partnerships Office.'
              }}
            </p>
            <RouterLink :to="localizedPath('/partnerships')" class="inline-cta">
              {{ lang === 'km' ? 'ស្វែងយល់ពីភាពជាដៃគូ និងការវិនិយោគ' : 'Explore Partnerships & Development' }} →
            </RouterLink>
          </div>
        </div>

        <div class="map-embed-wrap">
          <iframe
            :src="contactInfo.mapsEmbedUrl"
            title="Koh Slaket Lifestyle Resort Location Map"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.surface-white { background-color: #ffffff; }
.surface-ivory { background-color: var(--brand-ivory); }

.dest-hero {
  position: relative;
  min-height: 480px;
  display: flex;
  align-items: flex-end;
  padding: 72px 0 58px;
  color: #ffffff;
  background-color: #240d14;
  border-bottom: 3px solid var(--brand-gold-btn);
  overflow: hidden;
}

.dest-hero-bg { position: absolute; inset: 0; }
.dest-hero-bg img { width: 100%; height: 100%; object-fit: cover; opacity: 0.48; }
.dest-scrim { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(28, 9, 16, 0.5) 0%, rgba(28, 9, 16, 0.92) 100%); }
.dest-hero-inner { position: relative; z-index: 2; max-width: 860px; }
.on-dark { color: var(--brand-gold-light); }
.on-dark::before { background-color: var(--brand-gold-light); }
.dest-hero h1 { font-size: clamp(2.1rem, 4.4vw, 3.3rem); color: #ffffff; margin: 10px 0 8px; }
.dest-statement { font-family: var(--font-display-en); font-size: 1.2rem; color: var(--brand-gold-light); margin-bottom: 12px; }
.dest-lead { color: rgba(255, 255, 255, 0.92); max-width: 720px; margin-bottom: 24px; }
.dest-actions { display: flex; flex-wrap: wrap; gap: 12px; }

.mod-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
.mod-card {
  background-color: var(--brand-ivory);
  border: 1px solid var(--brand-border);
  border-top: 3px solid var(--brand-gold-btn);
  border-radius: var(--radius-sm);
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: transform 0.2s ease, border-color 0.2s ease;
}
.mod-card:hover { transform: translateY(-3px); border-color: var(--brand-burgundy-deep); }
.mod-num { font-family: var(--font-display-en); font-weight: 700; color: var(--brand-gold); }
.mod-card h3 { font-size: 1.08rem; color: var(--brand-burgundy-deep); }
.mod-card p { font-size: 0.86rem; color: var(--brand-charcoal-muted); flex: 1; }
.mod-go { font-size: 0.82rem; font-weight: 700; color: var(--brand-burgundy-deep); }

.rest-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.rest-card {
  background-color: #ffffff;
  border: 1px solid var(--brand-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-soft);
  transition: transform 0.2s ease;
}
.rest-card:hover { transform: translateY(-4px); }
.rest-card img { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; }
.rest-body { padding: 18px; }
.rest-body h3 { font-size: 1.15rem; color: var(--brand-burgundy-deep); margin-bottom: 6px; }
.rest-body p { font-size: 0.88rem; color: var(--brand-charcoal-muted); margin-bottom: 8px; }
.rest-body span { font-size: 0.78rem; font-weight: 700; color: var(--brand-gold); }

.map-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 36px; align-items: start; }
.map-grid h2 { font-size: clamp(1.7rem, 3vw, 2.3rem); color: var(--brand-burgundy-deep); margin: 10px 0 12px; }
.map-address { color: var(--brand-charcoal); margin-bottom: 8px; }
.map-hours { color: var(--brand-gold); font-weight: 700; font-size: 0.9rem; margin-bottom: 20px; }
.map-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 26px; }

.future-box {
  padding: 22px;
  border-radius: var(--radius-sm);
  background-color: var(--brand-ivory);
  border: 1px solid var(--brand-border);
}
.future-box h3 { font-size: 1.1rem; color: var(--brand-burgundy-deep); margin-bottom: 8px; }
.future-box p { font-size: 0.88rem; color: var(--brand-charcoal-muted); margin-bottom: 10px; }
.inline-cta { font-size: 0.86rem; font-weight: 700; color: var(--brand-burgundy-deep); }

.map-embed-wrap {
  border-radius: var(--radius-md);
  overflow: hidden;
  border: 1px solid var(--brand-border);
  box-shadow: var(--shadow-soft);
  min-height: 380px;
}
.map-embed-wrap iframe { width: 100%; height: 420px; border: 0; display: block; }

@media (max-width: 1024px) {
  .mod-grid { grid-template-columns: repeat(2, 1fr); }
  .rest-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 760px) {
  .mod-grid, .rest-grid, .map-grid { grid-template-columns: 1fr; }
}
</style>
