<script setup>
import { ref, computed, watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import { BaseSectionHeader } from '@/components/base'
import { newsItems, isEventExpired } from '@/data/newsAndImpactData'
import { groupBrand, foundersData, contactInfo } from '@/data/groupConfig'
import { useLanguage } from '@/composables/useLanguage'
import { applyPageSeo } from '@/utils/seo'
import { trackEvent } from '@/utils/analytics'

const { lang, t, localizedPath } = useLanguage()
const activeTab = ref('current')

const tabs = [
  { id: 'current', label: { en: 'Current News & Upcoming Events', km: 'ព័ត៌មានថ្មីៗ និងព្រឹត្តិការណ៍ខាងមុខ' } },
  { id: 'upcoming', label: { en: 'Upcoming Events', km: 'ព្រឹត្តិការណ៍ខាងមុខ' } },
  { id: 'press', label: { en: 'Press Releases', km: 'សេចក្តីប្រកាសព័ត៌មាន' } },
  { id: 'archive', label: { en: 'Archived Past Events', km: 'បណ្ណសារព្រឹត្តិការណ៍កន្លងមក' } },
]

const filteredItems = computed(() => {
  const sorted = [...newsItems].sort(
    (a, b) => new Date(b.publishedDate) - new Date(a.publishedDate),
  )
  if (activeTab.value === 'upcoming') {
    return sorted.filter((i) => i.type === 'event' && !isEventExpired(i))
  }
  if (activeTab.value === 'press') {
    return sorted.filter((i) => i.type === 'press')
  }
  if (activeTab.value === 'archive') {
    return sorted.filter((i) => isEventExpired(i))
  }
  /* Current tab automatically excludes expired events per Section 2, 5 & 13 */
  return sorted.filter((i) => !isEventExpired(i))
})

function downloadMediaKit() {
  const content = [
    'KOH SLAKET GROUP — OFFICIAL MEDIA KIT & BOILERPLATE',
    '====================================================',
    `Official Descriptor: ${groupBrand.officialDescriptor.en}`,
    `Brand Promise: ${groupBrand.brandPromise.en}`,
    `Flagship Destination: Koh Slaket Lifestyle Resort — ${groupBrand.destinationStatement.en}`,
    `Founders: ${foundersData.names.en}`,
    `Five Divisions: Hospitality & Tourism Innovation | Education (Davitra Institute) | Wellness | Media & Entertainment (Koh Slaket Studios & Davitra Media) | Harmony Development (KouPrenGPret HDC)`,
    `Location: ${contactInfo.address.en}`,
    `Media Contact: ${contactInfo.email} | ${contactInfo.phones[0].display}`,
    `Copyright Notice: ${groupBrand.copyright.en}`,
  ].join('\n\n')

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'Koh-Slaket-Group-Media-Kit-2026.txt'
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
  trackEvent('mediakit_download', { location: 'news_page' })
}

watchEffect(() => {
  applyPageSeo({
    title: lang.value === 'km' ? 'ព័ត៌មាន ព្រឹត្តិការណ៍ និងប្រព័ន្ធផ្សព្វផ្សាយ' : 'News, Events and Media',
    description:
      lang.value === 'km'
        ? 'ព័ត៌មានថ្មីៗ ព្រឹត្តិការណ៍វប្បធម៌ សេចក្តីប្រកាសព័ត៌មាន ឯកសារសារព័ត៌មាន និងបណ្ណសារព្រឹត្តិការណ៍របស់ កោះស្លាកែត គ្រុប។'
        : 'Latest Group news, upcoming cultural events, press releases, media kit and automatically archived past events from Koh Slaket Group.',
    path: localizedPath('/news'),
    lang: lang.value,
  })
})
</script>

<template>
  <div>
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">{{ lang === 'km' ? 'ព័ត៌មាន និងប្រព័ន្ធផ្សព្វផ្សាយ' : 'News & Media' }}</span>
        <h1>{{ lang === 'km' ? 'ព័ត៌មាន ព្រឹត្តិការណ៍ និងសារព័ត៌មាន' : 'Latest News, Events and Media Kit' }}</h1>
        <p class="lead">
          {{
            lang === 'km'
              ? 'តាមដានបច្ចុប្បន្នភាពក្រុមហ៊ុន ព្រឹត្តិការណ៍វប្បធម៌ និងសកម្មភាពសហគមន៍។ ព្រឹត្តិការណ៍ដែលហួសកាលបរិច្ឆេទត្រូវបានផ្លាស់ទីទៅបណ្ណសារដោយស្វ័យប្រវត្តិ។'
              : 'Follow Group announcements, cultural events and community stories. Expired events automatically move out of Upcoming into the Past Events Archive.'
          }}
        </p>
      </div>
    </section>

    <section class="section surface-white">
      <div class="container">
        <div class="tab-bar" role="tablist">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            type="button"
            role="tab"
            class="tab-btn"
            :class="{ active: activeTab === tab.id }"
            :aria-selected="activeTab === tab.id"
            @click="activeTab = tab.id"
          >
            {{ t(tab.label) }}
          </button>
        </div>

        <p v-if="!filteredItems.length" class="empty-msg">
          {{ lang === 'km' ? 'មិនមានព័ត៌មានក្នុងប្រភេទនេះទេ។' : 'No items currently in this category.' }}
        </p>

        <div v-else class="news-grid">
          <RouterLink
            v-for="item in filteredItems"
            :key="item.slug"
            :to="localizedPath(`/news/${item.slug}`)"
            class="news-card"
          >
            <div class="news-media">
              <img :src="item.image" :alt="t(item.title)" loading="lazy" />
              <span class="news-badge" :class="{ archived: isEventExpired(item) }">
                {{
                  isEventExpired(item)
                    ? lang === 'km' ? 'ព្រឹត្តិការណ៍កន្លងមក' : 'Archived Event'
                    : t(item.category)
                }}
              </span>
            </div>
            <div class="news-body">
              <span class="news-date">{{ t(item.displayDate) }}</span>
              <h2>{{ t(item.title) }}</h2>
              <p>{{ t(item.excerpt) }}</p>
              <span class="read-more">{{ lang === 'km' ? 'អានបន្ថែម' : 'Read Story' }} →</span>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- MEDIA KIT & PRESS CONTACTS -->
    <section class="section surface-ivory">
      <div class="container mediakit-box">
        <div>
          <span class="eyebrow">{{ lang === 'km' ? 'ឯកសារសម្រាប់អ្នកសារព័ត៌មាន' : 'Media Kit & Press Enquiries' }}</span>
          <h2>{{ lang === 'km' ? 'ទាញយកព័ត៌មានផ្លូវការ កោះស្លាកែត គ្រុប' : 'Official Boilerplate, Brand Facts & Press Contact' }}</h2>
          <p>
            {{
              lang === 'km'
                ? 'ទាញយកសេចក្តីសង្ខេបផ្លូវការរបស់ក្រុមហ៊ុន ឈ្មោះផ្នែកអាជីវកម្មទាំង ៥ និងព័ត៌មានទំនាក់ទំនងសម្រាប់សារព័ត៌មាន ឬស្នើសុំរូបភាពគុណភាពខ្ពស់។'
                : 'Download our official Group profile, five-division summary and press contacts, or submit a media production enquiry for high-resolution photography and filming access.'
            }}
          </p>
        </div>
        <div class="mk-actions">
          <button type="button" class="btn btn-burgundy" @click="downloadMediaKit">
            {{ lang === 'km' ? 'ទាញយក Media Kit ↓' : 'Download Media Kit ↓' }}
          </button>
          <RouterLink :to="localizedPath('/contact/media')" class="btn btn-outline-burgundy">
            {{ lang === 'km' ? 'ទំនាក់ទំនងផ្នែកសារព័ត៌មាន' : 'Media & Production Enquiry' }}
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.surface-white { background-color: #ffffff; }
.surface-ivory { background-color: var(--brand-ivory); }

.tab-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 32px;
}

.tab-btn {
  min-height: 44px;
  padding: 9px 18px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--brand-border-strong);
  background-color: var(--brand-ivory);
  color: var(--brand-charcoal);
  font-size: 0.86rem;
  font-weight: 700;
}

.tab-btn.active,
.tab-btn:hover {
  background-color: var(--brand-burgundy-deep);
  border-color: var(--brand-burgundy-deep);
  color: #ffffff;
}

.empty-msg {
  padding: 36px;
  text-align: center;
  color: var(--brand-charcoal-muted);
}

.news-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.news-card {
  background-color: var(--brand-ivory);
  border: 1px solid var(--brand-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-soft);
  transition: transform 0.2s ease;
}

.news-card:hover { transform: translateY(-4px); }

.news-media { position: relative; aspect-ratio: 16 / 10; overflow: hidden; }
.news-media img { width: 100%; height: 100%; object-fit: cover; }

.news-badge {
  position: absolute;
  left: 12px;
  top: 12px;
  padding: 4px 10px;
  border-radius: var(--radius-pill);
  background-color: rgba(38, 11, 20, 0.88);
  color: var(--brand-gold-light);
  font-size: 0.74rem;
  font-weight: 700;
}

.news-badge.archived {
  background-color: #4f4b4d;
  color: #ffffff;
}

.news-body { padding: 20px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
.news-date { font-size: 0.78rem; font-weight: 700; color: var(--brand-gold); }
.news-body h2 { font-size: 1.16rem; color: var(--brand-burgundy-deep); line-height: 1.38; }
.news-body p { font-size: 0.88rem; color: var(--brand-charcoal-muted); flex: 1; }
.read-more { font-size: 0.84rem; font-weight: 700; color: var(--brand-burgundy-deep); }

.mediakit-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  flex-wrap: wrap;
  background-color: #ffffff;
  border: 1px solid var(--brand-border);
  border-top: 3px solid var(--brand-gold-btn);
  border-radius: var(--radius-md);
  padding: 32px;
}

.mediakit-box h2 { font-size: 1.6rem; color: var(--brand-burgundy-deep); margin: 8px 0; }
.mediakit-box p { max-width: 640px; color: var(--brand-charcoal-muted); font-size: 0.94rem; }
.mk-actions { display: flex; gap: 12px; flex-wrap: wrap; }

@media (max-width: 960px) {
  .news-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 600px) {
  .news-grid { grid-template-columns: 1fr; }
}
</style>
