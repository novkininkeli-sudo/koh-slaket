<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useLanguage } from '@/composables/useLanguage'

const props = defineProps({
  gallery: {
    type: Array,
    default: () => [],
  },
  galleryTitle: {
    type: [String, Object],
    default: null,
  },
  menus: {
    type: Array,
    default: () => [],
  },
  autoExpandMenu: {
    type: Boolean,
    default: false,
  },
  compactTop: {
    type: Boolean,
    default: false,
  },
})

const { lang, t } = useLanguage()

const activeMenuIdx = ref(0)
const showAllMenuPages = ref(props.autoExpandMenu)
const showAllGallery = ref(false)

const lightboxOpen = ref(false)
const lightboxItems = ref([])
const lightboxIndex = ref(0)
const lightboxHeading = ref('')

const INITIAL_MENU_COUNT = 8
const INITIAL_GALLERY_COUNT = 8

watch(
  () => [props.menus, props.gallery, props.autoExpandMenu],
  () => {
    activeMenuIdx.value = 0
    showAllMenuPages.value = props.autoExpandMenu
    showAllGallery.value = false
  },
)

const activeMenu = computed(() => props.menus[activeMenuIdx.value] || null)

const visibleMenuPages = computed(() => {
  if (!activeMenu.value?.pages?.length) return []
  if (showAllMenuPages.value || activeMenu.value.pages.length <= INITIAL_MENU_COUNT) {
    return activeMenu.value.pages
  }
  return activeMenu.value.pages.slice(0, INITIAL_MENU_COUNT)
})

const visibleGallery = computed(() => {
  if (!props.gallery?.length) return []
  if (showAllGallery.value || props.gallery.length <= INITIAL_GALLERY_COUNT) {
    return props.gallery
  }
  return props.gallery.slice(0, INITIAL_GALLERY_COUNT)
})

const currentLightboxItem = computed(() => lightboxItems.value[lightboxIndex.value] || null)

function openMenuLightbox(idx) {
  if (!activeMenu.value?.pages?.length) return
  lightboxItems.value = activeMenu.value.pages.map((p) => ({
    src: p.src,
    label:
      lang.value === 'km'
        ? `${t(activeMenu.value.title)} — ទំព័រទី ${p.page}`
        : `${t(activeMenu.value.title)} — Page ${p.page}`,
  }))
  lightboxHeading.value = t(activeMenu.value.title)
  lightboxIndex.value = idx
  lightboxOpen.value = true
  document.body.style.overflow = 'hidden'
}

function openGalleryLightbox(idx) {
  if (!props.gallery?.length) return
  const baseTitle = props.galleryTitle
    ? t(props.galleryTitle)
    : lang.value === 'km'
      ? 'វិចិត្រសាលរូបភាព'
      : 'Photo Gallery'
  lightboxItems.value = props.gallery.map((src, i) => ({
    src,
    label: `${baseTitle} — ${i + 1} / ${props.gallery.length}`,
  }))
  lightboxHeading.value = baseTitle
  lightboxIndex.value = idx
  lightboxOpen.value = true
  document.body.style.overflow = 'hidden'
}

function closeLightbox() {
  lightboxOpen.value = false
  document.body.style.overflow = ''
}

function prevLightbox() {
  if (!lightboxItems.value.length) return
  lightboxIndex.value =
    (lightboxIndex.value - 1 + lightboxItems.value.length) % lightboxItems.value.length
}

function nextLightbox() {
  if (!lightboxItems.value.length) return
  lightboxIndex.value = (lightboxIndex.value + 1) % lightboxItems.value.length
}

function handleKeydown(e) {
  if (!lightboxOpen.value) return
  if (e.key === 'Escape') closeLightbox()
  else if (e.key === 'ArrowLeft') prevLightbox()
  else if (e.key === 'ArrowRight') nextLightbox()
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <div v-if="menus.length || gallery.length" class="vms-wrap" :class="{ 'compact-top': compactTop }">
    <!-- OFFICIAL FOOD & BEVERAGE MENU SECTION -->
    <section v-if="activeMenu && activeMenu.pages?.length" id="official-menu" class="vms-block">
      <div class="vms-head">
        <div class="vms-head-copy">
          <span class="vms-eyebrow">
            {{ lang === 'km' ? 'បញ្ជីមុខម្ហូប និងភេសជ្ជៈ' : 'FOOD & BEVERAGE MENU' }}
          </span>
          <h3 class="vms-title">{{ t(activeMenu.title) }}</h3>
          <p class="vms-sub">
            {{
              lang === 'km'
                ? `ចុចលើទំព័រមុខម្ហូបដើម្បីពង្រីកមើលព័ត៌មានលម្អិត និងតម្លៃឱ្យច្បាស់ (សរុប ${activeMenu.pages.length} ទំព័រ)`
                : `Click any menu page to enlarge into full-screen reading view (${activeMenu.pages.length} pages total)`
            }}
          </p>
        </div>

        <div class="vms-head-meta">
          <span class="vms-count-pill">
            <strong>{{ activeMenu.pages.length }}</strong>
            <span>{{ lang === 'km' ? 'ទំព័រ' : 'Pages' }}</span>
          </span>
        </div>
      </div>

      <div v-if="menus.length > 1" class="vms-tabs" role="tablist">
        <button
          v-for="(m, mIdx) in menus"
          :key="m.key || mIdx"
          type="button"
          role="tab"
          class="vms-tab"
          :class="{ active: activeMenuIdx === mIdx }"
          :aria-selected="activeMenuIdx === mIdx"
          @click="
            () => {
              activeMenuIdx = mIdx
              showAllMenuPages = false
            }
          "
        >
          {{ t(m.title) }} ({{ m.pages.length }})
        </button>
      </div>

      <div class="vms-menu-grid">
        <button
          v-for="(page, pIdx) in visibleMenuPages"
          :key="page.src"
          type="button"
          class="vms-menu-card"
          @click="openMenuLightbox(pIdx)"
        >
          <div class="vms-menu-media">
            <img
              :src="page.src"
              :alt="`${t(activeMenu.title)} - ${page.page}`"
              loading="lazy"
            />
            <span class="vms-zoom-pill">
              {{ lang === 'km' ? `ទំព័រទី ${page.page}` : `Page ${page.page}` }}
            </span>
          </div>
        </button>
      </div>

      <div v-if="activeMenu.pages.length > INITIAL_MENU_COUNT" class="vms-more-wrap">
        <button
          type="button"
          class="vms-more-btn"
          @click="showAllMenuPages = !showAllMenuPages"
        >
          {{
            showAllMenuPages
              ? lang === 'km'
                ? 'បង្ហាញតិចជាងមុន'
                : 'Show Fewer Pages'
              : lang === 'km'
                ? `បង្ហាញទំព័រមុខម្ហូបទាំងអស់ (${activeMenu.pages.length} ទំព័រ)`
                : `Show All ${activeMenu.pages.length} Menu Pages`
          }}
        </button>
      </div>
    </section>

    <!-- REAL PHOTO GALLERY SECTION -->
    <section v-if="gallery.length" id="venue-gallery" class="vms-block">
      <div class="vms-head">
        <div class="vms-head-copy">
          <span class="vms-eyebrow">
            {{ lang === 'km' ? 'រូបភាពជាក់ស្តែង' : 'PHOTO GALLERY' }}
          </span>
          <h3 class="vms-title">
            {{
              galleryTitle
                ? t(galleryTitle)
                : lang === 'km'
                  ? 'វិចិត្រសាលរូបភាព'
                  : 'Venue Photo Showcase'
            }}
          </h3>
        </div>
        <div class="vms-head-meta">
          <span class="vms-count-pill">
            <strong>{{ gallery.length }}</strong>
            <span>{{ lang === 'km' ? 'រូបភាព' : 'Photos' }}</span>
          </span>
        </div>
      </div>

      <div class="vms-gallery-grid">
        <button
          v-for="(src, gIdx) in visibleGallery"
          :key="src"
          type="button"
          class="vms-gallery-card"
          @click="openGalleryLightbox(gIdx)"
        >
          <img
            :src="src"
            :alt="`${galleryTitle ? t(galleryTitle) : 'Gallery'} ${gIdx + 1}`"
            loading="lazy"
          />
          <span class="vms-zoom-pill">
            {{ lang === 'km' ? 'ពង្រីក' : 'View' }}
          </span>
        </button>
      </div>

      <div v-if="gallery.length > INITIAL_GALLERY_COUNT" class="vms-more-wrap">
        <button
          type="button"
          class="vms-more-btn"
          @click="showAllGallery = !showAllGallery"
        >
          {{
            showAllGallery
              ? lang === 'km'
                ? 'បង្ហាញតិចជាងមុន'
                : 'Show Fewer Photos'
              : lang === 'km'
                ? `មើលរូបភាពទាំងអស់ (${gallery.length} រូបភាព)`
                : `View All ${gallery.length} Photos`
          }}
        </button>
      </div>
    </section>

    <!-- FULL-SCREEN LIGHTBOX MODAL -->
    <Teleport to="body">
      <div
        v-if="lightboxOpen && currentLightboxItem"
        class="vms-lightbox"
        role="dialog"
        aria-modal="true"
        :aria-label="lightboxHeading"
        @click.self="closeLightbox"
      >
        <div class="vms-lb-topbar">
          <span class="vms-lb-caption">{{ currentLightboxItem.label }}</span>
          <button
            type="button"
            class="vms-lb-close"
            :aria-label="lang === 'km' ? 'បិទ' : 'Close'"
            @click="closeLightbox"
          >
            ✕
          </button>
        </div>

        <button
          v-if="lightboxItems.length > 1"
          type="button"
          class="vms-lb-nav prev"
          :aria-label="lang === 'km' ? 'មុន' : 'Previous'"
          @click="prevLightbox"
        >
          ‹
        </button>

        <div class="vms-lb-stage" @click.self="closeLightbox">
          <img
            :src="currentLightboxItem.src"
            :alt="currentLightboxItem.label"
            class="vms-lb-img"
          />
        </div>

        <button
          v-if="lightboxItems.length > 1"
          type="button"
          class="vms-lb-nav next"
          :aria-label="lang === 'km' ? 'បន្ទាប់' : 'Next'"
          @click="nextLightbox"
        >
          ›
        </button>

        <div class="vms-lb-counter">
          {{ lightboxIndex + 1 }} / {{ lightboxItems.length }}
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.vms-wrap {
  display: flex;
  flex-direction: column;
  gap: 56px;
  margin-top: 56px;
}

.vms-wrap.compact-top {
  margin-top: 12px;
}

.vms-block {
  background-color: var(--site-alt-bg, #f7f2e8);
  border: 1px solid var(--site-border, #eae2d5);
  border-radius: 16px;
  padding: clamp(22px, 3.2vw, 36px);
}

.vms-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 22px;
}

.vms-eyebrow {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--site-accent-soft, #a67c35);
  margin-bottom: 6px;
}

html[lang='km'] .vms-eyebrow {
  letter-spacing: 0;
  text-transform: none;
  font-size: 0.8rem;
}

.vms-title {
  font-size: clamp(1.25rem, 2.2vw, 1.65rem);
  color: var(--site-primary, #481d29);
  line-height: 1.3;
  margin: 0 0 6px;
}

.vms-sub {
  font-size: 0.9rem;
  color: var(--site-ink-muted, #5a5256);
  margin: 0;
}

.vms-count-pill {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  padding: 7px 14px;
  border-radius: 999px;
  background-color: var(--card-surface-solid);
  border: 1px solid rgba(166, 124, 53, 0.35);
  color: var(--site-primary, #481d29);
  font-size: 0.82rem;
  font-weight: 600;
}

.vms-count-pill strong {
  font-size: 1rem;
  font-weight: 800;
  color: var(--site-accent-soft, #a67c35);
}

.vms-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.vms-tab {
  border: 1px solid rgba(166, 124, 53, 0.4);
  background-color: var(--card-surface-solid);
  color: var(--site-primary, #481d29);
  font: inherit;
  font-size: 0.84rem;
  font-weight: 600;
  padding: 8px 16px;
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 0.18s ease, color 0.18s ease, border-color 0.18s ease;
}

.vms-tab.active,
.vms-tab:hover {
  background-color: var(--site-primary, #481d29);
  color: #ffffff;
  border-color: var(--site-primary, #481d29);
}

.vms-menu-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.vms-menu-card {
  position: relative;
  border: none;
  border-radius: 12px;
  overflow: hidden;
  background: var(--card-surface);
  padding: 0;
  cursor: pointer;
  box-shadow: 0 6px 18px rgba(72, 29, 41, 0.06);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.vms-menu-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 26px rgba(72, 29, 41, 0.14);
}

.vms-menu-media {
  position: relative;
  background-color: #f3ede2;
}

.vms-menu-media img {
  width: 100%;
  height: auto;
  display: block;
}

.vms-gallery-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

.vms-gallery-card {
  position: relative;
  aspect-ratio: 4 / 3;
  border: 1px solid rgba(72, 29, 41, 0.1);
  border-radius: 12px;
  overflow: hidden;
  padding: 0;
  background-color: #ece4d6;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.vms-gallery-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 24px rgba(72, 29, 41, 0.14);
}

.vms-gallery-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;
}

.vms-gallery-card:hover img {
  transform: scale(1.04);
}

.vms-zoom-pill {
  position: absolute;
  right: 10px;
  bottom: 10px;
  padding: 4px 10px;
  border-radius: 999px;
  background-color: rgba(34, 15, 22, 0.82);
  color: #f7f2e8;
  font-size: 0.72rem;
  font-weight: 700;
  backdrop-filter: blur(4px);
}

.vms-more-wrap {
  display: flex;
  justify-content: center;
  margin-top: 24px;
}

.vms-more-btn {
  border: 1.5px solid var(--site-primary, #481d29);
  background-color: #ffffff;
  color: var(--site-primary, #481d29);
  font: inherit;
  font-size: 0.88rem;
  font-weight: 700;
  padding: 10px 24px;
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 0.18s ease, color 0.18s ease, transform 0.18s ease;
}

.vms-more-btn:hover {
  background-color: var(--site-primary, #481d29);
  color: #ffffff;
  transform: translateY(-1px);
}

/* LIGHTBOX */
.vms-lightbox {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background-color: rgba(16, 8, 12, 0.94);
  backdrop-filter: blur(8px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 64px 20px 48px;
}

.vms-lb-topbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 22px;
  background: linear-gradient(to bottom, rgba(16, 8, 12, 0.88), transparent);
  color: #f7f2e8;
  z-index: 2;
}

.vms-lb-caption {
  font-size: 0.92rem;
  font-weight: 600;
}

.vms-lb-close {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.28);
  background-color: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  font-size: 1.05rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.vms-lb-close:hover {
  background-color: rgba(255, 255, 255, 0.25);
}

.vms-lb-stage {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
}

.vms-lb-img {
  max-width: min(92vw, 1180px);
  max-height: 82vh;
  object-fit: contain;
  border-radius: 10px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.55);
}

.vms-lb-nav {
  position: fixed;
  top: 50%;
  transform: translateY(-50%);
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.28);
  background-color: rgba(255, 255, 255, 0.14);
  color: #ffffff;
  font-size: 1.8rem;
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
}

.vms-lb-nav:hover {
  background-color: rgba(255, 255, 255, 0.28);
}

.vms-lb-nav.prev {
  left: 18px;
}

.vms-lb-nav.next {
  right: 18px;
}

.vms-lb-counter {
  position: fixed;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  padding: 5px 14px;
  border-radius: 999px;
  background-color: rgba(255, 255, 255, 0.14);
  color: #f7f2e8;
  font-size: 0.82rem;
  font-weight: 700;
}

@media (max-width: 1024px) {
  .vms-menu-grid,
  .vms-gallery-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .vms-menu-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}

@media (max-width: 680px) {
  .vms-gallery-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .vms-lb-nav {
    width: 38px;
    height: 38px;
    font-size: 1.45rem;
  }

  .vms-lb-nav.prev {
    left: 8px;
  }

  .vms-lb-nav.next {
    right: 8px;
  }
}
</style>
