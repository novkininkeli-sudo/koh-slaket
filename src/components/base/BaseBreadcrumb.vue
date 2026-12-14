<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  items: {
    type: Array,
    required: true,
  },
  variant: {
    type: String,
    default: 'dark',
    validator: (val) => ['dark', 'light'].includes(val),
  },
})
</script>

<template>
  <nav class="base-breadcrumb" :class="`variant-${variant}`" aria-label="Breadcrumb">
    <template v-for="(item, idx) in items" :key="idx">
      <span v-if="idx > 0" aria-hidden="true">/</span>
      <RouterLink v-if="item.to && idx < items.length - 1" :to="item.to">
        {{ item.label }}
      </RouterLink>
      <span v-else>{{ item.label }}</span>
    </template>
  </nav>
</template>

<style scoped>
.base-breadcrumb {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 0.84rem;
  font-weight: 600;
  margin-bottom: 14px;
}

.base-breadcrumb.variant-dark {
  color: var(--site-accent-on-dark, rgba(255, 255, 255, 0.9));
}

.base-breadcrumb.variant-dark a:hover {
  color: var(--brand-gold-light, #ffffff);
  opacity: 0.92;
}

.base-breadcrumb.variant-light {
  color: var(--site-ink-muted, var(--brand-charcoal-muted));
}

.base-breadcrumb.variant-light a:hover {
  color: var(--site-primary, var(--brand-burgundy-deep));
}
</style>
