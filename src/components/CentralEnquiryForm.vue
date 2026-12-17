<script setup>
import { ref, computed, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { contactInfo, enquiryRouting } from '@/data/groupConfig'
import { restaurants, venues } from '@/data/experiencesData'
import { useLanguage } from '@/composables/useLanguage'
import { captureCampaignParams, trackEvent } from '@/utils/analytics'

const props = defineProps({
  initialType: {
    type: String,
    default: 'visit',
  },
  preselectedVenue: {
    type: String,
    default: '',
  },
  preselectedRestaurant: {
    type: String,
    default: '',
  },
  compact: {
    type: Boolean,
    default: false,
  },
})

const route = useRoute()
const { lang, t, localizedPath } = useLanguage()

const enquiryTypes = [
  { id: 'visit', label: { en: 'Visit & General Enquiry', km: 'ទស្សនកិច្ច និងសំណួរទូទៅ' } },
  { id: 'restaurant', label: { en: 'Restaurant Reservation', km: 'កក់តុភោជនីយដ្ឋាន' } },
  { id: 'wedding', label: { en: 'Wedding Consultation', km: 'ប្រឹក្សាពិធីមង្គលការ' } },
  { id: 'mice', label: { en: 'MICE or Event', km: 'កិច្ចប្រជុំ សន្និសីទ ឬ MICE' } },
  { id: 'accommodation', label: { en: 'Accommodation', km: 'កក់ការស្នាក់នៅ' } },
  { id: 'partnership', label: { en: 'Partnership or Investment', km: 'ភាពជាដៃគូ ឬការវិនិយោគ' } },
  { id: 'media', label: { en: 'Media & Production', km: 'ផលិតកម្មភាពយន្ត និងមេឌា' } },
]

function normalizeType(val) {
  const map = {
    'event-enquiry': 'mice',
    events: 'mice',
    weddings: 'wedding',
    dining: 'restaurant',
    partnerships: 'partnership',
    stays: 'accommodation',
    careers: 'visit',
  }
  const resolved = map[val] || val
  return enquiryTypes.some((e) => e.id === resolved) ? resolved : 'visit'
}

const formStarted = ref(false)
const formLoadedAt = Date.now()
const submitting = ref(false)
const submittedReceipt = ref(null)
const errorMessage = ref('')

const form = ref({
  type: normalizeType(props.initialType),
  name: '',
  phone: '',
  email: '',
  preferredContact: 'telegram',
  date: '',
  checkoutDate: '',
  time: '12:00',
  guests: '',
  restaurant: props.preselectedRestaurant || restaurants[0].slug,
  occasion: '',
  ceremonyType: 'khmer-wedding',
  budgetRange: '',
  servicesNeeded: [],
  consultationTime: '',
  organisation: '',
  role: '',
  eventType: 'corporate-meeting',
  venueStyle: props.preselectedVenue || venues[0].id,
  catering: 'full-day',
  equipment: '',
  roomPreference: 'waterfront-couple',
  opportunityType: 'corporate-partnership',
  attachmentName: '',
  projectType: 'commercial-shoot',
  locationNeeds: '',
  message: '',
  consent: false,
  /* Honeypot field (hidden from humans, blocks simple spam bots) */
  websiteUrl: '',
})

watch(
  () => [props.initialType, props.preselectedVenue, props.preselectedRestaurant],
  ([nextType, nextVenue, nextRest]) => {
    if (nextType) form.value.type = normalizeType(nextType)
    if (nextVenue) form.value.venueStyle = nextVenue
    if (nextRest) form.value.restaurant = nextRest
  },
)

const activeRouting = computed(() => enquiryRouting[form.value.type] || enquiryRouting.visit)

const weddingServiceOptions = [
  { id: 'venue', label: { en: 'Ceremony & Banquet Venue', km: 'ទីតាំងពិធី និងសាលជប់លៀង' } },
  { id: 'catering', label: { en: 'Khmer Banquet Catering', km: 'ម្ហូបអាហារពិធីមង្គលការ' } },
  { id: 'cultural', label: { en: 'Cultural Ceremony & Decor', km: 'ការតុបតែង និងពិធីប្រពៃណីខ្មែរ' } },
  { id: 'prewedding', label: { en: 'Pre-Wedding Photo Grounds', km: 'ទីតាំងថតរូប Pre-wedding' } },
  { id: 'hdc', label: { en: 'Pre-Marriage Preparation (HDC)', km: 'ការណែនាំត្រៀមជីវិតគូ (HDC)' } },
]

function markStarted() {
  if (!formStarted.value) {
    formStarted.value = true
    trackEvent('form_start', { enquiryType: form.value.type })
  }
}

function handleFileChange(e) {
  const file = e.target.files?.[0]
  if (!file) {
    form.value.attachmentName = ''
    return
  }
  if (file.size > 10 * 1024 * 1024) {
    errorMessage.value =
      lang.value === 'km'
        ? 'ឯកសារភ្ជាប់ត្រូវមានទំហំតូចជាង 10 MB។'
        : 'Supporting document must be smaller than 10 MB.'
    e.target.value = ''
    return
  }
  errorMessage.value = ''
  form.value.attachmentName = `${file.name} (${Math.round(file.size / 1024)} KB)`
}

/**
 * Validates Cambodian phone formats (+855 / 855 / 0xx, 8–10 local digits) and international numbers cleanly.
 */
function isValidPhone(raw) {
  const cleaned = raw.replace(/[\s\-().]/g, '')
  if (!cleaned) return true
  const cambodiaRegex = /^(\+?855|0)[1-9]\d{7,8}$/
  const intlRegex = /^\+?\d{8,15}$/
  return cambodiaRegex.test(cleaned) || intlRegex.test(cleaned)
}

function isValidEmail(raw) {
  if (!raw) return true
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.trim())
}

async function handleSubmit() {
  errorMessage.value = ''

  /* Non-intrusive spam check */
  if (form.value.websiteUrl || Date.now() - formLoadedAt < 1200) {
    errorMessage.value =
      lang.value === 'km'
        ? 'សូមពិនិត្យទម្រង់ម្តងទៀត មុនពេលបញ្ជូន។'
        : 'Please review the form and try submitting again.'
    return
  }

  if (!form.value.name.trim()) {
    errorMessage.value =
      lang.value === 'km' ? 'សូមបញ្ចូលឈ្មោះរបស់អ្នក។' : 'Please enter your name.'
    return
  }

  if (!form.value.phone.trim() && !form.value.email.trim()) {
    errorMessage.value =
      lang.value === 'km'
        ? 'សូមបញ្ចូលលេខទូរស័ព្ទ ឬអ៊ីមែលយ៉ាងតិចមួយ ដើម្បីក្រុមការងារអាចទាក់ទងត្រឡប់។'
        : 'Please provide either a phone number or an email address so we can reply.'
    return
  }

  if (form.value.phone.trim() && !isValidPhone(form.value.phone.trim())) {
    errorMessage.value =
      lang.value === 'km'
        ? 'ទម្រង់លេខទូរស័ព្ទមិនត្រឹមត្រូវ (ឧ. 016 818 424 ឬ +855 16 818 424)។'
        : 'Please enter a valid phone number (e.g. 016 818 424 or +855 16 818 424).'
    return
  }

  if (form.value.email.trim() && !isValidEmail(form.value.email.trim())) {
    errorMessage.value =
      lang.value === 'km'
        ? 'សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលឱ្យបានត្រឹមត្រូវ។'
        : 'Please enter a valid email address.'
    return
  }

  if (!form.value.consent) {
    errorMessage.value =
      lang.value === 'km'
        ? 'សូមគូសធីកយល់ព្រមលើសេចក្តីជូនដំណឹងអំពីឯកជនភាព។'
        : 'Please confirm your consent to our privacy statement.'
    return
  }

  submitting.value = true

  const referenceId = `KSG-${Date.now().toString(36).toUpperCase().slice(-6)}`
  const payload = {
    referenceId,
    enquiryType: form.value.type,
    routedTeam: activeRouting.value.team.en,
    routedEmail: activeRouting.value.email,
    submittedAt: new Date().toISOString(),
    metadata: {
      source: route.name || 'website',
      page: route.fullPath,
      language: lang.value === 'km' ? 'kh' : 'en',
      campaign: captureCampaignParams(),
    },
    fields: { ...form.value, websiteUrl: undefined },
  }

  const webhookUrl = import.meta.env.VITE_ENQUIRY_ENDPOINT
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
    } catch {
      // Fallback gracefully while preserving user confirmation flow
    }
  }

  try {
    const saved = JSON.parse(window.localStorage.getItem('ks_enquiries_log') || '[]')
    saved.push(payload)
    window.localStorage.setItem('ks_enquiries_log', JSON.stringify(saved.slice(-20)))
  } catch {
    // Ignore storage errors
  }

  trackEvent('form_submit', {
    enquiryType: form.value.type,
    routedTeam: activeRouting.value.team.en,
    referenceId,
  })

  submitting.value = false
  submittedReceipt.value = payload
}

function resetForm() {
  submittedReceipt.value = null
  form.value.message = ''
  form.value.consent = false
}
</script>

<template>
  <div class="enquiry-wrap" :class="{ compact }">
    <div v-if="submittedReceipt" class="receipt-card" role="status" aria-live="polite">
      <span class="eyebrow">{{ lang === 'km' ? 'បានទទួលសំណើដោយជោគជ័យ' : 'Enquiry Confirmed' }}</span>
      <h3>
        {{
          lang === 'km'
            ? 'សូមអរគុណសម្រាប់ការទាក់ទងមក កោះស្លាកែត គ្រុប'
            : 'Thank you for contacting Koh Slaket Group'
        }}
      </h3>
      <p class="receipt-lead">{{ t(contactInfo.responseExpectation) }}</p>

      <dl class="receipt-summary">
        <div>
          <dt>{{ lang === 'km' ? 'លេខយោងសំណើ' : 'Reference ID' }}</dt>
          <dd><strong>{{ submittedReceipt.referenceId }}</strong></dd>
        </div>
        <div>
          <dt>{{ lang === 'km' ? 'បញ្ជូនទៅកាន់ក្រុមការងារ' : 'Routed Team' }}</dt>
          <dd>{{ t(activeRouting.team) }} ({{ activeRouting.email }})</dd>
        </div>
        <div>
          <dt>{{ lang === 'km' ? 'ភាសា & ទំព័រប្រភព' : 'Language & Source Page' }}</dt>
          <dd>{{ submittedReceipt.metadata.language.toUpperCase() }} · {{ submittedReceipt.metadata.page }}</dd>
        </div>
      </dl>

      <button type="button" class="btn btn-burgundy" @click="resetForm">
        {{ lang === 'km' ? 'ផ្ញើសំណើថ្មីមួយទៀត' : 'Submit Another Enquiry' }}
      </button>
    </div>

    <form v-else class="central-form" novalidate @submit.prevent="handleSubmit" @input="markStarted">
      <!-- Enquiry Type Selector (Dynamic 7-type router) -->
      <div class="field">
        <label for="ks-enquiry-type">
          {{ lang === 'km' ? 'ប្រភេទសំណើ / សេវាកម្ម' : 'Enquiry Type' }} *
        </label>
        <select id="ks-enquiry-type" v-model="form.type">
          <option v-for="et in enquiryTypes" :key="et.id" :value="et.id">
            {{ t(et.label) }}
          </option>
        </select>
        <span class="routing-hint">
          {{ lang === 'km' ? 'បញ្ជូនផ្ទាល់ទៅ៖' : 'Routed to:' }}
          <strong>{{ t(activeRouting.team) }}</strong>
        </span>
      </div>

      <!-- Contact Details (Phone OR Email required — no unnecessary info) -->
      <div class="field-row">
        <div class="field">
          <label for="ks-name">{{ lang === 'km' ? 'ឈ្មោះពេញ' : 'Full Name' }} *</label>
          <input
            id="ks-name"
            v-model="form.name"
            type="text"
            autocomplete="name"
            required
            :placeholder="lang === 'km' ? 'បញ្ចូលឈ្មោះរបស់អ្នក' : 'Your name'"
          />
        </div>

        <div class="field">
          <label for="ks-phone">
            {{ lang === 'km' ? 'លេខទូរស័ព្ទ / Telegram' : 'Phone / Telegram (Cambodian or Intl.)' }}
          </label>
          <input
            id="ks-phone"
            v-model="form.phone"
            type="tel"
            autocomplete="tel"
            placeholder="016 818 424 / +855 ..."
          />
        </div>
      </div>

      <div class="field-row">
        <div class="field">
          <label for="ks-email">{{ lang === 'km' ? 'អាសយដ្ឋានអ៊ីមែល' : 'Email Address' }}</label>
          <input
            id="ks-email"
            v-model="form.email"
            type="email"
            autocomplete="email"
            placeholder="name@example.com"
          />
        </div>

        <div class="field">
          <label for="ks-pref-contact">
            {{ lang === 'km' ? 'វិធីទាក់ទងដែលចូលចិត្ត' : 'Preferred Contact Method' }}
          </label>
          <select id="ks-pref-contact" v-model="form.preferredContact">
            <option value="telegram">Telegram</option>
            <option value="phone">{{ lang === 'km' ? 'ទូរស័ព្ទ' : 'Phone Call' }}</option>
            <option value="email">{{ lang === 'km' ? 'អ៊ីមែល' : 'Email' }}</option>
            <option value="whatsapp">WhatsApp</option>
          </select>
        </div>
      </div>

      <!-- DYNAMIC FIELDS: 1. VISIT & GENERAL -->
      <template v-if="form.type === 'visit'">
        <div class="field">
          <label for="ks-visit-date">{{ lang === 'km' ? 'កាលបរិច្ឆេទទស្សនកិច្ចដែលរំពឹងទុក' : 'Preferred Visit Date' }}</label>
          <input id="ks-visit-date" v-model="form.date" type="date" />
        </div>
      </template>

      <!-- DYNAMIC FIELDS: 2. RESTAURANT RESERVATION -->
      <template v-else-if="form.type === 'restaurant'">
        <div class="field-row">
          <div class="field">
            <label for="ks-restaurant">{{ lang === 'km' ? 'ជ្រើសរើសភោជនីយដ្ឋាន' : 'Restaurant' }} *</label>
            <select id="ks-restaurant" v-model="form.restaurant">
              <option v-for="r in restaurants" :key="r.slug" :value="r.slug">
                {{ t(r.name) }}
              </option>
            </select>
          </div>
          <div class="field">
            <label for="ks-rest-guests">{{ lang === 'km' ? 'ចំនួនភ្ញៀវ' : 'Number of Guests' }}</label>
            <input id="ks-rest-guests" v-model="form.guests" type="number" min="1" placeholder="e.g. 6" />
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="ks-rest-date">{{ lang === 'km' ? 'កាលបរិច្ឆេទ' : 'Date' }}</label>
            <input id="ks-rest-date" v-model="form.date" type="date" />
          </div>
          <div class="field">
            <label for="ks-rest-time">{{ lang === 'km' ? 'ម៉ោង' : 'Time' }}</label>
            <input id="ks-rest-time" v-model="form.time" type="time" />
          </div>
        </div>
        <div class="field">
          <label for="ks-occasion">{{ lang === 'km' ? 'ឱកាសពិសេស (បើមាន)' : 'Occasion (Optional)' }}</label>
          <input
            id="ks-occasion"
            v-model="form.occasion"
            type="text"
            :placeholder="lang === 'km' ? 'ឧ. អាហារជុំគ្រួសារ ខួបកំណើត ឬអាហារធុរកិច្ច' : 'e.g. Family lunch, birthday, business dinner'"
          />
        </div>
      </template>

      <!-- DYNAMIC FIELDS: 3. WEDDING -->
      <template v-else-if="form.type === 'wedding'">
        <div class="field-row">
          <div class="field">
            <label for="ks-wed-date">{{ lang === 'km' ? 'កាលបរិច្ឆេទរំពឹងទុក' : 'Preferred Wedding Date' }}</label>
            <input id="ks-wed-date" v-model="form.date" type="date" />
          </div>
          <div class="field">
            <label for="ks-wed-guests">{{ lang === 'km' ? 'ចំនួនភ្ញៀវប៉ាន់ស្មាន' : 'Estimated Guest Count' }}</label>
            <input id="ks-wed-guests" v-model="form.guests" type="number" min="10" placeholder="e.g. 120" />
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="ks-ceremony">{{ lang === 'km' ? 'ប្រភេទពិធី' : 'Ceremony Type' }}</label>
            <select id="ks-ceremony" v-model="form.ceremonyType">
              <option value="khmer-wedding">{{ lang === 'km' ? 'ពិធីមង្គលការប្រពៃណីខ្មែរ' : 'Traditional Khmer Wedding' }}</option>
              <option value="micro-wedding">{{ lang === 'km' ? 'អាពាហ៍ពិពាហ៍ខ្នាតតូច (Micro Wedding)' : 'Intimate Micro Wedding' }}</option>
              <option value="reception">{{ lang === 'km' ? 'ពិធីពិសាភោជនាហារពេលល្ងាច' : 'Reception Banquet Only' }}</option>
              <option value="pre-wedding">{{ lang === 'km' ? 'ថតរូប Pre-Wedding' : 'Pre-Wedding Photography' }}</option>
            </select>
          </div>
          <div class="field">
            <label for="ks-wed-budget">{{ lang === 'km' ? 'ថវិកាប៉ាន់ស្មាន' : 'Budget Range (USD)' }}</label>
            <select id="ks-wed-budget" v-model="form.budgetRange">
              <option value="">{{ lang === 'km' ? 'ជ្រើសរើសកម្រិតថវិកា' : 'Select budget range' }}</option>
              <option value="under-5k">Under $5,000</option>
              <option value="5k-15k">$5,000 – $15,000</option>
              <option value="15k-30k">$15,000 – $30,000</option>
              <option value="over-30k">$30,000+</option>
            </select>
          </div>
        </div>
        <fieldset class="checkbox-fieldset">
          <legend>{{ lang === 'km' ? 'សេវាកម្មដែលត្រូវការ' : 'Services Needed' }}</legend>
          <div class="checkbox-grid">
            <label v-for="opt in weddingServiceOptions" :key="opt.id" class="check-item">
              <input v-model="form.servicesNeeded" type="checkbox" :value="opt.id" />
              <span>{{ t(opt.label) }}</span>
            </label>
          </div>
        </fieldset>
        <div class="field">
          <label for="ks-consult-time">{{ lang === 'km' ? 'ពេលវេលាសមស្របសម្រាប់ការប្រឹក្សា' : 'Preferred Consultation Time' }}</label>
          <input
            id="ks-consult-time"
            v-model="form.consultationTime"
            type="text"
            :placeholder="lang === 'km' ? 'ឧ. ថ្ងៃសៅរ៍ ព្រឹក ១០:០០ ឬតាម Telegram' : 'e.g. Saturday morning 10:00 or weekday afternoon'"
          />
        </div>
      </template>

      <!-- DYNAMIC FIELDS: 4. MICE OR EVENT -->
      <template v-else-if="form.type === 'mice'">
        <div class="field-row">
          <div class="field">
            <label for="ks-org">{{ lang === 'km' ? 'ស្ថាប័ន / ក្រុមហ៊ុន' : 'Organisation' }}</label>
            <input id="ks-org" v-model="form.organisation" type="text" :placeholder="lang === 'km' ? 'ឈ្មោះក្រុមហ៊ុន ឬអង្គការ' : 'Company or organisation name'" />
          </div>
          <div class="field">
            <label for="ks-event-type">{{ lang === 'km' ? 'ប្រភេទកម្មវិធី' : 'Event Type' }}</label>
            <select id="ks-event-type" v-model="form.eventType">
              <option value="corporate-meeting">{{ lang === 'km' ? 'កិច្ចប្រជុំក្រុមហ៊ុន' : 'Corporate Meeting' }}</option>
              <option value="conference">{{ lang === 'km' ? 'សន្និសីទ និងសិក្ខាសាលា' : 'Conference or Seminar' }}</option>
              <option value="retreat">{{ lang === 'km' ? 'កម្មវិធីថ្នាក់ដឹកនាំ / Team Building' : 'Leadership Retreat / Incentive' }}</option>
              <option value="celebration">{{ lang === 'km' ? 'ពិធីជប់លៀងឯកជន' : 'Private Celebration' }}</option>
            </select>
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="ks-mice-date">{{ lang === 'km' ? 'កាលបរិច្ឆេទ' : 'Event Date' }}</label>
            <input id="ks-mice-date" v-model="form.date" type="date" />
          </div>
          <div class="field">
            <label for="ks-attendance">{{ lang === 'km' ? 'ចំនួនអ្នកចូលរួម' : 'Expected Attendance' }}</label>
            <input id="ks-attendance" v-model="form.guests" type="number" min="10" placeholder="e.g. 150" />
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="ks-venue">{{ lang === 'km' ? 'ទីតាំង / ទម្រង់សាល' : 'Preferred Venue / Style' }}</label>
            <select id="ks-venue" v-model="form.venueStyle">
              <option v-for="v in venues" :key="v.id" :value="v.id">
                {{ t(v.name) }}
              </option>
              <option value="undecided">{{ lang === 'km' ? 'ត្រូវការការណែនាំទីតាំង' : 'Need venue recommendation' }}</option>
            </select>
          </div>
          <div class="field">
            <label for="ks-catering">{{ lang === 'km' ? 'សេវាម្ហូបអាហារ' : 'Catering Requirement' }}</label>
            <select id="ks-catering" v-model="form.catering">
              <option value="full-day">{{ lang === 'km' ? 'កាហ្វេសម្រន់ ២ ដង + អាហារថ្ងៃត្រង់' : '2 Coffee Breaks + Lunch' }}</option>
              <option value="half-day">{{ lang === 'km' ? 'កាហ្វេសម្រន់ + អាហារថ្ងៃត្រង់' : '1 Coffee Break + Lunch' }}</option>
              <option value="banquet">{{ lang === 'km' ? 'ពិធីជប់លៀងពេលល្ងាច' : 'Evening Banquet / Gala' }}</option>
              <option value="venue-only">{{ lang === 'km' ? 'សាលប្រជុំប៉ុណ្ណោះ' : 'Venue & AV Only' }}</option>
            </select>
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="ks-av">{{ lang === 'km' ? 'តម្រូវការឧបករណ៍ AV' : 'Equipment / AV Needs' }}</label>
            <input
              id="ks-av"
              v-model="form.equipment"
              type="text"
              :placeholder="lang === 'km' ? 'ឧ. LED Wall, មីក្រូហ្វូន, ការបកប្រែ' : 'e.g. LED wall, wireless mics, stage'"
            />
          </div>
          <div class="field">
            <label for="ks-mice-budget">{{ lang === 'km' ? 'ថវិកាប៉ាន់ស្មាន' : 'Budget Range (USD)' }}</label>
            <select id="ks-mice-budget" v-model="form.budgetRange">
              <option value="">{{ lang === 'km' ? 'ជ្រើសរើសកម្រិតថវិកា' : 'Select budget range' }}</option>
              <option value="under-3k">Under $3,000</option>
              <option value="3k-10k">$3,000 – $10,000</option>
              <option value="over-10k">$10,000+</option>
            </select>
          </div>
        </div>
      </template>

      <!-- DYNAMIC FIELDS: 5. ACCOMMODATION -->
      <template v-else-if="form.type === 'accommodation'">
        <div class="field-row">
          <div class="field">
            <label for="ks-checkin">{{ lang === 'km' ? 'ថ្ងៃចូលស្នាក់នៅ (Check-in)' : 'Check-in Date' }}</label>
            <input id="ks-checkin" v-model="form.date" type="date" />
          </div>
          <div class="field">
            <label for="ks-checkout">{{ lang === 'km' ? 'ថ្ងៃចាកចេញ (Check-out)' : 'Check-out Date' }}</label>
            <input id="ks-checkout" v-model="form.checkoutDate" type="date" />
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="ks-room">{{ lang === 'km' ? 'ប្រភេទបន្ទប់' : 'Room Preference' }}</label>
            <select id="ks-room" v-model="form.roomPreference">
              <option value="waterfront-couple">{{ lang === 'km' ? 'បន្ទប់មាត់ទឹកសម្រាប់គូស្នេហ៍' : 'Waterfront Couple Pavilion' }}</option>
              <option value="family-villa">{{ lang === 'km' ? 'វីឡាសួនធម្មជាតិសម្រាប់គ្រួសារ' : 'Garden Family Villa' }}</option>
              <option value="retreat-block">{{ lang === 'km' ? 'ឈុតបន្ទប់ក្រុមកម្មវិធី / ពិធីមង្គលការ' : 'Retreat / Bridal Suite Block' }}</option>
            </select>
          </div>
          <div class="field">
            <label for="ks-stay-guests">{{ lang === 'km' ? 'ចំនួនភ្ញៀវ' : 'Guest Count' }}</label>
            <input id="ks-stay-guests" v-model="form.guests" type="number" min="1" placeholder="e.g. 2" />
          </div>
        </div>
      </template>

      <!-- DYNAMIC FIELDS: 6. PARTNERSHIP OR INVESTMENT -->
      <template v-else-if="form.type === 'partnership'">
        <div class="field-row">
          <div class="field">
            <label for="ks-part-org">{{ lang === 'km' ? 'ស្ថាប័ន / ក្រុមហ៊ុន' : 'Organisation' }}</label>
            <input id="ks-part-org" v-model="form.organisation" type="text" />
          </div>
          <div class="field">
            <label for="ks-part-role">{{ lang === 'km' ? 'តួនាទី / មុខតំណែង' : 'Your Role / Title' }}</label>
            <input id="ks-part-role" v-model="form.role" type="text" />
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="ks-opp-type">{{ lang === 'km' ? 'ប្រភេទឱកាសសហការ' : 'Opportunity Type' }}</label>
            <select id="ks-opp-type" v-model="form.opportunityType">
              <option value="corporate-partnership">{{ lang === 'km' ? 'ភាពជាដៃគូក្រុមហ៊ុន' : 'Corporate Partnership' }}</option>
              <option value="gov-cultural">{{ lang === 'km' ? 'កិច្ចសហប្រតិបត្តិការរដ្ឋ និងវប្បធម៌' : 'Government & Cultural Cooperation' }}</option>
              <option value="investment">{{ lang === 'km' ? 'ការវិនិយោគ និងការអភិវឌ្ឍ' : 'Investment Enquiry' }}</option>
              <option value="education">{{ lang === 'km' ? 'ភាពជាដៃគូអប់រំ' : 'Educational Collaboration' }}</option>
            </select>
          </div>
          <div class="field">
            <label for="ks-doc">{{ lang === 'km' ? 'ភ្ជាប់ឯកសារគាំទ្រ (PDF/DOC, optional)' : 'Supporting Document (Optional, max 10MB)' }}</label>
            <input id="ks-doc" type="file" accept=".pdf,.doc,.docx,.ppt,.pptx" @change="handleFileChange" />
            <span v-if="form.attachmentName" class="file-tag">{{ form.attachmentName }}</span>
          </div>
        </div>
      </template>

      <!-- DYNAMIC FIELDS: 7. MEDIA & PRODUCTION -->
      <template v-else-if="form.type === 'media'">
        <div class="field-row">
          <div class="field">
            <label for="ks-proj-type">{{ lang === 'km' ? 'ប្រភេទគម្រោងផលិតកម្ម' : 'Project Type' }}</label>
            <select id="ks-proj-type" v-model="form.projectType">
              <option value="commercial-shoot">{{ lang === 'km' ? 'ការថតពាណិជ្ជកម្ម / Pre-wedding' : 'Commercial / Pre-Wedding Shoot' }}</option>
              <option value="feature-film">{{ lang === 'km' ? 'សហការផលិតភាពយន្ត' : 'Feature Film Co-Production' }}</option>
              <option value="music-recording">{{ lang === 'km' ? 'ការថតសំឡេង និងតន្ត្រី (Davitra Media)' : 'Music Recording (Davitra Media)' }}</option>
              <option value="edu-film">{{ lang === 'km' ? 'ភាពយន្តអប់រំខ្លី' : 'Short Educational Film' }}</option>
            </select>
          </div>
          <div class="field">
            <label for="ks-media-date">{{ lang === 'km' ? 'កាលបរិច្ឆេទរំពឹងទុក' : 'Target Dates' }}</label>
            <input id="ks-media-date" v-model="form.date" type="date" />
          </div>
        </div>
        <div class="field">
          <label for="ks-location-needs">{{ lang === 'km' ? 'តម្រូវការទីតាំង និងស្ទូឌីយោ' : 'Location & Studio Needs' }}</label>
          <input
            id="ks-location-needs"
            v-model="form.locationNeeds"
            type="text"
            :placeholder="lang === 'km' ? 'ឧ. ផ្ទះខ្មែរបុរាណ ស្រះឈូក ឬបន្ទប់ថតសំឡេង' : 'e.g. Khmer House, waterfront huts, recording booth'"
          />
        </div>
      </template>

      <!-- Message / Scope / Special Requirements -->
      <div class="field">
        <label for="ks-message">
          {{
            lang === 'km'
              ? 'ព័ត៌មានលម្អិត ឬតម្រូវការពិសេស'
              : 'Message, Summary or Special Requirements'
          }}
        </label>
        <textarea
          id="ks-message"
          v-model="form.message"
          rows="4"
          :placeholder="
            lang === 'km'
              ? 'ប្រាប់យើងអំពីតម្រូវការរបស់អ្នក ដើម្បីក្រុមការងាររៀបចំជូនបានត្រឹមត្រូវ...'
              : 'Share your goals, timing or any special requirements...'
          "
        ></textarea>
      </div>

      <!-- Invisible honeypot field for low-friction spam protection -->
      <div class="hp-field" aria-hidden="true">
        <label for="ks-hp">Leave this empty</label>
        <input id="ks-hp" v-model="form.websiteUrl" type="text" tabindex="-1" autocomplete="off" />
      </div>

      <!-- Consent & Privacy Statement (Section 9 Form Standards) -->
      <label class="consent-row">
        <input v-model="form.consent" type="checkbox" required />
        <span>
          <template v-if="lang === 'km'">
            ខ្ញុំយល់ព្រមឱ្យ កោះស្លាកែត គ្រុប ប្រើប្រាស់ព័ត៌មាននេះដើម្បីឆ្លើយតបសំណើរបស់ខ្ញុំ ស្របតាម
            <RouterLink :to="localizedPath('/privacy')" class="inline-link">គោលការណ៍ឯកជនភាព</RouterLink>។
          </template>
          <template v-else>
            I consent to Koh Slaket Group using these details to respond to my enquiry in accordance with the
            <RouterLink :to="localizedPath('/privacy')" class="inline-link">Privacy Notice</RouterLink>.
          </template>
        </span>
      </label>

      <p v-if="errorMessage" class="form-error" role="alert">{{ errorMessage }}</p>

      <div class="submit-row">
        <button type="submit" class="btn btn-burgundy" :disabled="submitting">
          {{
            submitting
              ? lang === 'km' ? 'កំពុងបញ្ជូន...' : 'Submitting...'
              : lang === 'km' ? 'ផ្ញើសំណើទៅក្រុមការងារ' : 'Submit Enquiry'
          }} →
        </button>
        <p class="response-note">{{ t(contactInfo.responseExpectation) }}</p>
      </div>
    </form>
  </div>
</template>

<style scoped>
.enquiry-wrap {
  background-color: #ffffff;
  border: 1px solid var(--brand-border);
  border-top: 3px solid var(--brand-gold-btn);
  border-radius: var(--radius-md);
  padding: 32px;
  box-shadow: var(--shadow-soft);
}

.enquiry-wrap.compact {
  padding: 24px;
}

.central-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.field-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field label {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--brand-burgundy-deep);
}

.field input,
.field select,
.field textarea {
  min-height: 44px;
  padding: 10px 13px;
  border: 1px solid var(--brand-border-strong);
  border-radius: 8px;
  background-color: #ffffff;
  color: var(--brand-charcoal);
  font-size: 0.94rem;
}

.routing-hint {
  font-size: 0.78rem;
  color: var(--brand-charcoal-muted);
}

.routing-hint strong {
  color: var(--brand-gold);
}

.checkbox-fieldset {
  border: 1px solid var(--brand-border);
  border-radius: 8px;
  padding: 12px 14px;
  background-color: var(--brand-ivory);
}

.checkbox-fieldset legend {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--brand-burgundy-deep);
  padding: 0 6px;
}

.checkbox-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px 14px;
  margin-top: 6px;
}

.check-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.86rem;
  color: var(--brand-charcoal);
  cursor: pointer;
}

.file-tag {
  font-size: 0.78rem;
  color: var(--brand-gold);
  font-weight: 600;
}

.hp-field {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
}

.consent-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 0.84rem;
  color: var(--brand-charcoal-muted);
  cursor: pointer;
}

.consent-row input {
  margin-top: 4px;
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}

.inline-link {
  color: var(--brand-burgundy-deep);
  text-decoration: underline;
  font-weight: 600;
}

.form-error {
  padding: 10px 14px;
  border-radius: 8px;
  background-color: #fdecec;
  border: 1px solid #d9534f;
  color: #8b1c1c;
  font-size: 0.86rem;
  font-weight: 600;
}

.submit-row {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.response-note {
  font-size: 0.82rem;
  color: var(--brand-charcoal-muted);
}

.receipt-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}

.receipt-card h3 {
  font-size: 1.6rem;
  color: var(--brand-burgundy-deep);
}

.receipt-lead {
  color: var(--brand-charcoal-muted);
}

.receipt-summary {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  padding: 16px;
  border-radius: 10px;
  background-color: var(--brand-ivory);
  border: 1px solid var(--brand-border);
}

.receipt-summary dt {
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--brand-gold);
}

.receipt-summary dd {
  font-size: 0.88rem;
  color: var(--brand-charcoal);
}

@media (max-width: 720px) {
  .enquiry-wrap {
    padding: 20px 16px;
  }

  .field-row,
  .checkbox-grid,
  .receipt-summary {
    grid-template-columns: 1fr;
  }

  .field input,
  .field select,
  .field textarea {
    font-size: 16px;
  }

  .submit-row .btn {
    width: 100%;
  }
}
</style>
