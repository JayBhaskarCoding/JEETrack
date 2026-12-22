# JEETrack

JEETrack is a zero-build, offline-first JEE Main 2027 study planner shared between two web layouts and a native Android app:

- **Full study workspace:** [`index.html`](./index.html) — desktop-oriented Overview, 59-Day Plan table, 55-unit Syllabus tracker, Focus Timer, Mock Score Trend, Mistake Log digest, Sync & Alerts, and keyboard shortcuts (`1–4`, `C`, `T`, `[`, `]`, `D`, `Esc`).
- **Compact mobile companion:** [`app.html`](./app.html) — streamlined PWA layout for phones using the exact same shared engine.
- **Shared assets:** [`assets/jeetrack.css`](./assets/jeetrack.css), [`assets/jeetrack-data.js`](./assets/jeetrack-data.js), [`assets/jeetrack-core.js`](./assets/jeetrack-core.js), and [`assets/jeetrack-logo.svg`](./assets/jeetrack-logo.svg).

Both layouts support **Obsidian Study Dark** and **Daylight Paper Light** themes, share the same `localStorage` cache, and sync in real time with the native Android app via Firebase Firestore (`jeeSyncRooms`).

## Publish

Pushing to `main` triggers [`.github/workflows/static.yml`](./.github/workflows/static.yml) to deploy directly to GitHub Pages.
