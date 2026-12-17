<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { divisions } from '@/data/divisionsData'
import { experiences, restaurants, venues } from '@/data/experiencesData'
import { newsItems, isEventExpired } from '@/data/newsAndImpactData'
import { useLanguage } from '@/composables/useLanguage'
import { trackEvent } from '@/utils/analytics'

const props = defineProps({
  open: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['close'])

const router = useRouter()
const { lang, t, localizedPath } = useLanguage()
const query = ref('')
const inputRef = ref(null)

const searchIndex = computed(() => {
  const entries = []

  divisions.forEach((d) => {
    entries.push({
      id: `div-${d.slug}`,
      type: { en: 'Division', km: 'ផ្នែកអាជីវកម្ម' },
      title: `${t(d.name)} — ${t(d.brandName)}`,
      desc: t(d.homepageSummary),
      path: `/divisions/${d.slug}`,
      keywords: `${d.name.en} ${d.name.km} ${d.brandName.en} ${d.brandName.km} ${d.homepageSummary.en}`,
    })
  })

  restaurants.forEach((r) => {
    entries.push({
      id: `rest-${r.slug}`,
      type: { en: 'Restaurant', km: 'ភោជនីយដ្ឋាន' },
      title: t(r.name),
      desc: t(r.shortFocus),
      path: `/restaurants/${r.slug}`,
      keywords: `${r.name.en} ${r.name.km} ${r.cuisine.en} ${r.shortFocus.en} dining restaurant food`,
    })
  })

  venues.forEach((v) => {
    entries.push({
      id: `venue-${v.id}`,
      type: { en: 'Venue', km: 'ទីតាំងកម្មវិធី' },
      title: t(v.name),
      desc: t(v.shortDescription),
      path: `/experiences/mice#${v.id}`,
      keywords: `${v.name.en} ${v.name.km} ${v.shortDescription.en} mice wedding venue hall`,
    })
  })

  experiences.forEach((e) => {
    entries.push({
      id: `exp-${e.slug}`,
      type: { en: 'Experience', km: 'បទពិសោធន៍' },
      title: t(e.title),
      desc: t(e.shortDesc),
      path: e.aliasPath || `/experiences/${e.slug}`,
      keywords: `${e.title.en} ${e.title.km} ${e.shortDesc.en} ${e.category.en}`,
    })
  })

  newsItems
    .filter((n) => !isEventExpired(n))
    .forEach((n) => {
      entries.push({
        id: `news-${n.slug}`,
        type: { en: 'News & Events', km: 'ព័ត៌មាន និងព្រឹត្តិការណ៍' },
        title: t(n.title),
        desc: t(n.excerpt),
        path: `/news/${n.slug}`,
        keywords: `${n.title.en} ${n.title.km} ${n.excerpt.en} ${n.category.en}`,
      })
    })

  return entries
})

const results = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return searchIndex.value.slice(0, 8)
  return searchIndex.value
    .filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q),
    )
    .slice(0, 12)
})

function goTo(item) {
  trackEvent('search_select', { query: query.value.trim(), target: item.path })
  emit('close')
  router.push(localizedPath(item.path))
}

function handleKeydown(e) {
  if (e.key === 'Escape' && props.open) {
    emit('close')
  }
}

watch(
  () => props.open,
  async (val) => {
    if (val) {
      query.value = ''
      await nextTick()
      inputRef.value?.focus()
    }
  },
)

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="search-backdrop"
      role="dialog"
      aria-modal="true"
      :aria-label="lang === 'km' ? 'ស្វែងរកក្នុងគេហទំព័រ' : 'Search Koh Slaket Group'"
      @click.self="$emit('close')"
    >
      <div class="search-modal">
        <div class="search-head">
          <input
            ref="inputRef"
            v-model="query"
            type="search"
            class="search-input"
            :placeholder="
              lang === 'km'
                ? 'ស្វែងរក ភោជនីយដ្ឋាន ទីតាំងប្រជុំ កម្មវិធី ឬព័ត៌មាន...'
                : 'Search restaurants, venues, programmes, divisions or news...'
            "
            :aria-label="lang === 'km' ? 'ស្វែងរក' : 'Search'"
          />
          <button
            type="button"
            class="search-close"
            :aria-label="lang === 'km' ? 'បិទ' : 'Close'"
            @click="$emit('close')"
          >
            ✕
          </button>
        </div>

        <div class="search-body">
          <p v-if="!results.length" class="search-empty">
            {{
              lang === 'km'
                ? 'មិនមានលទ្ធផលត្រូវគ្នាទេ។ សូមសាកល្បងពាក្យគន្លឹះផ្សេង ដូចជា Lotus Pond, Harmony Hall, Wedding ឬ Davitra។'
                : 'No matching results. Try searching for Lotus Pond, Harmony Hall, Wedding, Wellness or Davitra.'
            }}
          </p>

          <ul v-else class="search-list">
            <li v-for="item in results" :key="item.id">
              <button type="button" class="search-row" @click="goTo(item)">
                <span class="search-type">{{ t(item.type) }}</span>
                <strong class="search-title">{{ item.title }}</strong>
                <span class="search-desc">{{ item.desc }}</span>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.search-backdrop {
  position: fixed;
  inset: 0;
  z-index: 90;
  background-color: rgba(24, 10, 15, 0.72);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 84px 16px 24px;
}

.search-modal {
  width: 100%;
  max-width: 680px;
  background-color: #ffffff;
  border-radius: 16px;
  border: 1px solid var(--brand-border);
  box-shadow: 0 24px 60px rgba(24, 10, 15, 0.35);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  max-height: 78vh;
}

.search-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 18px;
  border-bottom: 1px solid var(--brand-border);
  background-color: var(--brand-ivory);
}

.search-input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 1rem;
  color: var(--brand-charcoal);
  padding: 8px 4px;
}

.search-input:focus {
  outline: none;
}

.search-close {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid var(--brand-border-strong);
  background: #ffffff;
  color: var(--brand-burgundy);
  font-size: 0.95rem;
  flex-shrink: 0;
}

.search-body {
  overflow-y: auto;
  padding: 12px;
}

.search-empty {
  padding: 24px 16px;
  color: var(--brand-charcoal-muted);
  text-align: center;
  font-size: 0.94rem;
}

.search-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.search-row {
  width: 100%;
  text-align: left;
  border: 1px solid transparent;
  background-color: #ffffff;
  padding: 12px 14px;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  gap: 3px;
  transition: background-color 0.16s ease, border-color 0.16s ease;
}

.search-row:hover {
  background-color: var(--brand-ivory);
  border-color: var(--brand-border);
}

.search-type {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--brand-gold);
}

.search-title {
  font-size: 0.96rem;
  color: var(--brand-burgundy);
}

.search-desc {
  font-size: 0.84rem;
  color: var(--brand-charcoal-muted);
}
</style>
