import {
  Bell,
  ChevronRight,
  Download,
  Folder,
  LogOut,
  Settings,
  Share2,
  Sparkles,
} from 'lucide-react'

const SHADOW = 'shadow-[0_10px_30px_rgba(99,102,241,0.08)]'

const settingsItems = [
  { icon: Share2, label: '同步与备份' },
  { icon: Download, label: '导出 / 导入' },
  { icon: Folder, label: '默认笔记本' },
  { icon: Bell, label: '通知设置' },
]

const statsItems = [
  { label: '笔记', value: '128' },
  { label: '标签', value: '24' },
  { label: '连续天数', value: '15' },
  { label: '知识库大小', value: '12.4 MB' },
]

export function ProfilePage() {
  return (
    <section className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[13px] text-[#6B7280]">账户与设置</div>
          <h1 className="text-[28px] font-bold text-[#111827]">我的</h1>
        </div>
        <button className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#111827] shadow-sm transition hover:text-[#6366F1]">
          <Settings size={20} />
        </button>
      </div>

      {/* Profile card */}
      <div className={`rounded-[28px] bg-white p-6 ${SHADOW}`}>
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-[#6366F1] to-[#10B981] p-[2px]">
            <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-white">
              <img
                src="https://api.dicebear.com/7.x/notionists/svg?seed=Sleepycat&backgroundColor=transparent"
                alt="Avatar"
                className="h-14 w-14"
              />
            </div>
          </div>
          <div>
            <div className="text-[20px] font-bold text-[#111827]">Sleepycat</div>
            <div className="text-[14px] text-[#6B7280]">me@example.com</div>
          </div>
        </div>

        {/* Usage stats */}
        <div className="mt-6 grid grid-cols-4 gap-3">
          {statsItems.map((item) => (
            <div key={item.label} className="rounded-2xl bg-[#F7F8FC] p-3 text-center">
              <div className="text-[18px] font-bold text-[#111827]">{item.value}</div>
              <div className="mt-0.5 text-[11px] text-[#9CA3AF]">{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Pro membership */}
      <div
        className={`overflow-hidden rounded-[22px] bg-gradient-to-br from-[#6366F1] to-[#818CF8] p-6 text-white ${SHADOW}`}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[18px] font-semibold">
              <Sparkles size={18} /> Pro 会员
            </div>
            <div className="text-[13px] text-white/80">有效期至 2027-06-20</div>
          </div>
          <button className="rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-[#6366F1] transition hover:bg-white/90">
            管理订阅
          </button>
        </div>
      </div>

      {/* Settings */}
      <div>
        <h2 className="mb-4 text-[18px] font-bold text-[#111827]">常用设置</h2>
        <div className={`overflow-hidden rounded-[22px] bg-white ${SHADOW}`}>
          {settingsItems.map((item, index) => (
            <div
              key={item.label}
              className={`flex items-center justify-between px-5 py-4 transition hover:bg-[#F7F8FC] ${
                index !== settingsItems.length - 1 ? 'border-b border-[#F3F4F6]' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#F7F8FC] text-[#6B7280]">
                  <item.icon size={18} />
                </div>
                <span className="text-[15px] font-semibold text-[#111827]">
                  {item.label}
                </span>
              </div>
              <ChevronRight size={18} className="text-[#D1D5DB]" />
            </div>
          ))}
        </div>
      </div>

      {/* Danger zone */}
      <div>
        <div className={`overflow-hidden rounded-[22px] bg-white ${SHADOW}`}>
          <div className="flex items-center justify-between px-5 py-4 transition hover:bg-[#FEF2F2]">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#FEF2F2] text-[#F43F5E]">
                <LogOut size={18} />
              </div>
              <span className="text-[15px] font-semibold text-[#F43F5E]">退出登录</span>
            </div>
          </div>
        </div>
      </div>

      {/* App info */}
      <div className="text-center text-[12px] text-[#9CA3AF]">
        Smart Markdown KB v0.1.0 · Built with React + FastAPI
      </div>
    </section>
  )
}
