<script setup>
import { ref, watch, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { brand, businesses } from '@/data/kohSlaket'
import { useLanguage } from '@/composables/useLanguage'
import { setDocumentTitle } from '@/utils/theme'

const route = useRoute()
const { lang, t } = useLanguage()

const form = ref({
  name: '',
  email: '',
  phone: '',
  business: typeof route.query.business === 'string' ? route.query.business : 'group',
  message: '',
})

const submitted = ref(false)

watch(
  () => route.query.business,
  (val) => {
    if (typeof val === 'string' && businesses.some((b) => b.slug === val)) {
      form.value.business = val
    }
  },
)

function handleSubmit() {
  submitted.value = true
}

function resetForm() {
  submitted.value = false
  form.value = {
    name: '',
    email: '',
    phone: '',
    business: 'group',
    message: '',
  }
}

watchEffect(() => {
  setDocumentTitle(
    lang.value === 'km'
      ? ['ទំនាក់ទំនង', brand.wordmarkKm]
      : ['Contact', `${brand.wordmark} Group`],
  )
})
</script>

<template>
  <div class="contact-page">
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">{{ lang === 'km' ? 'ទាក់ទងក្រុមការងារយើង' : 'Get in Touch' }}</span>
        <h1>{{ lang === 'km' ? 'ទំនាក់ទំនង' : 'Contact' }}</h1>
        <p class="lead">
          {{
            lang === 'km'
              ? 'សូមជ្រើសរើសអាជីវកម្មដែលអ្នកចង់ទាក់ទង ដើម្បីរៀបចំដំណើរទស្សនកិច្ច កក់សេវាកម្ម ចុះឈ្មោះកម្មវិធី ឬសហការជាដៃគូ។'
              : 'Select a business or send a general group enquiry. Our team will connect you directly with the responsible business lead.'
          }}
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container contact-grid">
        <!-- ENQUIRY FORM -->
        <div class="form-card">
          <div v-if="submitted" class="thank-you">
            <span class="eyebrow">{{ lang === 'km' ? 'បានទទួលសំណួរ' : 'Enquiry Received' }}</span>
            <h2>
              {{
                lang === 'km'
                  ? 'សូមអរគុណសម្រាប់ការទាក់ទងមកកោះស្លាកែត'
                  : 'Thank you for reaching out to Koh Slakèt Group'
              }}
            </h2>
            <p>
              {{
                lang === 'km'
                  ? 'សំណួររបស់អ្នកត្រូវបានកត់ត្រាទុក ហើយក្រុមការងារទទួលខុសត្រូវនឹងទាក់ទងត្រឡប់ទៅវិញក្នុងពេលឆាប់ៗនេះ។'
                  : 'Your enquiry has been noted. The relevant business team will respond clearly with availability and next steps.'
              }}
            </p>
            <button type="button" class="btn btn-burgundy" @click="resetForm">
              {{ lang === 'km' ? 'ផ្ញើសំណួរថ្មីមួយទៀត' : 'Send another enquiry' }}
            </button>
          </div>

          <form v-else class="enquiry-form" @submit.prevent="handleSubmit">
            <h2>{{ lang === 'km' ? 'ផ្ញើសំណួរ ឬស្នើសុំព័ត៌មាន' : 'Send an enquiry' }}</h2>

            <div class="field">
              <label for="business">
                {{ lang === 'km' ? 'ជ្រើសរើសអាជីវកម្ម' : 'Business or enquiry area' }}
              </label>
              <select id="business" v-model="form.business" required>
                <option value="group">
                  {{
                    lang === 'km'
                      ? 'ក្រុមអាជីវកម្ម កោះស្លាកែត — សំណួរទូទៅ ឬដៃគូសហការ'
                      : 'Koh Slakèt Group — General & Institutional Partnerships'
                  }}
                </option>
                <option v-for="biz in businesses" :key="biz.slug" :value="biz.slug">
                  {{ biz.name }} — {{ t(biz.nextAction) }}
                </option>
              </select>
            </div>

            <div class="field-row">
              <div class="field">
                <label for="name">{{ lang === 'km' ? 'ឈ្មោះពេញ' : 'Full name' }}</label>
                <input
                  id="name"
                  v-model="form.name"
                  type="text"
                  required
                  :placeholder="lang === 'km' ? 'បញ្ចូលឈ្មោះរបស់អ្នក' : 'Your full name'"
                />
              </div>

              <div class="field">
                <label for="phone">{{ lang === 'km' ? 'លេខទូរស័ព្ទ' : 'Phone number' }}</label>
                <input
                  id="phone"
                  v-model="form.phone"
                  type="tel"
                  :placeholder="lang === 'km' ? 'ឧ. +855 ...' : 'e.g. +855 ...'"
                />
              </div>
            </div>

            <div class="field">
              <label for="email">{{ lang === 'km' ? 'អ៊ីមែល' : 'Email address' }}</label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                required
                placeholder="name@example.com"
              />
            </div>

            <div class="field">
              <label for="message">
                {{ lang === 'km' ? 'ព័ត៌មានលម្អិតអំពីតម្រូវការរបស់អ្នក' : 'How can we help?' }}
              </label>
              <textarea
                id="message"
                v-model="form.message"
                rows="5"
                required
                :placeholder="
                  lang === 'km'
                    ? 'ប្រាប់យើងអំពីកាលបរិច្ឆេទ កម្មវិធី ឬសេវាកម្មដែលអ្នកចាប់អារម្មណ៍...'
                    : 'Share your preferred dates, programme of interest, event details or production enquiry...'
                "
              ></textarea>
            </div>

            <button type="submit" class="btn btn-burgundy">
              {{ lang === 'km' ? 'ផ្ញើសំណួរ' : 'Submit enquiry' }}
            </button>
          </form>
        </div>

        <!-- DIRECT BUSINESS ROUTING DIRECTORY -->
        <aside class="directory-card">
          <span class="eyebrow">
            {{ lang === 'km' ? 'ការតភ្ជាប់ដោយផ្ទាល់' : 'Direct Business Routing' }}
          </span>
          <h3>{{ lang === 'km' ? 'អាជីវកម្មទាំង ៦ របស់យើង' : 'Our six businesses' }}</h3>
          <p class="dir-intro">
            {{
              lang === 'km'
                ? 'សំណួរនីមួយៗត្រូវបានបញ្ជូនផ្ទាល់ទៅកាន់ក្រុមការងារទទួលខុសត្រូវ ដើម្បីផ្តល់ព័ត៌មានច្បាស់លាស់ និងត្រឹមត្រូវ។'
                : 'Each enquiry is directed to the responsible business lead so prices, schedules and programme details are confirmed accurately.'
            }}
          </p>

          <ul class="route-list">
            <li v-for="biz in businesses" :key="biz.slug">
              <button
                type="button"
                class="route-btn"
                :class="{ selected: form.business === biz.slug }"
                @click="form.business = biz.slug"
              >
                <strong>{{ biz.name }}</strong>
                <span>{{ t(biz.nextAction) }}</span>
              </button>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  </div>
</template>

<style scoped>
.contact-grid {
  display: grid;
  grid-template-columns: 1.3fr 0.9fr;
  gap: 32px;
  align-items: start;
}

.form-card,
.directory-card {
  background-color: var(--brand-ivory-light);
  border: 1px solid var(--brand-border);
  border-top: 3px solid var(--brand-gold);
  border-radius: var(--radius-sm);
  padding: 36px;
  box-shadow: var(--shadow-soft);
}

.enquiry-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.enquiry-form h2,
.thank-you h2 {
  font-size: 1.85rem;
  color: var(--brand-burgundy);
}

.thank-you {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}

.field-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.field label {
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--brand-burgundy);
}

.field input,
.field select,
.field textarea {
  padding: 12px 14px;
  border: 1px solid var(--brand-border-strong);
  border-radius: 4px;
  background-color: #ffffff;
  color: var(--brand-charcoal);
  font-size: 0.94rem;
  transition: border-color 0.2s ease;
}

.field input:focus,
.field select:focus,
.field textarea:focus {
  outline: none;
  border-color: var(--brand-burgundy);
}

.directory-card h3 {
  font-size: 1.55rem;
  color: var(--brand-burgundy);
  margin: 10px 0 10px;
}

.dir-intro {
  font-size: 0.9rem;
  color: var(--brand-charcoal-muted);
  margin-bottom: 20px;
}

.route-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.route-btn {
  width: 100%;
  text-align: left;
  padding: 14px 16px;
  border: 1px solid var(--brand-border);
  border-radius: 4px;
  background-color: var(--brand-ivory);
  display: flex;
  flex-direction: column;
  gap: 3px;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.route-btn:hover,
.route-btn.selected {
  border-color: var(--brand-burgundy);
  background-color: var(--brand-gold-tint);
}

.route-btn strong {
  font-family: var(--font-display-en);
  font-size: 1.08rem;
  color: var(--brand-burgundy);
}

.route-btn span {
  font-size: 0.8rem;
  color: var(--brand-charcoal-muted);
}

@media (max-width: 900px) {
  .contact-grid,
  .field-row {
    grid-template-columns: 1fr;
  }

  .form-card,
  .directory-card {
    padding: 26px 22px;
  }
}

@media (max-width: 640px) {
  .field input,
  .field select,
  .field textarea {
    font-size: 16px;
  }

  .form-card,
  .directory-card {
    padding: 22px 16px;
  }
}
</style>
