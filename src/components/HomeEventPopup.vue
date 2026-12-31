<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { useSiteLocale } from '@/composables/useSiteLocale'
import posterImg from '@/assets/images/events/brand-leadership-2027.webp'

const STORAGE_KEY = 'ks_popup_brand_leadership_2027_v1'

const { isKhmer, lp } = useSiteLocale()
const isOpen = ref(false)
const badgeDismissed = ref(false)
let openTimer = null
let prevBodyOverflow = ''

function closePopup() {
  isOpen.value = false
  if (typeof window !== 'undefined') {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1')
    } catch {
      /* ignore storage errors */
    }
  }
}

function openPopup() {
  isOpen.value = true
}

function handleKeydown(e) {
  if (e.key === 'Escape' && isOpen.value) {
    closePopup()
  }
}

watch(isOpen, (open) => {
  if (typeof document === 'undefined') return
  if (open) {
    prevBodyOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = prevBodyOverflow || ''
  }
})

onMounted(() => {
  if (typeof window === 'undefined') return
  window.addEventListener('keydown', handleKeydown)

  let alreadySeen = false
  try {
    alreadySeen = Boolean(window.sessionStorage.getItem(STORAGE_KEY))
  } catch {
    alreadySeen = false
  }

  if (!alreadySeen) {
    openTimer = window.setTimeout(() => {
      isOpen.value = true
    }, 650)
  }
})

onBeforeUnmount(() => {
  if (openTimer) {
    clearTimeout(openTimer)
    openTimer = null
  }
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeydown)
  }
  if (typeof document !== 'undefined' && isOpen.value) {
    document.body.style.overflow = prevBodyOverflow || ''
  }
})
</script>

<template>
  <Teleport to="body">
    <!-- POPUP MODAL -->
    <Transition name="ks-popup-fade">
      <div
        v-if="isOpen"
        class="hep-backdrop"
        role="dialog"
        aria-modal="true"
        :aria-label="isKhmer ? 'ភាពជាអ្នកដឹកនាំម៉ាកយីហោ ២០២៧' : 'Brand Leadership 2027'"
        @click.self="closePopup"
      >
        <div class="hep-dialog">
          <button
            type="button"
            class="hep-close"
            :aria-label="isKhmer ? 'បិទផ្ទាំងព័ត៌មាន' : 'Close popup'"
            @click="closePopup"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>

          <!-- LEFT: FULL-BLEED 4:5 POSTER STAGE -->
          <RouterLink
            :to="lp('/events/brand-leadership-2027')"
            class="hep-poster-stage"
            :aria-label="isKhmer ? 'មើលព័ត៌មានលម្អិត ភាពជាអ្នកដឹកនាំម៉ាកយីហោ ២០២៧' : 'View Brand Leadership 2027 details'"
            @click="closePopup"
          >
            <img
              :src="posterImg"
              :alt="isKhmer ? 'ផ្ទាំងផ្សព្វផ្សាយ ភាពជាអ្នកដឹកនាំម៉ាកយីហោ ២០២៧' : 'Brand Leadership 2027 Poster'"
              loading="eager"
              decoding="async"
            />
          </RouterLink>

          <!-- RIGHT: CONCISE DEEP BURGUNDY & ANTIQUE GOLD PANEL -->
          <div class="hep-panel">
            <div class="hep-status-pill">
              <span class="hep-pulse-dot" aria-hidden="true"></span>
              <span>{{ isKhmer ? 'បើកទទួលចុះឈ្មោះឆាប់ៗនេះ' : 'Registration Opens Soon' }}</span>
            </div>

            <h2 class="hep-title">
              {{ isKhmer ? 'ភាពជាអ្នកដឹកនាំម៉ាកយីហោ ២០២៧' : 'Brand Leadership 2027' }}
            </h2>

            <p class="hep-tagline">
              {{
                isKhmer
                  ? 'ពីផលិតផលខ្មែរ ឆ្ពោះទៅកាន់ម៉ាកយីហោសកល'
                  : 'From Khmer Products to Global Brands'
              }}
            </p>

            <p class="hep-meta-line">
              {{
                isKhmer
                  ? 'កោះស្លាកែតស្ទូឌីយោ · គូព្រេងព្រឹទ្ធ'
                  : 'Koh Slaket Studios · Kou Preng Pret'
              }}
            </p>

            <div class="hep-actions">
              <RouterLink
                :to="lp('/events/brand-leadership-2027')"
                class="btn btn-gold hep-btn-primary"
                @click="closePopup"
              >
                {{ isKhmer ? 'មើលលម្អិត →' : 'View Details →' }}
              </RouterLink>
              <RouterLink
                :to="{ path: lp('/contact/harmony'), query: { event: 'Brand Leadership 2027' } }"
                class="btn hep-btn-secondary"
                @click="closePopup"
              >
                {{ isKhmer ? 'ចុះឈ្មោះទុកមុន' : 'Pre-Register' }}
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </Transition>

    <!-- FLOATING RE-OPEN BADGE -->
    <Transition name="ks-badge-fade">
      <div
        v-if="!isOpen && !badgeDismissed"
        class="hep-float-badge"
        role="complementary"
        :aria-label="isKhmer ? 'បើកផ្ទាំងព្រឹត្តិការណ៍ Brand Leadership 2027' : 'Open Brand Leadership 2027 popup'"
      >
        <button type="button" class="hep-badge-main" @click="openPopup">
          <span class="hep-badge-thumb" aria-hidden="true">
            <img :src="posterImg" alt="" />
          </span>
          <span class="hep-badge-copy">
            <span class="hep-badge-kicker">
              <span class="hep-badge-dot" aria-hidden="true"></span>
              {{ isKhmer ? 'ព្រឹត្តិការណ៍ ២០២៧' : 'EVENT 2027' }}
            </span>
            <strong class="hep-badge-title">Brand Leadership 2027</strong>
          </span>
        </button>
        <button
          type="button"
          class="hep-badge-dismiss"
          :aria-label="isKhmer ? 'លាក់ប៊ូតុងនេះ' : 'Dismiss event badge'"
          @click.stop="badgeDismissed = true"
        >
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
/* POPUP BACKDROP */
.hep-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1100;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(18, 8, 13, 0.76);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.hep-dialog {
  position: relative;
  width: 100%;
  max-width: 680px;
  display: grid;
  grid-template-columns: 320px minmax(0, 1fr);
  align-items: stretch;
  border-radius: 22px;
  overflow: hidden;
  border: none;
  background: #2b1018;
  box-shadow: 0 30px 80px rgba(12, 4, 8, 0.58);
}

/* CLOSE BUTTON */
.hep-close {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 6;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid rgba(232, 202, 137, 0.45);
  display: grid;
  place-items: center;
  background: rgba(24, 9, 14, 0.76);
  color: #f5dfa6;
  cursor: pointer;
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  transition: background-color 0.2s ease, transform 0.2s ease, color 0.2s ease;
}

.hep-close:hover {
  background: rgba(198, 154, 74, 0.34);
  color: #fff6e0;
  transform: scale(1.06);
}

/* LEFT POSTER STAGE (FULL-BLEED 4:5) */
.hep-poster-stage {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  padding: 0;
  background: #081730;
  overflow: hidden;
  line-height: 0;
}

.hep-poster-stage img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  border-radius: 0;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.hep-poster-stage:hover img {
  transform: scale(1.025);
}

/* RIGHT BURGUNDY & ANTIQUE GOLD PANEL */
.hep-panel {
  padding: 28px;
  background:
    radial-gradient(circle at 88% 12%, rgba(198, 154, 74, 0.2) 0%, transparent 52%),
    linear-gradient(155deg, #481d29 0%, #2b1018 100%);
  color: #f7f2e8;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 12px;
}

.hep-status-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  align-self: flex-start;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(198, 154, 74, 0.18);
  color: #f3dc9f;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

html[lang='km'] .hep-status-pill {
  font-size: 0.78rem;
  letter-spacing: 0;
  text-transform: none;
}

.hep-pulse-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #e8ca89;
  box-shadow: 0 0 0 0 rgba(232, 202, 137, 0.65);
  animation: hepPulse 2.1s infinite;
}

@keyframes hepPulse {
  0% {
    box-shadow: 0 0 0 0 rgba(232, 202, 137, 0.65);
  }
  70% {
    box-shadow: 0 0 0 8px rgba(232, 202, 137, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(232, 202, 137, 0);
  }
}

.hep-title {
  margin: 0;
  font-family: var(--font-display-en);
  font-size: clamp(1.65rem, 2.8vw, 2.05rem);
  font-weight: 700;
  color: #f8e9c4;
  line-height: 1.16;
}

html[lang='km'] .hep-title {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.22rem, 2.2vw, 1.48rem);
  line-height: 1.56;
  letter-spacing: 0;
}

.hep-tagline {
  margin: 0;
  font-size: 0.92rem;
  color: rgba(247, 242, 232, 0.88);
  line-height: 1.62;
}

html[lang='km'] .hep-tagline {
  font-size: 0.88rem;
  line-height: 1.78;
  text-align: left;
}

.hep-meta-line {
  margin: 0;
  font-size: 0.84rem;
  font-weight: 600;
  color: #e8ca89;
  line-height: 1.48;
}

html[lang='km'] .hep-meta-line {
  font-size: 0.82rem;
  line-height: 1.65;
  text-align: left;
}

.hep-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 6px;
}

.hep-btn-primary,
.hep-btn-secondary {
  width: 100%;
  justify-content: center;
  text-align: center;
  min-height: 44px;
}

.hep-btn-primary {
  color: #ffffff;
  text-shadow: none;
}

.hep-btn-primary:hover {
  color: #ffffff;
}

.hep-btn-secondary {
  background: rgba(247, 242, 232, 0.06);
  border: 1px solid rgba(232, 202, 137, 0.48);
  color: #f3dc9f;
}

.hep-btn-secondary:hover {
  background: rgba(198, 154, 74, 0.22);
  border-color: #e8ca89;
  color: #fff6e0;
}

/* FLOATING BOTTOM-RIGHT BADGE */
.hep-float-badge {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 65;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px 10px 6px 7px;
  border-radius: 999px;
  background: linear-gradient(135deg, #481d29 0%, #31121b 100%);
  color: #f7f2e8;
  box-shadow: 0 14px 34px rgba(28, 9, 15, 0.36);
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease;
}

.hep-float-badge:hover {
  transform: translateY(-2px);
  box-shadow: 0 18px 40px rgba(28, 9, 15, 0.44);
}

.hep-badge-main {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 0;
  border: none;
  background: transparent;
  color: inherit;
  text-align: left;
  cursor: pointer;
}

.hep-badge-thumb {
  width: 34px;
  height: 42px;
  border-radius: 10px;
  overflow: hidden;
  flex-shrink: 0;
  background: #081730;
}

.hep-badge-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  display: block;
}

.hep-badge-copy {
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding-right: 4px;
}

.hep-badge-kicker {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.64rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #e8ca89;
  line-height: 1.2;
}

html[lang='km'] .hep-badge-kicker {
  font-size: 0.68rem;
  letter-spacing: 0;
  text-transform: none;
}

.hep-badge-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #e8ca89;
  animation: hepPulse 2.2s infinite;
}

.hep-badge-title {
  font-size: 0.82rem;
  font-weight: 700;
  color: #f7f2e8;
  white-space: nowrap;
  line-height: 1.25;
}

.hep-badge-dismiss {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: none;
  display: grid;
  place-items: center;
  background: rgba(247, 242, 232, 0.1);
  color: rgba(243, 220, 159, 0.85);
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.hep-badge-dismiss:hover {
  background: rgba(198, 154, 74, 0.3);
  color: #fff6e0;
}

/* TRANSITIONS */
.ks-popup-fade-enter-active {
  transition: opacity 0.28s ease;
}

.ks-popup-fade-leave-active {
  transition: opacity 0.2s ease;
}

.ks-popup-fade-enter-active .hep-dialog {
  transition: transform 0.32s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.28s ease;
}

.ks-popup-fade-leave-active .hep-dialog {
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.ks-popup-fade-enter-from,
.ks-popup-fade-leave-to {
  opacity: 0;
}

.ks-popup-fade-enter-from .hep-dialog,
.ks-popup-fade-leave-to .hep-dialog {
  opacity: 0;
  transform: scale(0.95) translateY(12px);
}

.ks-badge-fade-enter-active,
.ks-badge-fade-leave-active {
  transition: opacity 0.26s ease, transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
}

.ks-badge-fade-enter-from,
.ks-badge-fade-leave-to {
  opacity: 0;
  transform: translateY(12px) scale(0.95);
}

/* MOBILE */
@media (max-width: 720px) {
  .hep-backdrop {
    padding: 12px;
  }

  .hep-dialog {
    width: min(366px, calc(100vw - 24px), calc((100svh - 168px) * 0.8));
    max-width: none;
    max-height: none;
    grid-template-columns: 1fr;
    overflow: hidden;
    border-radius: 20px;
  }

  .hep-close {
    width: 36px;
    height: 36px;
    top: 10px;
    right: 10px;
  }

  .hep-panel {
    padding: 14px 16px 16px;
    gap: 8px;
  }

  .hep-status-pill {
    padding: 4px 10px;
    font-size: 0.66rem;
  }

  html[lang='km'] .hep-status-pill {
    font-size: 0.72rem;
  }

  .hep-tagline {
    display: none;
  }

  .hep-title {
    font-size: 1.22rem;
  }

  html[lang='km'] .hep-title {
    font-size: 1.04rem;
    line-height: 1.52;
  }

  .hep-meta-line {
    font-size: 0.78rem;
  }

  html[lang='km'] .hep-meta-line {
    font-size: 0.78rem;
  }

  .hep-actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    margin-top: 4px;
  }

  .hep-btn-primary,
  .hep-btn-secondary {
    min-height: 40px;
    padding: 8px 10px;
    font-size: 0.81rem;
    white-space: nowrap;
  }
}

@media (max-width: 350px) {
  .hep-btn-primary,
  .hep-btn-secondary {
    font-size: 0.76rem;
    padding: 8px 6px;
  }
}

@media (max-width: 640px) {
  .hep-float-badge {
    right: 14px;
    bottom: 14px;
    padding: 5px 8px 5px 6px;
  }

  .hep-badge-thumb {
    width: 30px;
    height: 37px;
  }

  .hep-badge-title {
    font-size: 0.78rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hep-pulse-dot,
  .hep-badge-dot {
    animation: none;
  }

  .ks-popup-fade-enter-active,
  .ks-popup-fade-leave-active,
  .ks-popup-fade-enter-active .hep-dialog,
  .ks-popup-fade-leave-active .hep-dialog,
  .ks-badge-fade-enter-active,
  .ks-badge-fade-leave-active {
    transition: none;
  }
}
</style>
