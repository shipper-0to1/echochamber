# EchoChamber

**A local-first ambient sound journal.**

Capture the background texture of moments — room tone, rain on glass, distant traffic, café murmur — and tag them with how you felt. Later, search your life by mood instead of by date.

## Why this exists

Most journals ask *what happened*. EchoChamber asks *what did the air feel like*.

Ambient audio is a powerful, underused memory cue. The specific quality of silence in a room, the hum of a particular street at dusk, the rain pattern against a window — these textures lock to emotional states more tightly than timestamps do. EchoChamber is built around that idea.

- **Local-first** — audio never leaves the device. Stored in IndexedDB.
- **No accounts** — open the app and start capturing.
- **Affective tagging** — valence × arousal mood space with presets, not just emoji.
- **Privacy by design** — no analytics, no cloud, no precise GPS required.

## Features

- Record ambient audio (up to 90s) with live waveform
- Tag with mood (Calm, Focused, Warm, Restless, Heavy, Tense, Neutral + free sliders)
- Optional note, free-form tags, and place label
- Search and filter by mood, note, tags, or place
- Playback with visual feedback
- Fully offline after first load

## Stack

- Vite + React 19 + TypeScript
- Zustand + idb-keyval (IndexedDB)
- Tailwind CSS v4
- Web Audio API / MediaRecorder
- Lucide icons

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`). Grant microphone permission when prompted.

```bash
npm run build   # production build → dist/
npm run preview # preview the production build
```

## Design notes

- Dark, atmospheric UI with subtle film grain
- Fraunces (display) + Outfit (UI) typography
- Mic processing intentionally disables echo cancellation / noise suppression so true ambient character is preserved

## License

MIT
