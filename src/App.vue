<script setup>
import { computed } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import GroupHeader from './components/GroupHeader.vue'
import GroupFooter from './components/GroupFooter.vue'
import PremiumBackground from './components/PremiumBackground.vue'

const route = useRoute()
const hideChrome = computed(() => Boolean(route.meta?.hideChrome))
</script>

<template>
  <div class="group-app-shell" :class="{ 'is-landing': hideChrome }">
    <PremiumBackground v-if="!hideChrome" />
    <GroupHeader v-if="!hideChrome" />
    <main class="group-app-main" :class="{ 'no-header-offset': hideChrome }">
      <RouterView v-slot="{ Component, route: currentRoute }">
        <Transition name="ks-page-fade" mode="out-in">
          <component :is="Component" :key="currentRoute.fullPath" />
        </Transition>
      </RouterView>
    </main>
    <GroupFooter v-if="!hideChrome" />
  </div>
</template>

<style scoped>
.group-app-shell {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.group-app-main {
  position: relative;
  z-index: 1;
  flex: 1;
  padding-top: var(--header-offset, 94px);
}

.group-app-main.no-header-offset {
  padding-top: 0;
}

.ks-page-fade-enter-active {
  transition: opacity 0.28s cubic-bezier(0.16, 1, 0.3, 1), transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
}

.ks-page-fade-leave-active {
  transition: opacity 0.16s ease;
}

.ks-page-fade-enter-from {
  opacity: 0;
  transform: translate3d(0, 8px, 0);
}

.ks-page-fade-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .ks-page-fade-enter-active,
  .ks-page-fade-leave-active {
    transition: none;
  }

  .ks-page-fade-enter-from,
  .ks-page-fade-leave-to {
    opacity: 1;
    transform: none;
  }
}
</style>
