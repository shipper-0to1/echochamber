import { useCallback, useEffect, useRef, useState } from 'react'
import { Mic, Square, Type } from 'lucide-react'
import { cn, formatDuration } from '@/lib/utils'

type Mode = 'idle' | 'recording' | 'text'

interface Props {
  onComplete: (transcript: string, duration: number) => void
}

export function Recorder({ onComplete }: Props) {
  const [mode, setMode] = useState<Mode>('idle')
  const [seconds, setSeconds] = useState(0)
  const [text, setText] = useState('')
  const [supported, setSupported] = useState(true)
  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const timerRef = useRef<number | null>(null)
  const transcriptRef = useRef('')

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) {
      setSupported(false)
      return
    }
    const rec = new SR()
    rec.continuous = true
    rec.interimResults = true
    rec.lang = 'en-US'
    rec.onresult = (e: SpeechRecognitionEvent) => {
      let final = ''
      for (let i = 0; i < e.results.length; i++) {
        final += e.results[i][0].transcript
      }
      transcriptRef.current = final.trim()
    }
    rec.onerror = () => {}
    recognitionRef.current = rec
    return () => {
      try { rec.stop() } catch { /* noop */ }
    }
  }, [])

  const startRecording = useCallback(() => {
    if (!recognitionRef.current) {
      setMode('text')
      return
    }
    transcriptRef.current = ''
    setSeconds(0)
    setMode('recording')
    try {
      recognitionRef.current.start()
    } catch {
      setMode('text')
      return
    }
    timerRef.current = window.setInterval(() => setSeconds((s) => s + 1), 1000)
  }, [])

  const stopRecording = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
    try { recognitionRef.current?.stop() } catch { /* noop */ }
    const t = transcriptRef.current
    setMode('idle')
    if (t.length > 8) {
      onComplete(t, seconds)
    } else {
      setMode('text')
      setText(t)
    }
  }, [onComplete, seconds])

  const submitText = () => {
    const t = text.trim()
    if (t.length < 8) return
    onComplete(t, Math.max(10, Math.round(t.split(/\s+/).length * 0.4)))
    setText('')
    setMode('idle')
  }

  if (mode === 'text') {
    return (
      <div className="space-y-4">
        <p className="text-sm text-[var(--color-fog)]">
          {supported
            ? 'Speech was short or unavailable — type your echo instead.'
            : "Speech recognition isn't available in this browser. Type your echo."}
        </p>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What's on your mind…"
          rows={6}
          className="w-full rounded-2xl bg-[var(--color-ink-soft)] border border-[var(--color-ink-muted)] px-4 py-3 text-[var(--color-paper)] placeholder:text-[var(--color-fog)] focus:outline-none focus:ring-2 focus:ring-[var(--color-amber)]/40 resize-none"
        />
        <div className="flex gap-2">
          <button
            onClick={submitText}
            disabled={text.trim().length < 8}
            className="flex-1 rounded-full bg-[var(--color-amber)] text-[var(--color-ink)] font-medium py-2.5 disabled:opacity-40 hover:brightness-110 transition"
          >
            Save echo
          </button>
          <button
            onClick={() => { setMode('idle'); setText('') }}
            className="px-4 rounded-full border border-[var(--color-ink-muted)] text-[var(--color-fog)] hover:text-[var(--color-paper)]"
          >
            Cancel
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-8 py-6">
      <div className="relative flex items-center justify-center">
        {mode === 'recording' && (
          <>
            <div className="absolute w-36 h-36 rounded-full bg-[var(--color-coral)]/20 pulse-ring" />
            <div className="absolute w-28 h-28 rounded-full bg-[var(--color-coral)]/15 pulse-ring" style={{ animationDelay: '0.4s' }} />
          </>
        )}
        <button
          onClick={mode === 'recording' ? stopRecording : startRecording}
          className={cn(
            'relative z-10 w-24 h-24 rounded-full flex items-center justify-center transition-all shadow-lg',
            mode === 'recording'
              ? 'bg-[var(--color-coral)] text-white scale-105'
              : 'bg-[var(--color-amber)] text-[var(--color-ink)] hover:scale-105'
          )}
          aria-label={mode === 'recording' ? 'Stop recording' : 'Start recording'}
        >
          {mode === 'recording' ? <Square className="w-8 h-8 fill-current" /> : <Mic className="w-9 h-9" />}
        </button>
      </div>

      {mode === 'recording' ? (
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-end gap-1 h-10">
            {Array.from({ length: 7 }).map((_, i) => (
              <div
                key={i}
                className="w-1.5 rounded-full bg-[var(--color-coral)] wave-bar"
                style={{ animationDelay: `${i * 0.1}s`, height: '40%' }}
              />
            ))}
          </div>
          <p className="text-2xl font-mono tabular-nums text-[var(--color-paper)]">{formatDuration(seconds)}</p>
          <p className="text-sm text-[var(--color-fog)]">Listening… speak freely</p>
        </div>
      ) : (
        <div className="text-center space-y-2">
          <p className="text-[var(--color-paper)] font-medium">Tap to record an echo</p>
          <p className="text-sm text-[var(--color-fog)] max-w-xs">
            Speak what's on your mind. EchoChamber will reflect it back.
          </p>
          <button
            onClick={() => setMode('text')}
            className="mt-2 inline-flex items-center gap-1.5 text-sm text-[var(--color-fog)] hover:text-[var(--color-amber)] transition"
          >
            <Type className="w-4 h-4" /> Type instead
          </button>
        </div>
      )}
    </div>
  )
}
