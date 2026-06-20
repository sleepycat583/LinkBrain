export type AnalyzeEntity = {
  name: string
  entity_type: string
}

export type AnalyzeRelation = {
  source: string
  target: string
  relation_type: string
}

export type AnalyzeResponse = {
  summary: string
  tags: string[]
  entities: AnalyzeEntity[]
  relations: AnalyzeRelation[]
  wiki_links: string[]
}

export type NoteItem = {
  id: number
  title: string
  content: string
  summary: string
  created_at?: string | null
  updated_at?: string | null
}

export type NoteListResponse = {
  items: NoteItem[]
}

export type NoteDetailResponse = NoteItem
