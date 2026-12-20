const STATUS_MESSAGES: Record<number, string> = {
  400: '잘못된 요청입니다.',
  401: '로그인이 필요합니다.',
  403: '권한이 없습니다.',
  404: '요청한 데이터를 찾을 수 없습니다.',
  500: '서버에 오류가 발생했습니다.',
}

export class HttpError extends Error {
  status: number

  constructor(status: number, detail?: string) {
    super(detail?.trim() || STATUS_MESSAGES[status] || `요청에 실패했습니다. (HTTP ${status})`)
    this.status = status
  }
}

// fetch 후 응답 상태를 확인하고 JSON으로 변환한다
export async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, init)
  if (!response.ok) {
    let detail: string | undefined
    try {
      const body = await response.json()
      detail = body.detail
    } catch {}
    throw new HttpError(response.status, detail)
  }
  if (response.status === 204) return undefined as T
  return response.json()
}
