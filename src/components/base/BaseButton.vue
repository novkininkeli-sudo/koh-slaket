<script setup>
import { computed } from 'vue'
import { isExternalUrl } from '@/utils/navigation'
import BaseLink from './BaseLink.vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (val) =>
      [
        'primary',
        'primary-on-dark',
        'outline',
        'ghost',
        'story',
        'hero',
        'burgundy',
        'gold',
        'outline-burgundy',
      ].includes(val),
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
  type: {
    type: String,
    default: 'button',
  },
  arrow: {
    type: Boolean,
    default: false,
  },
  back: {
    type: Boolean,
    default: false,
  },
})

const isLink = computed(() => Boolean(props.to || props.href))
const isExternal = computed(() => Boolean(props.external || props.href || isExternalUrl(props.to)))
</script>

<template>
  <BaseLink
    v-if="isLink"
    :to="to"
    :href="href"
    :external="external"
    class="base-btn"
    :class="`variant-${variant}`"
  >
    <span v-if="back" class="base-btn-back" aria-hidden="true">←</span>
    <slot />
    <span v-if="arrow" class="base-btn-arrow" aria-hidden="true">{{ isExternal ? '↗' : '→' }}</span>
  </BaseLink>
  <button
    v-else
    :type="type"
    class="base-btn"
    :class="`variant-${variant}`"
  >
    <span v-if="back" class="base-btn-back" aria-hidden="true">←</span>
    <slot />
    <span v-if="arrow" class="base-btn-arrow" aria-hidden="true">→</span>
  </button>
</template>

<style scoped>
.base-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 999px;
  border: 1.5px solid transparent;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    filter 0.2s ease;
}

.base-btn-arrow,
.base-btn-back {
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}

.base-btn:hover .base-btn-arrow {
  transform: translateX(3px);
}

.base-btn:hover .base-btn-back {
  transform: translateX(-3px);
}

.base-btn.variant-primary {
  padding: 11px 24px;
  border-radius: 10px;
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.015em;
  background-color: var(--site-cta-bg);
  color: var(--site-cta-ink);
  border-color: var(--site-cta-bg);
}

.base-btn.variant-primary:hover {
  transform: translateY(-1.5px);
  box-shadow: 0 8px 22px rgba(72, 29, 41, 0.2);
}

.base-btn.variant-primary-on-dark {
  padding: 11px 24px;
  border-radius: 10px;
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.015em;
  background-color: var(--site-cta-on-dark-bg);
  color: var(--site-cta-on-dark-ink);
  border-color: var(--site-cta-on-dark-bg);
}

.base-btn.variant-primary-on-dark:hover {
  transform: translateY(-1.5px);
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.22);
}

.base-btn.variant-outline {
  padding: 11px 22px;
  border-radius: 10px;
  font-size: 0.85rem;
  font-weight: 600;
  background-color: transparent;
  color: var(--site-primary);
  border: 1px solid color-mix(in oklab, var(--site-primary) 28%, transparent);
}

.base-btn.variant-outline:hover {
  transform: translateY(-1.5px);
  background-color: var(--site-cta-bg);
  border-color: var(--site-cta-bg);
  color: var(--site-cta-ink);
}

.base-btn.variant-ghost {
  padding: 10px 16px;
  border-radius: 10px;
  border: none;
  background-color: transparent;
  color: var(--site-ink-muted, #5a5256);
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.01em;
}

.base-btn.variant-ghost .base-btn-back {
  color: var(--site-accent, #a67c35);
}

.base-btn.variant-ghost:hover {
  background-color: var(--site-alt-bg, #f7f2e8);
  color: var(--site-primary, #481d29);
  transform: none;
}

.base-btn.variant-story {
  padding: 10px 28px;
  font-size: 0.84rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  background-color: var(--site-cta-bg);
  color: var(--site-cta-ink);
}

.base-btn.variant-story:hover {
  background-color: var(--site-primary);
  transform: translateY(-1px);
}

.base-btn.variant-story:focus-visible {
  outline: 2px solid var(--site-primary);
  outline-offset: 2px;
}

.base-btn.variant-hero {
  padding: 10px 26px;
  font-size: 0.84rem;
  font-weight: 700;
  letter-spacing: 0.01em;
  background-color: var(--site-accent-on-dark);
  color: #272024;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.22);
}

.base-btn.variant-hero:hover {
  transform: translateY(-1px);
  filter: brightness(1.06);
}

.base-btn.variant-hero:focus-visible {
  outline: 2px solid #ffffff;
  outline-offset: 2px;
}

.base-btn.variant-burgundy {
  padding: 13px 26px;
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  background-color: var(--brand-burgundy-deep);
  color: #ffffff;
  border-color: var(--brand-burgundy-deep);
}

.base-btn.variant-burgundy:hover {
  transform: translateY(-2px);
  background-color: var(--brand-burgundy);
  border-color: var(--brand-burgundy);
  box-shadow: 0 10px 24px rgba(38, 11, 20, 0.24);
}

.base-btn.variant-gold {
  padding: 13px 26px;
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  background-color: var(--brand-gold-btn);
  color: var(--brand-burgundy-deep);
  border-color: var(--brand-gold-btn);
}

.base-btn.variant-gold:hover {
  transform: translateY(-2px);
  background-color: var(--brand-gold-light);
  border-color: var(--brand-gold-light);
  color: var(--brand-burgundy-deep);
  box-shadow: 0 10px 24px rgba(229, 184, 92, 0.34);
}

.base-btn.variant-outline-burgundy {
  padding: 13px 26px;
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  background-color: #ffffff;
  color: var(--brand-burgundy-deep);
  border-color: var(--brand-burgundy);
}

.base-btn.variant-outline-burgundy:hover {
  transform: translateY(-2px);
  background-color: var(--brand-burgundy-deep);
  border-color: var(--brand-burgundy-deep);
  color: #ffffff;
}
</style>
