import { NavLink, Outlet } from 'react-router-dom'
import { Mic, LayoutGrid, Sparkles, Waves } from 'lucide-react'
import { cn } from '@/lib/utils'

const links = [
  { to: '/', label: 'Record', icon: Mic },
  { to: '/chamber', label: 'Chamber', icon: LayoutGrid },
  { to: '/insights', label: 'Insights', icon: Sparkles },
]

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-ink)]">
      <header className="sticky top-0 z-40 border-b border-[var(--color-ink-muted)]/60 bg-[var(--color-ink)]/90 backdrop-blur-md">
        <div className="mx-auto max-w-3xl px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Waves className="w-5 h-5 text-[var(--color-amber)]" />
            <span className="font-semibold tracking-tight text-[var(--color-paper)]">EchoChamber</span>
          </div>
          <nav className="flex items-center gap-1">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm transition-colors',
                    isActive
                      ? 'bg-[var(--color-ink-muted)] text-[var(--color-paper)]'
                      : 'text-[var(--color-fog)] hover:text-[var(--color-paper)] hover:bg-[var(--color-ink-soft)]'
                  )
                }
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="flex-1 mx-auto w-full max-w-3xl px-4 py-8">
        <Outlet />
      </main>
      <footer className="border-t border-[var(--color-ink-muted)]/40 py-4 text-center text-xs text-[var(--color-fog)]">
        An audio diary that listens back · local-first
      </footer>
    </div>
  )
}
