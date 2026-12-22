<script setup>
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import {
  newsArticles,
  eventsList,
  getNewsBySlug,
  getEventBySlug,
} from '@/data/cms/newsEventsAndEnquiries'
import { useSiteLocale } from '@/composables/useSiteLocale'

const props = defineProps({
  kind: {
    type: String,
    default: 'news',
  },
})

const route = useRoute()
const { isKhmer, t, lp } = useSiteLocale()

const entry = computed(() => {
  if (props.kind === 'event') {
    return getEventBySlug(route.params.slug) || eventsList[0]
  }
  return getNewsBySlug(route.params.slug) || newsArticles[0]
})

watchEffect(() => {
  if (typeof document !== 'undefined' && entry.value) {
    document.title = `${t(entry.value.title)} — ${t(globalSettings.brand.name)}`
  }
})
</script>

<template>
  <div class="v2-page">
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">
          {{
            kind === 'event'
              ? `${entry.startDate} · ${t(entry.organiser)}`
              : `${t(entry.category)} · ${entry.date}`
          }}
        </span>
        <h1>{{ t(entry.title) }}</h1>
        <p class="lead">{{ t(entry.summary) }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container reader-wrap">
        <img :src="entry.image" :alt="t(entry.title)" class="reader-img" />

        <div v-if="kind === 'event'" class="event-meta-box">
          <p><strong>{{ isKhmer ? 'កាលបរិច្ឆេទ៖' : 'Dates:' }}</strong> {{ entry.startDate }} → {{ entry.endDate }}</p>
          <p><strong>{{ isKhmer ? 'ទីតាំង៖' : 'Venue:' }}</strong> {{ t(entry.venue) }}</p>
          <p><strong>{{ isKhmer ? 'អ្នករៀបចំ៖' : 'Organiser:' }}</strong> {{ t(entry.organiser) }}</p>
          <RouterLink :to="lp(`/contact/${entry.enquiryType}`)" class="btn btn-burgundy">
            {{ isKhmer ? 'ចុះឈ្មោះ ឬសាកសួរព័ត៌មាន' : 'Register or Enquire' }} →
          </RouterLink>
        </div>

        <div v-else class="article-body">
          <p v-for="p in entry.body" :key="p.en">{{ t(p) }}</p>
          <div class="reader-actions">
            <a
              v-if="entry.relatedUnit === 'harmony-development'"
              href="https://www.kouprengpret.com/"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-burgundy"
            >
              {{ isKhmer ? 'ចូលមើល KouPrengPret.com' : 'Visit KouPrengPret.com' }} ↗
            </a>
            <RouterLink
              v-else-if="entry.relatedUnit"
              :to="lp(`/business-units/${entry.relatedUnit}`)"
              class="btn btn-burgundy"
            >
              {{ isKhmer ? 'មើលអង្គភាពពាក់ព័ន្ធ' : 'Explore Related Business Unit' }} →
            </RouterLink>
            <RouterLink :to="lp('/news-media')" class="btn btn-outline-burgundy">
              ← {{ isKhmer ? 'ត្រឡប់ទៅព័ត៌មានទាំងអស់' : 'Back to News & Media' }}
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.reader-wrap {
  max-width: 820px;
}

.reader-img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 16px;
  margin-bottom: 28px;
}

.event-meta-box {
  background: var(--card-surface);
  border: none;
  border-radius: 14px;
  padding: 26px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  box-shadow: 0 8px 22px rgba(72, 29, 41, 0.05);
}

.article-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
  font-size: 1rem;
  color: #3a3035;
}

.reader-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 12px;
}

@media (max-width: 600px) {
  .reader-img {
    border-radius: 12px;
    margin-bottom: 22px;
  }

  .event-meta-box {
    padding: 20px 18px;
  }

  .article-body {
    font-size: 0.95rem;
  }
}

@media (max-width: 480px) {
  .event-meta-box .btn,
  .reader-actions,
  .reader-actions .btn {
    width: 100%;
  }

  .reader-actions {
    flex-direction: column;
  }
}
</style>
