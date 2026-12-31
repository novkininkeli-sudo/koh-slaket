<script setup>
import { ref, computed, watch, watchEffect, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import { diningOutlets } from '@/data/cms/diningAndVenues'
import { programmes } from '@/data/cms/programmesAndPartnerships'
import { enquiryTypes, getEnquiryType } from '@/data/cms/newsEventsAndEnquiries'
import { useSiteLocale } from '@/composables/useSiteLocale'

const route = useRoute()
const router = useRouter()
const { urlLang, isKhmer, t, lp } = useSiteLocale()

const activeSlug = computed(() => {
  const param = typeof route.params.enquiryType === 'string' ? route.params.enquiryType : 'general'
  if (param === 'careers' || param === 'map') return param
  return getEnquiryType(param).slug
})

const currentEnquiryConfig = computed(() => getEnquiryType(activeSlug.value))

function buildInitialEventMessage() {
  const ev = typeof route.query.event === 'string' ? route.query.event.trim() : ''
  if (!ev) return ''
  return isKhmer.value
    ? `ចុះឈ្មោះចំណាប់អារម្មណ៍ទុកមុនសម្រាប់ព្រឹត្តិការណ៍៖ ${ev}`
    : `Registering early interest for: ${ev}`
}

function createEmptyForm() {
  return {
    name: '',
    contact: '',
    preferredContact: 'phone',
    date: '',
    time: '',
    guests: '',
    outlet: typeof route.query.outlet === 'string' ? route.query.outlet : diningOutlets[0].slug,
    occasion: '',
    ceremonyType: 'Khmer Traditional Wedding',
    services: '',
    budget: '',
    consultationTime: '',
    organisation: '',
    eventType: 'Conference / Retreat',
    layout: 'Theatre / Banquet',
    catering: 'Yes — Resort Catering',
    equipment: '',
    programme: programmes[0].slug,
    goals: '',
    participantType: 'Individual / Couple',
    projectType: 'Film / Video Production',
    scope: '',
    locationNeeds: '',
    role: '',
    opportunity: typeof route.query.sector === 'string' ? route.query.sector : 'Strategic Partnership',
    attachmentName: '',
    message: buildInitialEventMessage(),
    consent: false,
    /* Accessible spam honeypot field */
    websiteTrap: '',
  }
}

const form = ref(createEmptyForm())
const errorMsg = ref('')
const submittedRecord = ref(null)
const topicMenuOpen = ref(false)
const topicDropdownRef = ref(null)

const isEnquiryMode = computed(() => activeSlug.value !== 'careers' && activeSlug.value !== 'map')

function handleTopicDocClick(e) {
  if (!topicMenuOpen.value) return
  if (topicDropdownRef.value && !topicDropdownRef.value.contains(e.target)) {
    topicMenuOpen.value = false
  }
}

function handleTopicKeydown(e) {
  if (e.key === 'Escape' && topicMenuOpen.value) {
    topicMenuOpen.value = false
  }
}

onMounted(() => {
  if (typeof document !== 'undefined') {
    document.addEventListener('click', handleTopicDocClick)
    document.addEventListener('keydown', handleTopicKeydown)
  }
})

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.removeEventListener('click', handleTopicDocClick)
    document.removeEventListener('keydown', handleTopicKeydown)
  }
})

watch(
  () => route.params.enquiryType,
  () => {
    submittedRecord.value = null
    errorMsg.value = ''
    topicMenuOpen.value = false
  },
)

watch(
  () => route.query.event,
  () => {
    if (!form.value.message.trim()) {
      const prefill = buildInitialEventMessage()
      if (prefill) form.value.message = prefill
    }
  },
)

function selectEnquiry(slug) {
  topicMenuOpen.value = false
  router.push(lp(`/contact/${slug}`))
}

function handleFileChange(event) {
  const file = event.target.files?.[0]
  if (!file) {
    form.value.attachmentName = ''
    return
  }
  const allowed = ['application/pdf', 'image/jpeg', 'image/png', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
  if (file.size > 10 * 1024 * 1024) {
    errorMsg.value = isKhmer.value
      ? 'ទំហំឯកសារត្រូវតែតូចជាង 10MB។'
      : 'Attachment must be smaller than 10 MB.'
    event.target.value = ''
    return
  }
  if (file.type && !allowed.includes(file.type)) {
    errorMsg.value = isKhmer.value
      ? 'អនុញ្ញាតតែឯកសារ PDF, Word, JPG ឬ PNG ប៉ុណ្ណោះ។'
      : 'Please upload a PDF, Word, JPG or PNG file.'
    event.target.value = ''
    return
  }
  errorMsg.value = ''
  form.value.attachmentName = `${file.name} (${Math.round(file.size / 1024)} KB)`
}

function handleSubmit() {
  if (form.value.websiteTrap) return // silent spam block
  if (!form.value.name.trim() || !form.value.contact.trim()) {
    errorMsg.value = isKhmer.value
      ? 'សូមបញ្ចូលឈ្មោះ និងលេខទូរស័ព្ទ ឬអ៊ីមែលរបស់អ្នក។'
      : 'Please enter your name and telephone number or email.'
    return
  }
  if (!form.value.consent) {
    errorMsg.value = isKhmer.value
      ? 'សូមយល់ព្រមលើគោលការណ៍ឯកជនភាពជាមុនសិន។'
      : 'Please confirm the privacy consent notice before submitting.'
    return
  }
  errorMsg.value = ''

  /* Capture metadata required by Brief V2, Section 9: URL, language, UTM, enquiry type */
  const payload = {
    referenceId: `KSG-${Date.now().toString(36).toUpperCase()}`,
    submittedAt: new Date().toISOString(),
    enquiryType: currentEnquiryConfig.value.slug,
    routedTo: currentEnquiryConfig.value.routeTo.en,
    language: urlLang.value,
    pageUrl: typeof window !== 'undefined' ? window.location.href : route.fullPath,
    utmCampaign: route.query.utm_campaign || '',
    utmSource: route.query.utm_source || '',
    data: { ...form.value, websiteTrap: undefined },
  }

  try {
    const existing = JSON.parse(window.localStorage.getItem('ks_enquiries') || '[]')
    existing.unshift(payload)
    window.localStorage.setItem('ks_enquiries', JSON.stringify(existing.slice(0, 50)))
  } catch {
    // storage optional
  }

  submittedRecord.value = payload
}

function downloadJsonForCrm() {
  if (!submittedRecord.value) return
  const blob = new Blob([JSON.stringify(submittedRecord.value, null, 2)], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${submittedRecord.value.referenceId}.json`
  a.click()
  URL.revokeObjectURL(url)
}

function resetEnquiry() {
  submittedRecord.value = null
  form.value = createEmptyForm()
}

watchEffect(() => {
  if (typeof document !== 'undefined') {
    document.title = `${isKhmer.value ? 'ទំនាក់ទំនង' : 'Contact'} — ${t(globalSettings.brand.name)}`
  }
})
</script>

<template>
  <div class="v2-page">
    <section class="page-hero has-photo">
      <div class="page-hero-bg" aria-hidden="true">
        <img :src="globalSettings.brand.heroImage" :alt="t(globalSettings.brand.name)" />
        <div class="page-hero-scrim"></div>
      </div>
      <div class="container page-hero-inner">
        <span class="eyebrow">{{ isKhmer ? 'ប្រព័ន្ធទទួលសំណួរកណ្តាល' : 'Central Enquiry & Routing System' }}</span>
        <h1>{{ isKhmer ? 'ទំនាក់ទំនង ក្រុមអាជីវកម្ម កោះស្លាកែត' : 'Contact Koh Slaket Group' }}</h1>
        <p class="lead">
          {{
            isKhmer
              ? 'ជ្រើសរើសប្រភេទសំណួររបស់អ្នក ដើម្បីឱ្យប្រព័ន្ធបញ្ជូនផ្ទាល់ទៅកាន់ក្រុមការងារអង្គភាពដែលទទួលខុសត្រូវ។'
              : 'One central enquiry system routing directly to the responsible business-unit team. Cambodian phone formats (e.g. 012 345 678) are accepted directly.'
          }}
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <!-- CLEAN SINGLE-ROW EDITORIAL SWITCHER + TOPIC DROPDOWN -->
        <div class="contact-top-bar">
          <nav class="ks-editorial-tabs is-flush contact-mode-tabs" :aria-label="isKhmer ? 'ផ្នែកទំនាក់ទំនង' : 'Contact sections'">
            <button
              type="button"
              class="ks-editorial-tab"
              :class="{ active: isEnquiryMode }"
              @click="selectEnquiry(isEnquiryMode ? activeSlug : 'general')"
            >
              {{ isKhmer ? 'ទម្រង់សំណួរ' : 'Enquiry Form' }}
            </button>
            <button
              type="button"
              class="ks-editorial-tab"
              :class="{ active: activeSlug === 'careers' }"
              @click="selectEnquiry('careers')"
            >
              {{ isKhmer ? 'ឱកាសការងារ' : 'Careers' }}
            </button>
            <button
              type="button"
              class="ks-editorial-tab"
              :class="{ active: activeSlug === 'map' }"
              @click="selectEnquiry('map')"
            >
              {{ isKhmer ? 'ផែនទី និងការធ្វើដំណើរ' : 'Map & Directions' }}
            </button>
          </nav>

          <div ref="topicDropdownRef" class="topic-dropdown">
            <button
              type="button"
              class="topic-trigger"
              :class="{ open: topicMenuOpen }"
              :aria-expanded="topicMenuOpen"
              :aria-label="isKhmer ? 'ជ្រើសរើសប្រភេទសំណួរ' : 'Select enquiry topic'"
              @click="topicMenuOpen = !topicMenuOpen"
            >
              <span class="topic-trigger-label">
                <small>{{ isKhmer ? 'ប្រភេទសំណួរ' : 'Enquiry Topic' }}</small>
                <strong>{{ t(currentEnquiryConfig.label) }}</strong>
              </span>
              <svg
                class="topic-chevron"
                :class="{ rotated: topicMenuOpen }"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                stroke-width="1.75"
                aria-hidden="true"
              >
                <path d="M5.5 7.75 10 12.25l4.5-4.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>

            <Transition name="topic-pop">
              <div v-if="topicMenuOpen" class="topic-menu" role="listbox">
                <button
                  v-for="et in enquiryTypes"
                  :key="et.slug"
                  type="button"
                  role="option"
                  class="topic-option"
                  :class="{ active: activeSlug === et.slug }"
                  :aria-selected="activeSlug === et.slug"
                  @click="selectEnquiry(et.slug)"
                >
                  <span class="topic-opt-main">
                    <strong>{{ t(et.label) }}</strong>
                    <small>{{ t(et.routeTo) }}</small>
                  </span>
                  <svg
                    v-if="activeSlug === et.slug"
                    class="topic-check"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    aria-hidden="true"
                  >
                    <path d="M4.5 10.5 8.2 14l7.3-8" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </button>
              </div>
            </Transition>
          </div>
        </div>

        <!-- CAREERS VIEW -->
        <div v-if="activeSlug === 'careers'" class="info-banner">
          <h2>{{ isKhmer ? 'ឱកាសការងារនៅក្រុមអាជីវកម្ម កោះស្លាកែត' : 'Careers at Koh Slaket Group' }}</h2>
          <p>
            {{
              isKhmer
                ? 'យើងបង្កើតឱកាសការងារក្នុងស្រុកប្រកបដោយចីរភាពលើវិស័យបដិសណ្ឋារកិច្ច សុខុមាលភាព ការអប់រំ ភាពយន្ត តន្ត្រី និងការអភិវឌ្ឍសហគមន៍។'
                : 'We create sustainable local opportunities across hospitality, wellness, education, media production and community programmes in Kien Svay and Phnom Penh.'
            }}
          </p>
          <button type="button" class="btn btn-burgundy" @click="selectEnquiry('general')">
            {{ isKhmer ? 'ដាក់ពាក្យ ឬសាកសួរតាមទម្រង់' : 'Send Career Application Enquiry' }} →
          </button>
        </div>

        <!-- MAP & DIRECTIONS VIEW -->
        <div v-else-if="activeSlug === 'map'" class="info-banner">
          <h2>{{ t(globalSettings.contact.mapEmbedLabel) }}</h2>
          <p><strong>{{ isKhmer ? 'អាសយដ្ឋាន៖' : 'Address:' }}</strong> {{ t(globalSettings.contact.address) }}</p>
          <p><strong>{{ isKhmer ? 'ម៉ោងបើកបម្រើ៖' : 'Hours:' }}</strong> {{ t(globalSettings.contact.officeHours) }}</p>
          <div class="map-actions">
            <a :href="globalSettings.contact.mapUrl" target="_blank" rel="noopener noreferrer" class="btn btn-burgundy">
              {{ isKhmer ? 'បើកផែនទី Google Maps ↗' : 'Open Directions in Google Maps ↗' }}
            </a>
            <button type="button" class="btn btn-outline-burgundy" @click="selectEnquiry('visit')">
              {{ isKhmer ? 'រៀបចំដំណើរទស្សនកិច្ច' : 'Plan Your Visit' }}
            </button>
          </div>
        </div>

        <!-- CENTRAL ENQUIRY FORM -->
        <div v-else class="contact-layout">
          <div class="form-card">
            <div v-if="submittedRecord" class="confirm-box">
              <span class="eyebrow">{{ isKhmer ? 'បានទទួលសំណួរដោយជោគជ័យ' : 'Enquiry Confirmed' }}</span>
              <h2>{{ isKhmer ? 'សូមអរគុណសម្រាប់ការទាក់ទងមកកោះស្លាកែត' : 'Thank you — your enquiry is routed' }}</h2>
              <p>
                <strong>{{ isKhmer ? 'លេខយោង៖' : 'Reference:' }}</strong> {{ submittedRecord.referenceId }}<br />
                <strong>{{ isKhmer ? 'បញ្ជូនទៅក្រុម៖' : 'Routed to:' }}</strong> {{ t(currentEnquiryConfig.routeTo) }}<br />
                <strong>{{ isKhmer ? 'ការឆ្លើយតប៖' : 'Response expectation:' }}</strong> {{ t(globalSettings.contact.responseSla) }}
              </p>
              <div class="confirm-actions">
                <button type="button" class="btn btn-burgundy" @click="resetEnquiry">
                  {{ isKhmer ? 'ផ្ញើសំណួរថ្មីមួយទៀត' : 'Submit Another Enquiry' }}
                </button>
                <button type="button" class="btn btn-outline-burgundy" @click="downloadJsonForCrm">
                  {{ isKhmer ? 'ទាញយកឯកសារ JSON (CRM Export)' : 'Export Enquiry JSON (CRM)' }}
                </button>
              </div>
            </div>

            <form v-else class="c-form" @submit.prevent="handleSubmit">
              <div class="route-banner">
                <span class="route-tag">{{ isKhmer ? 'បញ្ជូនផ្ទាល់ទៅកាន់៖' : 'Routed directly to:' }}</span>
                <strong>{{ t(currentEnquiryConfig.routeTo) }}</strong>
              </div>

              <h2>{{ t(currentEnquiryConfig.label) }}</h2>

              <p v-if="errorMsg" class="form-error" role="alert">{{ errorMsg }}</p>

              <!-- Honeypot spam trap -->
              <input v-model="form.websiteTrap" type="text" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true" />

              <div class="field-grid">
                <div class="field">
                  <label for="ks-name">{{ isKhmer ? 'ឈ្មោះពេញ *' : 'Full name *' }}</label>
                  <input id="ks-name" v-model="form.name" type="text" required :placeholder="isKhmer ? 'បញ្ចូលឈ្មោះរបស់អ្នក' : 'Your full name'" />
                </div>

                <div class="field">
                  <label for="ks-contact">{{ isKhmer ? 'លេខទូរស័ព្ទ (ឧ. 012 345 678) ឬអ៊ីមែល *' : 'Telephone (e.g. 012 345 678) or Email *' }}</label>
                  <input id="ks-contact" v-model="form.contact" type="text" required placeholder="012 345 678 / name@email.com" />
                </div>
              </div>

              <!-- DYNAMIC FIELDS PER ENQUIRY TYPE (Brief V2, Section 9) -->
              <div v-if="currentEnquiryConfig.slug === 'restaurant'" class="field-grid">
                <div class="field">
                  <label for="ks-outlet">{{ isKhmer ? 'ជ្រើសរើសភោជនីយដ្ឋាន' : 'Dining outlet' }}</label>
                  <select id="ks-outlet" v-model="form.outlet">
                    <option v-for="o in diningOutlets" :key="o.slug" :value="o.slug">{{ t(o.name) }}</option>
                  </select>
                </div>
                <div class="field">
                  <label for="ks-time">{{ isKhmer ? 'ម៉ោងដែលចង់កក់' : 'Preferred time' }}</label>
                  <input id="ks-time" v-model="form.time" type="text" placeholder="e.g. 12:30 / 18:30" />
                </div>
              </div>

              <div v-if="['mice', 'partnership'].includes(currentEnquiryConfig.slug)" class="field-grid">
                <div class="field">
                  <label for="ks-org">{{ isKhmer ? 'ឈ្មោះក្រុមហ៊ុន / ស្ថាប័ន' : 'Organisation' }}</label>
                  <input id="ks-org" v-model="form.organisation" type="text" />
                </div>
                <div class="field">
                  <label for="ks-role">{{ currentEnquiryConfig.slug === 'partnership' ? (isKhmer ? 'តួនាទី' : 'Role / Title') : (isKhmer ? 'ប្រភេទកម្មវិធី' : 'Event type') }}</label>
                  <input id="ks-role" v-model="form.role" type="text" />
                </div>
              </div>

              <div v-if="['wellness', 'education', 'harmony'].includes(currentEnquiryConfig.slug)" class="field-grid">
                <div class="field">
                  <label for="ks-prog">{{ isKhmer ? 'កម្មវិធីដែលចាប់អារម្មណ៍' : 'Programme' }}</label>
                  <select id="ks-prog" v-model="form.programme">
                    <option v-for="p in programmes" :key="p.slug" :value="p.slug">{{ t(p.title) }}</option>
                  </select>
                </div>
                <div class="field">
                  <label for="ks-ptype">{{ isKhmer ? 'ប្រភេទអ្នកចូលរួម' : 'Individual / Couple / Organisation' }}</label>
                  <input id="ks-ptype" v-model="form.participantType" type="text" />
                </div>
              </div>

              <div v-if="currentEnquiryConfig.slug === 'wedding'" class="field-grid">
                <div class="field">
                  <label for="ks-ceremony">{{ isKhmer ? 'ប្រភេទពិធីមង្គលការ' : 'Ceremony type' }}</label>
                  <select id="ks-ceremony" v-model="form.ceremonyType">
                    <option>Khmer Traditional Wedding</option>
                    <option>Micro / Intimate Wedding</option>
                    <option>Pre-Wedding Shoot &amp; Engagement</option>
                    <option>Wedding + KouPrenGPret Marriage Support</option>
                  </select>
                </div>
                <div class="field">
                  <label for="ks-budget">{{ isKhmer ? 'កញ្ចប់ថវិកាប៉ាន់ស្មាន' : 'Estimated budget range' }}</label>
                  <input id="ks-budget" v-model="form.budget" type="text" placeholder="Optional" />
                </div>
              </div>

              <div v-if="currentEnquiryConfig.slug === 'media'" class="field-grid">
                <div class="field">
                  <label for="ks-mtype">{{ isKhmer ? 'ប្រភេទគម្រោងផលិតកម្ម' : 'Project type' }}</label>
                  <input id="ks-mtype" v-model="form.projectType" type="text" placeholder="Film / Music / Location Shoot" />
                </div>
                <div class="field">
                  <label for="ks-mloc">{{ isKhmer ? 'តម្រូវការទីតាំងថត' : 'Location / Studio needs' }}</label>
                  <input id="ks-mloc" v-model="form.locationNeeds" type="text" />
                </div>
              </div>

              <div class="field-grid">
                <div class="field">
                  <label for="ks-date">{{ isKhmer ? 'កាលបរិច្ឆេទដែលចង់បាន' : 'Preferred date' }}</label>
                  <input id="ks-date" v-model="form.date" type="date" />
                </div>
                <div class="field">
                  <label for="ks-guests">{{ isKhmer ? 'ចំនួនភ្ញៀវ / អ្នកចូលរួម' : 'Guest / Participant count' }}</label>
                  <input id="ks-guests" v-model="form.guests" type="number" min="1" placeholder="e.g. 4" />
                </div>
              </div>

              <div v-if="currentEnquiryConfig.slug === 'partnership'" class="field">
                <label for="ks-file">{{ isKhmer ? 'ឯកសារភ្ជាប់ (PDF/Word/Image ≤ 10MB)' : 'Optional proposal attachment (PDF, Word, JPG/PNG ≤ 10 MB)' }}</label>
                <input id="ks-file" type="file" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" @change="handleFileChange" />
                <small v-if="form.attachmentName" class="file-note">{{ form.attachmentName }}</small>
              </div>

              <div class="field">
                <label for="ks-msg">{{ isKhmer ? 'ព័ត៌មានលម្អិតបន្ថែម' : 'Notes & requirements' }}</label>
                <textarea
                  id="ks-msg"
                  v-model="form.message"
                  rows="4"
                  :placeholder="isKhmer ? 'សរសេរតម្រូវការ ឬសំណួររបស់អ្នកនៅទីនេះ...' : 'Share any goals, occasion details, layout or catering preferences...'"
                ></textarea>
              </div>

              <label class="consent-row">
                <input v-model="form.consent" type="checkbox" />
                <span>{{ t(globalSettings.legal.privacyNotice) }}</span>
              </label>

              <button type="submit" class="btn btn-burgundy">
                {{ isKhmer ? 'ផ្ញើសំណួរ' : 'Submit Enquiry' }} →
              </button>
            </form>
          </div>

          <aside class="contact-side">
            <div class="side-card">
              <h3>{{ isKhmer ? 'ព័ត៌មានទំនាក់ទំនងផ្ទាល់' : 'Direct Contact & Location' }}</h3>
              <p><strong>{{ isKhmer ? 'ទីតាំង៖' : 'Address:' }}</strong> {{ t(globalSettings.contact.address) }}</p>
              <p><strong>{{ isKhmer ? 'ទូរស័ព្ទ៖' : 'Phone:' }}</strong> <a :href="`tel:${globalSettings.contact.phone}`">{{ globalSettings.contact.phone }}</a></p>
              <p><strong>{{ isKhmer ? 'អ៊ីមែល៖' : 'Email:' }}</strong> <a :href="`mailto:${globalSettings.contact.email}`">{{ globalSettings.contact.email }}</a></p>
              <p><strong>{{ isKhmer ? 'ម៉ោងធ្វើការ៖' : 'Hours:' }}</strong> {{ t(globalSettings.contact.officeHours) }}</p>
              <p class="side-sla">{{ t(globalSettings.contact.responseSla) }}</p>
              <a :href="globalSettings.contact.mapUrl" target="_blank" rel="noopener noreferrer" class="btn btn-outline-burgundy side-btn">
                {{ isKhmer ? 'មើលផែនទី Google Maps ↗' : 'View on Google Maps ↗' }}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.contact-top-bar {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px 32px;
  flex-wrap: wrap;
  padding-bottom: 0;
  margin-bottom: 34px;
  border-bottom: 1px solid rgba(166, 124, 53, 0.34);
}

.contact-mode-tabs {
  margin-bottom: 0;
  border-bottom: none;
}

.topic-dropdown {
  position: relative;
  min-width: min(100%, 310px);
  padding-bottom: 10px;
}

.topic-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 6px 2px 10px;
  background: transparent;
  border: none;
  border-bottom: 1.5px solid rgba(166, 124, 53, 0.55);
  color: #481d29;
  text-align: left;
  cursor: pointer;
  transition: border-color 0.2s ease;
}

.topic-trigger:hover,
.topic-trigger.open {
  border-bottom-color: #481d29;
}

.topic-trigger-label {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.topic-trigger-label small {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #8a6424;
}

html[lang='km'] .topic-trigger-label small {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.76rem;
}

.topic-trigger-label strong {
  font-size: 0.94rem;
  font-weight: 700;
  color: #481d29;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.topic-chevron {
  width: 18px;
  height: 18px;
  color: #a67c35;
  flex-shrink: 0;
  transition: transform 0.22s ease;
}

.topic-chevron.rotated {
  transform: rotate(180deg);
}

.topic-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  width: min(360px, calc(100vw - 44px));
  max-height: min(420px, 60vh);
  overflow-y: auto;
  z-index: 40;
  padding: 8px;
  border-radius: 14px;
  background: linear-gradient(170deg, #481d29 0%, #37131e 100%);
  border: 1px solid rgba(226, 190, 118, 0.36);
  box-shadow: 0 22px 50px rgba(18, 6, 10, 0.38);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.topic-option {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border: none;
  border-radius: 9px;
  background: transparent;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.16s ease;
}

.topic-option:hover {
  background: rgba(226, 190, 118, 0.12);
}

.topic-option.active {
  background: rgba(226, 190, 118, 0.18);
}

.topic-opt-main {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.topic-opt-main strong {
  font-size: 0.86rem;
  font-weight: 600;
  color: #f3ddb0;
  line-height: 1.38;
}

.topic-opt-main small {
  font-size: 0.72rem;
  color: rgba(226, 190, 118, 0.72);
  line-height: 1.35;
}

.topic-check {
  width: 16px;
  height: 16px;
  color: #e8ca89;
  flex-shrink: 0;
}

.topic-pop-enter-active,
.topic-pop-leave-active {
  transition: opacity 0.18s ease, transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}

.topic-pop-enter-from,
.topic-pop-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

.info-banner {
  background: var(--card-surface);
  border: none;
  border-radius: 16px;
  padding: 36px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
  box-shadow: var(--shadow-soft);
}

.info-banner h2 {
  font-size: 1.75rem;
  color: #481d29;
}

.map-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.contact-layout {
  display: grid;
  grid-template-columns: 1.45fr 0.8fr;
  gap: 32px;
  align-items: start;
}

.form-card,
.side-card {
  background: var(--card-surface);
  border: none;
  border-radius: 16px;
  padding: 32px;
  box-shadow: var(--shadow-soft);
}

.route-banner {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 8px;
  padding: 7px 14px;
  border-radius: 16px;
  background-color: #f7f2e8;
  border: 1px solid #dfd3be;
  font-size: 0.8rem;
  color: #481d29;
  max-width: 100%;
}

.route-tag {
  color: #7f5a1b;
  font-weight: 600;
}

.c-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.c-form h2,
.confirm-box h2 {
  font-size: 1.7rem;
  color: #481d29;
}

.form-error {
  padding: 12px 14px;
  border-radius: 8px;
  background-color: #fdf0f2;
  border: 1px solid #c94a5b;
  color: #8f1d2c;
  font-size: 0.88rem;
  font-weight: 600;
}

.hp-field {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  opacity: 0;
}

.field-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.field label {
  font-size: 0.84rem;
  font-weight: 600;
  color: #481d29;
}

.field input,
.field select,
.field textarea {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  min-height: 44px;
  padding: 10px 13px;
  border: 1px solid #d5c5aa;
  border-radius: 8px;
  font-size: 0.94rem;
  color: #272024;
  background-color: #fbf7ef;
}

.field input:focus,
.field select:focus,
.field textarea:focus {
  outline: none;
  border-color: #481d29;
}

.file-note {
  color: #7f5a1b;
  font-size: 0.78rem;
}

.consent-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 0.82rem;
  color: #52464c;
  cursor: pointer;
}

.consent-row input {
  margin-top: 4px;
}

.confirm-box {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}

.confirm-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.side-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.side-card h3 {
  font-size: 1.3rem;
  color: #481d29;
}

.side-card p {
  font-size: 0.88rem;
  color: #463c41;
  overflow-wrap: anywhere;
}

.side-sla {
  padding: 10px 12px;
  border-radius: 8px;
  background-color: #f7f2e8;
  color: #481d29 !important;
  font-weight: 600;
}

.side-btn {
  width: 100%;
  margin-top: 6px;
}

@media (max-width: 960px) {
  .contact-layout {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}

@media (max-width: 768px) {
  .contact-top-bar {
    flex-direction: column;
    align-items: stretch;
    gap: 18px;
    padding-bottom: 0;
    border-bottom: none;
    margin-bottom: 24px;
  }

  .contact-mode-tabs {
    margin-bottom: 0;
    border-bottom: 1px solid rgba(166, 124, 53, 0.26);
  }

  .topic-dropdown {
    width: 100%;
    min-width: 0;
    padding-bottom: 0;
  }

  .topic-menu {
    left: 0;
    right: 0;
    width: 100%;
  }

  .field input,
  .field select,
  .field textarea {
    font-size: 1rem;
  }
}

@media (max-width: 640px) {
  .field-grid {
    grid-template-columns: 1fr;
  }

  .form-card,
  .side-card,
  .info-banner {
    padding: 22px 18px;
  }

  .c-form h2,
  .confirm-box h2,
  .info-banner h2 {
    font-size: 1.42rem;
  }
}

@media (max-width: 480px) {
  .map-actions,
  .confirm-actions {
    flex-direction: column;
    align-items: stretch;
    width: 100%;
  }

  .map-actions .btn,
  .confirm-actions .btn,
  .c-form > .btn,
  .info-banner > .btn {
    width: 100%;
  }
}
</style>
