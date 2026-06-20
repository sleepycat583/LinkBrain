import { useState } from 'react'
import { Filter, Search, X } from 'lucide-react'

const SHADOW = 'shadow-[0_10px_30px_rgba(99,102,241,0.08)]'

const recentSearches = ['RAG', 'Prompt', 'LangChain']
const searchResults = [
  {
    id: 1,
    title: 'RAG 原理与实践',
    excerpt: '本文介绍了 RAG 的基本原理、检索增强生成架构与应用场景。',
    tags: ['AI Agent', 'RAG'],
  },
  {
    id: 2,
    title: 'RAG 性能优化指南',
    excerpt: '讨论了 RAG 系统中检索延迟的优化策略以及缓存方案。',
    tags: ['RAG', '优化'],
  },
  {
    id: 3,
    title: 'LangChain 与 RAG 集成',
    excerpt: '探索如何使用 LangChain 框架构建 RAG 应用。',
    tags: ['LangChain', 'RAG'],
  },
]

export function SearchPage() {
  const [query, setQuery] = useState('')
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = () => {
    if (query.trim()) {
      setHasSearched(true)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <section className="space-y-6">
      {/* Header */}
      <div>
        <div className="text-[13px] text-[#6B7280]">全局检索</div>
        <h1 className="text-[28px] font-bold text-[#111827]">搜索</h1>
      </div>

      {/* Search input */}
      <div className="flex items-center gap-3 rounded-[22px] bg-white px-4 py-3.5 shadow-sm">
        <Search size={18} className="text-[#9CA3AF]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="搜索标题、标签或正文..."
          className="w-full bg-transparent text-[15px] font-semibold text-[#111827] outline-none placeholder:text-[#9CA3AF]"
          autoFocus
        />
        {query && (
          <button
            onClick={() => {
              setQuery('')
              setHasSearched(false)
            }}
            className="rounded-full p-1 text-[#9CA3AF] hover:text-[#6B7280]"
          >
            <X size={18} />
          </button>
        )}
        <button
          onClick={handleSearch}
          className="rounded-2xl bg-[#6366F1] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-[#5558E8]"
        >
          搜索
        </button>
      </div>

      {!hasSearched ? (
        <>
          {/* Recent searches */}
          <div>
            <div className="mb-3 text-[13px] font-semibold text-[#6B7280]">最近搜索</div>
            <div className="flex gap-2">
              {recentSearches.map((term) => (
                <button
                  key={term}
                  onClick={() => {
                    setQuery(term)
                    setHasSearched(true)
                  }}
                  className="rounded-xl bg-[#F3F4F6] px-4 py-2 text-[13px] font-semibold text-[#6B7280] transition hover:bg-[#EEF2FF] hover:text-[#6366F1]"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>

          {/* Suggestions */}
          <div className={`rounded-[22px] bg-white p-5 ${SHADOW}`}>
            <h3 className="mb-4 text-[16px] font-bold text-[#111827]">推荐搜索</h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                'AI Agent',
                'RAG 架构',
                'Prompt 工程',
                '向量数据库',
                'LangChain',
                'Embedding',
              ].map((term) => (
                <button
                  key={term}
                  onClick={() => {
                    setQuery(term)
                    setHasSearched(true)
                  }}
                  className="rounded-2xl bg-[#F7F8FC] px-4 py-3 text-[13px] font-semibold text-[#111827] transition hover:bg-[#EEF2FF] hover:text-[#6366F1]"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Results header */}
          <div className="flex items-center justify-between text-[13px] text-[#6B7280]">
            <div>
              搜索结果{' '}
              <span className="font-semibold text-[#111827]">{searchResults.length}</span> 条
            </div>
            <div className="flex items-center gap-1">
              <Filter size={14} /> 按相关度
            </div>
          </div>

          {/* Results */}
          <div className="space-y-3">
            {searchResults.map((result) => (
              <div key={result.id} className={`rounded-[22px] bg-white p-5 ${SHADOW}`}>
                <div className="mb-2 text-[16px] font-semibold text-[#111827]">
                  <span className="text-[#6366F1]">{query}</span>
                  {result.title.replace(new RegExp(`^${query}`), '')}
                </div>
                <p className="text-[13px] leading-relaxed text-[#6B7280]">
                  {result.excerpt.split(query).map((part, i) =>
                    i === 0 ? (
                      part
                    ) : (
                      <span key={i}>
                        <span className="font-semibold text-[#6366F1]">{query}</span>
                        {part}
                      </span>
                    )
                  )}
                </p>
                <div className="mt-3 flex gap-2">
                  {result.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-xl bg-[#F3F4F6] px-3 py-1 text-[12px] font-semibold text-[#6B7280]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  )
}
