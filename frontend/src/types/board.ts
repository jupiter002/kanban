export interface BoardResponse {
  id: number
  title: string
  description: string | null
  createdAt: string
  updatedAt: string
}

export interface BoardRequest {
  title: string
  description: string | null
}
