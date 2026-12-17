<script setup>
import { watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import { experiences } from '@/data/experiencesData'
import { useLanguage } from '@/composables/useLanguage'
import { applyPageSeo } from '@/utils/seo'

const { lang, t, localizedPath } = useLanguage()

watchEffect(() => {
  applyPageSeo({
    title: lang.value === 'km' ? 'បទពិសោធន៍ទាំងអស់' : 'Signature Experiences',
    description:
      lang.value === 'km'
        ? 'ស្វែងយល់ពីភោជនីយដ្ឋាន វប្បធម៌ ពិធីមង្គលការ MICE សុខុមាលភាព ការស្នាក់នៅ និងការកម្សាន្តនៅ កោះស្លាកែត។'
        : 'Explore dining, Khmer culture, weddings, MICE, retreats, wellness, film & music, accommodation and family recreation at Koh Slaket.',
    path: localizedPath('/experiences'),
    lang: lang.value,
  })
})
</script>

<template>
  <div>
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">{{ lang === 'km' ? 'បទពិសោធន៍កោះស្លាកែត' : 'Experiences' }}</span>
        <h1>{{ lang === 'km' ? 'បទពិសោធន៍លេចធ្លោសម្រាប់គ្រប់ដំណើរ' : 'Signature Experiences at Koh Slaket' }}</h1>
        <p class="lead">
          {{
            lang === 'km'
              ? 'មិនថាអ្នកកំពុងរៀបចំដំណើរកម្សាន្តគ្រួសារ ពិធីមង្គលការ សន្និសីទក្រុមហ៊ុន ឬការសម្រាកលំហែ អ្នកអាចស្វែងរកព័ត៌មានលម្អិត និងកក់ទុកនៅទីនេះ។'
              : 'Whether you are planning a family day out, a wedding, a corporate event, a retreat or a dining experience, find clear details and book directly.'
          }}
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container exp-grid">
        <RouterLink
          v-for="exp in experiences"
          :key="exp.slug"
          :to="localizedPath(exp.aliasPath || `/experiences/${exp.slug}`)"
          class="exp-card"
        >
          <div class="exp-img">
            <img :src="exp.image" :alt="t(exp.title)" loading="lazy" />
            <span class="exp-badge">{{ t(exp.category) }}</span>
          </div>
          <div class="exp-body">
            <h2>{{ t(exp.title) }}</h2>
            <p>{{ t(exp.shortDesc) }}</p>
            <span class="exp-more">{{ lang === 'km' ? 'មើលព័ត៌មានលម្អិត និងកក់' : 'View Details & Enquire' }} →</span>
          </div>
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.exp-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.exp-card {
  background-color: #ffffff;
  border: 1px solid var(--brand-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-soft);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.exp-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-hover);
}

.exp-img {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.exp-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.exp-badge {
  position: absolute;
  left: 12px;
  bottom: 12px;
  padding: 4px 10px;
  border-radius: var(--radius-pill);
  background-color: rgba(38, 11, 20, 0.86);
  color: var(--brand-gold-light);
  font-size: 0.74rem;
  font-weight: 700;
}

.exp-body {
  padding: 22px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.exp-body h2 {
  font-size: 1.24rem;
  color: var(--brand-burgundy-deep);
  margin-bottom: 8px;
}

.exp-body p {
  font-size: 0.9rem;
  color: var(--brand-charcoal-muted);
  flex: 1;
  margin-bottom: 14px;
}

.exp-more {
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--brand-burgundy-deep);
}

@media (max-width: 960px) {
  .exp-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 600px) {
  .exp-grid { grid-template-columns: 1fr; }
}
</style>
