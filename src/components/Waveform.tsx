import { useEffect, useRef } from 'react'
import { cn } from '../lib/utils'

type Props = {
  audioData?: string
  active?: boolean
  bars?: number
  className?: string
  analyser?: AnalyserNode | null
}

export function Waveform({ audioData, active, bars = 32, className, analyser }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    canvas.width = w * dpr
    canvas.height = h * dpr
    ctx.scale(dpr, dpr)

    let staticHeights: number[] | null = null

    if (audioData && !analyser) {
      staticHeights = Array.from({ length: bars }, (_, i) => {
        let hash = 0
        const slice = audioData.slice(i * 17, i * 17 + 32)
        for (let j = 0; j < slice.length; j++) hash = (hash * 31 + slice.charCodeAt(j)) | 0
        return 0.15 + (Math.abs(hash) % 100) / 120
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const gap = 2
      const barW = (w - gap * (bars - 1)) / bars

      let heights: number[]
      if (analyser) {
        const data = new Uint8Array(analyser.frequencyBinCount)
        analyser.getByteFrequencyData(data)
        heights = Array.from({ length: bars }, (_, i) => {
          const idx = Math.floor((i / bars) * data.length * 0.6)
          return Math.max(0.08, data[idx]! / 255)
        })
      } else if (staticHeights) {
        heights = staticHeights
      } else {
        heights = Array.from({ length: bars }, () => 0.12)
      }

      heights.forEach((ht, i) => {
        const x = i * (barW + gap)
        const barH = Math.max(2, ht * h * 0.9)
        const y = (h - barH) / 2
        const gradient = ctx.createLinearGradient(0, y, 0, y + barH)
        if (active) {
          gradient.addColorStop(0, '#9b8cff')
          gradient.addColorStop(1, '#7c6af0')
        } else {
          gradient.addColorStop(0, '#3a3a50')
          gradient.addColorStop(1, '#2a2a3a')
        }
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.roundRect(x, y, barW, barH, 2)
        ctx.fill()
      })

      if (analyser || active) {
        rafRef.current = requestAnimationFrame(draw)
      }
    }

    draw()
    return () => cancelAnimationFrame(rafRef.current)
  }, [audioData, active, bars, analyser])

  return (
    <canvas
      ref={canvasRef}
      className={cn('w-full h-10', className)}
      style={{ display: 'block' }}
    />
  )
}
