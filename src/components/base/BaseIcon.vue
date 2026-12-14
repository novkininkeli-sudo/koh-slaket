<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: {
    type: String,
    required: true,
  },
  size: {
    type: [Number, String],
    default: null,
  },
})

const ICON_CONFIG = {
  'hub-grid': { viewBox: '0 0 16 16', fill: 'currentColor' },
  'chevron-down': { viewBox: '0 0 12 12', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.7' },
  'chevron-left': { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.75' },
  'chevron-right': { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.75' },
  'arrow-right': { viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' },
  ornament: { viewBox: '0 0 20 20', fill: 'currentColor' },
  'value-harmony': {
    viewBox: '0 0 32 32',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '1.45',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
  },
  'value-heritage': {
    viewBox: '0 0 32 32',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '1.45',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
  },
  'value-care': {
    viewBox: '0 0 32 32',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '1.45',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
  },
  'value-integrity': {
    viewBox: '0 0 32 32',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '1.45',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
  },
  'value-creativity': {
    viewBox: '0 0 32 32',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '1.45',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
  },
  'value-learning': {
    viewBox: '0 0 32 32',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '1.45',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
  },
}

const svgAttrs = computed(() => ICON_CONFIG[props.name] || { viewBox: '0 0 24 24', fill: 'none' })

const sizeStyle = computed(() => {
  if (props.size === null || props.size === '') return undefined
  const val = typeof props.size === 'number' ? `${props.size}px` : props.size
  return { width: val, height: val }
})
</script>

<template>
  <svg v-bind="svgAttrs" :style="sizeStyle" aria-hidden="true">
    <template v-if="name === 'hub-grid'">
      <rect x="1.5" y="1.5" width="5" height="5" rx="1.4" />
      <rect x="9.5" y="1.5" width="5" height="5" rx="1.4" />
      <rect x="1.5" y="9.5" width="5" height="5" rx="1.4" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="1.4" />
    </template>

    <path
      v-else-if="name === 'chevron-down'"
      d="M2.5 4.5L6 8l3.5-3.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />

    <path
      v-else-if="name === 'chevron-left'"
      d="M15.5 4.5L8 12l7.5 7.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />

    <path
      v-else-if="name === 'chevron-right'"
      d="M8.5 4.5L16 12l-7.5 7.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />

    <path
      v-else-if="name === 'arrow-right'"
      d="M3.5 8h9M8.5 3.5L13 8l-4.5 4.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />

    <template v-else-if="name === 'ornament'">
      <circle cx="10" cy="4.2" r="2.6" />
      <circle cx="15.8" cy="10" r="2.6" />
      <circle cx="10" cy="15.8" r="2.6" />
      <circle cx="4.2" cy="10" r="2.6" />
      <circle cx="10" cy="10" r="1.4" />
    </template>

    <!-- Core Value Icons -->
    <template v-else-if="name === 'value-harmony'">
      <circle cx="12.5" cy="16" r="7.5" />
      <circle cx="19.5" cy="16" r="7.5" />
      <circle cx="16" cy="16" r="1.5" />
    </template>

    <template v-else-if="name === 'value-heritage'">
      <path d="M16 5c2.8 4.2 3.4 8.5 0 13.5-3.4-5-2.8-9.3 0-13.5Z" />
      <path d="M16 18.5c-4.5-1.4-7.5-4.4-8.5-8.5 3.8.6 6.5 2.5 8.5 6" />
      <path d="M16 18.5c4.5-1.4 7.5-4.4 8.5-8.5-3.8.6-6.5 2.5-8.5 6" />
      <path d="M7 22.5h18M9.5 26h13" />
    </template>

    <template v-else-if="name === 'value-care'">
      <path d="M16 15.5c-2.2-2.2-5.2-1.8-5.2 1.1 0 2.5 5.2 5.4 5.2 5.4s5.2-2.9 5.2-5.4c0-2.9-3-3.3-5.2-1.1Z" />
      <path d="M5.5 21.5l3.5-3.5c1.1-1.1 2.7-1.1 3.8 0l2 2" />
      <path d="M26.5 21.5L23 18c-1.1-1.1-2.7-1.1-3.8 0l-2 2" />
      <path d="M5.5 24.5h21" />
    </template>

    <template v-else-if="name === 'value-integrity'">
      <path d="M16 5.5v20M11 25.5h10M7 10.5h18" />
      <path d="M7 10.5l-3 7h6l-3-7ZM25 10.5l-3 7h6l-3-7Z" />
      <path d="M4 17.5a3 3 0 0 0 6 0M22 17.5a3 3 0 0 0 6 0" />
    </template>

    <template v-else-if="name === 'value-creativity'">
      <path d="M12.5 22.5h7M13.5 25.5h5" />
      <path d="M12 19.5c0-1.9-2.5-3.2-2.5-6.2a6.5 6.5 0 1 1 13 0c0 3-2.5 4.3-2.5 6.2H12Z" />
      <path d="M16 4V2.5M6.5 13H5M27 13h-1.5M9 6.5L7.9 5.4M23 6.5l1.1-1.1" />
    </template>

    <template v-else-if="name === 'value-learning'">
      <path d="M16 11.5c-2.8-1.6-6.5-1.8-10-.5v13.5c3.5-1.2 7.2-1 10 .8 2.8-1.8 6.5-2 10-.8V11c-3.5-1.3-7.2-1.1-10 .5Z" />
      <path d="M16 11.5v13.8M16 4.5v3.5M14.2 6.2L16 4.5l1.8 1.7" />
    </template>
  </svg>
</template>
