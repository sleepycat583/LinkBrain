import { useState } from 'react'
import { Search } from 'lucide-react'

const SHADOW = 'shadow-[0_10px_30px_rgba(99,102,241,0.08)]'

interface GraphNode {
  id: string
  label: string
  x: number
  y: number
  color: string
  size: 'lg' | 'md' | 'sm'
}

const graphNodes: GraphNode[] = [
  { id: 'ai-agent', label: 'AI Agent', x: 50, y: 48, color: 'bg-[#6366F1]', size: 'lg' },
  { id: 'langchain', label: 'LangChain', x: 22, y: 28, color: 'bg-[#10B981]', size: 'md' },
  { id: 'prompt', label: 'Prompt', x: 78, y: 26, color: 'bg-[#F59E0B]', size: 'md' },
  { id: 'rag', label: 'RAG', x: 20, y: 68, color: 'bg-white/10 ring-1 ring-white/15', size: 'md' },
  { id: 'embedding', label: 'Embedding', x: 76, y: 72, color: 'bg-white/10 ring-1 ring-white/15', size: 'md' },
  { id: 'llm', label: 'LLM', x: 50, y: 16, color: 'bg-white/10 ring-1 ring-white/15', size: 'sm' },
]

const graphEdges = [
  { from: 'ai-agent', to: 'langchain' },
  { from: 'ai-agent', to: 'prompt' },
  { from: 'ai-agent', to: 'rag' },
  { from: 'ai-agent', to: 'embedding' },
  { from: 'ai-agent', to: 'llm' },
  { from: 'langchain', to: 'llm' },
  { from: 'prompt', to: 'llm' },
  { from: 'rag', to: 'embedding' },
]

export function KnowledgeGraphPage() {
  const [activeFilter, setActiveFilter] = useState('按标签')
  const [focusedNode, setFocusedNode] = useState<string | null>('ai-agent')

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[13px] text-[#6B7280]">关系网络</div>
          <h1 className="text-[28px] font-bold text-[#111827]">知识图谱</h1>
        </div>
        <button className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#111827] shadow-sm">
          <Search size={20} />
        </button>
      </div>

      {/* Filter chips */}
      <div className="flex gap-2">
        {['按标签', '按时间', '按引用'].map((tab) => (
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

      {/* Graph visualization */}
      <div className={`overflow-hidden rounded-[32px] bg-gradient-to-br from-[#0F172A] via-[#111827] to-[#312E81] p-6 ${SHADOW}`}>
        {/* SVG edges */}
        <div className="relative aspect-[4/3] w-full max-w-3xl mx-auto" style={{ minHeight: 480 }}>
          <svg className="absolute inset-0 h-full w-full" style={{ pointerEvents: 'none' as React.CSSProperties['pointerEvents'] }}>
            {graphEdges.map((edge) => {
              const from = graphNodes.find((n) => n.id === edge.from)
              const to = graphNodes.find((n) => n.id === edge.to)
              if (!from || !to) return null
              return (
                <line
                  key={`${edge.from}-${edge.to}`}
                  x1={`${from.x}%`}
                  y1={`${from.y}%`}
                  x2={`${to.x}%`}
                  y2={`${to.y}%`}
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth={focusedNode === edge.from || focusedNode === edge.to ? 2 : 1}
                />
              )
            })}
          </svg>

          {/* Nodes */}
          {graphNodes.map((node) => {
            const isFocused = focusedNode === node.id
            const sizeClass =
              node.size === 'lg'
                ? 'h-[88px] w-[88px] text-[14px]'
                : node.size === 'md'
                  ? 'h-auto px-4 py-2.5 text-[12px]'
                  : 'h-auto px-3 py-1.5 text-[11px]'
            return (
              <button
                key={node.id}
                onClick={() => setFocusedNode(node.id)}
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full font-semibold text-white transition-all ${
                  node.size === 'lg'
                    ? `${node.color} shadow-[0_0_30px_rgba(99,102,241,0.5)] border border-white/20 flex items-center justify-center`
                    : `${node.color} backdrop-blur-md`
                } ${isFocused ? 'ring-2 ring-white/50 scale-110' : ''}`}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
              >
                {node.label}
              </button>
            )
          })}
        </div>

        {/* Focused node info */}
        {focusedNode && (
          <div className="mx-auto mt-4 max-w-md rounded-[22px] bg-white/10 p-4 backdrop-blur-md ring-1 ring-white/10">
            <div className="flex items-center justify-between text-[13px] text-white/70">
              <span>当前聚焦节点</span>
              <span>
                {
                  graphEdges.filter((e) => e.from === focusedNode || e.to === focusedNode)
                    .length
                }{' '}
                条关联
              </span>
            </div>
            <div className="mt-2 text-[16px] font-bold text-white">
              {graphNodes.find((n) => n.id === focusedNode)?.label}
            </div>
            <div className="mt-1 text-[13px] text-white/70">
              连接了 RAG、Prompt、Embedding 等关键概念。
            </div>
          </div>
        )}
      </div>

      {/* Related nodes list */}
      <div className={`rounded-[22px] bg-white p-5 ${SHADOW}`}>
        <h2 className="mb-4 text-[18px] font-bold text-[#111827]">所有知识点</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {graphNodes.map((node) => (
            <button
              key={node.id}
              onClick={() => setFocusedNode(node.id)}
              className={`rounded-2xl p-4 text-left transition ${
                node.id === focusedNode
                  ? 'bg-[#EEF2FF] ring-2 ring-[#6366F1]/30'
                  : 'bg-[#F7F8FC] hover:bg-[#EEF2FF]'
              }`}
            >
              <div className="text-[14px] font-semibold text-[#111827]">{node.label}</div>
              <div className="mt-1 text-[12px] text-[#6B7280]">
                {graphEdges.filter((e) => e.from === node.id || e.to === node.id).length} 条关联
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
