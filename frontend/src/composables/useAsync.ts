import { ref } from 'vue'
import { useAlertStore } from '@/stores/alert'

export interface UseAsyncOptions {
  // 성공 시 띄울 메시지. 없으면 성공 알림을 띄우지 않는다
  successMessage?: string
  // true면 실패해도 에러 알림을 띄우지 않는다
  silent?: boolean
  // false면 전체 화면 로딩 오버레이를 쓰지 않는다
  globalLoading?: boolean
}

export function useAsync<T>(fn: () => Promise<T>, opts: UseAsyncOptions = {}) {
  const alertStore = useAlertStore()
  const { successMessage, silent = false, globalLoading = true } = opts

  const data = ref<T | null>(null)
  const loading = ref(false)
  const error = ref<Error | null>(null)

  async function run() {
    loading.value = true
    error.value = null
    if (globalLoading) alertStore.startLoading()
    try {
      data.value = await fn()
      if (successMessage) alertStore.success(successMessage)
    } catch (e) {
      // 서버가 꺼져 있으면 fetch 자체가 TypeError를 던진다
      error.value = e instanceof Error ? e : new Error(String(e))
      if (!silent) {
        const message = e instanceof TypeError ? '서버에 연결할 수 없습니다.' : error.value.message
        alertStore.error(message)
      }
    } finally {
      loading.value = false
      if (globalLoading) alertStore.stopLoading()
    }
  }

  return { data, loading, error, run }
}
