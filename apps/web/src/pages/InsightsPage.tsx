import {
  BarChart3,
  BookOpen,
  Clock,
  Zap,
} from 'lucide-react'

const SHADOW = 'shadow-[0_10px_30px_rgba(99,102,241,0.08)]'

const statsCards = [
  {
    label: '笔记数',
    value: '128',
    change: '+12.5%',
    changePositive: true,
    icon: BookOpen,
    color: 'bg-[#EEF2FF] text-[#6366F1]',
  },
  {
    label: '学习时长',
    value: '18.6h',
    change: '+8.3%',
    changePositive: true,
    icon: Clock,
    color: 'bg-[#ECFDF5] text-[#10B981]',
  },
  {
    label: '知识点',
    value: '256',
    change: '+23.1%',
    changePositive: true,
    icon: Zap,
    color: 'bg-[#FFF7ED] text-[#F59E0B]',
  },
  {
    label: '关联关系',
    value: '486',
    change: '-2.1%',
    changePositive: false,
    icon: BarChart3,
    color: 'bg-[#FEF2F2] text-[#F43F5E]',
  },
]

const topTags = [
  { tag: 'AI Agent', count: 42, width: '100%' },
  { tag: 'RAG', count: 38, width: '88%' },
  { tag: 'Prompt', count: 33, width: '72%' },
  { tag: 'LangChain', count: 28, width: '55%' },
  { tag: 'Python', count: 25, width: '45%' },
]

export function InsightsPage() {
  return (
    <section className="space-y-8">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <div className="text-[13px] text-[#6B7280]">数据概览</div>
          <h1 className="text-[28px] font-bold text-[#111827]">洞察</h1>
        </div>
        <div className="flex rounded-2xl bg-white p-1 shadow-sm">
          <button className="rounded-xl bg-[#6366F1] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_8px_20px_rgba(99,102,241,0.25)]">
            本周
          </button>
          <button className="rounded-xl px-4 py-2 text-[13px] font-semibold text-[#6B7280]">
            本月
          </button>
          <button className="rounded-xl px-4 py-2 text-[13px] font-semibold text-[#6B7280]">
            全部
          </button>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {statsCards.map((card) => (
          <div key={card.label} className={`rounded-[22px] bg-white p-5 ${SHADOW}`}>
            <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-2xl ${card.color}`}>
              <card.icon size={20} />
            </div>
            <div className="text-[13px] text-[#6B7280]">{card.label}</div>
            <div className="mt-1 text-[28px] font-bold text-[#111827]">{card.value}</div>
            <div
              className={`mt-1 text-[12px] font-semibold ${
                card.changePositive ? 'text-[#10B981]' : 'text-[#F43F5E]'
              }`}
            >
              {card.change}
            </div>
          </div>
        ))}
      </div>

      {/* Tag heatmap */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[18px] font-bold text-[#111827]">标签热度</h2>
          <span className="text-[13px] font-semibold text-[#6366F1]">TOP 5</span>
        </div>
        <div className={`rounded-[22px] bg-white p-6 ${SHADOW}`}>
          <div className="space-y-5">
            {topTags.map((item) => (
              <div key={item.tag} className="flex items-center gap-4 text-[14px]">
                <div className="w-24 font-semibold text-[#111827]">{item.tag}</div>
                <div className="h-3 flex-1 overflow-hidden rounded-full bg-[#F3F4F6]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#6366F1] to-[#818CF8] transition-all duration-700"
                    style={{ width: item.width }}
                  />
                </div>
                <div className="w-10 text-right font-semibold text-[#6B7280]">
                  {item.count}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Additional info */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className={`rounded-[22px] bg-white p-5 ${SHADOW}`}>
          <h3 className="mb-4 text-[16px] font-bold text-[#111827]">学习趋势</h3>
          <div className="space-y-3">
            {[
              { day: '周一', hours: 3.5, max: 5 },
              { day: '周二', hours: 2.8, max: 5 },
              { day: '周三', hours: 4.2, max: 5 },
              { day: '周四', hours: 3.0, max: 5 },
              { day: '周五', hours: 3.8, max: 5 },
              { day: '周六', hours: 1.2, max: 5 },
              { day: '周日', hours: 0.8, max: 5 },
            ].map((item) => (
              <div key={item.day} className="flex items-center gap-3 text-[13px]">
                <div className="w-10 text-[#6B7280]">{item.day}</div>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#F3F4F6]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#6366F1] to-[#818CF8]"
                    style={{ width: `${(item.hours / item.max) * 100}%` }}
                  />
                </div>
                <div className="w-12 text-right font-semibold text-[#111827]">
                  {item.hours}h
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={`rounded-[22px] bg-white p-5 ${SHADOW}`}>
          <h3 className="mb-4 text-[16px] font-bold text-[#111827]">实体分布</h3>
          <div className="space-y-3">
            {[
              { type: '概念', count: 98, pct: 38 },
              { type: '技术', count: 72, pct: 28 },
              { type: '工具', count: 48, pct: 19 },
              { type: '人物', count: 24, pct: 9 },
              { type: '其他', count: 14, pct: 6 },
            ].map((item) => (
              <div key={item.type} className="flex items-center gap-3 text-[13px]">
                <div className="w-12 text-[#6B7280]">{item.type}</div>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#F3F4F6]">
                  <div
                    className="h-full rounded-full bg-[#10B981]"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
                <div className="w-10 text-right font-semibold text-[#111827]">
                  {item.count}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
