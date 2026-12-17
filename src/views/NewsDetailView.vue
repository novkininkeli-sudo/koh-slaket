<script setup>
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { BaseBreadcrumb } from '@/components/base'
import { newsItems, getNewsBySlug, isEventExpired } from '@/data/newsAndImpactData'
import { SITE_URL } from '@/data/groupConfig'
import { useLanguage } from '@/composables/useLanguage'
import { applyPageSeo } from '@/utils/seo'

const route = useRoute()
const { lang, t, localizedPath } = useLanguage()

const item = computed(() => getNewsBySlug(String(route.params.slug)) || newsItems[0])
const expired = computed(() => isEventExpired(item.value))

watchEffect(() => {
  const n = item.value
  const schema =
    n.type === 'event'
      ? {
          '@context': 'https://schema.org',
          '@type': 'Event',
          name: n.title.en,
          startDate: n.startDate,
          endDate: n.endDate,
          eventStatus: expired.value
            ? 'https://schema.org/EventScheduled'
            : 'https://schema.org/EventScheduled',
          image: `${SITE_URL}${n.image}`,
          description: n.excerpt.en,
          location: {
            '@type': 'Place',
            name: n.location?.en || 'Koh Slaket Lifestyle Resort',
            address: 'National Road 1, Kien Svay District, Kandal Province, Cambodia',
          },
        }
      : {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: n.title.en,
          datePublished: n.publishedDate,
          image: `${SITE_URL}${n.image}`,
          description: n.excerpt.en,
          publisher: {
            '@type': 'Organization',
            name: 'Koh Slaket Group',
          },
        }

  applyPageSeo({
    title: t(n.title),
    description: t(n.excerpt),
    path: localizedPath(`/news/${n.slug}`),
    lang: lang.value,
    image: n.image,
    schema,
  })
})
</script>

<template>
  <article class="article-page">
    <section class="page-hero">
      <div class="container article-head">
        <BaseBreadcrumb
          :items="[
            { label: lang === 'km' ? 'ទំព័រដើម' : 'Home', to: localizedPath('/') },
            { label: lang === 'km' ? 'ព័ត៌មាន' : 'News & Media', to: localizedPath('/news') },
            { label: t(item.category) },
          ]"
          variant="dark"
        />
        <div class="meta-pills">
          <span class="meta-pill">{{ t(item.category) }}</span>
          <span class="meta-pill">{{ t(item.displayDate) }}</span>
          <span v-if="expired" class="meta-pill archived">
            {{ lang === 'km' ? 'ព្រឹត្តិការណ៍បានបញ្ចប់ (បណ្ណសារ)' : 'Past Event (Archived)' }}
          </span>
        </div>
        <h1>{{ t(item.title) }}</h1>
        <p v-if="item.location" class="event-loc">{{ t(item.location) }}</p>
      </div>
    </section>

    <section class="section surface-white">
      <div class="container article-body">
        <img :src="item.image" :alt="t(item.title)" class="article-cover" />
        <p class="article-excerpt">{{ t(item.excerpt) }}</p>
        <p v-for="(p, idx) in item.body" :key="idx" class="article-p">{{ t(p) }}</p>

        <div class="article-actions">
          <RouterLink :to="localizedPath('/news')" class="btn btn-outline-burgundy">
            ← {{ lang === 'km' ? 'ត្រឡប់ទៅទំព័រព័ត៌មាន' : 'Back to News & Media' }}
          </RouterLink>
          <RouterLink
            v-if="item.type === 'event' && !expired"
            :to="localizedPath('/contact/event-enquiry')"
            class="btn btn-burgundy"
          >
            {{ lang === 'km' ? 'សាកសួរ ឬចុះឈ្មោះចូលរួម' : 'Enquire About This Event' }} →
          </RouterLink>
        </div>
      </div>
    </section>
  </article>
</template>

<style scoped>
.surface-white { background-color: #ffffff; }
.article-head { max-width: 860px; }
.meta-pills { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
.meta-pill {
  padding: 4px 12px;
  border-radius: var(--radius-pill);
  border: 1px solid rgba(226, 190, 118, 0.55);
  color: var(--brand-gold-light);
  font-size: 0.78rem;
  font-weight: 700;
}
.meta-pill.archived { background-color: rgba(255, 255, 255, 0.16); color: #ffffff; }
.event-loc { color: var(--brand-gold-light); font-weight: 600; margin-top: 8px; }

.article-body { max-width: 820px; }
.article-cover {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: var(--radius-md);
  margin-bottom: 26px;
}
.article-excerpt { font-size: 1.1rem; font-weight: 600; color: var(--brand-burgundy-deep); margin-bottom: 18px; }
.article-p { color: var(--brand-charcoal); margin-bottom: 16px; }
.article-actions { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 30px; }
</style>
