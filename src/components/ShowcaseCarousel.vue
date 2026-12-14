<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { BaseButton, BaseIcon } from '@/components/base'
import { useLanguage } from '@/composables/useLanguage'
import { prefersReducedMotion } from '@/utils/theme'

const props = defineProps({
  slides: {
    type: Array,
    required: true,
  },
  label: {
    type: String,
    default: 'Showcase',
  },
})

const { t } = useLanguage()

const trackRef = ref(null)
const slideEls = ref([])
const activeIndex = ref(0)
const settledIndex = ref(0)
const statusMessage = ref('')

let pendingTarget = null
let pendingStartLeft = null
let rafId = 0
let settleTimer = null
let supportsScrollEnd = false

function setSlideRef(el, idx) {
  if (el) {
    slideEls.value[idx] = el
  }
}

function getNearestSlideIndex() {
  const track = trackRef.value
  if (!track || !slideEls.value.length) return 0

  const trackCenter = track.scrollLeft + track.clientWidth / 2
  let nearestIdx = 0
  let smallestDist = Infinity

  for (let i = 0; i < slideEls.value.length; i++) {
    const el = slideEls.value[i]
    if (!el) continue
    const slideCenter = el.offsetLeft + el.offsetWidth / 2
    const dist = Math.abs(slideCenter - trackCenter)
    if (dist < smallestDist) {
      smallestDist = dist
      nearestIdx = i
    }
  }
  return nearestIdx
}

function handleScroll() {
  if (pendingTarget !== null) return

  if (!rafId) {
    rafId = window.requestAnimationFrame(() => {
      rafId = 0
      const nearest = getNearestSlideIndex()
      if (nearest !== activeIndex.value) {
        activeIndex.value = nearest
      }
    })
  }

  if (!supportsScrollEnd) {
    clearTimeout(settleTimer)
    settleTimer = window.setTimeout(handleSettle, 140)
  }
}

function handleSettle() {
  const track = trackRef.value
  if (!track) return

  if (pendingTarget !== null && pendingStartLeft !== null && Math.abs(track.scrollLeft - pendingStartLeft) < 1) {
    // Ignore stale settle event fired before the newly requested scroll actually moved
    return
  }

  const current = pendingTarget !== null ? pendingTarget : getNearestSlideIndex()
  pendingTarget = null
  pendingStartLeft = null
  activeIndex.value = current

  if (current !== settledIndex.value) {
    settledIndex.value = current
    statusMessage.value = t('carousel.slideOf', {
      current: current + 1,
      total: props.slides.length,
    })
  }
}

function scrollToSlide(targetIdx) {
  const track = trackRef.value
  const slideEl = slideEls.value[targetIdx]
  if (!track || !slideEl) return

  const targetLeft = slideEl.offsetLeft
  const reducedMotion = prefersReducedMotion()

  if (Math.abs(track.scrollLeft - targetLeft) < 2) {
    pendingTarget = null
    pendingStartLeft = null
    activeIndex.value = targetIdx
    return
  }

  pendingTarget = targetIdx
  pendingStartLeft = track.scrollLeft
  activeIndex.value = targetIdx

  track.scrollTo({
    left: targetLeft,
    behavior: reducedMotion ? 'auto' : 'smooth',
  })

  if (reducedMotion) {
    pendingTarget = null
    pendingStartLeft = null
    settledIndex.value = targetIdx
    statusMessage.value = t('carousel.slideOf', {
      current: targetIdx + 1,
      total: props.slides.length,
    })
  }
}

function stepSlide(delta) {
  const total = props.slides.length
  if (total <= 1) return

  const base = pendingTarget !== null ? pendingTarget : activeIndex.value
  const nextIdx =
    total >= 3
      ? (base + delta + total) % total
      : Math.max(0, Math.min(total - 1, base + delta))

  scrollToSlide(nextIdx)
}

onMounted(() => {
  const track = trackRef.value
  if (!track) return

  supportsScrollEnd = 'onscrollend' in window
  track.addEventListener('scroll', handleScroll, { passive: true })
  if (supportsScrollEnd) {
    track.addEventListener('scrollend', handleSettle)
  }
})

onUnmounted(() => {
  const track = trackRef.value
  if (track) {
    track.removeEventListener('scroll', handleScroll)
    if (supportsScrollEnd) {
      track.removeEventListener('scrollend', handleSettle)
    }
  }
  if (rafId) window.cancelAnimationFrame(rafId)
  clearTimeout(settleTimer)
})
</script>

<template>
  <section
    class="showcase-section"
    aria-roledescription="carousel"
    :aria-label="label"
  >
    <div class="showcase-stage">
      <div class="showcase-controls">
        <button
          type="button"
          class="showcase-arrow showcase-prev"
          :aria-label="t('carousel.prev')"
          @click="stepSlide(-1)"
        >
          <BaseIcon name="chevron-left" />
        </button>

        <button
          type="button"
          class="showcase-arrow showcase-next"
          :aria-label="t('carousel.next')"
          @click="stepSlide(1)"
        >
          <BaseIcon name="chevron-right" />
        </button>
      </div>

      <div
        ref="trackRef"
        class="showcase-track"
        tabindex="0"
        role="group"
        aria-label="Slides"
      >
        <article
          v-for="(slide, idx) in slides"
          :key="slide.id || idx"
          :ref="(el) => setSlideRef(el, idx)"
          class="showcase-slide"
          role="group"
          aria-roledescription="slide"
          :aria-label="t('carousel.slideOf', { current: idx + 1, total: slides.length })"
        >
          <div class="showcase-media">
            <img
              :src="slide.image"
              :alt="t(slide.title)"
              :fetchpriority="idx === 0 ? 'high' : undefined"
            />
          </div>

          <div class="showcase-caption">
            <h2 class="showcase-title">{{ t(slide.title) }}</h2>
            <p class="showcase-desc">{{ t(slide.description) }}</p>
            <BaseButton :to="slide.to" variant="story">
              {{ t('microsite.seeMore') }}
            </BaseButton>
          </div>
        </article>
      </div>

      <p class="sr-only" role="status" aria-live="polite">{{ statusMessage }}</p>

      <nav
        v-if="slides.length > 1"
        class="showcase-markers"
        :aria-label="t('carousel.choose')"
      >
        <button
          v-for="(slide, idx) in slides"
          :key="`marker-${slide.id || idx}`"
          type="button"
          class="showcase-marker"
          :aria-label="t('carousel.slideOf', { current: idx + 1, total: slides.length })"
          :aria-current="activeIndex === idx ? 'true' : undefined"
          @click="scrollToSlide(idx)"
        >
          <span class="marker-dot" aria-hidden="true"></span>
        </button>
      </nav>
    </div>
  </section>
</template>

<style scoped>
.showcase-section {
  background-color: var(--site-page-bg);
  padding: 76px 0 60px;
}

.showcase-stage {
  position: relative;
  width: 100%;
  max-width: 1460px;
  margin: 0 auto;
  padding: 0 76px;
}

.showcase-controls {
  position: absolute;
  top: min(calc((min(100vw, 1460px) - 152px) * 8.6 / 42), 245px);
  left: 0;
  right: 0;
  transform: translateY(-50%);
  display: flex;
  justify-content: space-between;
  pointer-events: none;
  z-index: 4;
}

.showcase-arrow {
  pointer-events: auto;
  width: 44px;
  height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 8px;
  outline: none;
  background: transparent;
  color: var(--site-cta-bg);
  touch-action: manipulation;
  transition: transform 0.2s ease, color 0.2s ease, background-color 0.2s ease;
}

.showcase-arrow:hover {
  color: var(--site-primary);
  transform: scale(1.1);
}

.showcase-arrow:focus:not(:focus-visible) {
  outline: none;
}

.showcase-arrow:focus-visible {
  outline: 1.5px solid var(--site-cta-bg);
  outline-offset: 4px;
}

.showcase-arrow svg {
  width: 24px;
  height: 24px;
}

.showcase-prev {
  margin-left: 16px;
}

.showcase-next {
  margin-right: 16px;
}

.showcase-track {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  touch-action: manipulation;
}

.showcase-track::-webkit-scrollbar {
  display: none;
}

.showcase-track:focus-visible {
  outline: 2px solid var(--site-cta-bg);
  outline-offset: 6px;
  border-radius: 4px;
}

@media (prefers-reduced-motion: no-preference) {
  .showcase-track {
    scroll-behavior: smooth;
  }
}

.showcase-slide {
  flex: 0 0 100%;
  min-width: 0;
  scroll-snap-align: center;
}

.showcase-media {
  width: 100%;
  aspect-ratio: 21 / 8.6;
  max-height: 490px;
  overflow: hidden;
  border-radius: 0;
  background-color: #f3eee5;
}

.showcase-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.showcase-caption {
  margin-top: 18px;
  text-align: left;
}

.showcase-title {
  font-family: var(--font-body-en);
  font-size: 0.88rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  line-height: 1.35;
  color: var(--site-ink);
  margin-bottom: 6px;
}

html[lang='km'] .showcase-title {
  font-family: var(--font-display-km);
  font-size: 1.08rem;
  font-weight: 400;
  letter-spacing: 0;
  text-transform: none;
  line-height: 1.5;
}

.showcase-desc {
  font-size: 0.92rem;
  font-weight: 400;
  line-height: 1.68;
  color: var(--site-ink-muted);
  max-width: 100%;
  margin-bottom: 16px;
}

.showcase-markers {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  margin-top: -34px;
  position: relative;
  z-index: 2;
  pointer-events: none;
}

.showcase-marker {
  pointer-events: auto;
  min-width: 28px;
  min-height: 28px;
  padding: 6px;
  background: transparent;
  border: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  touch-action: manipulation;
}

.showcase-marker:focus-visible {
  outline: 2px solid var(--site-cta-bg);
  outline-offset: 2px;
  border-radius: 999px;
}

.marker-dot {
  display: block;
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background-color: rgba(72, 29, 41, 0.22);
  transition: width 0.24s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.2s ease;
}

.showcase-marker:hover .marker-dot {
  background-color: rgba(122, 32, 46, 0.55);
}

.showcase-marker[aria-current='true'] .marker-dot {
  width: 24px;
  height: 6px;
  background-color: var(--site-cta-bg);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (max-width: 1024px) {
  .showcase-stage {
    padding: 0 54px;
  }

  .showcase-controls {
    top: min(calc((100vw - 108px) * 8.6 / 42), 245px);
  }

  .showcase-prev {
    margin-left: 8px;
  }

  .showcase-next {
    margin-right: 8px;
  }
}

@media (max-width: 768px) {
  .showcase-section {
    padding: 48px 0 40px;
  }

  .showcase-stage {
    padding: 0 20px;
  }

  .showcase-media {
    aspect-ratio: 16 / 9;
  }

  .showcase-controls {
    top: calc((100vw - 40px) * 9 / 32);
    padding: 0 28px;
  }

  .showcase-arrow {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.88);
    box-shadow: 0 4px 12px rgba(39, 32, 36, 0.14);
  }

  .showcase-arrow svg {
    width: 18px;
    height: 18px;
  }

  .showcase-prev {
    margin-left: 0;
  }

  .showcase-next {
    margin-right: 0;
  }

  .showcase-markers {
    margin-top: 18px;
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .showcase-section {
    padding: 36px 0 32px;
  }

  .showcase-stage {
    padding: 0 16px;
  }

  .showcase-controls {
    top: calc((100vw - 32px) * 9 / 32);
    padding: 0 22px;
  }

  .showcase-arrow {
    width: 34px;
    height: 34px;
  }

  .showcase-desc {
    font-size: 0.88rem;
  }
}
</style>
