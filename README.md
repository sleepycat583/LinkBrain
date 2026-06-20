<h1 align="center">
  <img src="https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/brain.svg" width="32" style="vertical-align: middle" />
  LinkBrain
</h1>

<p align="center">
  <b>Smart Markdown Knowledge Base</b><br/>
  AI-powered personal knowledge management — write raw notes, let AI organize them into a structured knowledge graph.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/status-MVP-blue" alt="MVP" />
  <img src="https://img.shields.io/badge/license-MIT-green" alt="MIT" />
  <img src="https://img.shields.io/badge/python-3.11+-3178C6?logo=python" alt="Python" />
  <img src="https://img.shields.io/badge/react-18-61DAFB?logo=react" alt="React" />
  <img src="https://img.shields.io/badge/fastapi-0.115-009688?logo=fastapi" alt="FastAPI" />
</p>

---

## What is LinkBrain?

LinkBrain is a **personal knowledge management system** that turns raw Markdown notes into a structured, searchable, visual knowledge network.

Instead of just saving files, LinkBrain **auto-analyzes** every note through LLM — extracting summaries, tags, entities, and relationships — then builds a **knowledge graph** connecting everything.

Think: **Obsidian meets AI organization, with graph visualization built in.**

---

## Core Workflow

```
Write Markdown  →  AI Analysis  →  Structured Storage  →  Knowledge Graph
```

1. **Input** — Write notes in the web editor
2. **Analyze** — LLM extracts summary, tags, entities, and cross-links
3. **Store** — Everything saved to a relational database (SQLite dev / PostgreSQL prod)
4. **Explore** — Browse notes, filter by tags, visualize the knowledge graph

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18 + TypeScript + Vite + Tailwind CSS |
| **Backend** | Python 3.11+ / FastAPI |
| **Database** | SQLite (dev) / PostgreSQL via Supabase (prod) |
| **ORM** | SQLAlchemy 2.0 |
| **AI** | LLM API (OpenAI / Kimi / etc.) |
| **Graph** | SVG-based custom visualization (MVP) |

---

## Project Structure

```
LinkBrain/
├─ apps/web/              # React web frontend
│  └─ src/
│     ├─ components/      # Shared UI (Layout)
│     ├─ pages/           # 9 page components
│     ├─ lib/             # API client
│     └─ styles/          # Tailwind CSS
├─ backend/               # FastAPI backend
│  └─ app/
│     ├─ core/            # Config, database
│     ├─ models/          # SQLAlchemy ORM models
│     ├─ schemas/         # Pydantic schemas
│     ├─ routers/         # API endpoints
│     └─ services/        # Business logic (LLM, graph, sync)
├─ database/              # SQL schema & seeds
├─ docs/                  # Project planning & docs
└─ apps/mobile/           # React Native (planned)
```

---

## Pages (Web UI)

| Page | Route | Description |
|---|---|---|
| Dashboard | `/` | Stats overview, quick actions, recent notes |
| Notes List | `/notes` | All notes with search, filter, tag browsing |
| Note Detail | `/notes/:id` | Full note content, AI summary, related topics |
| New Note | `/notes/new` | Markdown editor + live AI analysis panel |
| Knowledge Graph | `/graph` | Interactive node-link visualization |
| Insights | `/insights` | Tag heatmaps, learning trends, entity stats |
| Tags | `/tags` | Tag cloud, tag browsing, tag management |
| Search | `/search` | Full-text search with highlighted results |
| Profile | `/profile` | User settings, sync, subscription |

---

## Quick Start

### Prerequisites

- **Node.js** ≥ 18
- **Python** ≥ 3.11
- An LLM API key (OpenAI / Kimi / compatible)

### 1. Clone

```bash
git clone https://github.com/sleepycat583/LinkBrain.git
cd LinkBrain
```

### 2. Backend

```bash
cd backend

# Create virtual environment
python -m venv .venv
source .venv/bin/activate   # macOS / Linux
.venv\Scripts\activate      # Windows

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env — add your LLM_API_KEY, etc.

# Start server
uvicorn app.main:app --reload --port 8000
```

API docs at http://localhost:8000/docs

### 3. Frontend

```bash
cd apps/web

npm install
npm run dev
```

Open http://localhost:5173

---

## API Endpoints (MVP)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Health check |
| `POST` | `/notes/analyze` | AI analysis of Markdown content |
| `GET` | `/notes` | List all notes |
| `GET` | `/notes/{id}` | Get note detail |
| `POST` | `/notes` | Create note (with AI analysis results) |
| `GET` | `/graph` | Knowledge graph data (planned) |

---

## Database Schema

Core tables: `notes` · `tags` · `note_tags` · `entities` · `note_entities` · `relations` · `sync_records`

```
notes ───── note_tags ───── tags
  │
  ├──── note_entities ───── entities
  │
  └──── relations
```

See [database/schema.sql](database/schema.sql) for full DDL.

---

## Development Roadmap

| Week | Focus | Status |
|---|---|---|
| 1 | Backend foundation + LLM analysis API | ✅ Done |
| 2 | Database + note CRUD APIs | ✅ Done |
| 3 | Web frontend — editor, list, detail, graph pages | ✅ Done |
| 4 | Knowledge graph visualization + sync foundation | 🚧 In progress |
| 5+ | Mobile app (React Native), advanced AI features | 📅 Planned |

---

## Contributing

This is a personal project in active development. Ideas and feedback are welcome — open an issue or discussion on GitHub.

---

## License

MIT — see [LICENSE](LICENSE)
