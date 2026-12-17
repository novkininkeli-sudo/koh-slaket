<script setup>
import { ref, watchEffect } from 'vue'
import { groupBrand, contactInfo } from '@/data/groupConfig'
import { useLanguage } from '@/composables/useLanguage'
import { applyPageSeo } from '@/utils/seo'
import { getCookieConsent, setCookieConsent } from '@/utils/analytics'

const props = defineProps({
  docType: {
    type: String,
    default: 'privacy',
  },
})

const { lang, t, localizedPath } = useLanguage()
const currentConsent = getCookieConsent()
const analyticsEnabled = ref(currentConsent ? Boolean(currentConsent.analytics) : true)
const savedNotice = ref(false)

function saveCookieSettings() {
  setCookieConsent({ analytics: analyticsEnabled.value })
  savedNotice.value = true
  window.setTimeout(() => {
    savedNotice.value = false
  }, 3000)
}

watchEffect(() => {
  const isPrivacy = props.docType === 'privacy'
  applyPageSeo({
    title: isPrivacy
      ? lang.value === 'km' ? 'គោលការណ៍ឯកជនភាព និង Cookie' : 'Privacy Notice & Cookie Management'
      : lang.value === 'km' ? 'លក្ខខណ្ឌប្រើប្រាស់ និងសិទ្ធិរូបភាព' : 'Terms of Use & Image Permissions',
    description: t(groupBrand.officialDescriptor),
    path: localizedPath(isPrivacy ? '/privacy' : '/terms'),
    lang: lang.value,
  })
})
</script>

<template>
  <div>
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">{{ lang === 'km' ? 'អនុលោមភាព និងឯកជនភាព' : 'Compliance & Governance' }}</span>
        <h1>
          {{
            docType === 'privacy'
              ? lang === 'km' ? 'គោលការណ៍ឯកជនភាព និងការគ្រប់គ្រង Cookie' : 'Privacy Notice & Cookie Management'
              : lang === 'km' ? 'លក្ខខណ្ឌប្រើប្រាស់ និងការអនុញ្ញាតរូបភាព' : 'Terms of Use & Image-Use Permissions'
          }}
        </h1>
      </div>
    </section>

    <section class="section surface-white">
      <div class="container legal-narrow">
        <template v-if="docType === 'privacy'">
          <h2>{{ lang === 'km' ? '១. ព័ត៌មានដែលយើងប្រមូល' : '1. Information We Collect' }}</h2>
          <p>
            {{
              lang === 'km'
                ? 'នៅពេលអ្នកដាក់ស្នើទម្រង់ទំនាក់ទំនង កក់តុភោជនីយដ្ឋាន ឬសាកសួរអំពីកម្មវិធី យើងប្រមូលតែព័ត៌មានចាំបាច់ប៉ុណ្ណោះ (ដូចជាឈ្មោះ លេខទូរស័ព្ទ ឬអ៊ីមែល និងព័ត៌មានសំណើ) ដើម្បីបញ្ជូនទៅក្រុមការងារទទួលខុសត្រូវ។'
                : 'When you submit an enquiry, reservation or partnership request, we collect only the details necessary (such as your name, phone or email, and enquiry details) to route and respond to your request.'
            }}
          </p>

          <h2>{{ lang === 'km' ? '២. ការប្រើប្រាស់ និងការការពារទិន្នន័យ' : '2. How We Use & Protect Your Details' }}</h2>
          <p>
            {{
              lang === 'km'
                ? 'ព័ត៌មានរបស់អ្នកត្រូវបានប្រើសម្រាប់ឆ្លើយតបសំណើ កក់សេវាកម្ម និងកែលម្អគុណភាពបម្រើភ្ញៀវ។ យើងមិនលក់ ឬចែករំលែកទិន្នន័យផ្ទាល់ខ្លួនរបស់អ្នកទៅភាគីទីបីសម្រាប់ការផ្សាយពាណិជ្ជកម្មឡើយ។'
                : 'Your details are used solely to respond to your enquiry, coordinate bookings and improve guest service. Koh Slaket Group does not sell personal data to third parties.'
            }}
          </p>

          <h2>{{ lang === 'km' ? '៣. ការគ្រប់គ្រង Cookie' : '3. Manage Your Cookie Preferences' }}</h2>
          <div class="cookie-card">
            <label class="toggle-row">
              <input type="checkbox" checked disabled />
              <span>
                <strong>{{ lang === 'km' ? 'Cookie ចាំបាច់ (Essential)' : 'Essential Cookies' }}</strong> —
                {{ lang === 'km' ? 'ចាំបាច់សម្រាប់រក្សាជម្រើសភាសា និងដំណើរការគេហទំព័រ។' : 'Required for language preferences and core site functionality.' }}
              </span>
            </label>
            <label class="toggle-row">
              <input v-model="analyticsEnabled" type="checkbox" />
              <span>
                <strong>{{ lang === 'km' ? 'Cookie វិភាគទិន្នន័យ (Analytics)' : 'Analytics Cookies' }}</strong> —
                {{ lang === 'km' ? 'ជួយឱ្យយើងយល់ពីទំព័រ និងភាសាដែលភ្ញៀវប្រើប្រាស់ច្រើន។' : 'Helps us understand page visits, language usage and conversion performance.' }}
              </span>
            </label>
            <div class="cookie-save">
              <button type="button" class="btn btn-burgundy" @click="saveCookieSettings">
                {{ lang === 'km' ? 'រក្សាទុកជម្រើស Cookie' : 'Save Preferences' }}
              </button>
              <span v-if="savedNotice" class="saved-ok">
                {{ lang === 'km' ? 'បានរក្សាទុក!' : 'Preferences saved.' }}
              </span>
            </div>
          </div>
        </template>

        <template v-else>
          <h2>{{ lang === 'km' ? '១. កម្មសិទ្ធិបញ្ញា និងមាតិកា' : '1. Intellectual Property & Official Content' }}</h2>
          <p>{{ t(groupBrand.copyright) }} {{ t(groupBrand.officialDescriptor) }}</p>

          <h2>{{ lang === 'km' ? '២. ការអនុញ្ញាតប្រើប្រាស់រូបភាព និងការថតរូប' : '2. Image-Use Permissions & Photography Consent' }}</h2>
          <p>
            {{
              lang === 'km'
                ? 'រូបភាពទាំងអស់នៅលើគេហទំព័រនេះត្រូវបានប្រើប្រាស់ដោយមានការអនុញ្ញាតសមស្រប។ សម្រាប់ការថតរូបពាណិជ្ជកម្ម Pre-wedding ឬការផលិតវីដេអូនៅបរិវេណរមណីយដ្ឋាន សូមស្នើសុំការសម្របសម្រួលជាមុន។'
                : 'Photographs depicting guests, artisans and programme participants are published with appropriate consent. Commercial photography, pre-wedding shoots and filming on resort grounds require advance booking.'
            }}
          </p>

          <h2>{{ lang === 'km' ? '៣. វិសាលភាពកម្មវិធីអប់រំ និងការណែនាំ' : '3. Programme Scope & Governance' }}</h2>
          <p>
            {{
              lang === 'km'
                ? 'កម្មវិធីរបស់ KouPrenGPret Harmony Development Center និង Davitra Institute ជាសេវាអប់រំវិជ្ជាជីវៈ ការបង្វឹក ការណែនាំទំនាក់ទំនង និងការអភិវឌ្ឍគ្រួសារ។ ព័ត៌មានលម្អិតអំពីតម្លៃ និងកាលវិភាគត្រូវបានបញ្ជាក់ផ្ទាល់ដោយផ្នែកទទួលខុសត្រូវ។'
                : 'Programmes offered by KouPrenGPret Harmony Development Center and Davitra Institute constitute professional education, coaching, relationship guidance and family-development programmes. Schedules, availability and pricing are confirmed directly by the responsible division.'
            }}
          </p>
        </template>

        <p class="contact-line">
          {{ lang === 'km' ? 'ទំនាក់ទំនងផ្នែកច្បាប់ និងរដ្ឋបាល៖' : 'Legal & Administration Contact:' }}
          <a :href="`mailto:${contactInfo.email}`">{{ contactInfo.email }}</a>
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.surface-white { background-color: #ffffff; }
.legal-narrow { max-width: 820px; }
.legal-narrow h2 { font-size: 1.35rem; color: var(--brand-burgundy-deep); margin: 26px 0 10px; }
.legal-narrow p { color: var(--brand-charcoal-muted); margin-bottom: 14px; }

.cookie-card {
  margin-top: 14px;
  padding: 22px;
  border-radius: 12px;
  background-color: var(--brand-ivory);
  border: 1px solid var(--brand-border);
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.toggle-row { display: flex; align-items: flex-start; gap: 10px; font-size: 0.92rem; color: var(--brand-charcoal); }
.toggle-row input { margin-top: 4px; width: 18px; height: 18px; }
.cookie-save { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
.saved-ok { color: #1d6b34; font-weight: 700; font-size: 0.88rem; }
.contact-line { margin-top: 32px; padding-top: 18px; border-top: 1px solid var(--brand-border); font-size: 0.9rem; }
.contact-line a { color: var(--brand-burgundy-deep); font-weight: 700; text-decoration: underline; }
</style>
