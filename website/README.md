# UNIVERSAL TRIBUNAL — Website

Cinematic movie website for **THE UNIVERSE v. EARTH**.

## Run locally

```bash
cd website
npm install
npm run dev -- --host 0.0.0.0 --port 4173
```

Then open `http://localhost:4173`.

## Build

```bash
npm run build
npm run preview -- --host 0.0.0.0 --port 4173
```

## Project structure

```text
website/
  index.html                  # full 24-scene cinematic page
  src/
    main.js                   # scroll/motion/interactions
    styles.css                # design system + scene styles
  public/
    assets/
      videos/                 # video asset package (manifest + download scripts)
  package.json
  vite.config.js
```

## Video assets

The site is wired to local video paths under `public/assets/videos/`. 
Because this environment cannot download Pexels CDN binaries directly, videos are not bundled yet — the site falls back to cinematic gradient backgrounds per scene.

To pull the real footage:

```bash
cd public/assets/videos
bash download.sh
# or: node download.mjs
```

## Narrative source

- [`../STORY.md`](../STORY.md) — story source of truth
- [`../SCENES.md`](../SCENES.md) — 24-scene plan
