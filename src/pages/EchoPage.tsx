import { Link, useParams, useNavigate } from 'react-router-dom'
import { useEchoes } from '@/hooks/useEchoes'
import { MoodBadge } from '@/components/MoodBadge'
import { formatDuration, formatRelative } from '@/lib/utils'
import { ArrowLeft, Trash2, Sparkles } from 'lucide-react'

export function EchoPage() {
  const { id } = useParams<{ id: string }>()
  const { echoes, ready, deleteEcho } = useEchoes()
  const navigate = useNavigate()
  const echo = echoes.find((e) => e.id === id)

  if (!ready) return <div className="text-[var(--color-fog)] text-sm">Loading…</div>
  if (!echo) {
    return (
      <div className="text-center py-12 space-y-3">
        <p className="text-[var(--color-paper)]">Echo not found</p>
        <Link to="/chamber" className="text-sm text-[var(--color-amber)]">Back to chamber</Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link to="/chamber" className="inline-flex items-center gap-1.5 text-sm text-[var(--color-fog)] hover:text-[var(--color-paper)]">
          <ArrowLeft className="w-4 h-4" /> Chamber
        </Link>
        <button
          onClick={() => {
            if (confirm('Delete this echo?')) {
              deleteEcho(echo.id)
              navigate('/chamber')
            }
          }}
          className="inline-flex items-center gap-1.5 text-sm text-[var(--color-fog)] hover:text-[var(--color-coral)]"
        >
          <Trash2 className="w-4 h-4" /> Delete
        </button>
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">{echo.title}</h1>
        <div className="flex flex-wrap items-center gap-2 text-sm text-[var(--color-fog)]">
          <MoodBadge mood={echo.mood} />
          <span>{formatDuration(echo.duration)}</span>
          <span>·</span>
          <span>{formatRelative(new Date(echo.createdAt))}</span>
        </div>
        {echo.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {echo.tags.map((t) => (
              <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-[var(--color-ink-muted)] text-[var(--color-mist)]">
                {t}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-[var(--color-ink-muted)] bg-[var(--color-ink-soft)]/50 p-5">
        <p className="text-[var(--color-paper)] leading-relaxed whitespace-pre-wrap">{echo.transcript}</p>
      </div>

      <div className="rounded-2xl border border-[var(--color-amber)]/25 bg-[var(--color-amber)]/5 p-5">
        <div className="flex items-center gap-2 text-[var(--color-amber)] mb-2">
          <Sparkles className="w-4 h-4" />
          <span className="text-sm font-medium">Reflection</span>
        </div>
        <p className="text-[var(--color-paper)] leading-relaxed">{echo.reflection}</p>
      </div>
    </div>
  )
}
