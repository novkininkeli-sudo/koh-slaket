<script setup>
import { RouterView } from 'vue-router'
import GroupHeader from './components/GroupHeader.vue'
import GroupFooter from './components/GroupFooter.vue'
</script>

<template>
  <div class="group-app-shell">
    <GroupHeader />
    <main class="group-app-main">
      <RouterView />
    </main>
    <GroupFooter />
  </div>
</template>

<style scoped>
.group-app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.group-app-main {
  flex: 1;
  padding-top: var(--header-offset, 94px);
}
</style>
