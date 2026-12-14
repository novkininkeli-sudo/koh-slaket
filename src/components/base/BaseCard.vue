<script setup>
import { computed } from 'vue'
import BaseLink from './BaseLink.vue'
import { isExternalUrl } from '@/utils/navigation'

const props = defineProps({
  id: {
    type: String,
    default: '',
  },
  groupId: {
    type: String,
    default: '',
  },
  image: {
    type: String,
    default: '',
  },
  imageAlt: {
    type: String,
    default: '',
  },
  badge: {
    type: String,
    default: '',
  },
  meta: {
    type: String,
    default: '',
  },
  title: {
    type: String,
    required: true,
  },
  titleTag: {
    type: String,
    default: 'h3',
    validator: (val) => ['h2', 'h3', 'h4'].includes(val),
  },
  description: {
    type: String,
    default: '',
  },
  to: {
    type: [String, Object],
    default: null,
  },
  href: {
    type: String,
    default: null,
  },
  external: {
    type: Boolean,
    default: false,
  },
  ctaLabel: {
    type: String,
    default: '',
  },
  variant: {
    type: String,
    default: 'editorial',
    validator: (val) => ['editorial', 'overlay', 'horizontal'].includes(val),
  },
  surface: {
    type: String,
    default: 'white',
    validator: (val) => ['white', 'ivory'].includes(val),
  },
  size: {
    type: String,
    default: 'default',
    validator: (val) => ['default', 'compact'].includes(val),
  },
  aspectRatio: {
    type: String,
    default: '16/10',
    validator: (val) => ['4/5', '3/4', '16/11', '16/10', '16/9', '4/3'].includes(val),
  },
  highlighted: {
    type: Boolean,
    default: false,
  },
})

const hasLink = computed(() => Boolean(props.to || props.href))
const isExternal = computed(() => Boolean(props.external || props.href || isExternalUrl(props.to)))
const hasKicker = computed(() => Boolean(props.badge || props.meta))
const mediaRatioStyle = computed(() => ({
  '--card-ratio': props.aspectRatio.replace('/', ' / '),
}))
</script>

<template>
  <article
    :id="id || undefined"
    class="base-card"
    :class="[
      `variant-${variant}`,
      `surface-${surface}`,
      `size-${size}`,
      { 'has-image': Boolean(image), 'is-highlighted': highlighted, 'is-clickable': hasLink },
    ]"
    :style="mediaRatioStyle"
  >
    <span v-if="groupId" :id="groupId" class="base-card-anchor" aria-hidden="true"></span>

    <template v-if="image">
      <div class="base-card-media">
        <img :src="image" :alt="imageAlt || title" loading="lazy" />
        <div v-if="variant === 'overlay'" class="base-card-scrim" aria-hidden="true"></div>
        <div v-if="variant === 'overlay'" class="base-card-frame" aria-hidden="true"></div>
      </div>
    </template>

    <div class="base-card-body">
      <div v-if="hasKicker || $slots.badge || $slots.meta" class="base-card-kicker">
        <span v-if="badge || $slots.badge" class="base-card-badge">
          <slot name="badge">{{ badge }}</slot>
        </span>
        <span v-if="(badge || $slots.badge) && (meta || $slots.meta)" class="base-card-dot" aria-hidden="true">·</span>
        <span v-if="meta || $slots.meta" class="base-card-meta">
          <slot name="meta">{{ meta }}</slot>
        </span>
        <span class="base-card-hairline" aria-hidden="true"></span>
      </div>
      <div v-else class="base-card-kicker">
        <span class="base-card-hairline" aria-hidden="true"></span>
      </div>

      <component :is="titleTag" class="base-card-title">{{ title }}</component>

      <p v-if="description" class="base-card-desc">{{ description }}</p>

      <slot />

      <div v-if="$slots.footer || (ctaLabel && hasLink)" class="base-card-footer">
        <slot name="footer">
          <BaseLink
            :to="to"
            :href="href"
            :external="external"
            class="base-card-cta"
          >
            <span>{{ ctaLabel }}</span>
            <span class="base-card-cta-arrow" aria-hidden="true">{{ isExternal ? '↗' : '→' }}</span>
          </BaseLink>
        </slot>
      </div>
    </div>
  </article>
</template>

<style scoped>
.base-card {
  position: relative;
  scroll-margin-top: 108px;
  border-radius: 4px;
  overflow: hidden;
  border: none;
  box-shadow: none;
  display: flex;
  flex-direction: column;
}

.base-card-anchor {
  position: absolute;
  top: -108px;
  left: 0;
  width: 1px;
  height: 1px;
  pointer-events: none;
}

/* ==========================================================================
   1. DEFAULT GALLERY POSTER OVERLAY CARD (has-image + variant="overlay")
   ========================================================================== */
.base-card.has-image.variant-overlay {
  justify-content: flex-end;
  aspect-ratio: var(--card-ratio, 16 / 10);
  min-height: 350px;
  background-color: #240e15;
}

.base-card.has-image.variant-overlay .base-card-media {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.base-card-media {
  position: relative;
  overflow: hidden;
  background-color: #240e15;
}

.base-card-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
}

.base-card:hover .base-card-media img {
  transform: scale(1.05);
}

.base-card-scrim {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background: linear-gradient(
    180deg,
    rgba(24, 9, 14, 0.04) 0%,
    rgba(24, 9, 14, 0.14) 36%,
    rgba(32, 12, 19, 0.7) 68%,
    rgba(26, 9, 15, 0.93) 100%
  );
  transition: opacity 0.4s ease;
}

.base-card-frame {
  position: absolute;
  inset: 14px;
  border: 1px solid rgba(232, 198, 120, 0.38);
  pointer-events: none;
  z-index: 2;
  opacity: 0;
  transform: scale(0.985);
  transition:
    opacity 0.42s ease,
    transform 0.48s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.3s ease;
}

.base-card:hover .base-card-frame {
  opacity: 1;
  transform: scale(1);
  border-color: rgba(232, 198, 120, 0.46);
}

.base-card.is-highlighted .base-card-frame {
  opacity: 1;
  transform: scale(1);
  border-color: rgba(232, 198, 120, 0.82);
}

/* NOTE: position stays static on .base-card-body so ::after on .base-card-cta stretches to .base-card */
.variant-overlay.has-image .base-card-body {
  z-index: 3;
  padding: 30px 32px 28px;
}

.variant-overlay.has-image .base-card-kicker {
  color: #e8c678;
}

.variant-overlay.has-image .base-card-hairline {
  background-color: rgba(232, 198, 120, 0.75);
}

.variant-overlay.has-image .base-card-title {
  color: #f7f2e8;
  font-size: clamp(1.45rem, 2.2vw, 1.8rem);
  font-weight: 600;
  text-shadow: 0 2px 14px rgba(14, 5, 8, 0.45);
}

.variant-overlay.has-image .base-card-desc {
  color: rgba(247, 242, 232, 0.88);
  font-size: 0.91rem;
  line-height: 1.7;
  max-width: 52ch;
}

.variant-overlay.has-image .base-card-cta {
  color: #e8c678;
}

.variant-overlay.has-image .base-card-cta:hover {
  color: #f7f2e8;
}

/* ==========================================================================
   2. TEXT-ONLY CARD (!image) — WARM IVORY ARCHITECTURAL PLATE
   ========================================================================== */
.base-card:not(.has-image) {
  background-color: var(--site-alt-bg, #f7f2e8);
  padding: 32px 34px;
  transition: background-color 0.3s ease, box-shadow 0.3s ease;
}

.base-card:not(.has-image):hover {
  background-color: color-mix(in oklab, var(--site-alt-bg, #f7f2e8) 88%, var(--site-accent, #a67c35));
}

.base-card:not(.has-image).is-highlighted {
  box-shadow: inset 0 0 0 1px rgba(166, 124, 53, 0.45);
}

.base-card:not(.has-image) .base-card-body {
  padding: 0;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.base-card:not(.has-image) .base-card-title {
  font-size: 1.42rem;
  color: var(--site-primary, var(--brand-burgundy));
}

/* ==========================================================================
   3. EDITORIAL UNBOXED VARIANT (variant="editorial" with image)
   ========================================================================== */
.base-card.has-image.variant-editorial {
  background-color: transparent;
  height: 100%;
}

.base-card.has-image.variant-editorial .base-card-media {
  width: 100%;
  aspect-ratio: var(--card-ratio, 4 / 3);
  border-radius: 4px;
  overflow: hidden;
}

.base-card.has-image.variant-editorial .base-card-body {
  padding: 18px 2px 4px;
  display: flex;
  flex-direction: column;
  flex: 1;
  transition: background-color 0.25s ease, padding 0.25s ease;
}

.base-card.size-compact.has-image.variant-editorial .base-card-body {
  padding: 15px 2px 4px;
}

.base-card.has-image.variant-editorial .base-card-desc {
  flex: 1;
}

.base-card.has-image.variant-editorial .base-card-footer {
  margin-top: 14px;
}

.base-card.has-image.variant-editorial.is-highlighted .base-card-body {
  background-color: var(--site-alt-bg, #f7f2e8);
  padding: 16px 16px 18px;
  border-radius: 0 0 4px 4px;
}

.base-card.has-image.variant-editorial .base-card-cta:hover {
  color: var(--site-accent, #a67c35);
}

/* ==========================================================================
   4. HORIZONTAL SPLIT VARIANT (variant="horizontal")
   ========================================================================== */
.base-card.variant-horizontal {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: stretch;
  background-color: var(--site-alt-bg, #f7f2e8);
}

.base-card.variant-horizontal .base-card-media {
  height: 100%;
  min-height: 290px;
}

.base-card.variant-horizontal .base-card-body {
  padding: 34px 36px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.base-card.variant-horizontal.is-highlighted {
  box-shadow: inset 0 0 0 1px rgba(166, 124, 53, 0.48);
}

/* ==========================================================================
   SHARED EDITORIAL TYPOGRAPHY & KICKER HAIRLINE
   ========================================================================== */
.base-card-kicker {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--site-accent, #a67c35);
  margin-bottom: 10px;
}

.base-card-badge {
  font-variant-numeric: tabular-nums;
}

.base-card-hairline {
  display: inline-block;
  width: 26px;
  height: 1px;
  background-color: var(--site-accent, #a67c35);
  transition: width 0.38s cubic-bezier(0.22, 1, 0.36, 1);
}

.base-card:hover .base-card-hairline,
.base-card.is-highlighted .base-card-hairline {
  width: 48px;
}

.base-card-title {
  font-family: var(--font-display-en);
  font-size: clamp(1.32rem, 1.9vw, 1.54rem);
  font-weight: 700;
  color: var(--site-primary, var(--brand-burgundy));
  line-height: 1.2;
}

.base-card-desc {
  font-size: 0.93rem;
  line-height: 1.74;
  color: var(--site-ink-muted, var(--brand-charcoal-muted));
  margin-top: 8px;
}

.base-card-footer {
  margin-top: 16px;
}

.base-card-cta {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--site-primary, var(--brand-burgundy));
  transition: color 0.2s ease;
}

.base-card-cta::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 4;
}

.base-card-cta-arrow {
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}

.base-card:hover .base-card-cta-arrow {
  transform: translateX(4px);
}

html[lang='km'] .base-card-kicker,
html[lang='km'] .base-card-cta {
  text-transform: none;
  letter-spacing: 0;
  font-size: 0.84rem;
}

html[lang='km'] .base-card-title {
  font-family: var(--font-display-km);
  font-size: 1.24rem;
  font-weight: 400;
  line-height: 1.5;
}

/* ==========================================================================
   COMPACT SIZE (4-CARD GALLERY GRID)
   ========================================================================== */
.base-card.size-compact.has-image.variant-overlay {
  min-height: 360px;
}

.base-card.size-compact .base-card-frame {
  inset: 10px;
}

.base-card.size-compact.variant-overlay.has-image .base-card-body {
  padding: 20px 20px 22px;
}

.base-card.size-compact:not(.has-image) {
  padding: 24px 22px;
}

.base-card.size-compact .base-card-kicker {
  font-size: 0.68rem;
  gap: 8px;
  margin-bottom: 7px;
}

.base-card.size-compact .base-card-title,
.base-card.size-compact.variant-overlay.has-image .base-card-title {
  font-size: 1.24rem;
}

html[lang='km'] .base-card.size-compact .base-card-title,
html[lang='km'] .base-card.size-compact.variant-overlay.has-image .base-card-title {
  font-size: 1.04rem;
  line-height: 1.48;
}

.base-card.size-compact .base-card-desc,
.base-card.size-compact.variant-overlay.has-image .base-card-desc {
  font-size: 0.82rem;
  line-height: 1.58;
  margin-top: 6px;
}

.base-card.size-compact .base-card-footer {
  margin-top: 12px;
}

.base-card.size-compact .base-card-cta {
  font-size: 0.74rem;
}

@media (max-width: 768px) {
  .base-card.has-image.variant-overlay {
    min-height: 300px;
  }

  .variant-overlay.has-image .base-card-body {
    padding: 22px 22px 20px;
  }

  .base-card.variant-horizontal {
    display: flex;
    flex-direction: column;
  }

  .base-card.variant-horizontal .base-card-media {
    aspect-ratio: 16 / 10;
    height: auto;
    min-height: 0;
  }

  .base-card.variant-horizontal .base-card-body {
    padding: 24px 22px;
  }
}

@media (max-width: 640px) {
  .base-card.has-image.variant-overlay,
  .base-card.size-compact.has-image.variant-overlay {
    min-height: 260px;
  }

  .base-card.size-compact .base-card-title,
  .base-card.size-compact.variant-overlay.has-image .base-card-title {
    font-size: 1.24rem;
  }

  html[lang='km'] .base-card.size-compact .base-card-title,
  html[lang='km'] .base-card.size-compact.variant-overlay.has-image .base-card-title {
    font-size: 1.1rem;
  }

  .base-card.size-compact .base-card-desc,
  .base-card.size-compact.variant-overlay.has-image .base-card-desc {
    font-size: 0.88rem;
    line-height: 1.66;
  }

  .base-card:not(.has-image) {
    padding: 24px 20px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .base-card-media img,
  .base-card-scrim,
  .base-card-frame,
  .base-card-hairline,
  .base-card-cta-arrow {
    transition: none;
  }
}
</style>
