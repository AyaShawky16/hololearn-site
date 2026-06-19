# Plan — HoloLearn Portfolio Website (site-001)

## Approach
Standalone Vite (vanilla) static site, themed from the student app palette, served on :4300.
No backend, no framework runtime — fast to build, trivial to deploy (static `dist/`).

## Steps
1. Scaffold project: `package.json` (vite dev/build/preview on :4300), `vite.config.js`.
2. `index.html` — semantic sections: nav, hero, what-we-do, vark, how-it-works, platform,
   about, footer. Anchor links for smooth scroll.
3. `src/style.css` — CSS variables = AppColors; responsive grid; hero gradient; card system;
   on-scroll reveal; reduced-motion guard; mobile nav.
4. `src/main.js` — mobile menu toggle, smooth-scroll, IntersectionObserver reveal, current-year.
5. `README.md` — run/build instructions + the port note (4300 ≠ dashboard 4200).
6. Verify: `npm install` then `npm run build` (and `npm run dev` for :4300).

## Risks / notes
- Contact details (email/phone) are placeholders until the user supplies real ones — marked.
- Keep dependencies minimal (only `vite`) to avoid a heavy install.
- Different port (4300) is enforced in vite.config.js `server.port` + `preview.port`.

## Out of scope (future)
- CMS / blog, i18n toggle (Arabic full RTL version), contact-form backend, analytics.
