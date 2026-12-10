import { useNavigate } from 'react-router-dom'
import { Recorder } from '@/components/Recorder'
import { useEchoes } from '@/hooks/useEchoes'

export function RecordPage() {
  const { addEcho } = useEchoes()
  const navigate = useNavigate()

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--color-paper)]">
          Record an echo
        </h1>
        <p className="text-[var(--color-fog)] text-sm max-w-md mx-auto">
          A private audio diary that listens back. Your words stay on this device.
        </p>
      </div>
      <div className="rounded-3xl border border-[var(--color-ink-muted)] bg-[var(--color-ink-soft)]/50 p-6">
        <Recorder
          onComplete={(transcript, duration) => {
            const echo = addEcho(transcript, duration)
            navigate(`/echo/${echo.id}`)
          }}
        />
      </div>
    </div>
  )
}
