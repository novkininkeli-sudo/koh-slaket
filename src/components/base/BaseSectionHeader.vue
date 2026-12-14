<script setup>
import BaseIcon from './BaseIcon.vue'

defineProps({
  title: {
    type: String,
    required: true,
  },
  eyebrow: {
    type: String,
    default: '',
  },
  lead: {
    type: String,
    default: '',
  },
  variant: {
    type: String,
    default: 'eyebrow',
    validator: (val) => ['eyebrow', 'ornament'].includes(val),
  },
  align: {
    type: String,
    default: 'left',
    validator: (val) => ['left', 'center'].includes(val),
  },
})
</script>

<template>
  <header
    v-if="variant === 'ornament'"
    class="base-section-header variant-ornament"
  >
    <div class="base-ornament-row">
      <BaseIcon name="ornament" class="base-header-ornament" />
      <h2>{{ title }}</h2>
      <BaseIcon name="ornament" class="base-header-ornament" />
    </div>
    <p v-if="lead" class="base-header-lead">{{ lead }}</p>
  </header>

  <div
    v-else
    class="base-section-header variant-eyebrow"
    :class="{ 'align-center': align === 'center' }"
  >
    <span v-if="eyebrow" class="eyebrow">{{ eyebrow }}</span>
    <h2>{{ title }}</h2>
    <p v-if="lead" class="base-header-lead">{{ lead }}</p>
  </div>
</template>

<style scoped>
/* ORNAMENT VARIANT (Koh Slakèt editorial brand story header) */
.base-section-header.variant-ornament {
  text-align: center;
  margin: 0 auto 48px;
}

.base-ornament-row {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  max-width: 100%;
}

.base-header-ornament {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
  color: var(--site-cta-bg);
}

.base-section-header.variant-ornament h2 {
  font-family: var(--font-display-en);
  font-size: clamp(1.55rem, 2.5vw, 2.2rem);
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--site-primary);
  line-height: 1.2;
}

html[lang='km'] .base-section-header.variant-ornament h2 {
  font-family: var(--font-display-km);
  font-size: clamp(1.45rem, 2.4vw, 1.95rem);
  font-weight: 400;
  letter-spacing: 0;
  text-transform: none;
  line-height: 1.48;
}

/* EYEBROW VARIANT (Legacy group pages & section heads) */
.base-section-header.variant-eyebrow {
  margin-bottom: 38px;
}

.base-section-header.variant-eyebrow.align-center {
  text-align: center;
}

.base-section-header.variant-eyebrow h2 {
  font-size: clamp(1.85rem, 3.2vw, 2.55rem);
  margin-top: 10px;
  color: var(--brand-burgundy);
}

.base-header-lead {
  max-width: 680px;
  margin-top: 10px;
  font-size: 0.96rem;
  color: var(--site-ink-muted, var(--brand-charcoal-muted));
}

.base-section-header.variant-ornament .base-header-lead,
.base-section-header.variant-eyebrow.align-center .base-header-lead {
  margin-left: auto;
  margin-right: auto;
}

@media (max-width: 768px) {
  .base-section-header.variant-ornament {
    margin-bottom: 32px;
  }
}

@media (max-width: 480px) {
  .base-ornament-row {
    gap: 10px;
  }

  .base-header-ornament {
    width: 12px;
    height: 12px;
  }

  .base-section-header.variant-ornament h2 {
    font-size: clamp(1.32rem, 5.4vw, 1.55rem);
  }

  html[lang='km'] .base-section-header.variant-ornament h2 {
    font-size: clamp(1.25rem, 5vw, 1.48rem);
  }

  .base-section-header.variant-eyebrow {
    margin-bottom: 28px;
  }

  .base-section-header.variant-eyebrow h2 {
    font-size: clamp(1.5rem, 5.8vw, 1.85rem);
  }
}
</style>
