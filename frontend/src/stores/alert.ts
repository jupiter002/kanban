import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { Alert, AlertOptions, AlertType } from '@/types/alert'

const DEFAULT_DURATION = 3000
const MAX_ALERTS = 5

export const useAlertStore = defineStore('alert', () => {
  // ── state ──
  const alerts = ref<Alert[]>([])
  // 동시에 진행 중인 요청 수. boolean이 아닌 숫자로 세야 요청이 겹쳐도 로딩이 일찍 꺼지지 않는다
  const loadingCount = ref(0)

  // ── getter ──
  const isLoading = computed(() => loadingCount.value > 0)

  // ── action ──
  let nextId = 0

  function show(type: AlertType, message: string, options: AlertOptions = {}) {
    const id = nextId++
    const duration = options.duration ?? DEFAULT_DURATION

    alerts.value.push({ id, type, message, title: options.title, duration })
    // 최대 개수를 넘으면 가장 오래된 것부터 제거
    if (alerts.value.length > MAX_ALERTS) alerts.value.shift()

    if (duration > 0) setTimeout(() => dismiss(id), duration)
    return id
  }

  function dismiss(id: number) {
    alerts.value = alerts.value.filter((a) => a.id !== id)
  }

  function clear() {
    alerts.value = []
  }

  const success = (message: string, options?: AlertOptions) => show('success', message, options)
  const info = (message: string, options?: AlertOptions) => show('info', message, options)
  const warning = (message: string, options?: AlertOptions) => show('warning', message, options)
  // 에러는 사용자가 읽을 수 있도록 기본적으로 자동으로 닫지 않는다
  const error = (message: string, options?: AlertOptions) =>
    show('error', message, { duration: 0, ...options })

  function startLoading() {
    loadingCount.value++
  }

  function stopLoading() {
    loadingCount.value = Math.max(0, loadingCount.value - 1)
  }

  return {
    alerts,
    isLoading,
    show,
    dismiss,
    clear,
    success,
    info,
    warning,
    error,
    startLoading,
    stopLoading,
  }
})
