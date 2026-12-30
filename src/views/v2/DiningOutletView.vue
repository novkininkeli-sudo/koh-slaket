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
    menu: { en: 'Food Menu (9)', km: 'ម៉ឺនុយមុខម្ហូប (៩)' },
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
      <div class="container outlet-hero-inner" :class="{ 'has-outlet-logo': Boolean(outlet.logo) }">
        <RouterLink :to="lp('/experiences/dining')" class="outlet-back-link">
          ← {{ isKhmer ? 'ត្រឡប់ទៅភោជនីយដ្ឋានទាំង ៦' : 'Back to All Dining Outlets' }}
        </RouterLink>

        <div
          v-if="outlet.logo"
          class="outlet-hero-logo-plaque"
          :class="[`is-${outlet.logoTone || 'ivory'}`, `is-${outlet.logoShape || 'wide'}`]"
        >
          <img :src="outlet.logo" :alt="t(outlet.name)" class="outlet-hero-logo-img" />
        </div>

        <h1 class="outlet-hero-title">{{ t(outlet.name) }}</h1>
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

.outlet-hero-inner.has-outlet-logo {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-areas:
    'back logo'
    'title logo'
    'sub logo';
  column-gap: clamp(20px, 3.2vw, 44px);
  align-items: start;
}

.outlet-hero-inner.has-outlet-logo .outlet-back-link {
  grid-area: back;
  justify-self: start;
}

.outlet-hero-inner.has-outlet-logo .outlet-hero-title {
  grid-area: title;
}

.outlet-hero-inner.has-outlet-logo .outlet-hero-sub {
  grid-area: sub;
}

.outlet-hero-logo-plaque {
  grid-area: logo;
  justify-self: end;
  align-self: start;
  margin-top: -14px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  text-shadow: none;
}

.outlet-hero-logo-plaque.is-ivory {
  background: linear-gradient(
    155deg,
    rgba(255, 252, 245, 0.96) 0%,
    rgba(246, 237, 220, 0.93) 100%
  );
  border: 1.5px solid rgba(232, 202, 137, 0.9);
  box-shadow:
    0 16px 36px rgba(12, 4, 8, 0.48),
    0 0 0 4px rgba(232, 202, 137, 0.16),
    inset 0 1px 0 rgba(255, 255, 255, 0.92);
}

.outlet-hero-logo-plaque.is-burgundy {
  background: linear-gradient(
    155deg,
    rgba(62, 22, 34, 0.92) 0%,
    rgba(36, 12, 20, 0.95) 100%
  );
  border: 1.5px solid rgba(232, 202, 137, 0.84);
  box-shadow:
    0 16px 36px rgba(10, 3, 6, 0.58),
    0 0 0 4px rgba(232, 202, 137, 0.16),
    inset 0 1px 0 rgba(255, 235, 190, 0.18);
}

.outlet-hero-logo-plaque.is-square {
  width: clamp(128px, 14vw, 174px);
  padding: 12px 15px;
}

.outlet-hero-logo-plaque.is-wide {
  width: clamp(188px, 22vw, 272px);
  padding: 13px 20px;
}

.outlet-hero-logo-plaque.is-circle {
  width: clamp(134px, 15vw, 184px);
  height: clamp(134px, 15vw, 184px);
  padding: 0;
  border-radius: 50%;
  background: transparent;
  border: none;
  box-shadow:
    0 16px 38px rgba(10, 3, 6, 0.56),
    0 0 0 5px rgba(232, 202, 137, 0.2),
    0 0 26px rgba(226, 190, 118, 0.26);
}

.outlet-hero-logo-plaque.is-circle .outlet-hero-logo-img {
  width: 100%;
  height: 100%;
  max-height: none;
  border-radius: 50%;
  object-fit: cover;
}

.outlet-hero-logo-img {
  width: 100%;
  height: auto;
  max-height: 142px;
  object-fit: contain;
  display: block;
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

  .outlet-hero-logo-plaque {
    margin-top: -8px;
    border-radius: 13px;
  }

  .outlet-hero-logo-plaque.is-square {
    width: clamp(96px, 16vw, 126px);
    padding: 9px 11px;
  }

  .outlet-hero-logo-plaque.is-wide {
    width: clamp(142px, 26vw, 188px);
    padding: 10px 14px;
  }

  .outlet-hero-logo-plaque.is-circle {
    width: clamp(102px, 17vw, 134px);
    height: clamp(102px, 17vw, 134px);
    border-radius: 50%;
  }
}

@media (max-width: 640px) {
  .outlet-hero-banner {
    min-height: clamp(240px, 38svh, 320px);
    padding: 34px 0 28px;
  }

  .outlet-hero-inner.has-outlet-logo {
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas:
      'back logo'
      'title title'
      'sub sub';
    column-gap: 12px;
    row-gap: 6px;
  }

  .outlet-hero-inner.has-outlet-logo .outlet-back-link {
    align-self: start;
    margin-top: 2px;
    margin-bottom: 0;
    padding: 5px 10px;
    font-size: 0.72rem;
    line-height: 1.35;
  }

  .outlet-hero-logo-plaque {
    margin-top: -6px;
    border-radius: 12px;
    box-shadow:
      0 10px 24px rgba(10, 3, 6, 0.5),
      0 0 0 3px rgba(232, 202, 137, 0.16);
  }

  .outlet-hero-logo-plaque.is-square {
    width: clamp(82px, 23vw, 102px);
    padding: 7px 9px;
  }

  .outlet-hero-logo-plaque.is-wide {
    width: clamp(122px, 35vw, 152px);
    padding: 8px 11px;
  }

  .outlet-hero-logo-plaque.is-circle {
    width: clamp(86px, 24vw, 108px);
    height: clamp(86px, 24vw, 108px);
    border-radius: 50%;
    box-shadow:
      0 10px 24px rgba(10, 3, 6, 0.52),
      0 0 0 3px rgba(232, 202, 137, 0.2);
  }

  .outlet-hero-inner.has-outlet-logo .outlet-hero-title {
    margin-top: 8px;
    margin-bottom: 2px;
  }
}
</style>
