from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.core.database import Base, engine
from app.routers.analyze import router as analyze_router
from app.routers.health import router as health_router
from app.routers.notes import router as notes_router
from app.models import association, entity, note, relation, sync_record, tag  # noqa: F401


app = FastAPI(title=settings.app_name)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router, prefix=settings.api_prefix)
app.include_router(analyze_router, prefix=settings.api_prefix)
app.include_router(notes_router, prefix=settings.api_prefix)


@app.on_event("startup")
def create_tables() -> None:
    Base.metadata.create_all(bind=engine)
