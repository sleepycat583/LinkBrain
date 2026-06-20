import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ChevronRight,
  Download,
  Network,
  Plus,
  Sparkles,
  BookOpen,
  Clock,
  Bell,
} from 'lucide-react'

import { fetchNotes } from '../lib/api'
import type { NoteItem } from '../types'

const SHADOW = 'shadow-[0_10px_30px_rgba(99,102,241,0.08)]'

export function DashboardPage() {
  const [notes, setNotes] = useState<NoteItem[]>([])
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchNotes()
      .then((result) => setNotes(result.items))
      .catch((err: unknown) => setError(err instanceof Error ? err.message : '加载失败'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="space-y-8">
      {/* Hero banner */}
      <div className="overflow-hidden rounded-[32px] bg-gradient-to-br from-[#0F172A] via-[#111827] to-[#312E81] p-8 text-white shadow-[0_20px_40px_rgba(17,24,39,0.15)]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[13px] font-semibold text-white/80 backdrop-blur-md">
              <Sparkles size={14} />
              Smart Markdown KB
            </div>
            <h1 className="mt-4 text-[32px] font-bold leading-tight">
              你好，今天继续整理知识吧
            </h1>
          </div>
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md">
            <Sparkles size={24} />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-4">
          {[
            { label: '笔记', value: '128', icon: BookOpen, color: 'bg-white/10' },
            { label: '标签', value: '24', icon: Bell, color: 'bg-white/10' },
            { label: '关系', value: '486', icon: Network, color: 'bg-white/10' },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm"
            >
              <div className="text-[12px] text-white/65">{item.label}</div>
              <div className="mt-1 text-[24px] font-bold">{item.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[18px] font-bold text-[#111827]">快捷操作</h2>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { icon: Plus, label: '新建笔记', color: 'bg-[#EEF2FF] text-[#6366F1]', to: '/notes/new' },
            { icon: Sparkles, label: 'AI 分析', color: 'bg-[#ECFDF5] text-[#10B981]', to: '/notes/new' },
            { icon: Network, label: '知识图谱', color: 'bg-[#FFF7ED] text-[#F59E0B]', to: '/graph' },
            { icon: Download, label: '导入文档', color: 'bg-[#F3F4F6] text-[#6B7280]', to: '/notes/new' },
          ].map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className={`rounded-[22px] bg-white p-5 ${SHADOW} transition hover:-translate-y-0.5`}
            >
              <div className="flex items-center justify-between">
                <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${item.color}`}>
                  <item.icon size={20} />
                </div>
                <ChevronRight size={18} className="text-[#D1D5DB]" />
              </div>
              <div className="mt-5 text-[14px] font-semibold text-[#111827]">
                {item.label}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Recent notes */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[18px] font-bold text-[#111827]">最近更新</h2>
          <Link to="/notes" className="text-[13px] font-semibold text-[#6366F1]">
            查看全部
          </Link>
        </div>

        {loading ? (
          <div className="text-[14px] text-[#9CA3AF] py-8 text-center">加载中...</div>
        ) : error ? (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-4 text-[14px] text-red-600">
            {error}
          </div>
        ) : (
          <div className="space-y-3">
            {notes.slice(0, 5).map((note, index) => (
              <Link
                key={note.id}
                to={`/notes/${note.id}`}
                className={`block rounded-[22px] bg-white p-5 ${SHADOW} transition hover:-translate-y-0.5`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="mb-2 flex gap-2">
                      <Chip text="AI Agent" tone={index === 0 ? 'primary' : index === 1 ? 'success' : index === 2 ? 'warning' : 'gray'} />
                      <Chip text="RAG" tone="gray" />
                    </div>
                    <h3 className="truncate text-[16px] font-bold text-[#111827]">
                      {note.title || '未命名笔记'}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-[#6B7280]">
                      {note.summary || note.content}
                    </p>
                    <div className="mt-3 flex items-center gap-3 text-[12px] text-[#9CA3AF]">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={13} />
                        今天 10:30
                      </span>
                      <span>•</span>
                      <span>{index === 0 ? '自动摘要已生成' : '已同步'}</span>
                    </div>
                  </div>
                  <ChevronRight size={18} className="mt-1 flex-shrink-0 text-[#D1D5DB]" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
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
