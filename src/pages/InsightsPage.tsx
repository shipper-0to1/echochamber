import { Link } from 'react-router-dom'
import { useEchoes } from '@/hooks/useEchoes'
import { MoodBadge } from '@/components/MoodBadge'
import type { Mood } from '@/types'
import { Sparkles, TrendingUp } from 'lucide-react'

export function InsightsPage() {
  const { echoes, insights, ready } = useEchoes()

  if (!ready) return <div className="text-[var(--color-fog)] text-sm">Loading…</div>

  const moodCounts = echoes.reduce<Partial<Record<Mood, number>>>((acc, e) => {
    acc[e.mood] = (acc[e.mood] ?? 0) + 1
    return acc
  }, {})
  const sortedMoods = (Object.entries(moodCounts) as [Mood, number][]).sort((a, b) => b[1] - a[1])

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Insights</h1>
        <p className="text-sm text-[var(--color-fog)] mt-1">
          Patterns across your echoes — private, on-device.
        </p>
      </div>

      {echoes.length === 0 ? (
        <div className="text-center py-12 space-y-2">
          <p className="text-[var(--color-paper)]">No insights yet</p>
          <p className="text-sm text-[var(--color-fog)]">Record a few echoes to surface patterns.</p>
          <Link to="/" className="inline-flex mt-2 text-sm text-[var(--color-amber)]">Record an echo</Link>
        </div>
      ) : (
        <>
          <section className="rounded-2xl border border-[var(--color-ink-muted)] bg-[var(--color-ink-soft)]/40 p-5 space-y-4">
            <div className="flex items-center gap-2 text-[var(--color-amber)]">
              <TrendingUp className="w-4 h-4" />
              <h2 className="text-sm font-medium">Mood landscape</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {sortedMoods.map(([mood, count]) => (
                <div key={mood} className="flex items-center gap-2">
                  <MoodBadge mood={mood} />
                  <span className="text-xs text-[var(--color-fog)]">{count}</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-[var(--color-fog)]">
              Across {echoes.length} echoes. Dominant tone:{' '}
              <span className="text-[var(--color-paper)] capitalize">{sortedMoods[0]?.[0] ?? '—'}</span>
            </p>
          </section>

          {insights.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center gap-2 text-[var(--color-amber)]">
                <Sparkles className="w-4 h-4" />
                <h2 className="text-sm font-medium">Reflections on patterns</h2>
              </div>
              {insights.map((ins) => (
                <div key={ins.id} className="rounded-2xl border border-[var(--color-ink-muted)] bg-[var(--color-ink-soft)]/40 p-5">
                  <h3 className="font-medium text-[var(--color-paper)]">{ins.title}</h3>
                  <p className="text-sm text-[var(--color-fog)] mt-2 leading-relaxed">{ins.body}</p>
                </div>
              ))}
            </section>
          )}
        </>
      )}
    </div>
  )
}
