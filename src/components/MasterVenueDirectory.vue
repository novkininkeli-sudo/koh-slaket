<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { lifestyleResortVenueDirectory } from '@/data/cms/diningAndVenues'
import { useSiteLocale } from '@/composables/useSiteLocale'

const { isKhmer, t, lp } = useSiteLocale()

const activeFilter = ref('all')

const filters = computed(() => [
  {
    key: 'all',
    label: isKhmer.value ? 'ទីតាំងទាំងអស់' : 'All Venues',
    count: lifestyleResortVenueDirectory.length,
  },
  {
    key: 'dining',
    label: isKhmer.value ? 'ភោជនីយដ្ឋាន និងម្ហូបអាហារ' : 'Dining & Culinary',
    count: lifestyleResortVenueDirectory.filter((v) => v.group === 'dining').length,
  },
  {
    key: 'leisure',
    label: isKhmer.value ? 'កម្សាន្ត និងហាងលក់ទំនិញ' : 'Recreation & Retail',
    count: lifestyleResortVenueDirectory.filter((v) => v.group === 'leisure').length,
  },
])

const visibleVenues = computed(() => {
  if (activeFilter.value === 'all') return lifestyleResortVenueDirectory
  return lifestyleResortVenueDirectory.filter((v) => v.group === activeFilter.value)
})
</script>

<template>
  <section class="mvd-wrap" :aria-label="isKhmer ? 'បញ្ជីទីតាំង រមណីយដ្ឋាន កោះស្លាកែត' : 'Master Venue Directory — Lifestyle Resort'">
    <header class="mvd-head">
      <div class="mvd-head-copy">
        <span class="mvd-eyebrow">
          {{ isKhmer ? 'រមណីយដ្ឋាន កោះស្លាកែត · អត្តសញ្ញាណទីតាំងនីមួយៗ' : 'Lifestyle Resort · Venue Identities' }}
        </span>
        <h2>
          {{ isKhmer ? 'បញ្ជីទីតាំង (Master Venue Directory)' : 'Master Venue Directory' }}
        </h2>
        <p>
          {{
            isKhmer
              ? 'ស្វែងយល់ពីឈ្មោះ និងអត្តសញ្ញាណពិសេសនៃភោជនីយដ្ឋាន កន្លែងកម្សាន្ត និងហាងទំនិញនីមួយៗ ដើម្បីងាយចងចាំ និងជ្រើសរើសបទពិសោធន៍ដែលអ្នកពេញចិត្ត។'
              : 'Every dining pavilion, culinary space, recreation hub and boutique across Koh Slaket Lifestyle Resort — each with a clear, memorable identity.'
          }}
        </p>
      </div>

      <div class="mvd-filters" role="tablist" :aria-label="isKhmer ? 'ប្រភេទទីតាំង' : 'Venue filter'">
        <button
          v-for="f in filters"
          :key="f.key"
          type="button"
          role="tab"
          :aria-selected="activeFilter === f.key"
          class="mvd-filter-pill"
          :class="{ 'is-active': activeFilter === f.key }"
          @click="activeFilter = f.key"
        >
          <span>{{ f.label }}</span>
          <span class="mvd-filter-count">{{ f.count }}</span>
        </button>
      </div>
    </header>

    <div class="mvd-grid">
      <template v-for="item in visibleVenues" :key="item.id">
        <a
          v-if="item.to && item.to.startsWith('#')"
          :href="item.to"
          class="mvd-card"
        >
          <span class="mvd-identity-pill">{{ t(item.identity) }}</span>
          <h3>{{ t(item.name) }}</h3>
          <span class="mvd-sub">{{ t(item.subtitle) }}</span>
          <p>{{ t(item.note) }}</p>
        </a>

        <RouterLink
          v-else-if="item.to"
          :to="lp(item.to)"
          class="mvd-card"
        >
          <span class="mvd-identity-pill">{{ t(item.identity) }}</span>
          <h3>{{ t(item.name) }}</h3>
          <span class="mvd-sub">{{ t(item.subtitle) }}</span>
          <p>{{ t(item.note) }}</p>
          <span class="mvd-arrow" aria-hidden="true">→</span>
        </RouterLink>

        <article v-else class="mvd-card">
          <span class="mvd-identity-pill">{{ t(item.identity) }}</span>
          <h3>{{ t(item.name) }}</h3>
          <span class="mvd-sub">{{ t(item.subtitle) }}</span>
          <p>{{ t(item.note) }}</p>
        </article>
      </template>
    </div>
  </section>
</template>

<style scoped>
.mvd-wrap {
  padding: clamp(26px, 3.6vw, 42px);
  border-radius: 22px;
  background: linear-gradient(180deg, #faf6ee 0%, #f4ebd9 100%);
  border: 1.5px solid #e4d6bb;
}

.mvd-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
  flex-wrap: wrap;
  padding-bottom: 24px;
  margin-bottom: 26px;
  border-bottom: 1px solid #e2d4b8;
}

.mvd-head-copy {
  max-width: 680px;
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
  font-size: clamp(1.42rem, 2.6vw, 2.05rem);
  color: #481d29;
  line-height: 1.25;
  margin: 0 0 8px;
}

html[lang='km'] .mvd-head-copy h2 {
  line-height: 1.52;
}

.mvd-head-copy p {
  margin: 0;
  font-size: 0.92rem;
  color: #52464c;
  line-height: 1.72;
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
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.mvd-filter-pill:hover {
  border-color: #a67c35;
}

.mvd-filter-pill.is-active {
  background-color: #481d29;
  border-color: #481d29;
  color: #f7f2e8;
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
  font-size: 0.72rem;
}

.mvd-filter-pill.is-active .mvd-filter-count {
  background-color: rgba(247, 242, 232, 0.2);
  color: #f3d28e;
}

/* 3-COLUMN CLEAN IDENTITY DIRECTORY GRID */
.mvd-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.mvd-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 20px 20px 22px;
  border-radius: 16px;
  background-color: #ffffff;
  border: 1px solid #e6dac3;
  box-shadow: 0 8px 22px rgba(72, 29, 41, 0.05);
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
  line-height: 1.4;
}

.mvd-card h3 {
  font-size: 1.08rem;
  color: #481d29;
  margin: 0 0 4px;
  line-height: 1.32;
  padding-right: 22px;
}

html[lang='km'] .mvd-card h3 {
  line-height: 1.54;
}

.mvd-sub {
  display: block;
  font-size: 0.8rem;
  font-weight: 600;
  color: #8a6424;
  margin-bottom: 8px;
}

.mvd-card p {
  margin: 0;
  font-size: 0.86rem;
  color: #52464c;
  line-height: 1.66;
}

.mvd-arrow {
  position: absolute;
  top: 20px;
  right: 18px;
  font-size: 0.95rem;
  font-weight: 700;
  color: #a67c35;
  transition: transform 0.2s ease, color 0.2s ease;
}

.mvd-card:hover .mvd-arrow {
  color: #481d29;
  transform: translateX(3px);
}

@media (max-width: 1024px) {
  .mvd-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .mvd-wrap {
    padding: 20px 16px;
    border-radius: 18px;
  }

  .mvd-filters {
    flex-wrap: nowrap;
    overflow-x: auto;
    width: 100%;
    padding-bottom: 4px;
    scrollbar-width: none;
  }

  .mvd-filters::-webkit-scrollbar {
    display: none;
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
