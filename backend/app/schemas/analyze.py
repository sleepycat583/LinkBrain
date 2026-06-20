from pydantic import BaseModel, Field


class NoteAnalyzeRequest(BaseModel):
    title: str = Field(default="", description="笔记标题")
    content: str = Field(..., description="Markdown 笔记内容")


class EntityItem(BaseModel):
    name: str
    entity_type: str


class RelationItem(BaseModel):
    source: str
    target: str
    relation_type: str


class NoteAnalyzeResponse(BaseModel):
    summary: str
    tags: list[str]
    entities: list[EntityItem]
    relations: list[RelationItem]
    wiki_links: list[str]
