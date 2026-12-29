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

const route = useRoute()
const { isKhmer, t, lp } = useSiteLocale()

const outlet = computed(() => getDiningOutletBySlug(route.params.slug) || diningOutlets[0])
const activeOutletTab = ref('menu')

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
        <template v-if="outlet.slug === 'lotus-pond'">
          <nav class="ks-editorial-tabs" :aria-label="isKhmer ? 'ផ្នែករបស់ Lotus Pond' : 'Lotus Pond sections'">
            <button
              type="button"
              class="ks-editorial-tab"
              :class="{ active: activeOutletTab === 'menu' }"
              @click="activeOutletTab = 'menu'"
            >
              {{ isKhmer ? 'ម៉ឺនុយមុខម្ហូប (៤៧)' : 'Food Menu (47)' }}
            </button>
            <button
              type="button"
              class="ks-editorial-tab"
              :class="{ active: activeOutletTab === 'space' }"
              @click="activeOutletTab = 'space'"
            >
              {{ isKhmer ? 'បរិយាកាសភោជនីយដ្ឋាន' : 'Restaurant Ambience' }}
            </button>
          </nav>

          <LotusPondMenuShowcase v-if="activeOutletTab === 'menu'" />
          <FoodBeverageShowcase v-else :outlet-slug="outlet.slug" embedded show-all-by-default />
        </template>

        <template v-else-if="outlet.slug === 'the-shore-cafe'">
          <nav class="ks-editorial-tabs" :aria-label="isKhmer ? 'ផ្នែករបស់ The Shore Café' : 'The Shore Café sections'">
            <button
              type="button"
              class="ks-editorial-tab"
              :class="{ active: activeOutletTab === 'menu' }"
              @click="activeOutletTab = 'menu'"
            >
              {{ isKhmer ? 'ម៉ឺនុយម្ហូប និងភេសជ្ជៈ (២៤)' : 'Food & Drinks Menu (24)' }}
            </button>
            <button
              type="button"
              class="ks-editorial-tab"
              :class="{ active: activeOutletTab === 'space' }"
              @click="activeOutletTab = 'space'"
            >
              {{ isKhmer ? 'បរិយាកាសហាងកាហ្វេ' : 'Café Ambience' }}
            </button>
          </nav>

          <TheShoreCafeMenuShowcase v-if="activeOutletTab === 'menu'" />
          <FoodBeverageShowcase v-else :outlet-slug="outlet.slug" embedded show-all-by-default />
        </template>

        <LertekMenuShowcase v-else-if="outlet.slug === 'lertek'" />

        <BokLeakMenuShowcase v-else-if="outlet.slug === 'bok-leak'" />

        <template v-else-if="outlet.slug === 'kamping-pouy-ler' || outlet.slug === 'kamping-pouy-krom'">
          <nav
            class="ks-editorial-tabs"
            :aria-label="
              outlet.slug === 'kamping-pouy-krom'
                ? isKhmer
                  ? 'ផ្នែករបស់ កំពីងពួយក្រោម'
                  : 'Kamping Pouy Krom sections'
                : isKhmer
                  ? 'ផ្នែករបស់ កំពីងពួយលើ'
                  : 'Kamping Pouy Ler sections'
            "
          >
            <button
              type="button"
              class="ks-editorial-tab"
              :class="{ active: activeOutletTab === 'menu' }"
              @click="activeOutletTab = 'menu'"
            >
              {{ isKhmer ? 'ម៉ឺនុយមុខម្ហូប (៤២)' : 'Food Menu (42)' }}
            </button>
            <button
              type="button"
              class="ks-editorial-tab"
              :class="{ active: activeOutletTab === 'space' }"
              @click="activeOutletTab = 'space'"
            >
              {{
                outlet.slug === 'kamping-pouy-krom'
                  ? isKhmer
                    ? 'បរិយាកាសមាត់ទឹក'
                    : 'Water-Edge Ambience'
                  : isKhmer
                    ? 'បរិយាកាសភោជនីយដ្ឋាន'
                    : 'Lakeside Ambience'
              }}
            </button>
          </nav>

          <KampingPouyMenuShowcase
            v-if="activeOutletTab === 'menu'"
            :variant="outlet.slug === 'kamping-pouy-krom' ? 'krom' : 'ler'"
          />
          <FoodBeverageShowcase v-else :outlet-slug="outlet.slug" embedded show-all-by-default />
        </template>

        <FoodBeverageShowcase v-else :outlet-slug="outlet.slug" embedded show-all-by-default />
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
    rgba(18, 10, 14, 0.14) 0%,
    rgba(18, 10, 14, 0.08) 44%,
    rgba(28, 12, 18, 0.6) 100%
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
  font-size: 0.84rem;
  font-weight: 700;
  color: #e2be76;
  margin-bottom: 6px;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.outlet-back-link:hover {
  opacity: 0.9;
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
