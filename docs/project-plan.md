# Smart Markdown Knowledge Base
## 项目规划与开发执行书

## 1. 项目概述与核心价值

### 1.1 项目定位

**Smart Markdown Knowledge Base** 是一个面向个人学习者、AI 学习者与知识工作者的智能知识库系统。

它的目标不是简单地保存 Markdown 笔记，而是将用户输入的碎片化内容，通过 AI 自动整理为结构化、可检索、可关联、可同步、可可视化的个人知识网络。

可以理解为：

> **Obsidian 的 Markdown 笔记能力 + AI 自动整理能力 + 多端同步能力 + 知识图谱可视化能力。**

### 1.2 MVP 阶段目标

MVP 阶段聚焦于验证核心闭环：

> **输入笔记 → AI 分析整理 → 数据结构化入库 → 多端展示 → 图谱可视化。**

MVP 必须完成以下 5 个核心能力：

| 能力 | 说明 |
|---|---|
| 笔记录入 | 支持网页端 / 移动端输入文本或 Markdown 内容 |
| LLM 自动整理 | 自动生成摘要、分类、标签、知识点、双向链接 |
| 知识库展示 | 支持笔记列表、详情页、标签筛选 |
| 多端同步 | App 与 Web 端共享同一套云端数据，并保留 Local-First 设计空间 |
| 关系图谱 | 可视化展示笔记、标签、知识点之间的关系 |

### 1.3 核心价值

#### 对用户的价值

1. **降低整理成本**  
   用户只需要记录原始内容，系统自动完成摘要、标签、概念提取和关联。

2. **形成知识网络**  
   笔记不再是孤立文档，而是通过标签、知识点、关系边形成图谱。

3. **支持多端使用**  
   Web 端适合编辑与图谱查看，移动端适合快速记录和随时回顾。

4. **面向长期积累**  
   系统采用结构化数据库设计，为后续搜索、推荐、问答、复习计划打基础。

## 2. 技术栈与系统架构

### 2.1 核心技术栈

| 层级 | 技术选型 | 说明 |
|---|---|---|
| 移动端 | React Native + Expo | 用于 iOS / Android App 快速开发 |
| Web 端 | React Web 或 Next.js | 用于知识库管理、图谱展示、后续桌面化扩展 |
| 后端 | Python + FastAPI | 提供 API、AI 分析、数据处理、同步逻辑 |
| 数据库 | Supabase PostgreSQL | 云端结构化存储、认证与同步基础 |
| ORM | SQLAlchemy | Python 后端数据库模型与查询 |
| AI 能力 | LLM API | 摘要、分类、标签、知识点、双链生成 |
| 图谱展示 | ECharts Graph / Sigma.js | Web 端图谱可视化 |
| App 图谱 | WebView 嵌套 Web 图谱页 | MVP 阶段降低移动端图谱开发成本 |
| 本地优先 | Local-First + 云同步 | 本地缓存优先，后台同步云端 |

### 2.2 技术栈架构图

```text
┌──────────────────────────────────────────────┐
│                  User Layer                  │
│                                              │
│  Web Browser               Mobile App        │
│  React / Next.js           Expo / RN         │
└───────────────┬────────────────────┬─────────┘
                │                    │
                │ REST API           │ REST API
                ▼                    ▼
┌──────────────────────────────────────────────┐
│              FastAPI Backend                 │
│                                              │
│  routers/                                    │
│   ├─ notes                                   │
│   ├─ analyze                                 │
│   ├─ graph                                   │
│   └─ sync                                    │
│                                              │
│  services/                                   │
│   ├─ LLM Analysis Service                    │
│   ├─ Note Service                            │
│   ├─ Graph Service                           │
│   └─ Sync Service                            │
└───────────────┬────────────────────┬─────────┘
                │                    │
                │ SQLAlchemy         │ LLM API
                ▼                    ▼
┌──────────────────────────┐     ┌──────────────────────┐
│ Supabase PostgreSQL      │     │ External LLM Provider │
│                          │     │                      │
│ notes                    │     │ Summary              │
│ tags                     │     │ Tags                 │
│ note_tags                │     │ Entities             │
│ entities                 │     │ Relations            │
│ note_entities            │     │ Wiki Links           │
│ relations                │     └──────────────────────┘
│ sync_records             │
└───────────────┬──────────┘
                │
                │ Graph Query
                ▼
┌──────────────────────────────────────────────┐
│             Knowledge Graph Layer            │
│                                              │
│  Web: ECharts Graph / Sigma.js               │
│  App: WebView Embedded Graph Page            │
└──────────────────────────────────────────────┘
```

### 2.3 核心数据流转

#### 笔记创建与 AI 分析流程

```text
用户输入 Markdown
        │
        ▼
前端调用 POST /notes/analyze
        │
        ▼
FastAPI 调用 LLM API
        │
        ▼
LLM 返回结构化 JSON
        │
        ▼
用户确认 / 前端提交 POST /notes
        │
        ▼
后端写入 notes / tags / entities / relations
        │
        ▼
Web / App 调用 GET /notes 与 GET /graph 展示
```

#### Local-First 同步流程

```text
用户在本地创建或编辑笔记
        │
        ▼
本地缓存立即更新
        │
        ▼
后台记录 dirty / updated_at
        │
        ▼
联网后调用同步接口
        │
        ▼
比较本地 updated_at 与云端 updated_at
        │
        ▼
解决冲突并更新 sync_records
```

## 3. 数据库设计

### 3.1 核心实体关系

```text
notes ───── note_tags ───── tags
  │
  ├──── note_entities ───── entities
  │
  └──── relations

sync_records 用于记录多端同步状态
```

### 3.2 核心表设计

#### notes：笔记主表

用于存储用户输入的原始 Markdown 内容与 AI 生成的整理结果。

| 字段 | 类型 | 说明 |
|---|---|---|
| id | UUID / BIGSERIAL | 笔记唯一 ID |
| title | TEXT | 笔记标题 |
| content | TEXT | 原始 Markdown 内容 |
| summary | TEXT | LLM 生成摘要 |
| created_at | TIMESTAMP | 创建时间 |
| updated_at | TIMESTAMP | 更新时间 |
| deleted_at | TIMESTAMP NULL | 软删除时间，便于同步 |

#### tags：标签表

用于存储 AI 或用户生成的标签。

| 字段 | 类型 | 说明 |
|---|---|---|
| id | UUID / BIGSERIAL | 标签 ID |
| name | TEXT | 标签名称 |
| created_at | TIMESTAMP | 创建时间 |

#### note_tags：笔记-标签关联表

用于表示一篇笔记可拥有多个标签。

| 字段 | 类型 | 说明 |
|---|---|---|
| note_id | UUID | 关联 notes.id |
| tag_id | UUID | 关联 tags.id |

关系说明：

- `notes` 与 `tags` 是多对多关系。
- 一篇笔记可以有多个标签。
- 一个标签可以关联多篇笔记。

#### entities：知识点 / 概念表

用于存储从笔记中提取出的概念、术语、单词、人物、技术名词等。

| 字段 | 类型 | 说明 |
|---|---|---|
| id | UUID / BIGSERIAL | 知识点 ID |
| name | TEXT | 知识点名称 |
| entity_type | TEXT | 类型，如 concept / word / person / tech / topic |
| created_at | TIMESTAMP | 创建时间 |

#### note_entities：笔记-知识点关联表

用于表示一篇笔记中包含哪些知识点。

| 字段 | 类型 | 说明 |
|---|---|---|
| note_id | UUID | 关联 notes.id |
| entity_id | UUID | 关联 entities.id |

关系说明：

- `notes` 与 `entities` 是多对多关系。
- 一篇笔记可以包含多个知识点。
- 一个知识点可以出现在多篇笔记中。

#### relations：关系边表

用于构建知识图谱中的边。

| 字段 | 类型 | 说明 |
|---|---|---|
| id | UUID / BIGSERIAL | 关系 ID |
| source | UUID / TEXT | 起点节点 ID |
| target | UUID / TEXT | 终点节点 ID |
| relation_type | TEXT | 关系类型，如 note-tag / note-entity / entity-entity / backlink |
| created_at | TIMESTAMP | 创建时间 |

关系说明：

- 用于统一表达图谱边。
- 可以连接笔记、标签、知识点。
- 后续可扩展权重、置信度、来源等字段。

#### sync_records：同步记录表

用于支持 Local-First 与多端同步。

| 字段 | 类型 | 说明 |
|---|---|---|
| id | UUID / BIGSERIAL | 同步记录 ID |
| entity_type | TEXT | 同步对象类型，如 note / tag / entity |
| entity_id | UUID | 同步对象 ID |
| device_id | TEXT | 设备 ID |
| sync_status | TEXT | pending / synced / conflict |
| last_synced_at | TIMESTAMP | 最近同步时间 |
| updated_at | TIMESTAMP | 本地或云端更新时间 |

### 3.3 MVP 阶段推荐约束

1. `notes.title`、`tags.name`、`entities.name` 建议建立索引。
2. `tags.name` 可设置唯一约束，避免重复标签。
3. `entities.name + entity_type` 可设置联合唯一约束。
4. 所有关联表应设置联合主键或唯一约束，避免重复关联。
5. MVP 阶段先实现简单时间戳同步，不做复杂 CRDT。

## 4. Monorepo 目录结构规范

### 4.1 总体目录

```text
smart-mdkb/
├─ apps/
│  ├─ mobile/
│  └─ web/
├─ backend/
│  ├─ app/
│  │  ├─ main.py
│  │  ├─ core/
│  │  ├─ models/
│  │  ├─ schemas/
│  │  ├─ routers/
│  │  ├─ services/
│  │  └─ utils/
├─ database/
│  └─ schema.sql
├─ docs/
│  └─ project-plan.md
├─ scripts/
└─ README.md
```

### 4.2 apps/mobile

移动端应用目录，基于 React Native + Expo。

```text
apps/mobile/
├─ app/
├─ components/
├─ screens/
├─ services/
├─ storage/
├─ hooks/
├─ constants/
└─ package.json
```

### 4.3 apps/web

网页端应用目录，基于 React Web 或 Next.js。

```text
apps/web/
├─ src/
│  ├─ pages/ 或 app/
│  ├─ components/
│  ├─ features/
│  ├─ services/
│  ├─ hooks/
│  ├─ lib/
│  └─ styles/
└─ package.json
```

### 4.4 backend

后端服务目录，基于 FastAPI。

```text
backend/
├─ app/
│  ├─ main.py
│  ├─ core/
│  │  ├─ config.py
│  │  └─ database.py
│  ├─ models/
│  │  ├─ note.py
│  │  ├─ tag.py
│  │  ├─ entity.py
│  │  ├─ relation.py
│  │  └─ sync_record.py
│  ├─ schemas/
│  │  ├─ note.py
│  │  ├─ analyze.py
│  │  └─ graph.py
│  ├─ routers/
│  │  ├─ notes.py
│  │  ├─ analyze.py
│  │  ├─ graph.py
│  │  └─ sync.py
│  ├─ services/
│  │  ├─ llm_service.py
│  │  ├─ note_service.py
│  │  ├─ graph_service.py
│  │  └─ sync_service.py
│  └─ utils/
└─ requirements.txt
```

### 4.5 database

```text
database/
├─ schema.sql
└─ seed.sql
```

### 4.6 docs

```text
docs/
├─ project-plan.md
├─ api-design.md
├─ database-design.md
└─ development-log.md
```

## 5. 四周开发实施路径

## 第 1 周：后端基础打底与 LLM 分析接口

### 目标

搭建 FastAPI 后端项目骨架，接入 LLM API，完成笔记分析能力。

### 主要任务

1. 初始化 `backend/` 项目。
2. 建立 FastAPI 基础结构：`main.py`、`routers/`、`services/`、`schemas/`。
3. 配置环境变量管理，如 LLM API Key。
4. 实现 LLM Prompt 模板。
5. 实现 `POST /notes/analyze` 接口。
6. 固定 LLM 返回 JSON 结构。
7. 增加基础错误处理与日志输出。

### API 交付物

#### `POST /notes/analyze`

请求示例：

```json
{
  "title": "Transformer 学习笔记",
  "content": "Transformer 是一种基于注意力机制的神经网络架构..."
}
```

响应示例：

```json
{
  "summary": "本文介绍 Transformer 的核心思想与注意力机制。",
  "tags": ["AI", "深度学习", "Transformer"],
  "entities": [
    { "name": "Transformer", "entity_type": "concept" },
    { "name": "Attention", "entity_type": "concept" }
  ],
  "relations": [
    {
      "source": "Transformer",
      "target": "Attention",
      "relation_type": "contains"
    }
  ],
  "wiki_links": ["[[Transformer]]", "[[Attention]]"]
}
```

### 第 1 周验收标准

- FastAPI 项目可以本地启动。
- `POST /notes/analyze` 可接收 Markdown 文本。
- 接口返回稳定 JSON 格式。
- 即使 LLM 失败，也能返回明确错误信息。

## 第 2 周：Supabase 入库与笔记 API

### 目标

完成数据库结构设计、Supabase 连接、ORM 模型，并实现笔记创建与查询。

### 主要任务

1. 创建 Supabase 项目。
2. 编写 `database/schema.sql`。
3. 建立 SQLAlchemy 数据库连接。
4. 实现核心 ORM 模型：
   - `Note`
   - `Tag`
   - `Entity`
   - `Relation`
   - `SyncRecord`
5. 实现 `POST /notes`。
6. 实现 `GET /notes`。
7. 将 AI 分析结果写入标签、知识点、关系表。

### API 交付物

#### `POST /notes`

功能：创建笔记，并将分析结果落库。

#### `GET /notes`

功能：获取笔记列表，支持后续扩展分页、标签筛选。

### 第 2 周验收标准

- Supabase PostgreSQL 表结构创建完成。
- 后端可通过 SQLAlchemy 连接数据库。
- 创建笔记时可同步写入 `notes`、`tags`、`entities`、`relations`。
- `GET /notes` 可返回基础笔记列表。

## 第 3 周：网页端 MVP 闭环

### 目标

初始化 Web 前端，完成笔记录入、列表展示、详情查看，跑通前后端交互闭环。

### 主要任务

1. 初始化 `apps/web` 项目。
2. 配置 API 请求层。
3. 实现笔记列表页。
4. 实现新建笔记页。
5. 实现笔记详情页。
6. 新建笔记时调用 `POST /notes/analyze`。
7. 用户确认后调用 `POST /notes` 入库。
8. 列表页调用 `GET /notes` 展示数据。

### 页面交付物

| 页面 | 路由 | 功能 |
|---|---|---|
| 笔记列表页 | `/notes` | 展示全部笔记，支持进入详情 |
| 新建笔记页 | `/notes/new` | 输入 Markdown，调用 AI 分析 |
| 笔记详情页 | `/notes/:id` | 展示内容、摘要、标签、知识点 |

### 第 3 周验收标准

- Web 项目可本地启动。
- 用户可通过网页创建笔记。
- 新建笔记可触发 AI 分析。
- 笔记可保存至数据库。
- 列表页与详情页可展示真实后端数据。

## 第 4 周：图谱与同步雏形

### 目标

实现基础知识图谱接口与 Web 可视化，并完成 Local-First 同步雏形。

### 主要任务

1. 实现 `GET /graph` 后端接口。
2. 将 `notes`、`tags`、`entities`、`relations` 转换为图谱节点和边。
3. Web 端接入 ECharts Graph 或 Sigma.js。
4. 实现图谱页面。
5. 实现前端基础本地缓存。
6. 增加 `updated_at` 对比逻辑。
7. 设计 `sync_records` 的初步使用方式。

### API 交付物

#### `GET /graph`

响应示例：

```json
{
  "nodes": [
    { "id": "note_1", "name": "Transformer 学习笔记", "type": "note" },
    { "id": "tag_ai", "name": "AI", "type": "tag" },
    { "id": "entity_attention", "name": "Attention", "type": "entity" }
  ],
  "edges": [
    { "source": "note_1", "target": "tag_ai", "relation_type": "note-tag" },
    { "source": "note_1", "target": "entity_attention", "relation_type": "note-entity" }
  ]
}
```

### 第 4 周验收标准

- 后端可返回图谱所需节点与边。
- Web 端可展示基础关系图谱。
- 图谱至少支持笔记、标签、知识点三类节点。
- 前端具备初步本地缓存能力。
- 能通过 `updated_at` 判断本地与云端数据新旧。

## 6. 协作约定

### 6.1 后续开发方式

后续我们将严格按照以下顺序推进：

1. 先确认当前阶段目标。
2. 再拆解当前阶段任务。
3. 然后生成或修改代码。
4. 最后进行运行、测试与验收。

每次开发只聚焦一个明确任务，避免一次性生成过多不可控代码。

### 6.2 你向我提问时的推荐格式

为了提高开发效率，你后续可以这样向我提问：

#### 新功能开发

```text
现在进入第 X 周任务。
请帮我实现：[具体功能]
技术范围：[backend / web / mobile / database]
要求：[接口、页面、字段、交互、约束]
```

示例：

```text
现在进入第 1 周任务。
请帮我搭建 FastAPI 后端基础结构，并实现 POST /notes/analyze 接口。
要求返回固定 JSON，先不接真实数据库。
```

#### Bug 修复

```text
当前问题：[错误现象]
相关文件：[文件路径]
期望结果：[修复后的行为]
错误信息：[控制台或接口报错]
```

#### 代码重构

```text
请帮我重构：[模块 / 文件]
目标：[提高可读性 / 拆分 service / 统一类型 / 降低耦合]
限制：[不要改接口 / 不要影响现有页面 / 保持返回结构不变]
```

#### 架构设计

```text
请基于当前项目阶段，帮我设计：[模块名称]
需要考虑：[数据结构 / API / 前端交互 / 同步逻辑 / 扩展性]
输出形式：[方案 / 表结构 / 接口文档 / 目录结构]
```

### 6.3 我后续回复你的要求

在后续写代码时，我会按照以下方式工作：

1. **先确认阶段与目标**  
   我会明确当前属于第几周任务，以及本次要完成的具体交付物。

2. **先读项目结构再改代码**  
   我会先查看相关目录和文件，避免凭空生成不符合项目结构的代码。

3. **优先保持 MVP 简洁**  
   不提前引入复杂架构，例如过早加入 CRDT、微服务、复杂权限系统。

4. **代码分层清晰**  
   后端遵循 `router → schema → service → model` 的结构。

5. **接口返回稳定**  
   前后端联调时，优先保证 JSON 字段结构稳定。

6. **每次只做一个可验收闭环**  
   例如：一个接口、一个页面、一个数据库模型、一个图谱接口。

7. **完成后给出验收方式**  
   包括运行命令、测试接口、预期返回、后续建议。

### 6.4 MVP 阶段不做的事情

为了保证第一个月能完成闭环，以下能力暂不进入 MVP：

1. 用户权限与复杂团队协作。
2. 多人共享知识库。
3. 复杂 CRDT 冲突解决。
4. 插件系统。
5. 高级全文搜索与向量检索。
6. 自动复习计划。
7. 桌面端应用。
8. 大规模图谱性能优化。

这些能力可以作为第二阶段或第三阶段规划。

### 6.5 项目进度同步规则

为了保证规划书始终与真实开发状态一致，后续推进项目时遵循以下规则：

1. 每次开始新任务前，先检查当前项目进度。
2. 每完成一个阶段性任务，及时更新本文件中的对应章节或里程碑状态。
3. 若开发过程中调整了范围、优先级或交付物，需要同步修订本规划书。
4. 后续所有“下一步建议”和“阶段性里程碑总览”应尽量反映当前真实进展。
5. 如后续新增需求，应优先在本文件中补充到对应章节，再进入代码实现。

## 7. 阶段性里程碑总览

| 周期 | 阶段主题 | 核心交付物 | 验收结果 |
|---|---|---|---|
| 第 1 周 | 后端与 LLM | FastAPI 基础骨架 + `/health` + `/notes/analyze` | 可返回结构化 AI 分析 JSON |
| 第 2 周 | 数据库入库 | Supabase + ORM + `/notes` | 笔记与分析结果可落库 |
| 第 3 周 | Web MVP | 列表页 / 新建页 / 详情页 | Web 端完成笔记创建与查看闭环 |
| 第 4 周 | 图谱与同步 | `/graph` + 图谱页 + 本地缓存 | 可展示知识关系图谱并具备同步雏形 |

## 8. MVP 完成定义

当以下条件全部满足时，MVP 阶段视为完成：

1. 用户可以在 Web 端输入 Markdown 笔记。
2. 后端可以调用 LLM 对笔记进行结构化分析。
3. 分析结果可以写入 Supabase PostgreSQL。
4. Web 端可以查看笔记列表与详情。
5. 系统可以展示笔记、标签、知识点关系图谱。
6. 数据结构已为移动端和 Local-First 同步预留空间。
7. 项目目录结构清晰，便于继续扩展 App 端与高级 AI 能力。

### 当前推进状态

- 第 1 周：后端基础骨架与 `POST /notes/analyze` 已完成，`health` 接口与基础分析能力已落地。
- 第 2 周：数据库入库与笔记 API 已完成基础闭环，`POST /notes`、`GET /notes`、`GET /notes/{id}` 已可用。
- 第 3 周：Web MVP 已完成基础页面与后端联通，当前可继续做页面细化与交互增强。

## 9. 下一步建议

下一步建议进入 **第 3 周：Web MVP 细化与增强**。

第一个具体开发任务可以是：

```text
请帮我继续推进第 3 周任务，完善 Web 端笔记详情页与交互细节。
```

之后再继续实现：

```text
GET /graph
```

这样可以在 Web MVP 已有基础上，继续推进图谱与同步能力。