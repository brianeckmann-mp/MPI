# MaxPreps AI Showcase

Local React/Vite prototype for the MaxPreps AI design showcase.

## Local development

```bash
npm install
npm run dev
```

Then open the local Vite URL, typically `http://127.0.0.1:5173`.

## Agentation

`agentation` is mounted in development only. When the local dev server is running on desktop, the Agentation toolbar appears in the bottom-right corner so you can annotate the UI directly while iterating.

## Production build

```bash
npm run build
```

Build output goes to `dist/`.

GitHub Pages deploys the compiled MPI release from `site/` on
`codex/mpi-static-site`. Build the release in a checkout with access to the
design system packages. Publish only the browser assets, then run **Deploy
Static Site** from `main` in GitHub Actions.
