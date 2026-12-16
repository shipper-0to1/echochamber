import { Play, Pause, Trash2, MapPin, Tag } from 'lucide-react'
import type { Echo } from '../lib/types'
import { moodColor, moodLabel } from '../lib/types'
import { useStore } from '../lib/store'
import { Waveform } from './Waveform'
import { formatDuration, formatRelativeDate, cn } from '../lib/utils'

type Props = {
  echo: Echo
}

export function EchoCard({ echo }: Props) {
  const { playingId, playEcho, stopPlayback, deleteEcho } = useStore()
  const isPlaying = playingId === echo.id
  const color = moodColor(echo.mood)

  return (
    <article
      className={cn(
        'group rounded-2xl border bg-surface/80 backdrop-blur-sm p-4 transition-all hover:border-border',
        isPlaying ? 'border-accent/50 shadow-lg shadow-accent/10' : 'border-border/60'
      )}
    >
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={() => (isPlaying ? stopPlayback() : playEcho(echo))}
          className={cn(
            'shrink-0 flex items-center justify-center size-11 rounded-full transition',
            isPlaying
              ? 'bg-accent text-white'
              : 'bg-elevated text-soft hover:text-text hover:bg-border'
          )}
          style={isPlaying ? { boxShadow: `0 0 24px ${color}55` } : undefined}
        >
          {isPlaying ? (
            <Pause className="size-4 fill-current" />
          ) : (
            <Play className="size-4 fill-current ml-0.5" />
          )}
        </button>

        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium"
              style={{ backgroundColor: `${color}22`, color }}
            >
              {moodLabel(echo.mood)}
            </span>
            <span className="text-xs text-muted tabular-nums">
              {formatDuration(echo.duration)}
            </span>
            <span className="text-xs text-muted">·</span>
            <span className="text-xs text-muted">
              {formatRelativeDate(echo.createdAt)}
            </span>
          </div>

          <Waveform
            audioData={echo.audioData}
            active={isPlaying}
            bars={28}
            className="h-8"
          />

          {echo.note && (
            <p className="text-sm text-soft leading-relaxed line-clamp-2">
              {echo.note}
            </p>
          )}

          <div className="flex items-center gap-3 text-xs text-muted flex-wrap">
            {echo.place && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3" />
                {echo.place}
              </span>
            )}
            {echo.tags.length > 0 && (
              <span className="inline-flex items-center gap-1">
                <Tag className="size-3" />
                {echo.tags.join(', ')}
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            if (confirm('Delete this echo?')) deleteEcho(echo.id)
          }}
          className="shrink-0 opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-muted hover:text-tense hover:bg-tense/10 transition"
          title="Delete"
        >
          <Trash2 className="size-4" />
        </button>
      </div>
    </article>
  )
}
