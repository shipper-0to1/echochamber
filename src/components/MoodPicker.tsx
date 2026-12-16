import { MOOD_PRESETS, type Mood } from '../lib/types'
import { cn } from '../lib/utils'

type Props = {
  value: Mood
  onChange: (m: Mood) => void
}

export function MoodPicker({ value, onChange }: Props) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {MOOD_PRESETS.map((p) => {
          const selected =
            Math.abs(p.valence - value.valence) < 0.05 &&
            Math.abs(p.arousal - value.arousal) < 0.05
          return (
            <button
              key={p.label}
              type="button"
              onClick={() => onChange({ valence: p.valence, arousal: p.arousal })}
              className={cn(
                'px-3 py-1.5 rounded-full text-sm font-medium transition-all border',
                selected
                  ? 'border-transparent text-void scale-105'
                  : 'border-border bg-elevated text-soft hover:border-muted hover:text-text'
              )}
              style={
                selected
                  ? { backgroundColor: p.color, boxShadow: `0 0 20px ${p.color}44` }
                  : undefined
              }
            >
              {p.label}
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-2 gap-4 pt-1">
        <label className="space-y-1.5">
          <span className="text-xs text-muted uppercase tracking-wider">Valence</span>
          <input
            type="range"
            min={-1}
            max={1}
            step={0.05}
            value={value.valence}
            onChange={(e) =>
              onChange({ ...value, valence: parseFloat(e.target.value) })
            }
            className="w-full accent-accent h-1.5"
          />
          <div className="flex justify-between text-[10px] text-muted">
            <span>Tense</span>
            <span>Calm</span>
          </div>
        </label>
        <label className="space-y-1.5">
          <span className="text-xs text-muted uppercase tracking-wider">Energy</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={value.arousal}
            onChange={(e) =>
              onChange({ ...value, arousal: parseFloat(e.target.value) })
            }
            className="w-full accent-accent h-1.5"
          />
          <div className="flex justify-between text-[10px] text-muted">
            <span>Low</span>
            <span>High</span>
          </div>
        </label>
      </div>
    </div>
  )
}
