import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Clock, Filter, Plus, Search } from 'lucide-react'

import { fetchNotes } from '../lib/api'
import type { NoteItem } from '../types'

const SHADOW = 'shadow-[0_10px_30px_rgba(99,102,241,0.08)]'

export function NotesListPage() {
  const [notes, setNotes] = useState<NoteItem[]>([])
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('全部')

  useEffect(() => {
    fetchNotes()
      .then((result) => setNotes(result.items))
      .catch((err: unknown) => setError(err instanceof Error ? err.message : '加载失败'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[13px] text-[#6B7280]">笔记库</div>
          <h1 className="text-[28px] font-bold text-[#111827]">全部笔记</h1>
        </div>
        <Link
          to="/notes/new"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6366F1] to-[#818CF8] px-5 py-3 text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(99,102,241,0.30)] transition hover:-translate-y-0.5"
        >
          <Plus size={18} />
          新建
        </Link>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {['全部', '标签', '文件夹', '最近'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveFilter(tab)}
            className={`whitespace-nowrap rounded-2xl px-4 py-2 text-[13px] font-semibold transition ${
              activeFilter === tab
                ? 'bg-[#6366F1] text-white shadow-[0_8px_20px_rgba(99,102,241,0.30)]'
                : 'bg-white text-[#6B7280] shadow-sm hover:text-[#111827]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Search bar */}
      <div className="flex items-center gap-3 rounded-[22px] bg-white px-4 py-3.5 shadow-sm">
        <Search size={18} className="text-[#9CA3AF]" />
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-transparent text-[14px] text-[#111827] outline-none placeholder:text-[#9CA3AF]"
          placeholder="搜索标题、标签或正文"
        />
      </div>

      {/* Results info */}
      <div className="flex items-center justify-between text-[13px] text-[#6B7280]">
        <div>共 {notes.length} 篇</div>
        <div className="flex items-center gap-1">
          <Filter size={14} /> 最近更新
        </div>
      </div>

      {/* Note list */}
      {loading ? (
        <div className="py-12 text-center text-[14px] text-[#9CA3AF]">加载中...</div>
      ) : error ? (
        <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-4 text-[14px] text-red-600">
          {error}
        </div>
      ) : notes.length === 0 ? (
        <div className="rounded-[22px] border border-dashed border-[#D1D5DB] bg-[#FAFAFC] py-16 text-center">
          <div className="text-[42px] mb-3">📝</div>
          <p className="text-[14px] font-semibold text-[#111827]">还没有笔记</p>
          <p className="mt-1 text-[13px] text-[#9CA3AF]">点击右上角"新建"开始记录</p>
          <Link
            to="/notes/new"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#6366F1] px-5 py-2.5 text-[13px] font-semibold text-white"
          >
            <Plus size={16} /> 创建第一篇笔记
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {notes.map((note) => (
            <Link
              key={note.id}
              to={`/notes/${note.id}`}
              className={`block rounded-[22px] bg-white p-5 ${SHADOW} transition hover:-translate-y-0.5`}
            >
              <div className="mb-3 flex items-center justify-between">
                <Chip text="AI Agent" tone="primary" />
                <div className="flex items-center gap-1 text-[12px] text-[#9CA3AF]">
                  <Clock size={13} /> 3天前
                </div>
              </div>
              <h3 className="text-[16px] font-bold text-[#111827]">
                {note.title || '未命名笔记'}
              </h3>
              <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#6B7280]">
                {note.summary || note.content}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Chip text="RAG" tone="gray" />
                <Chip text="AI" tone="gray" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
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
