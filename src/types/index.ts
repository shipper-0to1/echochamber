export type Mood = 'calm' | 'anxious' | 'hopeful' | 'frustrated' | 'grateful' | 'reflective' | 'energized' | 'tired'

export interface Echo {
  id: string
  title: string
  transcript: string
  duration: number
  mood: Mood
  tags: string[]
  reflection: string
  createdAt: string
}

export interface Insight {
  id: string
  type: 'pattern' | 'shift' | 'theme'
  title: string
  body: string
  relatedEchoIds: string[]
  createdAt: string
}
