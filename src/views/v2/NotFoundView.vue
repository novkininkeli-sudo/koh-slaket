<script setup>
import { computed, watchEffect } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useSiteLocale } from '@/composables/useSiteLocale'
import pavilionGardenHero from '@/assets/images/lifestyle-resort/pavilion-garden-hero.webp'

const route = useRoute()
const router = useRouter()
const { isKhmer, lp } = useSiteLocale()

const requestedPath = computed(() => {
  try {
    return decodeURIComponent(route.path || '/')
  } catch {
    return route.path || '/'
  }
})

const quickLinks = computed(() => [
  {
    to: lp('/business-units'),
    label: isKhmer.value ? 'អង្គភាពអាជីវកម្មទាំង ៥' : 'Five Business Units',
    sub: isKhmer.value ? 'ស្វែងយល់ពីអាជីវកម្មរបស់ក្រុមហ៊ុន' : 'Explore our five group divisions',
  },
  {
    to: lp('/experiences/dining'),
    label: isKhmer.value ? 'ភោជនីយដ្ឋាន និងបទពិសោធន៍' : 'Dining & Experiences',
    sub: isKhmer.value ? 'ម្ហូបអាហារ កាហ្វេ និងការកម្សាន្ត' : 'Culinary outlets, leisure & retreats',
  },
  {
    to: lp('/about/our-story'),
    label: isKhmer.value ? 'សាវតារបស់យើង' : 'Our Story',
    sub: isKhmer.value ? 'ដំណើររឿង និងចក្ខុវិស័យកោះស្លាកែត' : 'Heritage, vision & leadership',
  },
  {
    to: lp('/contact/general'),
    label: isKhmer.value ? 'ទំនាក់ទំនង' : 'Contact Us',
    sub: isKhmer.value ? 'សាកសួរព័ត៌មាន ឬកក់ទុកជាមុន' : 'Direct enquiries & directions',
  },
])

function goBack() {
  if (typeof window !== 'undefined' && window.history.length > 1) {
    router.back()
  } else {
    router.push(lp('/'))
  }
}

watchEffect(() => {
  if (typeof document !== 'undefined') {
    document.title = isKhmer.value
      ? '៤០៤ — មិនមានទំព័រនេះទេ | ក្រុមហ៊ុន កោះស្លាកែត'
      : '404 — Page Not Found | Koh Slaket Group'
  }
})
</script>

<template>
  <section class="nf-page" aria-labelledby="nf-heading">
    <div class="container">
      <div class="nf-grid">
        <!-- Left: Editorial 404 Message & Navigation -->
        <div class="nf-copy nf-rise">
          <span class="eyebrow">
            {{ isKhmer ? 'កំហុស ៤០៤ · មិនមានទំព័រនេះទេ' : 'Error 404 · Page Not Found' }}
          </span>

          <div class="nf-code" aria-hidden="true">404</div>

          <h1 id="nf-heading" class="nf-title">
            {{
              isKhmer
                ? 'រកមិនឃើញទំព័រដែលអ្នកកំពុងស្វែងរកទេ'
                : 'This Path Leads Beyond Koh Slaket'
            }}
          </h1>

          <p class="nf-desc">
            {{
              isKhmer
                ? 'ទំព័រដែលអ្នកបានបើកអាចត្រូវបានផ្លាស់ប្តូរទីតាំង ប្តូរឈ្មោះ ឬមិនមាននៅក្នុងគេហទំព័រទៀតទេ។ សូមត្រឡប់ទៅទំព័រដើម ឬជ្រើសរើសទំព័រសំខាន់ៗខាងក្រោមដើម្បីបន្តទស្សនា។'
                : 'The page you are looking for may have been moved, renamed, or is no longer available. Return home or explore one of our destinations below.'
            }}
          </p>

          <div v-if="requestedPath && requestedPath !== '/'" class="nf-path-chip" :title="requestedPath">
            <span class="nf-path-dot" aria-hidden="true"></span>
            <code class="nf-path-text">{{ requestedPath }}</code>
          </div>

          <div class="nf-actions">
            <RouterLink :to="lp('/')" class="btn nf-btn-primary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M3 10.5 12 3l9 7.5" />
                <path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.5" />
              </svg>
              <span>{{ isKhmer ? 'ត្រឡប់ទៅទំព័រដើម' : 'Back to Home' }}</span>
            </RouterLink>

            <button type="button" class="btn nf-btn-secondary" @click="goBack">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>
              <span>{{ isKhmer ? 'ត្រឡប់ក្រោយ' : 'Go Back' }}</span>
            </button>
          </div>
        </div>

        <!-- Right: Framed Koh Slaket Pavilion Photography -->
        <div class="nf-visual nf-rise-delay">
          <div class="nf-photo-aura" aria-hidden="true"></div>
          <figure class="nf-photo-frame">
            <img
              :src="pavilionGardenHero"
              :alt="
                isKhmer
                  ? 'សាលាឈើខ្មែរប្រពៃណី និងសួនធម្មជាតិ កោះស្លាកែត'
                  : 'Traditional Khmer wooden pavilion and tropical gardens at Koh Slaket'
              "
              class="nf-photo"
              loading="eager"
              decoding="async"
            />
            <figcaption class="nf-photo-caption">
              <span class="nf-monogram" aria-hidden="true">KS</span>
              <span class="nf-caption-text">
                <strong>{{ isKhmer ? 'ក្រុមហ៊ុន កោះស្លាកែត' : 'Koh Slaket Group' }}</strong>
                <span>{{ isKhmer ? 'កៀនស្វាយ · ខេត្តកណ្ដាល' : 'Kien Svay · Kandal Province' }}</span>
              </span>
            </figcaption>
          </figure>
        </div>
      </div>

      <!-- Bottom: 4 Borderless Champagne-Gold Quick Destination Links -->
      <div class="nf-links-wrap nf-rise-late">
        <div class="nf-links-head">
          <span class="nf-links-label">
            {{ isKhmer ? 'ទំព័រសំខាន់ៗដែលអ្នកអាចចូលទស្សនា' : 'Popular Destinations' }}
          </span>
          <span class="nf-links-rule" aria-hidden="true"></span>
        </div>

        <nav class="nf-links-grid" :aria-label="isKhmer ? 'ទំព័រណែនាំ' : 'Suggested pages'">
          <RouterLink
            v-for="item in quickLinks"
            :key="item.to"
            :to="item.to"
            class="nf-link-card"
          >
            <div class="nf-link-body">
              <span class="nf-link-title">{{ item.label }}</span>
              <span class="nf-link-sub">{{ item.sub }}</span>
            </div>
            <span class="nf-link-arrow" aria-hidden="true">→</span>
          </RouterLink>
        </nav>
      </div>
    </div>
  </section>
</template>

<style scoped>
.nf-page {
  min-height: calc(100vh - var(--header-offset, 74px) - 240px);
  display: flex;
  align-items: center;
  padding: clamp(44px, 6vw, 84px) 0 clamp(56px, 7vw, 96px);
}

.nf-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: clamp(32px, 5vw, 68px);
  align-items: center;
}

/* Left Copy */
.nf-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
}

.nf-code {
  font-family: var(--font-display-en);
  font-size: clamp(4.6rem, 9.2vw, 7.6rem);
  font-weight: 700;
  line-height: 0.92;
  letter-spacing: -0.02em;
  background: linear-gradient(135deg, #481d29 0%, #8a6424 48%, #c69a4a 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  margin-top: 2px;
  user-select: none;
}

.nf-title {
  font-family: var(--font-display-en);
  font-size: clamp(1.75rem, 3.1vw, 2.55rem);
  font-weight: 600;
  line-height: 1.22;
  color: var(--brand-burgundy-deep);
  max-width: 18ch;
}

html[lang='km'] .nf-title {
  font-family: var(--font-display-km);
  font-weight: 400;
  font-size: clamp(1.32rem, 2.5vw, 1.95rem);
  line-height: 1.62;
  letter-spacing: 0;
  max-width: none;
}

.nf-desc {
  font-size: 0.98rem;
  line-height: 1.82;
  color: var(--brand-charcoal-muted);
  max-width: 52ch;
}

html[lang='km'] .nf-desc {
  font-size: 0.94rem;
  line-height: 1.92;
  text-align: left;
}

.nf-path-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  max-width: 100%;
  padding: 7px 14px;
  border-radius: var(--radius-pill);
  background: var(--card-surface);
  box-shadow: var(--shadow-soft);
}

.nf-path-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--brand-gold-accent);
  flex-shrink: 0;
}

.nf-path-text {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.8rem;
  color: var(--brand-burgundy-deep);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.nf-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 8px;
}

.nf-btn-primary {
  background: var(--brand-burgundy-deep);
  color: var(--brand-gold-light);
  border-color: var(--brand-burgundy-deep);
  box-shadow: 0 12px 26px rgba(72, 29, 41, 0.22);
}

.nf-btn-primary:hover {
  background: var(--brand-burgundy-soft);
  border-color: var(--brand-gold-rich);
  color: #fff6e0;
  box-shadow: 0 16px 32px rgba(72, 29, 41, 0.28);
}

.nf-btn-secondary {
  background: var(--card-surface);
  color: var(--brand-burgundy-deep);
  border-color: transparent;
  box-shadow: var(--shadow-soft);
}

.nf-btn-secondary:hover {
  background: #ebdbbb;
  color: var(--brand-burgundy-deep);
  box-shadow: var(--shadow-card);
}

/* Right Visual Photo Frame */
.nf-visual {
  position: relative;
  padding: 12px 0 14px 14px;
}

.nf-photo-aura {
  position: absolute;
  inset: 26px 14px 0 0;
  border-radius: 24px;
  background: linear-gradient(135deg, rgba(166, 124, 53, 0.28) 0%, rgba(72, 29, 41, 0.18) 100%);
  pointer-events: none;
}

.nf-photo-frame {
  position: relative;
  margin: 0;
  border-radius: 22px;
  overflow: hidden;
  aspect-ratio: 4 / 3;
  box-shadow: 0 24px 54px rgba(38, 11, 20, 0.18);
  background: var(--brand-burgundy-deep);
}

.nf-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 45%;
  transform: scale(1.02);
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}

.nf-photo-frame:hover .nf-photo {
  transform: scale(1.06);
}

.nf-photo-caption {
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 16px;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  width: fit-content;
  max-width: calc(100% - 32px);
  padding: 10px 16px 10px 11px;
  border-radius: 14px;
  background: rgba(72, 29, 41, 0.84);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 10px 26px rgba(20, 6, 11, 0.28);
}

.nf-monogram {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  font-family: var(--font-display-en);
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--brand-gold-light);
  border: 1px solid rgba(232, 202, 137, 0.55);
  background: rgba(166, 124, 53, 0.16);
}

.nf-caption-text {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.nf-caption-text strong {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--brand-gold-light);
  line-height: 1.3;
}

.nf-caption-text span {
  font-size: 0.74rem;
  color: rgba(247, 242, 232, 0.86);
  line-height: 1.35;
}

html[lang='km'] .nf-caption-text strong {
  font-weight: 600;
}

/* Bottom Quick Destinations */
.nf-links-wrap {
  margin-top: clamp(44px, 6vw, 68px);
}

.nf-links-head {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 18px;
}

.nf-links-label {
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--brand-gold);
  white-space: nowrap;
}

html[lang='km'] .nf-links-label {
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0;
  text-transform: none;
}

.nf-links-rule {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, rgba(166, 124, 53, 0.45) 0%, rgba(166, 124, 53, 0.06) 100%);
}

.nf-links-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.nf-link-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 18px 20px;
  border-radius: var(--radius-md);
  background: var(--card-surface);
  border: none;
  box-shadow: var(--shadow-soft);
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.24s ease,
    background-color 0.24s ease;
}

.nf-link-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-card);
  background: linear-gradient(180deg, rgba(246, 237, 218, 0.98) 0%, rgba(235, 219, 187, 0.94) 100%);
}

.nf-link-body {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.nf-link-title {
  font-family: var(--font-display-en);
  font-size: 1rem;
  font-weight: 600;
  color: var(--brand-burgundy-deep);
  line-height: 1.3;
}

html[lang='km'] .nf-link-title {
  font-family: var(--font-body-km);
  font-size: 0.92rem;
  font-weight: 700;
  line-height: 1.5;
}

.nf-link-sub {
  font-size: 0.8rem;
  color: var(--brand-charcoal-muted);
  line-height: 1.45;
}

.nf-link-arrow {
  flex-shrink: 0;
  font-size: 1rem;
  color: var(--brand-gold);
  transition: transform 0.22s ease, color 0.22s ease;
}

.nf-link-card:hover .nf-link-arrow {
  transform: translateX(4px);
  color: var(--brand-burgundy-deep);
}

/* Entrance Motion */
@keyframes nfRise {
  from {
    opacity: 0;
    transform: translate3d(0, 18px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

.nf-rise {
  animation: nfRise 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.nf-rise-delay {
  animation: nfRise 0.72s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both;
}

.nf-rise-late {
  animation: nfRise 0.76s cubic-bezier(0.22, 1, 0.36, 1) 0.18s both;
}

@media (prefers-reduced-motion: reduce) {
  .nf-rise,
  .nf-rise-delay,
  .nf-rise-late {
    animation: none;
  }
}

@media (max-width: 1024px) {
  .nf-links-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 860px) {
  .nf-grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .nf-visual {
    order: -1;
    padding: 0 0 10px 10px;
  }

  .nf-photo-frame {
    aspect-ratio: 16 / 10;
  }
}

@media (max-width: 640px) {
  .nf-page {
    padding: 28px 0 52px;
  }

  .nf-page .container {
    padding: 0 16px;
  }

  .nf-actions {
    width: 100%;
  }

  .nf-actions .btn {
    flex: 1 1 auto;
  }

  .nf-links-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .nf-photo-caption {
    left: 12px;
    right: 12px;
    bottom: 12px;
    padding: 8px 12px 8px 9px;
  }
}
</style>
