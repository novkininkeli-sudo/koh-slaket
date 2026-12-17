<script setup>
import { watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import { BaseIcon, BaseSectionHeader } from '@/components/base'
import { groupBrand, groupValues, foundersData, pageGovernance } from '@/data/groupConfig'
import { divisions } from '@/data/divisionsData'
import { milestones, governanceHighlights } from '@/data/newsAndImpactData'
import { useLanguage } from '@/composables/useLanguage'
import { applyPageSeo } from '@/utils/seo'

const { lang, t, localizedPath } = useLanguage()

watchEffect(() => {
  applyPageSeo({
    title: lang.value === 'km' ? 'អំពី កោះស្លាកែត គ្រុប' : 'About Koh Slaket Group',
    description: t(groupBrand.officialDescriptor),
    path: localizedPath('/about'),
    lang: lang.value,
  })
})
</script>

<template>
  <div class="about-page">
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">{{ lang === 'km' ? 'អំពីក្រុមហ៊ុន' : 'About Us' }}</span>
        <h1>{{ lang === 'km' ? 'អំពី កោះស្លាកែត គ្រុប' : 'About Koh Slaket Group' }}</h1>
        <p class="lead">{{ t(groupBrand.officialDescriptor) }}</p>
      </div>
    </section>

    <!-- OUR STORY & OVERVIEW -->
    <section class="section surface-white">
      <div class="container story-grid">
        <div>
          <span class="eyebrow">{{ lang === 'km' ? 'រឿងរ៉ាវ និងប្រវត្តិស្ថាបនា' : 'Our Story & Founding Journey' }}</span>
          <h2>{{ t(groupBrand.brandPromise) }}</h2>
          <p class="body-p">
            {{
              lang === 'km'
                ? 'កោះស្លាកែត គ្រុប គឺជាក្រុមហ៊ុនអភិវឌ្ឍន៍ និងរបៀបរស់នៅកម្ពុជា ដែលដំណើរការលើវិស័យបដិសណ្ឋារកិច្ច និងទេសចរណ៍ ការអប់រំ សុខុមាលភាព ប្រព័ន្ធផ្សព្វផ្សាយ និងកម្សាន្ត និងការអភិវឌ្ឍសុខដុមរមនា។'
                : 'Koh Slaket Group is a Cambodian lifestyle and development group operating across hospitality and tourism, education, wellness, media and entertainment, and harmony development.'
            }}
          </p>
          <p class="body-p">
            {{
              lang === 'km'
                ? 'គោលដៅទេសចរណ៍ស្នូលរបស់ក្រុមហ៊ុន គឺ រមណីយដ្ឋាន កោះស្លាកែត ដែលប្រមូលផ្តុំវប្បធម៌ ធម្មជាតិ ម្ហូបអាហារ ពិធីអបអរសាទរ ការកម្សាន្ត និងការផ្សារភ្ជាប់មនុស្សនៅស្រុកកៀនស្វាយ ខេត្តកណ្ដាល។'
                : 'The Group’s flagship destination, Koh Slaket Lifestyle Resort, brings together culture, nature, dining, celebrations, recreation and human connection in Kien Svay, Kandal Province.'
            }}
          </p>
          <p class="body-p">
            {{
              lang === 'km'
                ? 'តាមរយៈផ្នែកអាជីវកម្មដែលតភ្ជាប់គ្នាទាំង ៥ កោះស្លាកែត គ្រុប បង្កើតបទពិសោធន៍ និងកម្មវិធីដែលថែរក្សាអត្តសញ្ញាណខ្មែរ អភិវឌ្ឍសក្តានុពលមនុស្ស ពង្រឹងទំនាក់ទំនង និងរួមចំណែកដល់សហគមន៍រុងរឿង និងសុខដុមរមនា។'
                : 'Through its interconnected divisions, Koh Slaket Group creates experiences and programmes that preserve Khmer identity, develop human potential, strengthen relationships and contribute to more prosperous and harmonious communities.'
            }}
          </p>
        </div>

        <div class="vm-stack">
          <article class="vm-card">
            <span class="eyebrow">{{ lang === 'km' ? 'ចក្ខុវិស័យ' : 'Our Vision' }}</span>
            <p class="vm-text">{{ t(groupBrand.vision) }}</p>
          </article>
          <article class="vm-card">
            <span class="eyebrow">{{ lang === 'km' ? 'បេសកកម្ម' : 'Our Mission' }}</span>
            <p class="vm-text">{{ t(groupBrand.mission) }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- SIX GROUP VALUES -->
    <section class="section surface-burgundy">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'គុណតម្លៃស្នូលក្រុមហ៊ុន' : 'Group Values'"
          :title="lang === 'km' ? 'គុណតម្លៃទាំង ៦ របស់ កោះស្លាកែត គ្រុប' : 'Six Core Values Guiding Every Division'"
        />
        <div class="values-grid">
          <article v-for="val in groupValues" :key="val.id" class="value-card">
            <BaseIcon :name="val.icon" class="val-icon" />
            <h3>{{ t(val.title) }}</h3>
            <p>{{ t(val.meaning) }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- FOUNDERS & LEADERSHIP PROFILES -->
    <section id="founders" class="section surface-ivory">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'ស្ថាបនិក និងភាពជាអ្នកដឹកនាំ' : 'Founders & Leadership'"
          :title="lang === 'km' ? 'ស្គាល់ស្ថាបនិក កោះស្លាកែត គ្រុប' : 'Meet Our Founders'"
        />
        <blockquote class="inline-quote">“{{ t(foundersData.quote) }}”</blockquote>
        <div class="founders-grid">
          <article v-for="person in foundersData.profiles" :key="person.id" class="founder-card">
            <div class="founder-avatar" aria-hidden="true">
              {{ person.name.en.split(' ').map((w) => w[0]).join('') }}
            </div>
            <div>
              <h3>{{ t(person.name) }}</h3>
              <span class="founder-role">{{ t(person.title) }}</span>
              <p class="founder-bio">{{ t(person.bio) }}</p>
              <span class="founder-focus">{{ t(person.focus) }}</span>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- GROUP STRUCTURE & RELATIONSHIP BETWEEN DIVISIONS -->
    <section class="section surface-white">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'រចនាសម្ព័ន្ធក្រុមហ៊ុន' : 'Group Structure'"
          :title="lang === 'km' ? 'ទំនាក់ទំនងរវាងក្រុមហ៊ុនមេ និងផ្នែកអាជីវកម្មទាំង ៥' : 'Parent Brand and Five Operating Divisions'"
        />
        <div class="structure-parent">
          <strong>{{ t(groupBrand.name) }}</strong>
          <span>{{ t(groupBrand.officialDescriptor) }}</span>
        </div>
        <div class="structure-grid">
          <RouterLink
            v-for="div in divisions"
            :key="div.slug"
            :to="localizedPath(`/divisions/${div.slug}`)"
            class="structure-card"
          >
            <span class="st-code">{{ div.code }}</span>
            <h3>{{ t(div.name) }}</h3>
            <strong class="st-brand">{{ t(div.brandName) }}</strong>
            <p>{{ t(div.homepageSummary) }}</p>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- TIMELINE OF KEY MILESTONES -->
    <section class="section surface-ivory">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'ព្រឹត្តិការណ៍សំខាន់ៗ' : 'Key Milestones'"
          :title="lang === 'km' ? 'ដំណើរអភិវឌ្ឍន៍របស់ កោះស្លាកែត គ្រុប' : 'Timeline of Growth and Impact'"
        />
        <ol class="timeline">
          <li v-for="m in milestones" :key="m.year" class="timeline-item">
            <span class="timeline-year">{{ m.year }}</span>
            <div class="timeline-body">
              <h3>{{ t(m.title) }}</h3>
              <p>{{ t(m.detail) }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <!-- GOVERNANCE & INSTITUTIONAL RECOGNITION -->
    <section class="section surface-white">
      <div class="container">
        <BaseSectionHeader
          :eyebrow="lang === 'km' ? 'អភិបាលកិច្ច និងភាពជាដៃគូស្ថាប័ន' : 'Governance & Recognition'"
          :title="lang === 'km' ? 'អភិបាលកិច្ចសាជីវកម្មប្រកបដោយតម្លាភាព' : 'Responsible Governance and Partnerships'"
        />
        <div class="gov-grid">
          <article v-for="item in governanceHighlights" :key="item.title.en" class="gov-card">
            <h3>{{ t(item.title) }}</h3>
            <p>{{ t(item.detail) }}</p>
          </article>
        </div>

        <div class="about-cta">
          <RouterLink :to="localizedPath('/partnerships')" class="btn btn-burgundy">
            {{ lang === 'km' ? 'ភាពជាដៃគូ និងការវិនិយោគ' : 'Explore Partnerships' }} →
          </RouterLink>
          <RouterLink :to="localizedPath('/contact')" class="btn btn-outline-burgundy">
            {{ lang === 'km' ? 'ទាក់ទងក្រុមការងារសាជីវកម្ម' : 'Contact Corporate Team' }}
          </RouterLink>
        </div>

        <p class="gov-meta">
          {{ lang === 'km' ? 'អ្នកទទួលខុសត្រូវមាតិកា៖' : 'Content Owner:' }}
          {{ pageGovernance.about.owner }} ·
          {{ lang === 'km' ? 'កាលបរិច្ឆេទត្រួតពិនិត្យបន្ទាប់៖' : 'Next Review:' }}
          {{ pageGovernance.about.reviewDate }}
        </p>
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
.surface-burgundy :deep(.base-section-header h2) {
  color: #ffffff;
}

.story-grid {
  display: grid;
  grid-template-columns: 1.2fr 0.9fr;
  gap: 40px;
  align-items: start;
}

.story-grid h2 {
  font-size: clamp(1.65rem, 3vw, 2.3rem);
  color: var(--brand-burgundy-deep);
  margin: 12px 0 18px;
}

.body-p {
  color: var(--brand-charcoal-muted);
  margin-bottom: 14px;
}

.vm-stack {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.vm-card {
  background-color: var(--brand-ivory);
  border: 1px solid var(--brand-border);
  border-top: 3px solid var(--brand-gold-btn);
  border-radius: var(--radius-md);
  padding: 26px;
}

.vm-text {
  margin-top: 10px;
  font-size: 0.98rem;
  color: var(--brand-burgundy-deep);
  font-weight: 500;
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.value-card {
  background-color: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(226, 190, 118, 0.35);
  border-radius: var(--radius-sm);
  padding: 24px;
}

.val-icon {
  width: 34px;
  height: 34px;
  color: var(--brand-gold-light);
  margin-bottom: 12px;
}

.value-card h3 {
  font-size: 1.2rem;
  color: var(--brand-gold-light);
  margin-bottom: 8px;
}

.value-card p {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.9);
}

.inline-quote {
  max-width: 820px;
  margin: -12px auto 34px;
  text-align: center;
  font-family: var(--font-display-en);
  font-size: 1.32rem;
  color: var(--brand-burgundy-deep);
}

.founders-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.founder-card {
  background-color: #ffffff;
  border: 1px solid var(--brand-border);
  border-radius: var(--radius-md);
  padding: 28px;
  display: flex;
  gap: 18px;
  box-shadow: var(--shadow-soft);
}

.founder-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background-color: var(--brand-burgundy-deep);
  border: 2px solid var(--brand-gold-btn);
  color: var(--brand-gold-light);
  font-family: var(--font-display-en);
  font-size: 1.25rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.founder-card h3 {
  font-size: 1.3rem;
  color: var(--brand-burgundy-deep);
}

.founder-role {
  display: block;
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--brand-gold);
  margin-bottom: 10px;
}

.founder-bio {
  font-size: 0.92rem;
  color: var(--brand-charcoal-muted);
  margin-bottom: 10px;
}

.founder-focus {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: var(--radius-pill);
  background-color: var(--brand-ivory);
  color: var(--brand-burgundy-deep);
}

.structure-parent {
  text-align: center;
  max-width: 760px;
  margin: 0 auto 28px;
  padding: 22px 26px;
  border-radius: var(--radius-md);
  background-color: var(--brand-burgundy-deep);
  color: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.structure-parent strong {
  font-family: var(--font-display-en);
  font-size: 1.4rem;
  color: var(--brand-gold-light);
}

.structure-parent span {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.9);
}

.structure-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 14px;
}

.structure-card {
  background-color: var(--brand-ivory);
  border: 1px solid var(--brand-border);
  border-top: 3px solid var(--brand-gold-btn);
  border-radius: var(--radius-sm);
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.structure-card:hover {
  transform: translateY(-3px);
  border-color: var(--brand-burgundy-deep);
}

.st-code {
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--brand-gold);
}

.structure-card h3 {
  font-size: 1rem;
  color: var(--brand-burgundy-deep);
}

.st-brand {
  font-size: 0.8rem;
  color: var(--brand-charcoal);
}

.structure-card p {
  font-size: 0.8rem;
  color: var(--brand-charcoal-muted);
}

.timeline {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 900px;
  margin: 0 auto;
}

.timeline-item {
  display: grid;
  grid-template-columns: 160px 1fr;
  gap: 20px;
  padding: 22px 24px;
  background-color: #ffffff;
  border: 1px solid var(--brand-border);
  border-left: 4px solid var(--brand-gold-btn);
  border-radius: var(--radius-sm);
}

.timeline-year {
  font-family: var(--font-display-en);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--brand-burgundy-deep);
}

.timeline-body h3 {
  font-size: 1.15rem;
  color: var(--brand-burgundy-deep);
  margin-bottom: 6px;
}

.timeline-body p {
  font-size: 0.92rem;
  color: var(--brand-charcoal-muted);
}

.gov-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.gov-card {
  background-color: var(--brand-ivory);
  border: 1px solid var(--brand-border);
  border-radius: var(--radius-sm);
  padding: 24px;
}

.gov-card h3 {
  font-size: 1.12rem;
  color: var(--brand-burgundy-deep);
  margin-bottom: 8px;
}

.gov-card p {
  font-size: 0.9rem;
  color: var(--brand-charcoal-muted);
}

.about-cta {
  display: flex;
  justify-content: center;
  gap: 14px;
  flex-wrap: wrap;
  margin-top: 34px;
}

.gov-meta {
  margin-top: 28px;
  text-align: center;
  font-size: 0.78rem;
  color: var(--brand-charcoal-muted);
}

@media (max-width: 1024px) {
  .structure-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 820px) {
  .story-grid,
  .values-grid,
  .founders-grid,
  .gov-grid,
  .timeline-item {
    grid-template-columns: 1fr;
  }

  .structure-grid {
    grid-template-columns: 1fr;
  }
}
</style>
