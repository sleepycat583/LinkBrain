from dataclasses import dataclass
import os


@dataclass(frozen=True)
class Settings:
    app_name: str = "Smart Markdown Knowledge Base"
    api_prefix: str = ""
    database_url: str = os.getenv("DATABASE_URL", "sqlite:///./smart_mdkb.db")


settings = Settings()
