<script setup lang="ts">
import { useAlertStore } from '@/stores/alert'
import AlertItem from './AlertItem.vue'

const alertStore = useAlertStore()
</script>

<template>
  <!-- 부모 요소의 overflow, z-index 영향을 받지 않도록 body 바로 아래에 렌더링 -->
  <Teleport to="body">
    <TransitionGroup name="alert" tag="div" class="alert-container">
      <AlertItem
        v-for="a in alertStore.alerts"
        :key="a.id"
        :alert="a"
        @close="alertStore.dismiss"
      />
    </TransitionGroup>
  </Teleport>
</template>

<style scoped>
.alert-container {
  position: fixed;
  top: 1rem;
  right: 1rem;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.alert-enter-active,
.alert-leave-active {
  transition: all 0.3s ease;
}

.alert-enter-from,
.alert-leave-to {
  opacity: 0;
  transform: translateX(100%);
}
</style>
