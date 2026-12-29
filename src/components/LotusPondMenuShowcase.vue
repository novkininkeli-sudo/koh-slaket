<script setup>
import { computed, ref } from 'vue'
import { useSiteLocale } from '@/composables/useSiteLocale'
import BaseVerticalImageViewer from '@/components/BaseVerticalImageViewer.vue'

const { isKhmer } = useSiteLocale()

const menuModules = import.meta.glob('../assets/images/LotusPond-Menu/*.webp', {
  eager: true,
  import: 'default',
})

const menuItems = Object.entries(menuModules)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([pathKey, src], idx) => ({
    id: `lotus-menu-${String(idx + 1).padStart(2, '0')}`,
    file: pathKey.split('/').pop(),
    src,
    alt: {
      en: 'Lotus Pond Wellness Restaurant — Official Menu',
      km: 'ភោជនីយដ្ឋានស្រះឈូក — ម៉ឺនុយផ្លូវការ',
    },
    badge: {
      en: 'Wellness Dining Menu',
      km: 'ម៉ឺនុយអាហារសុខុមាលភាព',
    },
  }))

const viewerOpen = ref(false)
const viewerIndex = ref(0)

const viewerItems = computed(() =>
  menuItems.map((item) => ({
    id: item.id,
    src: item.src,
    alt: isKhmer.value ? item.alt.km : item.alt.en,
    caption: isKhmer.value ? item.badge.km : item.badge.en,
    eyebrow: isKhmer.value
      ? 'ភោជនីយដ្ឋានស្រះឈូក — អាហារសុខុមាលភាព'
      : 'Lotus Pond Wellness Restaurant — Wellness Dining',
  })),
)

function openFullscreen(idx) {
  viewerIndex.value = idx
  viewerOpen.value = true
}
</script>

<template>
  <div class="lpm-wrap">
    <!-- HEADER -->
    <div class="lpm-head">
      <div class="lpm-head-copy">
        <span class="lpm-kicker">
          {{ isKhmer ? 'អាហារសុខុមាលភាព · ភោជនីយដ្ឋានស្រះឈូក' : 'Wellness Dining · Lotus Pond Wellness Restaurant' }}
        </span>
        <h2>
          {{
            isKhmer
              ? 'ម៉ឺនុយអាហារសុខុមាលភាព ភោជនីយដ្ឋានស្រះឈូក'
              : 'Lotus Pond Wellness Restaurant — Wellness Dining Menu'
          }}
        </h2>
      </div>

      <span class="lpm-count-pill">
        {{
          isKhmer
            ? `${menuItems.length} ម៉ឺនុយ`
            : `${menuItems.length} Menu Pages`
        }}
      </span>
    </div>

    <!-- 1 BIG FRAME PER 1 MENU (IDENTICAL TO THE SHORE CAFE, OPTIMIZED FOR MOBILE) -->
    <div class="lpm-single-column">
      <article
        v-for="(item, idx) in menuItems"
        :key="item.id"
        class="lpm-menu-frame"
      >
        <button
          type="button"
          class="lpm-frame-btn"
          :aria-label="isKhmer ? item.alt.km : item.alt.en"
          @click="openFullscreen(idx)"
        >
          <div class="lpm-poster-stage">
            <img
              :src="item.src"
              :alt="isKhmer ? item.alt.km : item.alt.en"
              :loading="idx < 2 ? 'eager' : 'lazy'"
              decoding="async"
            />
          </div>

          <div class="lpm-frame-footer">
            <span class="lpm-category-badge">
              {{ isKhmer ? item.badge.km : item.badge.en }}
            </span>
            <span class="lpm-zoom-hint">
              {{ isKhmer ? 'ចុចដើម្បីពង្រីក' : 'Tap to zoom' }}
            </span>
          </div>
        </button>
      </article>
    </div>

    <BaseVerticalImageViewer
      :open="viewerOpen"
      :items="viewerItems"
      :initial-index="viewerIndex"
      :title="isKhmer ? 'ភោជនីយដ្ឋានស្រះឈូក — ម៉ឺនុយអាហារសុខុមាលភាព' : 'Lotus Pond Wellness Restaurant — Wellness Dining'"
      @close="viewerOpen = false"
      @update:index="viewerIndex = $event"
    />
  </div>
</template>

<style scoped>
.lpm-wrap {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.lpm-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 14px;
  flex-wrap: wrap;
  padding-bottom: 16px;
  border-bottom: 1px solid #ece3d2;
}

.lpm-kicker {
  display: block;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #8c6623;
  margin-bottom: 5px;
}

html[lang='km'] .lpm-kicker {
  letter-spacing: 0.01em;
  text-transform: none;
  font-size: 0.88rem;
}

.lpm-head-copy h2 {
  font-size: clamp(1.34rem, 2.5vw, 1.96rem);
  color: #481d29;
  line-height: 1.3;
  margin: 0;
}

html[lang='km'] .lpm-head-copy h2 {
  line-height: 1.54;
}

.lpm-count-pill {
  padding: 6px 14px;
  border-radius: 999px;
  background-color: #faf6ee;
  border: 1px solid #e4d8c1;
  font-size: 0.82rem;
  font-weight: 700;
  color: #8c6623;
}

/* 1 BIG FRAME FOR 1 MENU — SINGLE-COLUMN MOBILE-FIRST VERTICAL STACK */
.lpm-single-column {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  width: 100%;
}

.lpm-menu-frame {
  width: 100%;
  max-width: 540px;
}

.lpm-frame-btn {
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 10px;
  border-radius: 22px;
  border: 1.5px solid #e5d8bf;
  background: linear-gradient(180deg, #ffffff 0%, #faf5eb 100%);
  box-shadow: 0 14px 36px rgba(72, 29, 41, 0.1);
  cursor: pointer;
  text-align: left;
  transition:
    transform 0.26s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.26s ease,
    border-color 0.26s ease;
}

.lpm-frame-btn:hover {
  transform: translateY(-3px);
  border-color: #c59b49;
  box-shadow: 0 22px 48px rgba(72, 29, 41, 0.15);
}

.lpm-poster-stage {
  width: 100%;
  border-radius: 14px;
  overflow: hidden;
  background-color: #fbf8f3;
  border: 1px solid rgba(166, 124, 53, 0.2);
}

.lpm-poster-stage img {
  width: 100%;
  height: auto;
  display: block;
}

.lpm-frame-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 6px 2px;
}

.lpm-category-badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: 999px;
  background-color: #f4ecdc;
  border: 1px solid #e5d7bb;
  color: #6f4e18;
  font-size: 0.74rem;
  font-weight: 700;
}

.lpm-zoom-hint {
  font-size: 0.76rem;
  font-weight: 700;
  color: #481d29;
  opacity: 0.76;
}

/* MOBILE PHONES: EDGE-TO-EDGE FULL BIG FRAME EXPERIENCE */
@media (max-width: 640px) {
  .lpm-wrap {
    gap: 16px;
  }

  .lpm-single-column {
    gap: 18px;
  }

  .lpm-menu-frame {
    max-width: 100%;
    width: calc(100% + 12px);
    margin-inline: -6px;
  }

  .lpm-frame-btn {
    padding: 6px;
    border-radius: 16px;
    box-shadow: 0 10px 26px rgba(72, 29, 41, 0.1);
  }

  .lpm-poster-stage {
    border-radius: 11px;
  }

  .lpm-frame-footer {
    padding: 8px 4px 2px;
  }
}
</style>
