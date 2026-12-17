<script setup>
import { watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import { divisions } from '@/data/divisionsData'
import { groupBrand } from '@/data/groupConfig'
import { useLanguage } from '@/composables/useLanguage'
import { applyPageSeo } from '@/utils/seo'

const { lang, t, localizedPath } = useLanguage()

watchEffect(() => {
  applyPageSeo({
    title: lang.value === 'km' ? 'ផ្នែកអាជីវកម្មទាំង ៥' : 'Our Five Divisions',
    description: t(groupBrand.officialDescriptor),
    path: localizedPath('/divisions'),
    lang: lang.value,
  })
})
</script>

<template>
  <div>
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">{{ lang === 'km' ? 'រចនាសម្ព័ន្ធក្រុមហ៊ុន' : 'Our Divisions' }}</span>
        <h1>{{ lang === 'km' ? 'ផ្នែកអាជីវកម្មទាំង ៥ របស់ កោះស្លាកែត គ្រុប' : 'Five Divisions United Under One Purpose' }}</h1>
        <p class="lead">{{ t(groupBrand.officialDescriptor) }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container div-list">
        <article v-for="div in divisions" :key="div.slug" class="div-row">
          <RouterLink :to="localizedPath(`/divisions/${div.slug}`)" class="div-media">
            <img :src="div.heroImage" :alt="t(div.name)" loading="lazy" />
          </RouterLink>

          <div class="div-body">
            <div class="div-meta">
              <span class="code-pill">{{ div.code }} · {{ t(div.brandName) }}</span>
              <span class="group-tag">{{ lang === 'km' ? 'ផ្នែកមួយនៃ កោះស្លាកែត គ្រុប' : 'Division of Koh Slaket Group' }}</span>
            </div>
            <h2>
              <RouterLink :to="localizedPath(`/divisions/${div.slug}`)">{{ t(div.name) }}</RouterLink>
            </h2>
            <p class="div-lead">{{ t(div.heroValueProp) }}</p>

            <div class="svc-pills">
              <span v-for="s in div.services.slice(0, 4)" :key="s.title.en" class="svc-pill">
                {{ t(s.title) }}
              </span>
            </div>

            <div class="div-actions">
              <RouterLink :to="localizedPath(`/divisions/${div.slug}`)" class="btn btn-burgundy">
                {{ lang === 'km' ? 'មើលព័ត៌មានលម្អិតផ្នែកនេះ' : 'Explore Division' }} →
              </RouterLink>
              <a
                v-if="div.externalUrl"
                :href="div.externalUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-outline-burgundy"
              >
                {{ t(div.homepageAction) }} ↗
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.div-list {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.div-row {
  display: grid;
  grid-template-columns: 380px 1fr;
  background-color: #ffffff;
  border: 1px solid var(--brand-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-soft);
}

.div-media {
  min-height: 260px;
  overflow: hidden;
}

.div-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.div-body {
  padding: 28px 32px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.div-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.code-pill {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--brand-gold);
}

.group-tag {
  font-size: 0.74rem;
  color: var(--brand-charcoal-muted);
}

.div-body h2 {
  font-size: clamp(1.5rem, 2.6vw, 2rem);
  color: var(--brand-burgundy-deep);
}

.div-lead {
  color: var(--brand-charcoal-muted);
  font-size: 0.95rem;
}

.svc-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.svc-pill {
  font-size: 0.78rem;
  font-weight: 600;
  padding: 5px 11px;
  border-radius: var(--radius-pill);
  background-color: var(--brand-ivory);
  border: 1px solid var(--brand-border);
  color: var(--brand-burgundy-deep);
}

.div-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 6px;
}

@media (max-width: 900px) {
  .div-row {
    grid-template-columns: 1fr;
  }

  .div-media {
    min-height: 0;
    aspect-ratio: 16 / 9;
  }
}
</style>
