import { useEffect, useMemo } from 'react'
import { Waves, Search } from 'lucide-react'
import { useStore } from './lib/store'
import { MOOD_PRESETS, moodLabel } from './lib/types'
import { EchoCard } from './components/EchoCard'
import { Recorder } from './components/Recorder'
import { cn } from './lib/utils'

export default function App() {
  const {
    echoes,
    loaded,
    load,
    filterMood,
    setFilterMood,
    search,
    setSearch,
  } = useStore()

  useEffect(() => {
    load()
  }, [load])

  const filtered = useMemo(() => {
    let list = echoes
    if (filterMood) {
      list = list.filter((e) => moodLabel(e.mood) === filterMood)
    }
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (e) =>
          e.note.toLowerCase().includes(q) ||
          e.tags.some((t) => t.toLowerCase().includes(q)) ||
          (e.place?.toLowerCase().includes(q) ?? false) ||
          moodLabel(e.mood).toLowerCase().includes(q)
      )
    }
    return list
  }, [echoes, filterMood, search])

  return (
    <div className="min-h-dvh flex flex-col">
      <header className="sticky top-0 z-40 border-b border-border/50 bg-void/80 backdrop-blur-xl">
        <div className="mx-auto max-w-2xl px-4 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center justify-center size-9 rounded-xl bg-accent/15 text-accent">
              <Waves className="size-5" />
            </div>
            <div>
              <h1 className="font-display text-lg font-semibold tracking-tight leading-none">
                EchoChamber
              </h1>
              <p className="text-[11px] text-muted mt-0.5">ambient memory</p>
            </div>
          </div>
          <p className="text-xs text-muted hidden sm:block">
            {echoes.length} echo{echoes.length !== 1 ? 's' : ''} · local only
          </p>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-2xl px-4 py-6 pb-28 space-y-6">
        {loaded && echoes.length === 0 && (
          <section className="rounded-2xl border border-border/60 bg-surface/50 p-8 text-center space-y-4 animate-fade-in">
            <div className="mx-auto flex items-center justify-center size-16 rounded-2xl bg-accent/10 text-accent">
              <Waves className="size-8" />
            </div>
            <h2 className="font-display text-2xl font-medium tracking-tight">
              Capture the texture of moments
            </h2>
            <p className="text-soft text-sm leading-relaxed max-w-sm mx-auto">
              EchoChamber is a local-first ambient sound journal. Record the
              background hum of a place or feeling — rain, room tone, café
              murmur — and tag it with how you felt. Later, search your life by
              mood instead of by date.
            </p>
            <ul className="text-left text-xs text-muted space-y-1.5 max-w-xs mx-auto pt-2">
              <li>· Audio never leaves this device</li>
              <li>· No accounts, no cloud required</li>
              <li>· Designed for silence as much as sound</li>
            </ul>
          </section>
        )}

        {echoes.length > 0 && (
          <div className="space-y-3 animate-fade-in">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search notes, tags, places, moods…"
                className="w-full rounded-xl bg-elevated border border-border pl-10 pr-4 py-2.5 text-sm placeholder:text-muted focus:border-accent"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
              <button
                type="button"
                onClick={() => setFilterMood(null)}
                className={cn(
                  'shrink-0 px-3 py-1 rounded-full text-xs font-medium border transition',
                  !filterMood
                    ? 'bg-accent text-white border-transparent'
                    : 'border-border text-soft hover:border-muted'
                )}
              >
                All
              </button>
              {MOOD_PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() =>
                    setFilterMood(filterMood === p.label ? null : p.label)
                  }
                  className={cn(
                    'shrink-0 px-3 py-1 rounded-full text-xs font-medium border transition',
                    filterMood === p.label
                      ? 'border-transparent text-void'
                      : 'border-border text-soft hover:border-muted'
                  )}
                  style={
                    filterMood === p.label
                      ? { backgroundColor: p.color }
                      : undefined
                  }
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-3">
          {filtered.map((echo, i) => (
            <div
              key={echo.id}
              className="animate-fade-in"
              style={{ animationDelay: `${Math.min(i * 40, 200)}ms` }}
            >
              <EchoCard echo={echo} />
            </div>
          ))}
          {loaded && echoes.length > 0 && filtered.length === 0 && (
            <p className="text-center text-sm text-muted py-12">
              No echoes match this filter.
            </p>
          )}
        </div>
      </main>

      <Recorder />
    </div>
  )
}
