import type { AnalyzeResponse, NoteDetailResponse, NoteItem, NoteListResponse } from '../types'

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8000'

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  })

  if (!response.ok) {
    throw new Error(`请求失败：${response.status}`)
  }

  return response.json() as Promise<T>
}

export function analyzeNote(payload: { title: string; content: string }): Promise<AnalyzeResponse> {
  return requestJson<AnalyzeResponse>('/notes/analyze', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function createNote(payload: {
  title: string
  content: string
  summary: string
  tags: string[]
  entities: { name: string; entity_type: string }[]
  relations: { source: string; target: string; relation_type: string }[]
}): Promise<NoteItem> {
  return requestJson<NoteItem>('/notes', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function fetchNotes(): Promise<NoteListResponse> {
  return requestJson<NoteListResponse>('/notes')
}

export function fetchNoteById(noteId: number): Promise<NoteDetailResponse> {
  return requestJson<NoteDetailResponse>(`/notes/${noteId}`)
}
