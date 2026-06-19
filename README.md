# HoloLearn — Portfolio / Company Website

Public marketing site that declares **who we are** and **what we build** (the HoloLearn
holographic, AI-personalized learning platform). Standalone — separate from the admin
dashboard and the mobile app. Themed with the **student app's color identity**.

Spec kit: see [`specs/spec.md`](specs/spec.md), [`specs/plan.md`](specs/plan.md),
[`specs/tasks.md`](specs/tasks.md).

## Run (own port — 4300, distinct from the dashboard's 4200)
```bash
cd hololearn-site
npm install
npm run dev        # → http://localhost:4300
```

## Build static site
```bash
npm run build      # → dist/  (deploy these static files anywhere)
npm run preview    # serve the built site on :4300
```

## Ports in the system
| App | Port |
|-----|------|
| Marketing site (this) | **4300** |
| Admin dashboard (Angular) | 4200 |
| API | 5000 |

Change the site port in `vite.config.js` (`server.port` / `preview.port`).

## Tech
Vite + vanilla HTML/CSS/JS — no framework runtime. Palette mirrors
`holoLearnAPP/lib/core/constants/app_colors.dart` via CSS variables in `src/style.css`.

## TODO before launch
- Replace placeholder contact (`hello@hololearn.example`) with real email/phone.
- Optional: Arabic RTL version / language toggle; analytics; contact-form backend.
