<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useSiteLocale } from '@/composables/useSiteLocale'

const props = defineProps({
  open: {
    type: Boolean,
    default: false,
  },
  items: {
    type: Array,
    default: () => [],
  },
  initialIndex: {
    type: Number,
    default: 0,
  },
  title: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['close', 'update:index'])

const { isKhmer } = useSiteLocale()
const scrollerRef = ref(null)
const currentIndex = ref(0)
let scrollRaf = null

const safeTotal = computed(() => props.items.length)
const activeItem = computed(() => props.items[currentIndex.value] || props.items[0] || null)
const canGoPrev = computed(() => currentIndex.value > 0)
const canGoNext = computed(() => currentIndex.value < safeTotal.value - 1)

function clampIndex(idx) {
  if (!safeTotal.value) return 0
  return Math.max(0, Math.min(safeTotal.value - 1, idx))
}

function scrollToIndex(idx, smooth = true) {
  const el = scrollerRef.value
  if (!el || !safeTotal.value) return
  const target = clampIndex(idx)
  currentIndex.value = target
  emit('update:index', target)
  const slideHeight = el.clientHeight || window.innerHeight
  el.scrollTo({
    top: target * slideHeight,
    behavior: smooth ? 'smooth' : 'auto',
  })
}

function goPrev() {
  if (canGoPrev.value) scrollToIndex(currentIndex.value - 1, true)
}

function goNext() {
  if (canGoNext.value) scrollToIndex(currentIndex.value + 1, true)
}

function handleScroll() {
  if (scrollRaf) return
  scrollRaf = window.requestAnimationFrame(() => {
    scrollRaf = null
    const el = scrollerRef.value
    if (!el || !safeTotal.value) return
    const slideHeight = el.clientHeight || window.innerHeight
    if (!slideHeight) return
    const nextIdx = clampIndex(Math.round(el.scrollTop / slideHeight))
    if (nextIdx !== currentIndex.value) {
      currentIndex.value = nextIdx
      emit('update:index', nextIdx)
    }
  })
}

function closeViewer() {
  emit('close')
}

function handleKeydown(e) {
  if (!props.open) return
  if (e.key === 'Escape') {
    e.preventDefault()
    closeViewer()
  } else if (e.key === 'ArrowDown' || e.key === 'PageDown') {
    e.preventDefault()
    goNext()
  } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
    e.preventDefault()
    goPrev()
  }
}

function setBodyLock(locked) {
  if (typeof document === 'undefined') return
  document.body.style.overflow = locked ? 'hidden' : ''
}

watch(
  () => props.open,
  (isOpen) => {
    setBodyLock(isOpen)
    if (isOpen) {
      const startIdx = clampIndex(props.initialIndex)
      currentIndex.value = startIdx
      nextTick(() => {
        scrollToIndex(startIdx, false)
      })
    }
  },
  { immediate: true },
)

watch(
  () => props.initialIndex,
  (nextIdx) => {
    if (props.open) {
      const target = clampIndex(nextIdx)
      if (target !== currentIndex.value) {
        nextTick(() => scrollToIndex(target, false))
      }
    }
  },
)

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', handleKeydown)
  }
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeydown)
    if (scrollRaf) window.cancelAnimationFrame(scrollRaf)
  }
  setBodyLock(false)
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open && items.length"
      class="bvv-overlay"
      role="dialog"
      aria-modal="true"
      :aria-label="activeItem?.caption || title || 'Image viewer'"
    >
      <!-- TOP BAR -->
      <header class="bvv-topbar">
        <div class="bvv-title-block">
          <span v-if="activeItem?.eyebrow || title" class="bvv-eyebrow">
            {{ activeItem?.eyebrow || title }}
          </span>
          <span v-if="activeItem?.caption" class="bvv-caption">
            {{ activeItem.caption }}
          </span>
        </div>

        <div class="bvv-top-actions">
          <span class="bvv-counter-pill" aria-live="polite">
            {{ currentIndex + 1 }} / {{ safeTotal }}
          </span>
          <button
            type="button"
            class="bvv-close-btn"
            :aria-label="isKhmer ? 'បិទ' : 'Close'"
            @click="closeViewer"
          >
            ✕
          </button>
        </div>
      </header>

      <!-- VERTICAL SCROLL FEED -->
      <div
        ref="scrollerRef"
        class="bvv-scroller"
        tabindex="0"
        @scroll.passive="handleScroll"
      >
        <div
          v-for="(item, idx) in items"
          :key="item.id || `${item.src}-${idx}`"
          class="bvv-slide"
          @click.self="closeViewer"
        >
          <figure class="bvv-figure" @click.self="closeViewer">
            <img
              :src="item.src"
              :alt="item.alt || item.caption || title"
              :loading="Math.abs(idx - currentIndex) <= 3 ? 'eager' : 'lazy'"
              decoding="async"
              class="bvv-img"
            />
          </figure>
        </div>
      </div>

      <!-- RIGHT-SIDE VERTICAL UP / DOWN CONTROLS -->
      <div v-if="safeTotal > 1" class="bvv-vertical-nav" aria-label="Vertical image navigation">
        <button
          type="button"
          class="bvv-vbtn"
          :disabled="!canGoPrev"
          :aria-label="isKhmer ? 'រូបខាងលើ' : 'Previous photo above'"
          @click="goPrev"
        >
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path
              d="M5.5 12.25 10 7.75l4.5 4.5"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>

        <span class="bvv-vcount">{{ currentIndex + 1 }}/{{ safeTotal }}</span>

        <button
          type="button"
          class="bvv-vbtn"
          :disabled="!canGoNext"
          :aria-label="isKhmer ? 'រូបខាងក្រោម' : 'Next photo below'"
          @click="goNext"
        >
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path
              d="M5.5 7.75 10 12.25l4.5-4.5"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      </div>

      <!-- SUBTLE SCROLL HINT -->
      <div v-if="safeTotal > 1 && currentIndex === 0" class="bvv-scroll-hint" aria-hidden="true">
        <span>{{ isKhmer ? 'អូសឡើងលើ ឬចុះក្រោមដើម្បីមើលរូបបន្ត' : 'Scroll up / down to browse' }}</span>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.bvv-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background-color: rgba(16, 8, 12, 0.96);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: #ffffff;
  overflow: hidden;
}

.bvv-topbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 24px;
  background: linear-gradient(180deg, rgba(16, 8, 12, 0.9) 0%, rgba(16, 8, 12, 0) 100%);
  pointer-events: none;
}

.bvv-title-block {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.bvv-eyebrow {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #e2be76;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

html[lang='km'] .bvv-eyebrow {
  letter-spacing: 0.02em;
  text-transform: none;
  font-size: 0.8rem;
}

.bvv-caption {
  font-size: 0.9rem;
  font-weight: 600;
  color: #f7f2e8;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.bvv-top-actions {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
  pointer-events: auto;
}

.bvv-counter-pill {
  padding: 6px 13px;
  border-radius: 999px;
  background-color: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: #f7f2e8;
  font-size: 0.8rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.bvv-close-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.28);
  background-color: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  font-size: 1rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.bvv-close-btn:hover {
  background-color: rgba(255, 255, 255, 0.24);
  border-color: #e2be76;
}

/* VERTICAL SCROLL CONTAINER */
.bvv-scroller {
  height: 100dvh;
  width: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  scroll-snap-type: y mandatory;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  outline: none;
  scrollbar-width: thin;
  scrollbar-color: rgba(226, 190, 118, 0.45) transparent;
}

.bvv-scroller::-webkit-scrollbar {
  width: 6px;
}

.bvv-scroller::-webkit-scrollbar-track {
  background: transparent;
}

.bvv-scroller::-webkit-scrollbar-thumb {
  background-color: rgba(226, 190, 118, 0.4);
  border-radius: 999px;
}

.bvv-slide {
  height: 100dvh;
  width: 100%;
  scroll-snap-align: center;
  scroll-snap-stop: always;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 78px 86px 56px;
}

.bvv-figure {
  margin: 0;
  max-width: 100%;
  max-height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.bvv-img {
  display: block;
  max-width: min(88vw, 1180px);
  max-height: calc(100dvh - 140px);
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: 10px;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55);
  user-select: none;
}

/* FLOATING VERTICAL UP / DOWN NAVIGATION */
.bvv-vertical-nav {
  position: fixed;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 20;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 8px 6px;
  border-radius: 999px;
  background-color: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.16);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.bvv-vbtn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background-color: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s ease, border-color 0.2s ease, opacity 0.2s ease;
}

.bvv-vbtn svg {
  width: 18px;
  height: 18px;
}

.bvv-vbtn:hover:not(:disabled) {
  background-color: #a67c35;
  border-color: #e2be76;
}

.bvv-vbtn:disabled {
  opacity: 0.3;
  cursor: default;
}

.bvv-vcount {
  font-size: 0.72rem;
  font-weight: 700;
  color: #e2be76;
  font-variant-numeric: tabular-nums;
}

.bvv-scroll-hint {
  position: fixed;
  left: 50%;
  bottom: 16px;
  transform: translateX(-50%);
  z-index: 15;
  pointer-events: none;
  padding: 6px 14px;
  border-radius: 999px;
  background-color: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: rgba(247, 242, 232, 0.85);
  font-size: 0.76rem;
  font-weight: 600;
  white-space: nowrap;
}

@media (max-width: 768px) {
  .bvv-topbar {
    padding: max(12px, env(safe-area-inset-top)) 14px 12px;
  }

  .bvv-slide {
    padding: calc(64px + env(safe-area-inset-top)) 12px calc(68px + env(safe-area-inset-bottom));
  }

  .bvv-img {
    max-width: 96vw;
    max-height: calc(100dvh - 144px - env(safe-area-inset-top) - env(safe-area-inset-bottom));
    border-radius: 8px;
  }

  .bvv-vertical-nav {
    right: 12px;
    top: auto;
    bottom: max(18px, env(safe-area-inset-bottom));
    transform: none;
    flex-direction: row;
    padding: 6px 10px;
    gap: 10px;
  }

  .bvv-vbtn {
    width: 38px;
    height: 38px;
  }

  .bvv-scroll-hint {
    display: none;
  }
}
</style>
