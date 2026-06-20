from datetime import datetime

from pydantic import BaseModel, Field

from app.schemas.analyze import EntityItem, RelationItem


class NoteCreateRequest(BaseModel):
    title: str = Field(default="", description="笔记标题")
    content: str = Field(..., description="Markdown 笔记内容")
    summary: str = Field(default="", description="笔记摘要")
    tags: list[str] = Field(default_factory=list, description="标签列表")
    entities: list[EntityItem] = Field(default_factory=list, description="知识点列表")
    relations: list[RelationItem] = Field(default_factory=list, description="关系列表")


class NoteReadItem(BaseModel):
    id: int
    title: str
    content: str
    summary: str
    created_at: datetime | None = None
    updated_at: datetime | None = None


class NoteListResponse(BaseModel):
    items: list[NoteReadItem]


class NoteCreateResponse(NoteReadItem):
    tags: list[str]
    entities: list[EntityItem]
    relations: list[RelationItem]