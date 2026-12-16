import { create } from 'zustand'
import { get, set } from 'idb-keyval'
import type { Echo, Mood } from './types'
import { uid } from './utils'

const ECHOES_KEY = 'echochamber:echoes'

type State = {
  echoes: Echo[]
  loaded: boolean
  recording: boolean
  recordingSeconds: number
  currentAudio: HTMLAudioElement | null
  playingId: string | null
  filterMood: string | null
  search: string
  load: () => Promise<void>
  addEcho: (partial: {
    audioData: string
    mimeType: string
    duration: number
    mood: Mood
    note: string
    tags: string[]
    place?: string
  }) => Promise<void>
  deleteEcho: (id: string) => Promise<void>
  setRecording: (v: boolean) => void
  setRecordingSeconds: (s: number) => void
  playEcho: (echo: Echo) => void
  stopPlayback: () => void
  setFilterMood: (m: string | null) => void
  setSearch: (s: string) => void
}

async function persist(echoes: Echo[]) {
  await set(ECHOES_KEY, echoes)
}

export const useStore = create<State>((setState, getState) => ({
  echoes: [],
  loaded: false,
  recording: false,
  recordingSeconds: 0,
  currentAudio: null,
  playingId: null,
  filterMood: null,
  search: '',

  load: async () => {
    try {
      const data = await get<Echo[]>(ECHOES_KEY)
      setState({ echoes: data ?? [], loaded: true })
    } catch {
      setState({ echoes: [], loaded: true })
    }
  },

  addEcho: async (partial) => {
    const echo: Echo = {
      id: uid(),
      createdAt: Date.now(),
      ...partial,
    }
    const next = [echo, ...getState().echoes]
    setState({ echoes: next })
    await persist(next)
  },

  deleteEcho: async (id) => {
    const next = getState().echoes.filter((e) => e.id !== id)
    setState({ echoes: next })
    await persist(next)
    if (getState().playingId === id) getState().stopPlayback()
  },

  setRecording: (v) => setState({ recording: v, recordingSeconds: v ? 0 : getState().recordingSeconds }),
  setRecordingSeconds: (s) => setState({ recordingSeconds: s }),

  playEcho: (echo) => {
    getState().stopPlayback()
    const audio = new Audio(echo.audioData)
    audio.onended = () => setState({ playingId: null, currentAudio: null })
    audio.play().catch(() => {})
    setState({ currentAudio: audio, playingId: echo.id })
  },

  stopPlayback: () => {
    const a = getState().currentAudio
    if (a) {
      a.pause()
      a.src = ''
    }
    setState({ currentAudio: null, playingId: null })
  },

  setFilterMood: (m) => setState({ filterMood: m }),
  setSearch: (s) => setState({ search: s }),
}))
