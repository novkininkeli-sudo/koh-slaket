<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps({
  options: {
    type: Array,
    default: () => [],
  },
  modelValue: {
    type: String,
    default: '',
  },
  ariaLabel: {
    type: String,
    default: 'Filter categories',
  },
  mobileLabel: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:modelValue'])

const dropdownOpen = ref(false)
const dropdownRef = ref(null)

const activeOption = computed(
  () => props.options.find((opt) => opt.id === props.modelValue) || props.options[0] || null,
)

function selectOption(id) {
  emit('update:modelValue', id)
  dropdownOpen.value = false
}

function handleDocumentClick(e) {
  if (!dropdownOpen.value) return
  if (dropdownRef.value && !dropdownRef.value.contains(e.target)) {
    dropdownOpen.value = false
  }
}

function handleKeydown(e) {
  if (e.key === 'Escape' && dropdownOpen.value) {
    dropdownOpen.value = false
  }
}

onMounted(() => {
  if (typeof document !== 'undefined') {
    document.addEventListener('click', handleDocumentClick)
    document.addEventListener('keydown', handleKeydown)
  }
})

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.removeEventListener('click', handleDocumentClick)
    document.removeEventListener('keydown', handleKeydown)
  }
})
</script>

<template>
  <div v-if="options.length" class="bcf-root">
    <!-- DESKTOP / TABLET: Clean Editorial Underline Tabs -->
    <div class="bcf-desktop-tabs" role="tablist" :aria-label="ariaLabel">
      <button
        v-for="opt in options"
        :key="opt.id"
        type="button"
        role="tab"
        class="bcf-tab"
        :class="{ active: opt.id === activeOption?.id }"
        :aria-selected="opt.id === activeOption?.id"
        @click="selectOption(opt.id)"
      >
        <span v-if="opt.prefix" class="bcf-tab-prefix">{{ opt.prefix }}</span>
        <span class="bcf-tab-label">{{ opt.label }}</span>
        <span v-if="opt.count !== undefined && opt.count !== null" class="bcf-tab-count">
          {{ opt.count }}
        </span>
      </button>
    </div>

    <!-- MOBILE (≤ 680px): Slim Open Editorial Underline Dropdown (Zero Boxy Borders) -->
    <div ref="dropdownRef" class="bcf-mobile-wrap">
      <button
        type="button"
        class="bcf-trigger"
        :class="{ open: dropdownOpen }"
        :aria-expanded="dropdownOpen"
        :aria-label="ariaLabel"
        @click="dropdownOpen = !dropdownOpen"
      >
        <span class="bcf-trigger-main">
          <span v-if="activeOption?.prefix" class="bcf-val-prefix">{{ activeOption.prefix }}</span>
          <span class="bcf-val-label">{{ activeOption?.label }}</span>
          <span
            v-if="activeOption?.count !== undefined && activeOption?.count !== null"
            class="bcf-val-count"
          >
            {{ activeOption.count }}
          </span>
        </span>

        <svg
          class="bcf-chevron"
          :class="{ rotated: dropdownOpen }"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          stroke-width="1.75"
          aria-hidden="true"
        >
          <path d="M5.5 7.75 10 12.25l4.5-4.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>

      <transition name="bcf-pop">
        <div v-if="dropdownOpen" class="bcf-menu" role="listbox" :aria-label="ariaLabel">
          <button
            v-for="opt in options"
            :key="opt.id"
            type="button"
            role="option"
            class="bcf-option"
            :class="{ active: opt.id === activeOption?.id }"
            :aria-selected="opt.id === activeOption?.id"
            @click="selectOption(opt.id)"
          >
            <span class="bcf-option-main">
              <span v-if="opt.prefix" class="bcf-option-prefix">{{ opt.prefix }}</span>
              <span class="bcf-option-label">{{ opt.label }}</span>
            </span>

            <span class="bcf-option-right">
              <span v-if="opt.count !== undefined && opt.count !== null" class="bcf-option-count">
                {{ opt.count }}
              </span>
              <svg
                v-if="opt.id === activeOption?.id"
                class="bcf-check"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                aria-hidden="true"
              >
                <path d="M4.5 10.5 8.25 14.25 15.5 6.75" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
          </button>
        </div>
      </transition>
    </div>
  </div>
</template>

<style scoped>
.bcf-root {
  margin-bottom: 24px;
}

/* DESKTOP EDITORIAL UNDERLINE TABS */
.bcf-desktop-tabs {
  display: flex;
  align-items: center;
  gap: clamp(18px, 2.4vw, 30px);
  border-bottom: 1px solid rgba(166, 124, 53, 0.28);
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.bcf-desktop-tabs::-webkit-scrollbar {
  display: none;
}

.bcf-tab {
  position: relative;
  flex-shrink: 0;
  white-space: nowrap;
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  border: none;
  background: transparent;
  padding: 4px 0 13px;
  font-size: 0.9rem;
  font-weight: 600;
  color: #6b5d62;
  transition: color 0.2s ease;
}

html[lang='km'] .bcf-tab {
  font-size: 0.94rem;
}

.bcf-tab::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background-color: rgba(166, 124, 53, 0.45);
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.2s ease;
}

.bcf-tab:hover {
  color: #481d29;
}

.bcf-tab:hover::after {
  transform: scaleX(1);
}

.bcf-tab.active {
  color: #481d29;
  font-weight: 700;
}

.bcf-tab.active::after {
  background-color: #a67c35;
  transform: scaleX(1);
}

.bcf-tab-prefix {
  font-family: var(--font-display-en);
  font-size: 0.76rem;
  font-weight: 700;
  color: #a67c35;
}

.bcf-tab-count {
  font-size: 0.74rem;
  font-weight: 700;
  color: #a67c35;
  font-variant-numeric: tabular-nums;
}

.bcf-tab.active .bcf-tab-count {
  color: #8c6623;
}

/* MOBILE SLIM EDITORIAL UNDERLINE DROPDOWN */
.bcf-mobile-wrap {
  display: none;
  position: relative;
}

.bcf-trigger {
  width: 100%;
  min-height: 46px;
  padding: 8px 2px 12px;
  border: none;
  border-bottom: 1.5px solid rgba(166, 124, 53, 0.55);
  border-radius: 0;
  background: transparent;
  color: #481d29;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  text-align: left;
  transition: border-color 0.22s ease;
}

.bcf-trigger.open {
  border-bottom-color: #a67c35;
}

.bcf-trigger-main {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
}

.bcf-val-prefix {
  font-family: var(--font-display-en);
  font-size: 0.8rem;
  font-weight: 700;
  color: #a67c35;
  flex-shrink: 0;
}

.bcf-val-label {
  font-family: var(--font-display-en);
  font-size: 1.18rem;
  font-weight: 700;
  color: #481d29;
  line-height: 1.3;
  letter-spacing: -0.01em;
}

html[lang='km'] .bcf-val-label {
  font-family: var(--font-body-km);
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0;
  line-height: 1.5;
}

.bcf-val-count {
  font-size: 0.78rem;
  font-weight: 700;
  color: #a67c35;
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
}

.bcf-chevron {
  width: 18px;
  height: 18px;
  color: #a67c35;
  flex-shrink: 0;
  transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
}

.bcf-chevron.rotated {
  transform: rotate(180deg);
}

.bcf-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  z-index: 40;
  border-radius: 8px;
  background: linear-gradient(180deg, #481d29 0%, #3a1520 100%);
  border: 1px solid rgba(212, 172, 94, 0.42);
  box-shadow: 0 20px 44px rgba(24, 9, 14, 0.34);
  padding: 6px;
  max-height: 60vh;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

.bcf-option {
  width: 100%;
  min-height: 44px;
  padding: 10px 14px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: #e2be76;
  font-size: 0.9rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  text-align: left;
  transition: background-color 0.16s ease, color 0.16s ease;
}

.bcf-option + .bcf-option {
  border-top: 1px solid rgba(212, 172, 94, 0.12);
}

.bcf-option:hover,
.bcf-option.active {
  background-color: rgba(212, 172, 94, 0.14);
  color: #f8e4b6;
}

.bcf-option-main {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
}

.bcf-option-prefix {
  font-family: var(--font-display-en);
  font-size: 0.74rem;
  color: rgba(212, 172, 94, 0.72);
  flex-shrink: 0;
}

.bcf-option-right {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.bcf-option-count {
  font-size: 0.76rem;
  font-weight: 700;
  color: rgba(226, 190, 118, 0.78);
  font-variant-numeric: tabular-nums;
}

.bcf-check {
  width: 16px;
  height: 16px;
  color: #f8e4b6;
}

.bcf-pop-enter-active,
.bcf-pop-leave-active {
  transition: opacity 0.2s ease, transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
}

.bcf-pop-enter-from,
.bcf-pop-leave-to {
  opacity: 0;
  transform: translate3d(0, -6px, 0);
}

@media (max-width: 680px) {
  .bcf-desktop-tabs {
    display: none;
  }

  .bcf-mobile-wrap {
    display: block;
  }
}
</style>
