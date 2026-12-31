<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { masterVenueDirectory, masterVenueZones } from '@/data/cms/diningAndVenues'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const { isKhmer, t, lp } = useSiteLocale()

const activeZone = ref('all')
const searchQuery = ref('')
const viewerOpen = ref(false)
const viewerIndex = ref(0)
const viewerTitle = ref('')
const viewerItems = ref([])

function photoSrc(photo) {
  if (!photo) return ''
  if (photo.srcByLang) {
    return (isKhmer.value ? photo.srcByLang.km : photo.srcByLang.en) || photo.src
  }
  return photo.src
}

function openVenueGallery(item, startIdx = 0) {
  if (!item.photos?.length) return
  viewerTitle.value = t(item.name)
  viewerItems.value = item.photos.map((photo, idx) => ({
    id: `${item.id}-photo-${idx}`,
    src: photoSrc(photo),
    alt: t(photo.caption) || t(item.name),
    caption: t(photo.caption),
    eyebrow: `${t(item.name)} · ${t(item.identity)}`,
  }))
  viewerIndex.value = startIdx
  viewerOpen.value = true
}

const filters = computed(() => [
  {
    key: 'all',
    label: isKhmer.value ? 'ទីតាំងទាំងអស់' : 'All Venues',
    count: masterVenueDirectory.length,
  },
  ...masterVenueZones.map((z) => ({
    key: z.key,
    label: t(z.label),
    count: masterVenueDirectory.filter((v) => v.zone === z.key).length,
  })),
])

const filteredVenues = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return masterVenueDirectory.filter((item) => {
    if (activeZone.value !== 'all' && item.zone !== activeZone.value) return false
    if (!q) return true
    const haystack = [
      item.name?.en,
      item.name?.km,
      item.subtitle?.en,
      item.subtitle?.km,
      item.identity?.en,
      item.identity?.km,
      item.note?.en,
      item.note?.km,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
    return haystack.includes(q)
  })
})

const groupedSections = computed(() => {
  const zonesToShow =
    activeZone.value === 'all'
      ? masterVenueZones
      : masterVenueZones.filter((z) => z.key === activeZone.value)

  return zonesToShow
    .map((zone) => ({
      ...zone,
      items: filteredVenues.value.filter((v) => v.zone === zone.key),
    }))
    .filter((section) => section.items.length > 0)
})

function clearFilters() {
  activeZone.value = 'all'
  searchQuery.value = ''
}
</script>

<template>
  <section
    class="mvd-wrap"
    :aria-label="isKhmer ? 'បញ្ជីទីតាំងទូទាំងកោះស្លាកែត' : 'Master Venue Directory — Koh Slaket'"
  >
    <header class="mvd-head">
      <div class="mvd-head-top">
        <div class="mvd-head-copy">
          <span class="mvd-eyebrow">
            {{
              isKhmer
                ? 'កោះស្លាកែត · អត្តសញ្ញាណទីតាំងទាំង ៧ តំបន់'
                : 'Koh Slaket · Seven Destination Zones'
            }}
          </span>
          <h2>
            {{ isKhmer ? 'បញ្ជីទីតាំង (Master Venue Directory)' : 'Master Venue Directory' }}
          </h2>
          <p>
            {{
              isKhmer
                ? 'ស្វែងយល់ពីឈ្មោះ និងអត្តសញ្ញាណពិសេសនៃទីតាំងទាំង ៣៩ នៅទូទាំងកោះស្លាកែត — រាប់ចាប់ពីភោជនីយដ្ឋាន សុខុមាលភាព បេតិកភណ្ឌ ទីសក្ការៈ ពិធីមង្គលការ MICE រហូតដល់ស្ទូឌីយោថតសំឡេង។'
                : 'Explore every dining pavilion, wellness sanctuary, Khmer bungalow, heritage landmark, wedding suite, event hall and studio across Koh Slaket — each with a clear, memorable identity.'
            }}
          </p>
        </div>

        <div class="mvd-search-wrap">
          <svg class="mvd-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" stroke-linecap="round" />
          </svg>
          <input
            v-model="searchQuery"
            type="search"
            class="mvd-search-input"
            :placeholder="
              isKhmer
                ? 'ស្វែងរកទីតាំងទាំង ៣៩...'
                : 'Search all 39 venues...'
            "
            :aria-label="isKhmer ? 'ស្វែងរកទីតាំង' : 'Search venues'"
          />
          <button
            v-if="searchQuery"
            type="button"
            class="mvd-search-clear"
            :aria-label="isKhmer ? 'សម្អាត' : 'Clear search'"
            @click="searchQuery = ''"
          >
            ✕
          </button>
        </div>
      </div>

      <div class="mvd-filters" role="tablist" :aria-label="isKhmer ? 'តំបន់ទីតាំង' : 'Venue zone filter'">
        <button
          v-for="f in filters"
          :key="f.key"
          type="button"
          role="tab"
          :aria-selected="activeZone === f.key"
          class="mvd-filter-pill"
          :class="{ 'is-active': activeZone === f.key }"
          @click="activeZone = f.key"
        >
          <span>{{ f.label }}</span>
          <span class="mvd-filter-count">{{ f.count }}</span>
        </button>
      </div>
    </header>

    <div v-if="groupedSections.length" class="mvd-zones">
      <div
        v-for="zone in groupedSections"
        :key="zone.key"
        class="mvd-zone-block"
      >
        <div class="mvd-zone-head">
          <div class="mvd-zone-title-row">
            <span class="mvd-zone-accent" aria-hidden="true" />
            <h3>{{ t(zone.label) }}</h3>
            <span class="mvd-zone-badge">
              {{ zone.items.length }} {{ isKhmer ? 'ទីតាំង' : zone.items.length === 1 ? 'Venue' : 'Venues' }}
            </span>
          </div>
          <p class="mvd-zone-desc">{{ t(zone.desc) }}</p>
        </div>

        <div class="mvd-grid">
          <template v-for="item in zone.items" :key="item.id">
            <article
              v-if="item.photos?.length"
              class="mvd-card mvd-card-featured-gallery"
            >
              <div class="mvd-card-top">
                <span class="mvd-identity-pill">{{ t(item.identity) }}</span>
                <span class="mvd-photo-count-pill">
                  {{
                    isKhmer
                      ? `${item.photos.length} រូបភាព`
                      : item.photos.length === 1
                        ? '1 Photo'
                        : `${item.photos.length} Photos`
                  }}
                </span>
              </div>
              <h4>{{ t(item.name) }}</h4>
              <span class="mvd-sub">{{ t(item.subtitle) }}</span>
              <p>{{ t(item.note) }}</p>

              <div
                class="mvd-photo-collage"
                :class="{
                  'is-one': item.photos.length === 1,
                  'is-two': item.photos.length === 2 && item.photoLayout !== 'posters-2',
                  'is-posters-two': item.photoLayout === 'posters-2',
                }"
              >
                <button
                  v-for="(photo, pIdx) in item.photos.slice(0, 3)"
                  :key="photo.src"
                  type="button"
                  class="mvd-collage-tile"
                  :class="{ 'is-hero': pIdx === 0 && item.photos.length >= 3 }"
                  :aria-label="t(photo.caption) || t(item.name)"
                  @click="openVenueGallery(item, pIdx)"
                >
                  <img
                    :src="photoSrc(photo)"
                    :alt="t(photo.caption) || t(item.name)"
                    :style="{ objectPosition: photo.pos || 'center center' }"
                    loading="lazy"
                    decoding="async"
                  />
                  <span v-if="pIdx === 0" class="mvd-collage-badge">
                    {{ isKhmer ? 'ចុចមើលរូបភាព ↗' : 'View Gallery ↗' }}
                  </span>
                </button>
              </div>

              <RouterLink
                v-if="item.to && !item.to.startsWith('#')"
                :to="lp(item.to)"
                class="mvd-gallery-more-link"
              >
                <span>{{ isKhmer ? 'ស្វែងយល់បន្ថែម' : 'Explore Experience' }}</span>
                <span aria-hidden="true">→</span>
              </RouterLink>
            </article>

            <a
              v-else-if="item.to && item.to.startsWith('#')"
              :href="item.to"
              class="mvd-card"
            >
              <span class="mvd-identity-pill">{{ t(item.identity) }}</span>
              <h4>{{ t(item.name) }}</h4>
              <span class="mvd-sub">{{ t(item.subtitle) }}</span>
              <p>{{ t(item.note) }}</p>
              <span class="mvd-arrow" aria-hidden="true">↓</span>
            </a>

            <RouterLink
              v-else-if="item.to"
              :to="lp(item.to)"
              class="mvd-card"
            >
              <span class="mvd-identity-pill">{{ t(item.identity) }}</span>
              <h4>{{ t(item.name) }}</h4>
              <span class="mvd-sub">{{ t(item.subtitle) }}</span>
              <p>{{ t(item.note) }}</p>
              <span class="mvd-arrow" aria-hidden="true">→</span>
            </RouterLink>

            <article v-else class="mvd-card">
              <span class="mvd-identity-pill">{{ t(item.identity) }}</span>
              <h4>{{ t(item.name) }}</h4>
              <span class="mvd-sub">{{ t(item.subtitle) }}</span>
              <p>{{ t(item.note) }}</p>
            </article>
          </template>
        </div>
      </div>
    </div>

    <div v-else class="mvd-empty">
      <p>
        {{
          isKhmer
            ? 'មិនមានទីតាំងដែលត្រូវនឹងពាក្យស្វែងរកនេះទេ។'
            : 'No venues match your current search.'
        }}
      </p>
      <button type="button" class="mvd-reset-btn" @click="clearFilters">
        {{ isKhmer ? 'បង្ហាញទីតាំងទាំង ៣៩ វិញ' : 'Show All 39 Venues' }}
      </button>
    </div>
    <BaseVerticalImageViewer
      :open="viewerOpen"
      :items="viewerItems"
      :initial-index="viewerIndex"
      :title="viewerTitle"
      @close="viewerOpen = false"
    />
  </section>
</template>

<style scoped>
.mvd-wrap {
  padding: clamp(24px, 3.6vw, 44px);
  border-radius: 22px;
  background: linear-gradient(180deg, #fbf7ef 0%, #f3e9d6 100%);
  border: 1.5px solid #e2d2b4;
  box-shadow: 0 14px 36px rgba(72, 29, 41, 0.05);
}

.mvd-head {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-bottom: 24px;
  margin-bottom: 30px;
  border-bottom: 1px solid #e0d0b0;
}

.mvd-head-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
  flex-wrap: wrap;
}

.mvd-head-copy {
  max-width: 700px;
}

.mvd-eyebrow {
  display: block;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #8a6424;
  margin-bottom: 6px;
}

html[lang='km'] .mvd-eyebrow {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.88rem;
}

.mvd-head-copy h2 {
  font-size: clamp(1.45rem, 2.7vw, 2.15rem);
  color: #481d29;
  line-height: 1.24;
  margin: 0 0 8px;
}

html[lang='km'] .mvd-head-copy h2 {
  line-height: 1.54;
}

.mvd-head-copy p {
  margin: 0;
  font-size: 0.92rem;
  color: #52464c;
  line-height: 1.76;
}

.mvd-search-wrap {
  position: relative;
  width: min(100%, 300px);
  flex-shrink: 0;
}

.mvd-search-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  width: 16px;
  height: 16px;
  color: #8a6424;
  pointer-events: none;
}

.mvd-search-input {
  width: 100%;
  min-height: 42px;
  padding: 9px 34px 9px 38px;
  border-radius: 999px;
  border: 1px solid #d9c7a4;
  background-color: #ffffff;
  color: #2c1e23;
  font-size: 0.86rem;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.mvd-search-input::placeholder {
  color: #8a7b80;
}

.mvd-search-input:focus {
  outline: none;
  border-color: #a67c35;
  box-shadow: 0 0 0 3px rgba(166, 124, 53, 0.16);
}

.mvd-search-clear {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: none;
  background-color: rgba(72, 29, 41, 0.08);
  color: #481d29;
  font-size: 0.72rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.mvd-filters {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.mvd-filter-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid #dfd0b3;
  background-color: #ffffff;
  color: #481d29;
  font-size: 0.81rem;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.18s ease;
}

.mvd-filter-pill:hover {
  border-color: #a67c35;
  transform: translateY(-1px);
}

.mvd-filter-pill.is-active {
  background-color: #481d29;
  border-color: #481d29;
  color: #f7f2e8;
  box-shadow: 0 6px 16px rgba(72, 29, 41, 0.18);
}

.mvd-filter-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 19px;
  padding: 0 6px;
  border-radius: 999px;
  background-color: rgba(72, 29, 41, 0.09);
  font-size: 0.71rem;
}

.mvd-filter-pill.is-active .mvd-filter-count {
  background-color: rgba(247, 242, 232, 0.2);
  color: #f3d28e;
}

/* ZONE GROUPS */
.mvd-zones {
  display: flex;
  flex-direction: column;
  gap: 36px;
}

.mvd-zone-block {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.mvd-zone-block + .mvd-zone-block {
  padding-top: 28px;
  border-top: 1px dashed rgba(166, 124, 53, 0.34);
}

.mvd-zone-head {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.mvd-zone-title-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.mvd-zone-accent {
  width: 22px;
  height: 2.5px;
  border-radius: 999px;
  background: linear-gradient(90deg, #a67c35 0%, #d4ae5e 100%);
  flex-shrink: 0;
}

.mvd-zone-title-row h3 {
  font-size: clamp(1.16rem, 2vw, 1.44rem);
  color: #481d29;
  margin: 0;
  line-height: 1.3;
}

html[lang='km'] .mvd-zone-title-row h3 {
  font-size: clamp(1.02rem, 1.8vw, 1.24rem);
  line-height: 1.56;
}

.mvd-zone-badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: 999px;
  background-color: rgba(72, 29, 41, 0.08);
  color: #481d29;
  font-size: 0.72rem;
  font-weight: 700;
}

.mvd-zone-desc {
  margin: 0;
  font-size: 0.87rem;
  color: #615358;
  line-height: 1.68;
}

/* 3-COLUMN CLEAN IDENTITY DIRECTORY GRID */
.mvd-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 15px;
}

.mvd-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 19px 19px 21px;
  border-radius: 16px;
  background: linear-gradient(180deg, #ffffff 0%, #fdfaf4 100%);
  border: 1px solid #e6dac3;
  box-shadow: 0 8px 22px rgba(72, 29, 41, 0.045);
  text-decoration: none;
  transition: transform 0.24s ease, border-color 0.24s ease, box-shadow 0.24s ease;
}

.mvd-card:hover {
  transform: translateY(-3px);
  border-color: #c59b49;
  box-shadow: 0 16px 34px rgba(72, 29, 41, 0.11);
}

.mvd-identity-pill {
  align-self: flex-start;
  display: inline-flex;
  padding: 4px 11px;
  border-radius: 999px;
  background-color: #f6eedc;
  border: 1px solid #e2cfa8;
  color: #7c581c;
  font-size: 0.73rem;
  font-weight: 700;
  margin-bottom: 11px;
  margin-right: 22px;
  line-height: 1.42;
}

.mvd-card h4 {
  font-family: var(--font-display-en);
  font-size: 1.07rem;
  font-weight: 700;
  color: #481d29;
  margin: 0 0 4px;
  line-height: 1.32;
}

html[lang='km'] .mvd-card h4 {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: 0.98rem;
  line-height: 1.62;
}

.mvd-sub {
  display: block;
  font-size: 0.8rem;
  font-weight: 600;
  color: #8a6424;
  margin-bottom: 8px;
  line-height: 1.5;
}

.mvd-card p {
  margin: 0;
  font-size: 0.855rem;
  color: #52464c;
  line-height: 1.68;
}

.mvd-arrow {
  position: absolute;
  top: 19px;
  right: 17px;
  font-size: 0.95rem;
  font-weight: 700;
  color: #a67c35;
  transition: transform 0.2s ease, color 0.2s ease;
}

.mvd-card:hover .mvd-arrow {
  color: #481d29;
  transform: translateX(3px);
}

/* FEATURED 3-PHOTO COLLAGE INSIDE DIRECTORY CARD (e.g., C&C Mart) */
.mvd-card-featured-gallery {
  border-color: #d6be8f;
  background: linear-gradient(180deg, #ffffff 0%, #faf3e4 100%);
  box-shadow: 0 12px 28px rgba(72, 29, 41, 0.08);
}

.mvd-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 11px;
}

.mvd-card-top .mvd-identity-pill {
  margin-bottom: 0;
  margin-right: 0;
}

.mvd-photo-count-pill {
  display: inline-flex;
  align-items: center;
  padding: 3px 9px;
  border-radius: 999px;
  background-color: #481d29;
  color: #f3d697;
  font-size: 0.7rem;
  font-weight: 700;
  white-space: nowrap;
}

.mvd-photo-collage {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 7px;
  margin-top: 14px;
}

.mvd-photo-collage.is-one {
  grid-template-columns: 1fr;
}

.mvd-photo-collage.is-one .mvd-collage-tile {
  aspect-ratio: 3 / 2;
}

.mvd-photo-collage.is-two {
  grid-template-columns: 1.25fr 1fr;
  align-items: stretch;
}

.mvd-photo-collage.is-two .mvd-collage-tile:first-child {
  aspect-ratio: 5 / 4;
}

.mvd-photo-collage.is-two .mvd-collage-tile:last-child {
  aspect-ratio: 1 / 1;
}

.mvd-photo-collage.is-posters-two {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.mvd-photo-collage.is-posters-two .mvd-collage-tile {
  aspect-ratio: 3 / 4;
}

.mvd-collage-tile {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: 1px solid rgba(166, 124, 53, 0.34);
  border-radius: 10px;
  overflow: hidden;
  background-color: #ede4d3;
  aspect-ratio: 4 / 3;
  cursor: pointer;
}

.mvd-collage-tile.is-hero {
  grid-column: 1 / -1;
  aspect-ratio: 16 / 10;
}

.mvd-collage-tile img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.mvd-collage-tile:hover img {
  transform: scale(1.05);
}

.mvd-collage-badge {
  position: absolute;
  right: 8px;
  bottom: 8px;
  padding: 4px 10px;
  border-radius: 999px;
  background-color: rgba(44, 15, 24, 0.82);
  border: 1px solid rgba(232, 202, 137, 0.6);
  color: #f7e2b0;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  pointer-events: none;
}

.mvd-gallery-more-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 12px;
  align-self: flex-start;
  font-size: 0.8rem;
  font-weight: 700;
  color: #7c5618;
  text-decoration: none;
  transition: color 0.2s ease, transform 0.2s ease;
}

.mvd-gallery-more-link:hover {
  color: #481d29;
  transform: translateX(2px);
}

.mvd-empty {
  text-align: center;
  padding: 36px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.mvd-empty p {
  margin: 0;
  color: #52464c;
  font-size: 0.94rem;
}

.mvd-reset-btn {
  padding: 9px 20px;
  border-radius: 999px;
  border: 1px solid #481d29;
  background-color: #481d29;
  color: #f7f2e8;
  font-size: 0.84rem;
  font-weight: 700;
  cursor: pointer;
}

@media (max-width: 1024px) {
  .mvd-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .mvd-wrap {
    padding: 20px 15px;
    border-radius: 18px;
  }

  .mvd-head {
    gap: 16px;
    padding-bottom: 18px;
    margin-bottom: 22px;
  }

  .mvd-search-wrap {
    width: 100%;
  }

  .mvd-filters {
    flex-wrap: nowrap;
    overflow-x: auto;
    width: 100%;
    padding-bottom: 4px;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }

  .mvd-filters::-webkit-scrollbar {
    display: none;
  }

  .mvd-zones {
    gap: 28px;
  }

  .mvd-zone-block + .mvd-zone-block {
    padding-top: 22px;
  }

  .mvd-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .mvd-card {
    padding: 16px 16px 18px;
  }
}
</style>
