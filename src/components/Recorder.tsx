import { useCallback, useEffect, useRef, useState } from 'react'
import { Mic, Square, X } from 'lucide-react'
import { useStore } from '../lib/store'
import { MoodPicker } from './MoodPicker'
import { Waveform } from './Waveform'
import type { Mood } from '../lib/types'
import { formatDuration, cn } from '../lib/utils'

const MAX_SECONDS = 90

export function Recorder() {
  const {
    recordingSeconds,
    setRecording,
    setRecordingSeconds,
    addEcho,
  } = useStore()

  const [open, setOpen] = useState(false)
  const [step, setStep] = useState<'idle' | 'record' | 'tag'>('idle')
  const [mood, setMood] = useState<Mood>({ valence: 0, arousal: 0.35 })
  const [note, setNote] = useState('')
  const [tags, setTags] = useState('')
  const [place, setPlace] = useState('')
  const [pending, setPending] = useState<{
    audioData: string
    mimeType: string
    duration: number
  } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [analyser, setAnalyser] = useState<AnalyserNode | null>(null)
  const [localSeconds, setLocalSeconds] = useState(0)

  const mediaRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const streamRef = useRef<MediaStream | null>(null)
  const timerRef = useRef<number>(0)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const secondsRef = useRef(0)

  const cleanup = useCallback(() => {
    clearInterval(timerRef.current)
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
    audioCtxRef.current?.close().catch(() => {})
    audioCtxRef.current = null
    setAnalyser(null)
    mediaRef.current = null
  }, [])

  useEffect(() => () => cleanup(), [cleanup])

  const stopRecording = useCallback(() => {
    if (mediaRef.current?.state === 'recording') {
      mediaRef.current.stop()
    } else {
      cleanup()
      setRecording(false)
    }
  }, [cleanup, setRecording])

  const startRecording = async () => {
    setError(null)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      })
      streamRef.current = stream

      const ctx = new AudioContext()
      audioCtxRef.current = ctx
      const source = ctx.createMediaStreamSource(stream)
      const anal = ctx.createAnalyser()
      anal.fftSize = 128
      source.connect(anal)
      setAnalyser(anal)

      const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? 'audio/webm;codecs=opus'
        : MediaRecorder.isTypeSupported('audio/webm')
          ? 'audio/webm'
          : 'audio/mp4'

      const recorder = new MediaRecorder(stream, { mimeType })
      chunksRef.current = []
      secondsRef.current = 0
      setLocalSeconds(0)

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data)
      }
      recorder.onstop = async () => {
        const duration = Math.max(1, secondsRef.current)
        const blob = new Blob(chunksRef.current, { type: mimeType })
        const reader = new FileReader()
        reader.onloadend = () => {
          const audioData = reader.result as string
          setPending({
            audioData,
            mimeType,
            duration,
          })
          setStep('tag')
        }
        reader.readAsDataURL(blob)
        cleanup()
        setRecording(false)
      }

      mediaRef.current = recorder
      recorder.start(200)
      setRecording(true)
      setStep('record')
      setRecordingSeconds(0)

      timerRef.current = window.setInterval(() => {
        secondsRef.current += 1
        setLocalSeconds(secondsRef.current)
        setRecordingSeconds(secondsRef.current)
        if (secondsRef.current >= MAX_SECONDS) {
          stopRecording()
        }
      }, 1000)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Microphone access denied. Allow mic permission to capture ambient sound.'
      )
      cleanup()
    }
  }

  const save = async () => {
    if (!pending) return
    await addEcho({
      ...pending,
      mood,
      note: note.trim(),
      tags: tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      place: place.trim() || undefined,
    })
    reset()
  }

  const reset = () => {
    setOpen(false)
    setStep('idle')
    setPending(null)
    setMood({ valence: 0, arousal: 0.35 })
    setNote('')
    setTags('')
    setPlace('')
    setError(null)
    setRecording(false)
    setRecordingSeconds(0)
    setLocalSeconds(0)
    cleanup()
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-accent px-5 py-3.5 text-sm font-medium text-white shadow-lg shadow-accent/30 transition hover:bg-accent-dim hover:scale-105 active:scale-95"
      >
        <Mic className="size-4" />
        Capture echo
      </button>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-void/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl border border-border bg-surface shadow-2xl animate-fade-in overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h2 className="font-display text-lg font-medium tracking-tight">
            {step === 'tag' ? 'Tag this echo' : 'Capture ambient sound'}
          </h2>
          <button
            type="button"
            onClick={reset}
            className="rounded-full p-1.5 text-muted hover:text-text hover:bg-elevated transition"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {error && (
            <p className="text-sm text-tense bg-tense/10 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          {step === 'idle' && (
            <div className="text-center space-y-4 py-4">
              <p className="text-soft text-sm leading-relaxed">
                Record the background texture of this moment — room tone, rain,
                distant traffic, café murmur. No talking required.
              </p>
              <p className="text-xs text-muted">
                Max {MAX_SECONDS}s · Audio stays on this device
              </p>
              <button
                type="button"
                onClick={startRecording}
                className="mx-auto flex items-center justify-center size-20 rounded-full bg-elevated border-2 border-border hover:border-accent transition relative group"
              >
                <Mic className="size-7 text-soft group-hover:text-accent transition" />
              </button>
            </div>
          )}

          {step === 'record' && (
            <div className="text-center space-y-5 py-2">
              <div className="relative inline-flex">
                <button
                  type="button"
                  onClick={stopRecording}
                  className={cn(
                    'flex items-center justify-center size-20 rounded-full bg-tense/20 border-2 border-tense text-tense relative',
                    'recording-pulse'
                  )}
                >
                  <Square className="size-6 fill-current" />
                </button>
              </div>
              <div>
                <p className="font-display text-3xl tabular-nums tracking-tight">
                  {formatDuration(localSeconds || recordingSeconds)}
                </p>
                <p className="text-xs text-muted mt-1">
                  Tap stop when the texture feels captured
                </p>
              </div>
              <Waveform analyser={analyser} active className="h-14" bars={40} />
            </div>
          )}

          {step === 'tag' && pending && (
            <div className="space-y-5">
              <Waveform audioData={pending.audioData} className="h-12" bars={36} />
              <p className="text-xs text-muted text-center">
                {formatDuration(pending.duration)} captured
              </p>

              <div>
                <label className="text-xs text-muted uppercase tracking-wider mb-2 block">
                  How did this moment feel?
                </label>
                <MoodPicker value={mood} onChange={setMood} />
              </div>

              <div>
                <label className="text-xs text-muted uppercase tracking-wider mb-1.5 block">
                  Note (optional)
                </label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Rain on the window while finishing a chapter…"
                  rows={2}
                  className="w-full rounded-xl bg-elevated border border-border px-3 py-2.5 text-sm placeholder:text-muted focus:border-accent resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-muted uppercase tracking-wider mb-1.5 block">
                    Tags
                  </label>
                  <input
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    placeholder="rain, evening"
                    className="w-full rounded-xl bg-elevated border border-border px-3 py-2 text-sm placeholder:text-muted focus:border-accent"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted uppercase tracking-wider mb-1.5 block">
                    Place
                  </label>
                  <input
                    value={place}
                    onChange={(e) => setPlace(e.target.value)}
                    placeholder="Home desk"
                    className="w-full rounded-xl bg-elevated border border-border px-3 py-2 text-sm placeholder:text-muted focus:border-accent"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={save}
                className="w-full rounded-xl bg-accent py-3 text-sm font-medium text-white hover:bg-accent-dim transition"
              >
                Save echo
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
