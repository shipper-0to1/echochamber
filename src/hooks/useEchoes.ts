import { useCallback, useEffect, useState } from 'react'
import type { Echo, Insight } from '@/types'
import { loadEchoes, saveEchoes, loadInsights, saveInsights } from '@/lib/storage'
import { detectMood, generateTitle, generateTags, generateReflection, generateInsight } from '@/lib/reflect'

export function useEchoes() {
  const [echoes, setEchoes] = useState<Echo[]>([])
  const [insights, setInsights] = useState<Insight[]>([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setEchoes(loadEchoes())
    setInsights(loadInsights())
    setReady(true)
  }, [])

  const addEcho = useCallback((transcript: string, duration: number) => {
    const mood = detectMood(transcript)
    const echo: Echo = {
      id: crypto.randomUUID(),
      title: generateTitle(transcript),
      transcript,
      duration,
      mood,
      tags: generateTags(transcript),
      reflection: generateReflection(transcript, mood),
      createdAt: new Date().toISOString(),
    }
    setEchoes((prev) => {
      const next = [echo, ...prev]
      saveEchoes(next)
      const insight = generateInsight(next)
      if (insight) {
        setInsights((ins) => {
          const filtered = ins.filter((i) => i.type !== 'pattern')
          const updated = [insight, ...filtered].slice(0, 10)
          saveInsights(updated)
          return updated
        })
      }
      return next
    })
    return echo
  }, [])

  const deleteEcho = useCallback((id: string) => {
    setEchoes((prev) => {
      const next = prev.filter((e) => e.id !== id)
      saveEchoes(next)
      return next
    })
  }, [])

  return { echoes, insights, ready, addEcho, deleteEcho }
}
