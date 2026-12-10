import type { Echo, Insight } from '@/types'

const ECHOES_KEY = 'echochamber:echoes'
const INSIGHTS_KEY = 'echochamber:insights'

export function loadEchoes(): Echo[] {
  try {
    const raw = localStorage.getItem(ECHOES_KEY)
    if (!raw) return seedEchoes()
    return JSON.parse(raw) as Echo[]
  } catch {
    return seedEchoes()
  }
}

export function saveEchoes(echoes: Echo[]) {
  localStorage.setItem(ECHOES_KEY, JSON.stringify(echoes))
}

export function loadInsights(): Insight[] {
  try {
    const raw = localStorage.getItem(INSIGHTS_KEY)
    if (!raw) return []
    return JSON.parse(raw) as Insight[]
  } catch {
    return []
  }
}

export function saveInsights(insights: Insight[]) {
  localStorage.setItem(INSIGHTS_KEY, JSON.stringify(insights))
}

function seedEchoes(): Echo[] {
  const now = Date.now()
  const seeds: Echo[] = [
    {
      id: crypto.randomUUID(),
      title: 'Quiet morning',
      transcript:
        "Woke up earlier than usual. The light through the blinds felt softer today. I sat with coffee longer than I meant to and just watched the dust float. Not productive, but it felt necessary.",
      duration: 47,
      mood: 'calm',
      tags: ['morning', 'solitude'],
      reflection:
        "You're granting yourself permission to pause. The softness you noticed in the light mirrors a quiet shift toward self-kindness.",
      createdAt: new Date(now - 1000 * 60 * 60 * 5).toISOString(),
    },
    {
      id: crypto.randomUUID(),
      title: 'Looping thoughts',
      transcript:
        "Can't stop replaying that conversation from yesterday. I keep editing what I should have said. It's exhausting and I know it doesn't change anything, but my brain won't let go.",
      duration: 62,
      mood: 'anxious',
      tags: ['relationships'],
      reflection:
        "Your mind is trying to protect you by rehearsing. Naming the loop is already a step out of it. What would 'good enough' look like here?",
      createdAt: new Date(now - 1000 * 60 * 60 * 28).toISOString(),
    },
    {
      id: crypto.randomUUID(),
      title: 'Small win',
      transcript:
        "Finished the thing I've been avoiding for two weeks. It wasn't even that hard once I started. Why do I do this to myself?",
      duration: 38,
      mood: 'grateful',
      tags: ['work', 'procrastination'],
      reflection:
        "The relief after starting is real data. Your avoidance wasn't about difficulty — it was about the story you told yourself before beginning.",
      createdAt: new Date(now - 1000 * 60 * 60 * 52).toISOString(),
    },
  ]
  saveEchoes(seeds)
  return seeds
}
