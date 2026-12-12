import type { ReactNode } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router'
import { useDueCount } from '../lib/progress'

export function Page({ title, subtitle, back, children }: { title: string; subtitle?: string; back?: string; children: ReactNode }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  return (
    <div className="mx-auto max-w-xl">
      <header className="sticky top-0 z-10 border-b border-zinc-900 bg-black/90 px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur">
        <div className="flex items-center gap-2">
          {back && (
            <button type="button" onClick={() => navigate(back)} aria-label="Back" className="-ml-2 grid size-11 place-items-center rounded-full text-zinc-400 active:bg-zinc-900">
              <svg viewBox="0 0 20 20" fill="currentColor" className="size-6" aria-hidden>
                <path d="M12.7 4.3a1 1 0 0 1 0 1.4L8.4 10l4.3 4.3a1 1 0 0 1-1.4 1.4l-5-5a1 1 0 0 1 0-1.4l5-5a1 1 0 0 1 1.4 0Z" />
              </svg>
            </button>
          )}
          <div className="min-w-0 flex-1">
            {subtitle && <div className="truncate text-xs font-medium uppercase tracking-wide text-zinc-500">{subtitle}</div>}
            <h1 className="text-lg font-semibold leading-tight text-zinc-50">{title}</h1>
          </div>
          {pathname !== '/symbols' && (
            <Link to="/symbols" className="-mr-1 flex min-h-11 shrink-0 items-center gap-1 rounded-full border border-zinc-800 px-3 text-xs font-medium text-zinc-300 active:bg-zinc-900">
              <span className="font-serif text-base leading-none text-amber-300">∀</span> Symbols
            </Link>
          )}
        </div>
      </header>
      <main className="space-y-5 px-4 pb-32 pt-4">{children}</main>
    </div>
  )
}

const tabs = [
  { to: '/', label: 'Learn', icon: 'M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 1 4 17.5v-12ZM13 4h5.5A1.5 1.5 0 0 1 20 5.5v12a1.5 1.5 0 0 1-1.5 1.5H13V4Z' },
  { to: '/review', label: 'Review', icon: 'M12 4a8 8 0 1 0 7.75 6H17.7A6 6 0 1 1 12 6c1.66 0 3.15.67 4.24 1.76L13 11h7V4l-2.35 2.35A7.97 7.97 0 0 0 12 4Z' },
  { to: '/lab', label: 'Lab', icon: 'M4 20V4h2v14h14v2H4Zm4-4 4-6 3 3 5-7 1.6 1.2-6.4 9-3-3-2.6 3.9L8 16Z' },
  { to: '/progress', label: 'Progress', icon: 'M5 20v-7h3v7H5Zm5.5 0V9h3v11h-3ZM16 20V4h3v16h-3Z' },
]

export function BottomNav() {
  const due = useDueCount()
  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-zinc-900 bg-black/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
      <div className="mx-auto grid max-w-xl grid-cols-4">
        {tabs.map((t) => (
          <NavLink
            key={t.to}
            to={t.to}
            end={t.to === '/'}
            className={({ isActive }) => `relative flex min-h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium ${isActive ? 'text-amber-300' : 'text-zinc-500'}`}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="size-6" aria-hidden>
              <path d={t.icon} />
            </svg>
            {t.label}
            {t.to === '/review' && due > 0 && (
              <span className="absolute right-[calc(50%-22px)] top-2 min-w-5 rounded-full bg-rose-500 px-1 text-center text-[10px] font-bold leading-5 text-white">{due > 99 ? '99+' : due}</span>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-1.5 overflow-hidden rounded-full bg-zinc-800" role="progressbar" aria-valuenow={Math.round(value * 100)} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full rounded-full bg-amber-400 transition-[width]" style={{ width: `${value * 100}%` }} />
    </div>
  )
}
