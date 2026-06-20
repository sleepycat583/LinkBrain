import { useState } from 'react'
import { Plus, Search } from 'lucide-react'

const SHADOW = 'shadow-[0_10px_30px_rgba(99,102,241,0.08)]'

interface TagItem {
  name: string
  color: string
  count: number
  weight: number // for cloud sizing - relative font size multiplier
}

const tags: TagItem[] = [
  { name: 'AI Agent', color: '#6366F1', count: 42, weight: 1.2 },
  { name: 'RAG', color: '#10B981', count: 38, weight: 1.05 },
  { name: 'Prompt', color: '#F59E0B', count: 33, weight: 1.1 },
  { name: 'LangChain', color: '#6366F1', count: 28, weight: 0.95 },
  { name: 'Python', color: '#F43F5E', count: 25, weight: 0.85 },
  { name: 'Embedding', color: '#10B981', count: 20, weight: 0.9 },
  { name: 'Vector DB', color: '#F59E0B', count: 18, weight: 0.8 },
  { name: 'Milvus', color: '#6B7280', count: 12, weight: 0.65 },
  { name: 'CoT', color: '#F59E0B', count: 15, weight: 0.7 },
  { name: 'Chain', color: '#6366F1', count: 14, weight: 0.68 },
  { name: 'Tool', color: '#6B7280', count: 10, weight: 0.6 },
  { name: 'Memory', color: '#F43F5E', count: 11, weight: 0.63 },
]

export function TagsPage() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <section className="space-y-8">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <div className="text-[13px] text-[#6B7280]">分类管理</div>
          <h1 className="text-[28px] font-bold text-[#111827]">标签</h1>
        </div>
        <button className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6366F1] to-[#818CF8] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_8px_20px_rgba(99,102,241,0.30)]">
          <Plus size={16} />
          新建标签
        </button>
      </div>

      {/* Search */}
      <div className="flex items-center gap-3 rounded-[22px] bg-white px-4 py-3.5 shadow-sm">
        <Search size={18} className="text-[#9CA3AF]" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="搜索标签..."
          className="w-full bg-transparent text-[14px] text-[#111827] outline-none placeholder:text-[#9CA3AF]"
        />
      </div>

      {/* Tag cloud */}
      <div>
        <h2 className="mb-4 text-[18px] font-bold text-[#111827]">标签云</h2>
        <div className={`rounded-[22px] bg-white p-8 ${SHADOW}`}>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 text-center min-h-[200px]">
            {tags
              .filter((t) =>
                searchQuery ? t.name.toLowerCase().includes(searchQuery.toLowerCase()) : true
              )
              .map((tag) => (
                <button
                  key={tag.name}
                  className="font-bold transition hover:scale-110 hover:opacity-80"
                  style={{
                    color: tag.color,
                    fontSize: `${16 * Math.max(0.6, tag.weight)}px`,
                  }}
                >
                  {tag.name}
                </button>
              ))}
            <button className="rounded-2xl bg-[#F3F4F6] px-4 py-2 text-[13px] font-semibold text-[#6366F1] transition hover:bg-[#EEF2FF]">
              <Plus size={14} className="mr-1 inline-block" />
              新建标签
            </button>
          </div>
        </div>
      </div>

      {/* Recently used */}
      <div>
        <h2 className="mb-4 text-[18px] font-bold text-[#111827]">最近使用</h2>
        <div className="space-y-2">
          {tags.slice(0, 6).map((tag) => (
            <div
              key={tag.name}
              className={`flex items-center justify-between rounded-[22px] bg-white p-4 ${SHADOW} transition hover:-translate-y-0.5`}
            >
              <div className="flex items-center gap-3">
                <div
                  className="h-3.5 w-3.5 rounded-full"
                  style={{ backgroundColor: tag.color }}
                />
                <span className="text-[15px] font-semibold text-[#111827]">
                  {tag.name}
                </span>
              </div>
              <div className="flex items-center gap-4 text-[13px] text-[#9CA3AF]">
                <span>{tag.count} 篇笔记</span>
                <button className="rounded-xl bg-[#F7F8FC] px-3 py-1.5 text-[12px] font-semibold text-[#6B7280] transition hover:bg-[#EEF2FF] hover:text-[#6366F1]">
                  查看
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
