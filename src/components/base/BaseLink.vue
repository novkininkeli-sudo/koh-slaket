<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { isExternalUrl } from '@/utils/navigation'

const props = defineProps({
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
})

const isExternal = computed(() => Boolean(props.external || props.href || isExternalUrl(props.to)))
const externalHref = computed(() => props.href || (typeof props.to === 'string' ? props.to : '#'))
</script>

<template>
  <a
    v-if="isExternal"
    :href="externalHref"
    target="_blank"
    rel="noopener noreferrer"
  >
    <slot />
  </a>
  <RouterLink v-else :to="to || '/'">
    <slot />
  </RouterLink>
</template>
