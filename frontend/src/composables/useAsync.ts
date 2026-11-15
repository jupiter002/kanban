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

const STATUS_MESSAGES: Record<number, string> = {
  400: '잘못된 요청입니다.',
  401: '로그인이 필요합니다.',
  403: '권한이 없습니다.',
  404: '요청한 데이터를 찾을 수 없습니다.',
  500: '서버에 오류가 발생했습니다.',
}

export class HttpError extends Error {
  status: number

  constructor(status: number) {
    super(STATUS_MESSAGES[status] ?? `요청에 실패했습니다. (HTTP ${status})`)
    this.status = status
  }
}

// fetch 후 응답 상태를 확인하고 JSON으로 변환한다
export async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, init)
  if (!response.ok) throw new HttpError(response.status)
  return response.json()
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
