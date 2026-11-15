<script setup lang="ts">
import type { Alert } from '@/types/alert'

// 템플릿에서만 쓰므로 변수에 담지 않는다
defineProps<{ alert: Alert }>()
const emit = defineEmits<{ close: [id: number] }>()

const icons = { success: '✔', error: '✖', warning: '!', info: 'i' }
</script>

<template>
  <div
    :class="['alert', `alert--${alert.type}`]"
    :role="alert.type === 'error' ? 'alert' : 'status'"
  >
    <span class="alert__icon">{{ icons[alert.type] }}</span>
    <div class="alert__body">
      <strong v-if="alert.title" class="alert__title">{{ alert.title }}</strong>
      <p class="alert__message">{{ alert.message }}</p>
    </div>
    <button class="alert__close" aria-label="닫기" @click="emit('close', alert.id)">×</button>
  </div>
</template>

<style scoped>
.alert {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  width: 320px;
  padding: 0.75rem 1rem;
  border-left: 4px solid var(--alert-color);
  border-radius: 6px;
  background: var(--color-background);
  color: var(--color-text);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.alert--success {
  --alert-color: #2e9e5b;
}
.alert--error {
  --alert-color: #d64545;
}
.alert--warning {
  --alert-color: #d99a1e;
}
.alert--info {
  --alert-color: #3b7dd8;
}

.alert__icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 50%;
  background: var(--alert-color);
  color: #fff;
  font-size: 0.8rem;
  font-weight: bold;
}

.alert__body {
  flex: 1;
  min-width: 0;
}

.alert__title {
  display: block;
  color: var(--color-heading);
}

.alert__message {
  margin: 0;
  word-break: break-word;
}

.alert__close {
  border: none;
  background: none;
  color: var(--color-text);
  font-size: 1.2rem;
  line-height: 1;
  cursor: pointer;
}
</style>
