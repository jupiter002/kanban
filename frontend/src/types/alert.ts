export type AlertType = 'success' | 'error' | 'warning' | 'info'

export interface Alert {
  id: number
  type: AlertType
  message: string
  title?: string
  // 자동으로 사라지기까지의 시간(ms). 0이면 사용자가 닫을 때까지 유지
  duration: number
}

export interface AlertOptions {
  title?: string
  duration?: number
}
