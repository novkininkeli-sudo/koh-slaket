<script setup>
import { watchEffect } from 'vue'
import { BaseSectionHeader } from '@/components/base'
import CentralEnquiryForm from '@/components/CentralEnquiryForm.vue'
import { partnershipStreams } from '@/data/newsAndImpactData'
import { useLanguage } from '@/composables/useLanguage'
import { applyPageSeo } from '@/utils/seo'

const { lang, t, localizedPath } = useLanguage()

watchEffect(() => {
  applyPageSeo({
    title: lang.value === 'km' ? 'ភាពជាដៃគូ និងការវិនិយោគ' : 'Partnerships & Investment',
    description:
      lang.value === 'km'
        ? 'ស្វែងរកឱកាសសហការភាពជាដៃគូក្រុមហ៊ុន កិច្ចសហប្រតិបត្តិការស្ថាប័នរដ្ឋ និងវប្បធម៌ និងការវិនិយោគជាមួយ កោះស្លាកែត គ្រុប។'
        : 'Explore corporate partnerships, government and cultural cooperation, and strategic investment opportunities with Koh Slaket Group.',
    path: localizedPath('/partnerships'),
    lang: lang.value,
  })
})
</script>

<template>
  <div>
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">{{ lang === 'km' ? 'ភាពជាដៃគូ និងការវិនិយោគ' : 'Partnerships' }}</span>
        <h1>{{ lang === 'km' ? 'សហការកសាងគុណតម្លៃរយៈពេលវែងជាមួយ កោះស្លាកែត គ្រុប' : 'Partner With Koh Slaket Group' }}</h1>
        <p class="lead">
          {{
            lang === 'km'
              ? 'យើងស្វាគមន៍កិច្ចសហការជាមួយក្រុមហ៊ុន ស្ថាប័នរដ្ឋ ស្ថាប័នវប្បធម៌-អប់រំ និងវិនិយោគិនដែលមានចក្ខុវិស័យរួមក្នុងការបង្កើតផលប្រយោជន៍យូរអង្វែងសម្រាប់កម្ពុជា។'
              : 'We welcome collaboration with enterprises, government and cultural institutions, educators and strategic investors who share our commitment to lasting value in Cambodia.'
          }}
        </p>
      </div>
    </section>

    <section class="section surface-white">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'វិស័យសហប្រតិបត្តិការ' : 'Collaboration Streams'"
          :title="lang === 'km' ? 'ឱកាសសហការសំខាន់ៗទាំង ៣' : 'Three Ways to Partner With Us'"
        />
        <div class="streams-grid">
          <article v-for="(s, idx) in partnershipStreams" :key="s.id" class="stream-card">
            <span class="stream-num">0{{ idx + 1 }}</span>
            <h2>{{ t(s.title) }}</h2>
            <p class="stream-sum">{{ t(s.summary) }}</p>
            <ul>
              <li v-for="ex in s.examples" :key="ex.en">{{ t(ex) }}</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <section class="section surface-ivory">
      <div class="container form-narrow">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'ការិយាល័យភាពជាដៃគូ និងការវិនិយោគ' : 'Partnership & Investment Desk'"
          :title="lang === 'km' ? 'ផ្ញើសំណើភាពជាដៃគូ ឬការវិនិយោគ' : 'Submit a Partnership or Investment Enquiry'"
        />
        <CentralEnquiryForm initial-type="partnership" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.surface-white { background-color: #ffffff; }
.surface-ivory { background-color: var(--brand-ivory); }

.streams-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
.stream-card {
  background-color: var(--brand-ivory);
  border: 1px solid var(--brand-border);
  border-top: 3px solid var(--brand-gold-btn);
  border-radius: var(--radius-sm);
  padding: 26px;
}
.stream-num { font-family: var(--font-display-en); font-size: 1.25rem; font-weight: 700; color: var(--brand-gold); }
.stream-card h2 { font-size: 1.25rem; color: var(--brand-burgundy-deep); margin: 8px 0 10px; }
.stream-sum { font-size: 0.92rem; color: var(--brand-charcoal-muted); margin-bottom: 14px; }
.stream-card ul { padding-left: 18px; display: flex; flex-direction: column; gap: 7px; font-size: 0.88rem; color: var(--brand-charcoal); }

.form-narrow { max-width: 820px; }

@media (max-width: 900px) {
  .streams-grid { grid-template-columns: 1fr; }
}
</style>
