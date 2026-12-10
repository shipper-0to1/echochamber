import type { Echo, Mood, Insight } from '@/types'

const moodKeywords: Record<Mood, string[]> = {
  calm: ['quiet', 'soft', 'peace', 'still', 'slow', 'gentle', 'breathe'],
  anxious: ['worry', 'loop', "can't stop", 'nervous', 'overthink', 'replaying', 'stress'],
  hopeful: ['maybe', 'tomorrow', 'possible', 'looking forward', 'excited', 'chance'],
  frustrated: ['why', 'again', 'tired of', 'stuck', 'annoying', 'pointless'],
  grateful: ['thankful', 'glad', 'appreciate', 'lucky', 'grateful', 'win'],
  reflective: ['realize', 'notice', 'wonder', 'think about', 'meaning', 'pattern'],
  energized: ['ready', 'motivation', 'fire', 'go', 'momentum', 'alive'],
  tired: ['exhausted', 'drained', 'heavy', 'sleep', 'worn', 'low energy'],
}

const reflections: Record<Mood, string[]> = {
  calm: [
    "There's a stillness in how you're speaking. Protect that space — it doesn't need to produce anything to be valuable.",
    "You're noticing the small textures of the day. That attention is a form of care.",
  ],
  anxious: [
    "Your mind is spinning to keep you safe. Naming the loop is already interrupting it. What would rest look like for one minute?",
    "The rehearsal is loud because the stakes feel high. You don't have to solve it in this recording.",
  ],
  hopeful: [
    "Something forward-facing is opening. Hold it lightly — hope grows best when it isn't forced.",
    "You're allowing a positive possibility in. That's not naive; it's courageous.",
  ],
  frustrated: [
    "The friction is real. Frustration often means you care about the outcome. What's one inch of movement available?",
    "You're hitting a wall that has showed up before. Patterns are data, not destiny.",
  ],
  grateful: [
    "You're pausing to register a good thing. That registration changes the weight of the day.",
    "Gratitude here isn't performance — it sounds earned. Let it land.",
  ],
  reflective: [
    "You're stepping back to see the shape of things. Insight often arrives when you stop pushing.",
    "This has the quality of someone talking to themselves honestly. Keep the channel open.",
  ],
  energized: [
    "There's momentum in your voice. Ride it while it's here, and note what fed it.",
    "Energy like this is information about alignment. What were you doing just before?",
  ],
  tired: [
    "You're naming depletion without apology. Rest is not a reward you have to earn first.",
    "Low energy is data. What would kindness toward this state look like tonight?",
  ],
}

export function detectMood(text: string): Mood {
  const lower = text.toLowerCase()
  let best: Mood = 'reflective'
  let bestScore = 0
  for (const [mood, words] of Object.entries(moodKeywords) as [Mood, string[]][]) {
    const score = words.reduce((acc, w) => (lower.includes(w) ? acc + 1 : acc), 0)
    if (score > bestScore) {
      bestScore = score
      best = mood
    }
  }
  return best
}

export function generateTitle(text: string): string {
  const first = text.trim().split(/[.!?]/)[0]?.trim() ?? 'Untitled echo'
  if (first.length <= 48) return first
  return first.slice(0, 45) + '…'
}

export function generateTags(text: string): string[] {
  const candidates = [
    'work', 'relationships', 'health', 'morning', 'night', 'family',
    'creativity', 'solitude', 'anxiety', 'gratitude', 'procrastination',
    'growth', 'rest', 'decision', 'memory',
  ]
  const lower = text.toLowerCase()
  return candidates.filter((t) => lower.includes(t)).slice(0, 4)
}

export function generateReflection(text: string, mood: Mood): string {
  const options = reflections[mood]
  const idx = Math.abs(hash(text)) % options.length
  return options[idx]
}

export function generateInsight(echoes: Echo[]): Insight | null {
  if (echoes.length < 2) return null
  const moods = echoes.map((e) => e.mood)
  const counts: Partial<Record<Mood, number>> = {}
  for (const m of moods) counts[m] = (counts[m] ?? 0) + 1
  const dominant = (Object.entries(counts).sort((a, b) => b[1] - a[1])[0] ?? ['reflective', 0])[0] as Mood

  const bodies: Record<Mood, string> = {
    calm: 'A thread of calm runs through recent entries. You return to stillness more often than you might notice.',
    anxious: 'Anxiety shows up across several recordings. The themes circle protection and control — worth watching with curiosity, not judgment.',
    hopeful: 'Hope keeps surfacing. Something in your life is leaning forward.',
    frustrated: 'Frustration is a recurring visitor. It often points at unmet standards or blocked agency.',
    grateful: 'Gratitude appears as a stable undercurrent. You notice good things when they arrive.',
    reflective: 'You tend to step back and examine. That meta-awareness is a strength of how you process.',
    energized: 'Energy spikes show up when you talk about aligned action. Note the conditions.',
    tired: "Tiredness is present across entries. It may be asking for structural change, not just a good night's sleep.",
  }

  return {
    id: crypto.randomUUID(),
    type: 'pattern',
    title: `Recurring tone: ${dominant}`,
    body: bodies[dominant],
    relatedEchoIds: echoes.filter((e) => e.mood === dominant).map((e) => e.id).slice(0, 5),
    createdAt: new Date().toISOString(),
  }
}

function hash(s: string): number {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0
  return h
}
