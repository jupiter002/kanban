import { fetchJson } from "@/api/client"
import type { BoardRequest, BoardResponse } from "@/types/board"

const BASE_URL = '/api/boards'

export function getBoards() {
    return fetchJson<BoardResponse[]>(BASE_URL)
}

export function createBoard(request: BoardRequest){
    return fetchJson<BoardResponse>(BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request)
    })
}

export function updateBoard(id:number, request: BoardRequest){
    return fetchJson<BoardResponse>(BASE_URL + `/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request)
    })
}

export function deleteBoard(id: number){
    return fetchJson<void>(BASE_URL + `/${id}`, {
        method: 'DELETE'
    })
}