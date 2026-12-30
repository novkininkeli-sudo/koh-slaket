<script setup>
import { computed, ref, watch, watchEffect } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { globalSettings } from '@/data/cms/globalSettings'
import { diningOutlets, getDiningOutletBySlug } from '@/data/cms/diningAndVenues'
import { useSiteLocale } from '@/composables/useSiteLocale'
import FoodBeverageShowcase from '@/components/FoodBeverageShowcase.vue'
import LotusPondMenuShowcase from '@/components/LotusPondMenuShowcase.vue'
import TheShoreCafeMenuShowcase from '@/components/TheShoreCafeMenuShowcase.vue'
import LertekMenuShowcase from '@/components/LertekMenuShowcase.vue'
import BokLeakMenuShowcase from '@/components/BokLeakMenuShowcase.vue'
import KampingPouyMenuShowcase from '@/components/KampingPouyMenuShowcase.vue'
import RestaurantAmbienceShowcase from '@/components/RestaurantAmbienceShowcase.vue'

const route = useRoute()
const { isKhmer, t, lp } = useSiteLocale()

const outlet = computed(() => getDiningOutletBySlug(route.params.slug) || diningOutlets[0])
const activeOutletTab = ref('menu')

const OUTLET_TAB_META = {
  'lotus-pond': {
    menu: { en: 'Food Menu (47)', km: 'ម៉ឺនុយមុខម្ហូប (៤៧)' },
    ambience: { en: 'Ambience (5)', km: 'បរិយាកាស (៥)' },
  },
  'the-shore-cafe': {
    menu: { en: 'Food & Drinks Menu (24)', km: 'ម៉ឺនុយម្ហូប និងភេសជ្ជៈ (២៤)' },
    ambience: { en: 'Ambience (9)', km: 'បរិយាកាស (៩)' },
  },
  lertek: {
    menu: { en: 'Food & Drinks Menu (40)', km: 'ម៉ឺនុយម្ហូប និងភេសជ្ជៈ (៤០)' },
    ambience: { en: 'Ambience (3)', km: 'បរិយាកាស (៣)' },
  },
  'bok-leak': {
    menu: { en: 'Food & Drinks Menu (18)', km: 'ម៉ឺនុយម្ហូប និងភេសជ្ជៈ (១៨)' },
    ambience: { en: 'Ambience (4)', km: 'បរិយាកាស (៤)' },
  },
  'kamping-pouy-ler': {
    menu: { en: 'Food Menu (42)', km: 'ម៉ឺនុយមុខម្ហូប (៤២)' },
    ambience: { en: 'Ambience (5)', km: 'បរិយាកាស (៥)' },
  },
  'kamping-pouy-krom': {
    menu: { en: 'Food Menu (42)', km: 'ម៉ឺនុយមុខម្ហូប (៤២)' },
    ambience: { en: 'Ambience (6)', km: 'បរិយាកាស (៦)' },
  },
}

const currentTabMeta = computed(
  () =>
    OUTLET_TAB_META[outlet.value?.slug] || {
      menu: { en: 'Menu', km: 'ម៉ឺនុយ' },
      ambience: { en: 'Ambience', km: 'បរិយាកាស' },
    },
)

watch(
  () => outlet.value?.slug,
  () => {
    activeOutletTab.value = 'menu'
  },
)

watchEffect(() => {
  if (typeof document !== 'undefined' && outlet.value) {
    document.title = `${t(outlet.value.name)} — ${t(globalSettings.brand.name)}`
  }
})
</script>

<template>
  <div class="v2-page outlet-page">
    <section class="page-hero outlet-hero-banner">
      <div class="outlet-hero-bg" aria-hidden="true">
        <img
          :src="outlet.image"
          :alt="t(outlet.name)"
          :style="{ objectPosition: outlet.imagePosition || 'center center' }"
        />
        <div class="outlet-hero-scrim"></div>
      </div>
      <div class="container outlet-hero-inner">
        <RouterLink :to="lp('/experiences/dining')" class="outlet-back-link">
          ← {{ isKhmer ? 'ត្រឡប់ទៅភោជនីយដ្ឋានទាំង ៦' : 'Back to All Dining Outlets' }}
        </RouterLink>
        <h1>{{ t(outlet.name) }}</h1>
        <p v-if="outlet.cuisine" class="outlet-hero-sub">{{ t(outlet.cuisine) }}</p>
      </div>
    </section>

    <section class="section outlet-gallery-section">
      <div class="container">
        <nav
          class="ks-editorial-tabs"
          :aria-label="`${t(outlet.name)} ${isKhmer ? 'ផ្នែក' : 'sections'}`"
        >
          <button
            type="button"
            class="ks-editorial-tab"
            :class="{ active: activeOutletTab === 'menu' }"
            @click="activeOutletTab = 'menu'"
          >
            {{ t(currentTabMeta.menu) }}
          </button>
          <button
            type="button"
            class="ks-editorial-tab"
            :class="{ active: activeOutletTab === 'space' }"
            @click="activeOutletTab = 'space'"
          >
            {{ t(currentTabMeta.ambience) }}
          </button>
        </nav>

        <template v-if="activeOutletTab === 'menu'">
          <LotusPondMenuShowcase v-if="outlet.slug === 'lotus-pond'" />
          <TheShoreCafeMenuShowcase v-else-if="outlet.slug === 'the-shore-cafe'" />
          <LertekMenuShowcase v-else-if="outlet.slug === 'lertek'" />
          <BokLeakMenuShowcase v-else-if="outlet.slug === 'bok-leak'" />
          <KampingPouyMenuShowcase
            v-else-if="outlet.slug === 'kamping-pouy-ler' || outlet.slug === 'kamping-pouy-krom'"
            :variant="outlet.slug === 'kamping-pouy-krom' ? 'krom' : 'ler'"
          />
          <FoodBeverageShowcase v-else :outlet-slug="outlet.slug" embedded show-all-by-default />
        </template>

        <RestaurantAmbienceShowcase
          v-else
          :outlet="outlet"
          @switch-menu="activeOutletTab = 'menu'"
        />
      </div>
    </section>
  </div>
</template>

<style scoped>
.outlet-page {
  position: relative;
}

.outlet-hero-banner {
  position: relative;
  z-index: 1;
  overflow: hidden;
  padding-top: calc(var(--header-offset, 94px) + 68px);
}

.outlet-gallery-section {
  position: relative;
  z-index: 1;
}

.outlet-hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.outlet-hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.outlet-hero-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(24, 9, 14, 0.28) 0%,
    rgba(24, 9, 14, 0.34) 44%,
    rgba(28, 10, 16, 0.78) 100%
  );
}

.outlet-hero-inner {
  position: relative;
  z-index: 2;
  text-shadow: 0 2px 16px rgba(0, 0, 0, 0.55);
}

.outlet-back-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 13px;
  border-radius: 999px;
  background-color: rgba(34, 12, 19, 0.56);
  backdrop-filter: blur(6px);
  border: 1px solid rgba(232, 202, 137, 0.35);
  font-size: 0.82rem;
  font-weight: 700;
  color: #f4d694;
  margin-bottom: 12px;
  text-shadow: none;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.outlet-back-link:hover {
  background-color: rgba(34, 12, 19, 0.78);
  transform: translateX(-2px);
}

.outlet-hero-sub {
  margin: 8px 0 0;
  font-size: clamp(0.95rem, 1.5vw, 1.12rem);
  font-weight: 600;
  color: #f3d697;
  letter-spacing: 0.02em;
}

@media (max-width: 768px) {
  .outlet-hero-banner {
    min-height: clamp(240px, 38svh, 320px);
    display: flex;
    align-items: flex-end;
    padding: 42px 0 30px;
  }

  .outlet-hero-scrim {
    background: linear-gradient(
      180deg,
      rgba(32, 12, 18, 0.38) 0%,
      rgba(30, 11, 17, 0.64) 44%,
      rgba(22, 8, 13, 0.9) 100%
    );
  }

  .outlet-hero-inner {
    text-shadow: 0 2px 16px rgba(12, 4, 8, 0.85), 0 1px 3px rgba(0, 0, 0, 0.72);
  }

  .outlet-back-link {
    font-size: 0.8rem;
    color: #f3d697;
  }
}
</style>
