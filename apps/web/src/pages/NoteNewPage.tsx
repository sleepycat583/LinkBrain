import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Bold,
  CheckCircle2,
  Code,
  Image,
  Italic,
  Link2,
  PenLine,
  Sparkles,
  WandSparkles,
} from 'lucide-react'

import { analyzeNote, createNote } from '../lib/api'
import type { AnalyzeResponse } from '../types'

const SHADOW = 'shadow-[0_10px_30px_rgba(99,102,241,0.08)]'

export function NoteNewPage() {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [analysis, setAnalysis] = useState<AnalyzeResponse | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const canAnalyze = useMemo(() => content.trim().length > 0, [content])
  const canSave = Boolean(analysis) && !loading

  const handleAnalyze = async () => {
    setError(null)
    setLoading(true)
    try {
      const result = await analyzeNote({ title, content })
      setAnalysis(result)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : '分析失败')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    if (!analysis) return
    setError(null)
    setLoading(true)
    try {
      const note = await createNote({
        title,
        content,
        summary: analysis.summary,
        tags: analysis.tags,
        entities: analysis.entities,
        relations: analysis.relations,
      })
      navigate(`/notes/${note.id}`)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : '保存失败')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="space-y-6">
      {/* Header bar */}
      <div className="flex items-center justify-between">
        <Link
          to="/notes"
          className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#6B7280] hover:text-[#111827]"
        >
          <ArrowLeft size={18} />
          返回列表
        </Link>
        <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[13px] font-semibold text-[#6366F1] shadow-sm">
          <Sparkles size={14} />
          AI Draft Studio
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Editor panel */}
        <div className={`space-y-5 rounded-[28px] bg-white p-6 ${SHADOW}`}>
          {/* Title input */}
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="输入标题..."
            className="w-full text-[30px] font-bold text-[#111827] outline-none placeholder:text-[#D1D5DB]"
          />

          {/* Tags (from analysis or manual) */}
          {analysis && analysis.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {analysis.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#EEF2FF] px-3 py-1.5 text-[13px] font-semibold text-[#6366F1]"
                >
                  {tag} <span className="cursor-pointer text-[#9CA3AF]">×</span>
                </span>
              ))}
              <input
                type="text"
                placeholder="添加标签..."
                className="min-w-[92px] flex-1 rounded-xl border border-dashed border-[#D1D5DB] px-3 py-2 text-[14px] outline-none focus:border-[#6366F1]"
              />
            </div>
          )}

          {/* Content textarea */}
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="在这里输入 Markdown 内容..."
            className="min-h-[340px] w-full flex-1 resize-none rounded-[22px] border border-[#E5E7EB] bg-[#FAFAFC] p-5 text-[15px] leading-7 text-[#111827] outline-none transition focus:border-[#6366F1] focus:bg-white placeholder:text-[#D1D5DB]"
          />

          {/* Toolbar */}
          <div className="flex items-center gap-5 border-t border-[#F3F4F6] pt-4 text-[#6B7280]">
            {[Bold, Italic, Link2, Code, Image, PenLine].map((Icon, i) => (
              <button
                key={i}
                className="rounded-lg p-1.5 transition hover:bg-[#EEF2FF] hover:text-[#6366F1]"
              >
                <Icon size={18} />
              </button>
            ))}
          </div>

          {/* Error */}
          {error && (
            <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-4 text-[14px] text-red-600">
              {error}
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleAnalyze}
              disabled={!canAnalyze || loading}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#6366F1] to-[#818CF8] px-5 py-3.5 text-[15px] font-semibold text-white shadow-[0_12px_30px_rgba(99,102,241,0.30)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Sparkles size={18} />
              {loading ? '分析中...' : '自动分析并排版'}
            </button>
            <button
              onClick={handleSave}
              disabled={!canSave}
              className="inline-flex items-center gap-2 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-3.5 text-[15px] font-semibold text-[#111827] transition hover:border-[#6366F1] hover:text-[#6366F1] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <CheckCircle2 size={18} />
              保存入库
            </button>
            <button className="inline-flex items-center gap-2 rounded-2xl border border-dashed border-[#D1D5DB] px-5 py-3.5 text-[15px] font-semibold text-[#6B7280] transition hover:border-[#6366F1] hover:text-[#6366F1]">
              <WandSparkles size={18} />
              智能建议
            </button>
          </div>
        </div>

        {/* Analysis panel */}
        <aside className={`rounded-[28px] bg-white p-6 ${SHADOW}`}>
          <div className="mb-5 border-b border-[#F3F4F6] pb-4">
            <div className="text-[13px] font-semibold text-[#6366F1]">AI 分析结果</div>
            <h2 className="mt-1 text-[20px] font-bold text-[#111827]">结构化输出</h2>
          </div>

          {analysis ? (
            <div className="space-y-4 text-[14px]">
              {/* Summary */}
              <section className="rounded-2xl bg-[#F7F8FC] p-4">
                <div className="mb-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF]">
                  摘要
                </div>
                <p className="leading-relaxed text-[#111827]">{analysis.summary}</p>
              </section>

              {/* Tags */}
              <section>
                <div className="mb-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF]">
                  标签
                </div>
                <div className="flex flex-wrap gap-2">
                  {analysis.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-xl bg-[#EEF2FF] px-3 py-1.5 text-[13px] font-semibold text-[#6366F1]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </section>

              {/* Entities */}
              <section>
                <div className="mb-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF]">
                  知识点
                </div>
                <ul className="space-y-2">
                  {analysis.entities.map((entity) => (
                    <li
                      key={`${entity.name}-${entity.entity_type}`}
                      className="rounded-2xl bg-[#F7F8FC] px-4 py-3 text-[#111827]"
                    >
                      <span className="font-semibold">{entity.name}</span>
                      <span className="ml-2 text-[13px] text-[#6B7280]">
                        · {entity.entity_type}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Relations */}
              <section>
                <div className="mb-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF]">
                  关系
                </div>
                <ul className="space-y-2">
                  {analysis.relations.map((relation) => (
                    <li
                      key={`${relation.source}-${relation.target}-${relation.relation_type}`}
                      className="rounded-2xl bg-[#F7F8FC] px-4 py-3 text-[#111827]"
                    >
                      <span className="font-semibold">{relation.source}</span>
                      <span className="mx-2 text-[#D1D5DB]">→</span>
                      <span className="font-semibold">{relation.target}</span>
                      <span className="ml-2 text-[13px] text-[#6B7280]">
                        ({relation.relation_type})
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          ) : (
            <div className="rounded-[22px] border border-dashed border-[#D1D5DB] bg-[#FAFAFC] py-12 text-center">
              <div className="mb-3 text-[36px]">🤖</div>
              <p className="text-[14px] font-semibold text-[#111827]">还没有分析结果</p>
              <p className="mt-1 text-[13px] text-[#9CA3AF]">输入内容后点击"自动分析并排版"</p>
            </div>
          )}
        </aside>
      </div>
    </section>
  )
}
