from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.association import note_entities, note_tags
from app.models.entity import Entity
from app.models.note import Note
from app.models.relation import Relation
from app.models.tag import Tag
from app.schemas.note import NoteCreateRequest, NoteCreateResponse, NoteListResponse, NoteReadItem

router = APIRouter(tags=["notes"])


@router.post("/notes", response_model=NoteCreateResponse)
def create_note(payload: NoteCreateRequest, db: Session = Depends(get_db)) -> NoteCreateResponse:
    note = Note(title=payload.title.strip(), content=payload.content.strip(), summary=payload.summary.strip())
    db.add(note)
    db.flush()

    tag_names = []
    for tag_name in dict.fromkeys(tag.strip() for tag in payload.tags if tag.strip()):
        tag = db.scalar(select(Tag).where(Tag.name == tag_name))
        if tag is None:
            tag = Tag(name=tag_name)
            db.add(tag)
            db.flush()
        db.execute(note_tags.insert().values(note_id=note.id, tag_id=tag.id))
        tag_names.append(tag.name)

    entity_items = []
    for entity_item in payload.entities:
        name = entity_item.name.strip()
        entity_type = entity_item.entity_type.strip()
        if not name or not entity_type:
            continue
        entity = db.scalar(select(Entity).where(Entity.name == name, Entity.entity_type == entity_type))
        if entity is None:
            entity = Entity(name=name, entity_type=entity_type)
            db.add(entity)
            db.flush()
        db.execute(note_entities.insert().values(note_id=note.id, entity_id=entity.id))
        entity_items.append(entity_item)

    relation_items = []
    for relation_item in payload.relations:
        db.add(
            Relation(
                source=relation_item.source.strip(),
                target=relation_item.target.strip(),
                relation_type=relation_item.relation_type.strip(),
            )
        )
        relation_items.append(relation_item)

    db.commit()
    db.refresh(note)

    return NoteCreateResponse(
        id=note.id,
        title=note.title,
        content=note.content,
        summary=note.summary,
        created_at=note.created_at,
        updated_at=note.updated_at,
        tags=tag_names,
        entities=entity_items,
        relations=relation_items,
    )


@router.get("/notes", response_model=NoteListResponse)
def list_notes(db: Session = Depends(get_db)) -> NoteListResponse:
    notes = db.scalars(select(Note).where(Note.deleted_at.is_(None)).order_by(Note.created_at.desc())).all()
    return NoteListResponse(
        items=[
            NoteReadItem(
                id=note.id,
                title=note.title,
                content=note.content,
                summary=note.summary,
                created_at=note.created_at,
                updated_at=note.updated_at,
            )
            for note in notes
        ]
    )


@router.get("/notes/{note_id}", response_model=NoteReadItem)
def get_note(note_id: int, db: Session = Depends(get_db)) -> NoteReadItem:
    note = db.scalar(select(Note).where(Note.id == note_id, Note.deleted_at.is_(None)))
    if note is None:
        raise HTTPException(status_code=404, detail="Note not found")

    return NoteReadItem(
        id=note.id,
        title=note.title,
        content=note.content,
        summary=note.summary,
        created_at=note.created_at,
        updated_at=note.updated_at,
    )