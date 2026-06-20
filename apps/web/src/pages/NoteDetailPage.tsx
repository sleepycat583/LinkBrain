import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Clock, Edit, Share2, Star } from 'lucide-react'

import { fetchNoteById } from '../lib/api'
import type { NoteItem } from '../types'

const SHADOW = 'shadow-[0_10px_30px_rgba(99,102,241,0.08)]'

export function NoteDetailPage() {
  const { id } = useParams()
  const [note, setNote] = useState<NoteItem | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    fetchNoteById(Number(id))
      .then((result) => setNote(result))
      .catch((err: unknown) => setError(err instanceof Error ? err.message : '加载失败'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="text-[14px] text-[#9CA3AF]">加载中...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="space-y-4">
        <Link to="/notes" className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#6B7280] hover:text-[#111827]">
          <ArrowLeft size={18} /> 返回列表
        </Link>
        <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6 text-[14px] text-red-600">
          {error}
        </div>
      </div>
    )
  }

  if (!note) {
    return (
      <div className="space-y-4">
        <Link to="/notes" className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#6B7280] hover:text-[#111827]">
          <ArrowLeft size={18} /> 返回列表
        </Link>
        <div className="rounded-[22px] border border-dashed border-[#D1D5DB] bg-[#FAFAFC] py-16 text-center text-[14px] text-[#9CA3AF]">
          未找到对应笔记
        </div>
      </div>
    )
  }

  return (
    <article className="space-y-6">
      {/* Navigation bar */}
      <div className="flex items-center justify-between">
        <Link
          to="/notes"
          className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-[14px] font-semibold text-[#6B7280] shadow-sm transition hover:text-[#111827]"
        >
          <ArrowLeft size={18} />
          返回列表
        </Link>
        <div className="flex items-center gap-2">
          <button className="rounded-2xl bg-white p-2.5 text-[#6B7280] shadow-sm transition hover:text-[#6366F1]">
            <Star size={18} />
          </button>
          <button className="rounded-2xl bg-white p-2.5 text-[#6B7280] shadow-sm transition hover:text-[#6366F1]">
            <Share2 size={18} />
          </button>
          <Link
            to={`/notes/${note.id}/edit`}
            className="rounded-2xl bg-[#6366F1] p-2.5 text-white shadow-[0_8px_20px_rgba(99,102,241,0.30)] transition hover:-translate-y-0.5"
          >
            <Edit size={18} />
          </Link>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Main content */}
        <div className="space-y-5">
          {/* Note header */}
          <div className={`rounded-[28px] bg-white p-6 ${SHADOW}`}>
            <div className="mb-4 flex flex-wrap gap-2">
              <Chip text="AI Agent" tone="primary" />
              <Chip text="RAG" tone="success" />
              <Chip text="已自动摘要" tone="gray" />
            </div>
            <h1 className="text-[28px] font-bold leading-tight text-[#111827]">
              {note.title}
            </h1>
            <div className="mt-3 flex items-center gap-3 text-[13px] text-[#9CA3AF]">
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} />
                2026/03/27 10:30
              </span>
              <span>•</span>
              <span>阅读 8 分钟</span>
              {note.created_at && (
                <>
                  <span>•</span>
                  <span>ID: {note.id}</span>
                </>
              )}
            </div>
          </div>

          {/* AI Summary */}
          <div className={`rounded-[22px] bg-white p-5 ${SHADOW}`}>
            <div className="mb-2 text-[13px] font-semibold text-[#6366F1]">AI 摘要</div>
            <p className="text-[15px] leading-relaxed text-[#6B7280]">
              {note.summary || '暂无摘要'}
            </p>
          </div>

          {/* Content */}
          <div className={`rounded-[28px] bg-white p-6 ${SHADOW}`}>
            <div className="prose-note">
              <pre className="whitespace-pre-wrap break-words text-[15px] leading-7 text-[#6B7280] font-sans">
                {note.content}
              </pre>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-4">
          <div className={`rounded-[22px] bg-white p-5 ${SHADOW}`}>
            <h3 className="mb-4 text-[18px] font-bold text-[#111827]">相关知识点</h3>
            <div className="grid grid-cols-1 gap-3">
              {[
                { name: 'Embedding', relevance: '88%' },
                { name: 'Vector DB', relevance: '82%' },
                { name: 'Prompt', relevance: '76%' },
                { name: 'Chain', relevance: '71%' },
              ].map((item) => (
                <div
                  key={item.name}
                  className="rounded-2xl bg-[#F7F8FC] p-4 transition hover:bg-[#EEF2FF]"
                >
                  <div className="text-[14px] font-semibold text-[#111827]">
                    {item.name}
                  </div>
                  <div className="mt-1 text-[12px] text-[#6B7280]">
                    关联度 {item.relevance}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={`rounded-[22px] bg-[#EEF2FF] p-5 ${SHADOW}`}>
            <h3 className="mb-3 text-[14px] font-semibold text-[#6366F1]">建议操作</h3>
            <p className="text-[13px] leading-relaxed text-[#6B7280]">
              补充相关标签、将本文链接到相似知识点，并继续拆分可复用段落。
            </p>
            <button className="mt-4 w-full rounded-2xl bg-[#6366F1] py-3 text-[13px] font-semibold text-white transition hover:bg-[#5558E8]">
              添加到知识图谱
            </button>
          </div>
        </aside>
      </div>
    </article>
  )
}

function Chip({ text, tone = 'primary' }: { text: string; tone?: 'primary' | 'success' | 'warning' | 'danger' | 'gray' }) {
  const styles: Record<string, string> = {
    primary: 'bg-[#EEF2FF] text-[#6366F1]',
    success: 'bg-[#ECFDF5] text-[#10B981]',
    warning: 'bg-[#FFF7ED] text-[#F59E0B]',
    danger: 'bg-[#FEF2F2] text-[#F43F5E]',
    gray: 'bg-[#F3F4F6] text-[#6B7280]',
  }
  return (
    <span className={`inline-flex items-center rounded-xl px-3 py-1 text-[12px] font-semibold ${styles[tone]}`}>
      {text}
    </span>
  )
}
