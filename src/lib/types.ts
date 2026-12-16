export type Mood = {
  /** -1 (tense/negative) → 1 (calm/positive) */
  valence: number
  /** 0 (low energy) → 1 (high energy) */
  arousal: number
}

export type Echo = {
  id: string
  createdAt: number
  duration: number
  /** Base64 data URL of the audio blob */
  audioData: string
  mimeType: string
  mood: Mood
  note: string
  tags: string[]
  /** Optional place label (no precise coords stored by default) */
  place?: string
}

export const MOOD_PRESETS: { label: string; valence: number; arousal: number; color: string }[] = [
  { label: 'Calm', valence: 0.7, arousal: 0.2, color: '#6ee7b7' },
  { label: 'Focused', valence: 0.4, arousal: 0.55, color: '#6ec6ff' },
  { label: 'Warm', valence: 0.65, arousal: 0.4, color: '#e8a87c' },
  { label: 'Restless', valence: -0.2, arousal: 0.7, color: '#fbbf24' },
  { label: 'Heavy', valence: -0.55, arousal: 0.25, color: '#a78bfa' },
  { label: 'Tense', valence: -0.6, arousal: 0.8, color: '#f472b6' },
  { label: 'Neutral', valence: 0, arousal: 0.35, color: '#a0a0b8' },
]

export function moodLabel(m: Mood): string {
  const nearest = MOOD_PRESETS.reduce((best, p) => {
    const d = Math.hypot(p.valence - m.valence, p.arousal - m.arousal)
    return d < best.d ? { d, label: p.label } : best
  }, { d: Infinity, label: 'Neutral' })
  return nearest.label
}

export function moodColor(m: Mood): string {
  const nearest = MOOD_PRESETS.reduce((best, p) => {
    const d = Math.hypot(p.valence - m.valence, p.arousal - m.arousal)
    return d < best.d ? { d, color: p.color } : best
  }, { d: Infinity, color: '#a0a0b8' })
  return nearest.color
}
