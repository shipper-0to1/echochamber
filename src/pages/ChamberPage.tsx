import { Link } from 'react-router-dom'
import { useEchoes } from '@/hooks/useEchoes'
import { MoodBadge } from '@/components/MoodBadge'
import { formatDuration, formatRelative } from '@/lib/utils'
import { Clock, MessageSquare } from 'lucide-react'

export function ChamberPage() {
  const { echoes, ready } = useEchoes()

  if (!ready) return <div className="text-[var(--color-fog)] text-sm">Loading chamber…</div>

  if (echoes.length === 0) {
    return (
      <div className="text-center py-16 space-y-3">
        <p className="text-[var(--color-paper)] font-medium">The chamber is empty</p>
        <p className="text-sm text-[var(--color-fog)]">Record your first echo to begin.</p>
        <Link to="/" className="inline-flex mt-2 rounded-full bg-[var(--color-amber)] text-[var(--color-ink)] px-5 py-2 text-sm font-medium">
          Record
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">The Chamber</h1>
        <p className="text-sm text-[var(--color-fog)] mt-1">{echoes.length} echoes</p>
      </div>
      <ul className="space-y-3">
        {echoes.map((echo) => (
          <li key={echo.id}>
            <Link
              to={`/echo/${echo.id}`}
              className="block rounded-2xl border border-[var(--color-ink-muted)] bg-[var(--color-ink-soft)]/40 hover:bg-[var(--color-ink-soft)] transition p-4"
            >
              <h2 className="font-medium text-[var(--color-paper)] truncate">{echo.title}</h2>
              <p className="text-sm text-[var(--color-fog)] mt-1 line-clamp-2">{echo.transcript}</p>
              <div className="flex flex-wrap items-center gap-2 mt-3">
                <MoodBadge mood={echo.mood} />
                <span className="inline-flex items-center gap-1 text-xs text-[var(--color-fog)]">
                  <Clock className="w-3 h-3" />
                  {formatDuration(echo.duration)}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-[var(--color-fog)]">
                  <MessageSquare className="w-3 h-3" />
                  {formatRelative(new Date(echo.createdAt))}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
