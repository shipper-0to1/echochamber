import type { Mood } from '@/types'
import { cn } from '@/lib/utils'

const styles: Record<Mood, string> = {
  calm: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  anxious: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  hopeful: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  frustrated: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
  grateful: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  reflective: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
  energized: 'bg-yellow-500/15 text-yellow-300 border-yellow-500/30',
  tired: 'bg-slate-500/15 text-slate-300 border-slate-500/30',
}

export function MoodBadge({ mood, className }: { mood: Mood; className?: string }) {
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-full text-xs border capitalize', styles[mood], className)}>
      {mood}
    </span>
  )
}
