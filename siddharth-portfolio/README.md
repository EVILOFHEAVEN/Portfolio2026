# Siddharth Kore — 3D Game Design Archipelago

An interactive 3D floating-islands & planets portfolio built with **Three.js**, **React 18** (`htm` + native browser ES Modules), and **React Bits**-inspired micro-interactions — requiring **zero build tools** (`npm`/`vite` not needed).

## Worlds Included
1. **01 // The Portal** — Hero hub & quick travel
2. **02 // Game Dev Island** — *Vertichron*, *Fed Up*, and *Worlds & C# Systems*
3. **03 // Art & Character Planet** — Character turnarounds & timed greyscale studies (`10m / 15m / 25m`)
4. **04 // UI/UX Station** — Diegetic HUDs, wireframes & interaction flows
5. **05 // About Me: Home Planet** — Resume overview, contact links & floating Dream Cottage sanctuary

## Before Publishing
Update your real contact links in `src/data/portfolioData.js` (`contactLinks` around line 277):
- `Email`
- `LinkedIn`
- `GitHub`
- `Itch.io`

## Run Locally (Windows)
Double-click `start-portfolio.bat` or run:
```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File ".\serve.ps1" -Port 4173
```
Then open `http://127.0.0.1:4173/`.

## Publish Online (Zero Build Step)
Because all paths are relative (`./`) and dependencies load via native ES Module `importmap`, you can deploy the folder directly:

### Option A: Netlify Drop (Fastest — 30 seconds)
1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag and drop the entire `siddharth-portfolio` folder.
3. `netlify.toml` is already configured.

### Option B: GitHub Pages
1. Push this folder to a GitHub repository.
2. Open **Settings → Pages → Build and deployment**.
3. Set **Source** to `Deploy from a branch`, choose `main` / `/ (root)`, and click **Save**.
4. `.nojekyll` and `404.html` are already included.

### Option C: Vercel
1. Import the GitHub repository in Vercel (or run `vercel` CLI).
2. Set **Framework Preset** to `Other` and **Output Directory** to `.` (no build command needed).
3. `vercel.json` is already configured.
