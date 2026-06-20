import { Link, NavLink } from 'react-router-dom'
import type { ReactNode } from 'react'
import { Sparkles, PenLine } from 'lucide-react'

interface LayoutProps {
  children: ReactNode
}

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    'rounded-full px-4 py-2 text-[13px] font-semibold transition',
    isActive
      ? 'bg-[#6366F1] text-white shadow-[0_8px_20px_rgba(99,102,241,0.30)]'
      : 'text-[#6B7280] hover:text-[#111827]',
  ].join(' ')

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-[#EEF1F7]">
      {/* Top header */}
      <header className="border-b border-white/70 bg-white/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#6366F1] to-[#818CF8] text-white">
              <Sparkles size={18} />
            </div>
            <span className="text-lg font-bold tracking-tight text-[#111827]">
              Smart Markdown KB
            </span>
          </Link>

          <nav className="flex items-center gap-1 rounded-full bg-[#F3F4F6] p-1">
            <NavLink to="/" className={navLinkClass} end>
              首页
            </NavLink>
            <NavLink to="/notes" className={navLinkClass} end>
              笔记
            </NavLink>
            <NavLink to="/graph" className={navLinkClass}>
              图谱
            </NavLink>
            <NavLink to="/tags" className={navLinkClass}>
              标签
            </NavLink>
            <NavLink to="/insights" className={navLinkClass}>
              洞察
            </NavLink>
            <NavLink to="/search" className={navLinkClass}>
              搜索
            </NavLink>
            <NavLink to="/profile" className={navLinkClass}>
              我的
            </NavLink>
          </nav>

          <Link
            to="/notes/new"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6366F1] to-[#818CF8] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_8px_20px_rgba(99,102,241,0.30)] transition hover:-translate-y-0.5"
          >
            <PenLine size={16} />
            新建笔记
          </Link>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-7xl px-6 py-8">{children}</main>
    </div>
  )
}
