# Deepak M — React Portfolio

React + Vite conversion of the original portfolio. The original page markup, wording, links, styling, colors, responsive layout, animations, projects, contact behavior, and resume are retained. React mounts the existing portfolio and initializes its original browser interactions.

## Tech stack
- React + JavaScript (ES modules)
- Vite
- Original CSS3, HTML Canvas API, and browser APIs

## Run locally
1. Install Node.js LTS.
2. Open this folder in VS Code / terminal.
3. Run `npm install`
4. Run `npm run dev` and open the local URL shown in the terminal (usually http://localhost:5173).

## Production build
Run `npm run build`. Vite writes the deployable site to `dist/`.

## Vercel deployment
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

## Contact form
The original form behavior is preserved: without a configured `formEndpoint`, it opens a prefilled Gmail compose window. No backend has been added.
