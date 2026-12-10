# EchoChamber

**An audio diary that listens back.**

Record thoughts out loud (or type them). EchoChamber detects mood, tags themes, and reflects — a private, local-first companion for noticing patterns in how you talk to yourself.

## Why it exists

Most journaling apps ask you to write. EchoChamber starts with voice. Speaking is faster and often more honest. Then it does something journals usually don't: it *listens back* with a short reflection and surfaces mood patterns over time.

No account. No cloud. Everything stays in your browser (`localStorage`).

## Features

- **Voice-first capture** — Web Speech API recording with a clean fallback to typing
- **Mood detection** — keyword heuristics map to calm, anxious, hopeful, frustrated, grateful, reflective, energized, tired
- **Instant reflection** — a short, non-clinical response tuned to the detected mood
- **The Chamber** — a feed of past echoes with duration, relative time, and tags
- **Insights** — mood landscape + recurring-tone patterns across entries
- **Seed data** — three sample echoes so the chamber isn't empty on first load
- **Dark, calm UI** — designed to feel like a quiet room, not a productivity dashboard

## Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4
- React Router 7
- Lucide icons
- Local-only persistence

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

```bash
npm run build   # production build
npm run preview # preview production build
```

## How reflection works

1. Transcript is scored against mood keyword lists.
2. Title is taken from the first sentence.
3. Tags are matched from a fixed vocabulary (work, relationships, etc.).
4. A reflection template is chosen from the mood bucket (deterministic hash so the same text always gets the same reflection).
5. After enough entries, a pattern insight is generated from the dominant mood.

This is intentionally lightweight — no external AI API — so the app works offline and stays private. Swap `src/lib/reflect.ts` for a real model later if you want.

## Privacy

- No network calls for core functionality
- No analytics
- Data lives in `localStorage` under `echochamber:*` keys
- Clearing site data clears your chamber

## License

MIT
