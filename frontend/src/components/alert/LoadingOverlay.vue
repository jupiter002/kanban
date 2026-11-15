<script setup lang="ts">
import { ref, watch } from 'vue'
import { useAlertStore } from '@/stores/alert'

// 짧게 끝나는 요청에서 스피너가 깜빡이지 않도록 이 시간 이상 걸릴 때만 표시
const SHOW_DELAY = 200

const alertStore = useAlertStore()
const visible = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

watch(
  () => alertStore.isLoading,
  (loading) => {
    clearTimeout(timer)
    if (loading) timer = setTimeout(() => (visible.value = true), SHOW_DELAY)
    else visible.value = false
  },
)
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="visible" class="overlay" role="status" aria-label="불러오는 중">
        <div class="spinner" />
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  z-index: 999;
  display: grid;
  place-items: center;
  background: rgba(0, 0, 0, 0.3);
}

.spinner {
  width: 48px;
  height: 48px;
  border: 4px solid rgba(255, 255, 255, 0.4);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
