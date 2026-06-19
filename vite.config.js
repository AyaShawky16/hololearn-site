import { defineConfig } from 'vite';

// HoloLearn marketing site runs on its OWN port (4300) so it never clashes with the
// Angular admin dashboard (4200) or the API (5000). Change `port` here if needed.
//
// For GitHub Pages, assets must be served from the repo sub-path
// (https://USER.github.io/REPO/), so `base` has to be "/REPO/". Set it at build
// time without touching this file:  BASE_PATH=/hololearn-site/ npm run build
// Locally (dev/preview) BASE_PATH is unset → base "/" → everything works as before.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  server: { port: 4300, host: true, strictPort: true },
  preview: { port: 4300, host: true, strictPort: true },
});
