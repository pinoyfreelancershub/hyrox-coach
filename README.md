# 🏁 Hybrid Race Coach

A mobile-first **Progressive Web App** that coaches **Max & Coco** — a HYROX/CrossFit mixed duo — to race day. Everything runs locally: no backend, no accounts, no API keys. All data lives in your browser's localStorage.

## Who's training?

On first launch the app asks: **are you Max or Coco?**

- **Coco** 🏋️‍♂️ — *The Engine Room.* Stronger athlete: heavy carries, bigger lunge / devil press / wall ball shares.
- **Max** 🚴‍♀️ — *The Pacer.* Cardio machine specialist: leads SkiErg, RowErg, BikeErg and box step overs.

Your choice personalizes the greeting, daily workouts, race-strategy highlights, the partner screen and the log form. Switch anytime in **Settings → Your Profile** (each phone keeps its own choice).

## Features

- **Home** — countdown to race day, today's adaptive workout, weekly progress ring, recovery score, streak, motivational quote
- **Workout** — premium coaching cards with pace/RPE targets, coaching tips, rest timers, completion tracking and confetti 🎉
- **Adaptive coaching engine** — every logged session reshapes tomorrow: low energy forces a recovery day, hard runs cut run volume 20%, weak wall balls add technique work, a struggling partner shifts workload toward you
- **Timers** — workout, countdown, EMOM, AMRAP, interval and rest timers with voice countdowns, beeps and haptics
- **Race Strategy** — interactive station-by-station plan with Coco/Max splits, rep schemes, HR advice; your shares are highlighted
- **Partner** — the *other* athlete's profile, assignments and training week
- **Statistics** — energy/confidence trends, running improvement, weakness watch, completion and recovery charts
- **Exercise Library** — technique, mistakes, scaling, muscles and race strategy for all 9 movements
- **Race Day** — live countdown, kit checklist, morning timeline
- **Warm-up generator** — 5/10/20-minute plans
- **Nutrition & Recovery** — fueling timeline, hydration tracker, mobility routines, recovery score
- **Records** — PR tracker, finish-time estimator, RPE cheat sheet
- **Settings** — profile switcher, dark/light mode, sound/voice, race date, JSON backup & restore, full reset

## Tech Stack

Next.js (App Router) · React · TypeScript · TailwindCSS v4 · Framer Motion · Recharts · Zustand (persisted to localStorage) · PWA (manifest + service worker)

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Install on your iPhone (PWA)

1. Build and run the production server (the service worker/offline cache only registers in production):

   ```bash
   npm run build
   npm start
   ```

2. Find your computer's local IP (`ipconfig getifaddr en0` on macOS).
3. On your iPhone (same Wi-Fi), open **Safari** → `http://<your-ip>:3000`.
4. Tap **Share → Add to Home Screen**.
5. Launch from the home screen — fullscreen, offline-capable, feels native. Do this on both phones and each of you picks your own profile.

> Tip: iOS only trusts service workers on `localhost` or HTTPS. The app itself works fine over plain local HTTP; for full offline support on the phone, serve over HTTPS (e.g. `npx local-ssl-proxy`) or just keep the dev machine reachable.

## Data & Privacy

Everything is stored on-device in localStorage. Export/import your training log as JSON from **Settings**.
