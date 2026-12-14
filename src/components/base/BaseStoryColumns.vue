<script setup>
import { computed } from 'vue'
import { useLanguage } from '@/composables/useLanguage'
import { balanceStoryColumns } from '@/utils/format'

const props = defineProps({
  section: {
    type: Object,
    required: true,
  },
  detailed: {
    type: Boolean,
    default: false,
  },
})

const { t } = useLanguage()
const columns = computed(() => balanceStoryColumns(props.section, t))
</script>

<template>
  <div class="base-story-grid" :class="{ detailed }">
    <div class="base-story-col">
      <p
        v-for="(para, pIdx) in columns.left"
        :key="`left-${pIdx}`"
        class="base-story-p"
      >
        {{ t(para) }}
      </p>
    </div>
    <div class="base-story-col">
      <p
        v-for="(para, pIdx) in columns.right"
        :key="`right-${pIdx}`"
        class="base-story-p"
      >
        {{ t(para) }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.base-story-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px clamp(40px, 5.5vw, 76px);
  max-width: 1020px;
  margin: 0 auto;
}

.base-story-col {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.base-story-p {
  font-size: 0.96rem;
  font-weight: 400;
  line-height: 1.88;
  color: color-mix(in oklab, var(--site-primary) 86%, var(--site-ink));
  text-align: left;
}

html[lang='km'] .base-story-p {
  font-size: 0.98rem;
  line-height: 2;
}

@media (max-width: 768px) {
  .base-story-grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .base-story-col {
    gap: 16px;
  }

  .base-story-p {
    font-size: 0.93rem;
    line-height: 1.78;
  }

  html[lang='km'] .base-story-p {
    font-size: 0.94rem;
    line-height: 1.92;
  }
}
</style>
