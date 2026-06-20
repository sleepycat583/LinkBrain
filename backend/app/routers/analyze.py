from fastapi import APIRouter

from app.schemas.analyze import NoteAnalyzeRequest, NoteAnalyzeResponse

router = APIRouter(tags=["analyze"])


@router.post("/notes/analyze", response_model=NoteAnalyzeResponse)
def analyze_note(payload: NoteAnalyzeRequest) -> NoteAnalyzeResponse:
    content = payload.content.strip()
    title = payload.title.strip()
    summary_source = title or content[:30] or "未命名笔记"

    return NoteAnalyzeResponse(
        summary=f"已完成对《{summary_source}》的基础分析。",
        tags=["MVP", "知识整理", "AI"],
        entities=[
            {"name": summary_source, "entity_type": "topic"},
            {"name": "Markdown", "entity_type": "concept"},
        ],
        relations=[
            {
                "source": summary_source,
                "target": "Markdown",
                "relation_type": "contains",
            }
        ],
        wiki_links=[f"[[{summary_source}]]", "[[Markdown]]"],
    )
