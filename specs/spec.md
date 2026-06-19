# Spec — HoloLearn Portfolio / Company Website

**Feature ID:** site-001 · **Status:** Draft → Build · **Owner:** HoloLearn team · **Date:** 2026-06-13

## 1. Overview
A public-facing marketing / portfolio website that introduces **HoloLearn** (who we are) and
**what we build** (the holographic, AI-personalized learning platform). It is a separate web
property from the admin **dashboard** (Angular, port 4200) and the **mobile app** (Flutter) —
it ships as its own lightweight static site on its **own port (4300)**.

It reuses the **student app's color identity** (sky-blue brand `#0EA5E9`, the VARK quad
purple/sky/green/orange, deep-indigo backdrop `#1E1B4B`) so the brand reads consistently from
the marketing site through to the product.

## 2. Goals
- G1: Clearly declare who we are and our mission in the first screen.
- G2: Show **what we work on** — the product pillars (VARK personalization, holographic AI
  teacher, 3D/AR lessons, live parent–teacher meetings, school + super-admin dashboards,
  bilingual Arabic/English).
- G3: Look like part of the HoloLearn family (student-app palette).
- G4: Run independently on a port distinct from the dashboard (4300 vs 4200).
- G5: Be fast, responsive (mobile→desktop), accessible, and easy to deploy as static files.

## 3. Non-goals
- No login, no live product data, no backend calls (pure static marketing site).
- Not part of the Angular dashboard build; no shared routing or auth.

## 4. User scenarios
- **A visiting school administrator** lands on the hero, understands the value in 10 seconds,
  scrolls through pillars + "how it works", and reaches a clear "Request a demo / Contact" CTA.
- **A parent / teacher** sees the three surfaces (mobile app, dashboard, AI pipeline) and the
  bilingual + VARK story.
- **A partner / investor** reads the "About us" and mission and sees the platform at a glance.

## 5. Functional requirements
- FR-1: Sticky top nav: logo "HoloLearn", section anchors (What we do, VARK, How it works,
  Platform, About), and a primary CTA button. Collapses to a menu on mobile.
- FR-2: **Hero** — product name, one-line tagline, supporting sentence, two CTAs, and a visual
  motif (holographic gradient / orbiting VARK dots). Bilingual-friendly headline.
- FR-3: **What we do** — 6 product-pillar cards with icon, title, blurb.
- FR-4: **VARK** section — the four modalities each in its signature color (Visual=purple,
  Aural=sky, Read/Write=green, Kinesthetic=orange) with a short description.
- FR-5: **How it works** — 4 numbered steps (Ingest curriculum → AI generates VARK + holo
  content → Students learn with the holo-teacher → Teachers & parents track progress).
- FR-6: **Platform** — three surfaces: Mobile app (students/parents/teachers), Web dashboard
  (school & super admin), AI pipeline (VARK + 3D + TTS).
- FR-7: **About us** — short mission statement + a few stat/feature highlights.
- FR-8: **Footer** — brand, quick links, contact line, copyright. (Contact details are
  placeholders until provided — clearly marked.)
- FR-9: Smooth-scroll anchor nav; subtle on-scroll reveal animations; respects
  `prefers-reduced-motion`.
- FR-10: Fully responsive 360px → 1440px; keyboard-navigable; semantic HTML.

## 6. Design / theming
- CSS variables mirror `AppColors`: `--brand:#0EA5E9`, `--visual:#8B5CF6`, `--aural:#0EA5E9`,
  `--readwrite:#10B981`, `--kinesthetic:#FF9F43`, `--indigo-deep:#1E1B4B`,
  `--indigo-tint:#F5F5FF`, text `#0F172A`/`#475569`, surfaces `#FFFFFF`/`#F8FAFC`.
- Hero uses the deep-indigo→brand holographic gradient (same family as the app's hologram bg).
- Rounded cards, soft shadows, glass accents — matching the app's friendly, modern feel.

## 7. Tech & structure
- **Vite** + vanilla HTML/CSS/JS (no framework runtime; static build). Independent project at
  `D:\AYA\holo2\hololearn-site`.
- Dev server: `npm run dev` → **http://localhost:4300** (configured in vite.config.js, distinct
  from dashboard 4200). Prod: `npm run build` → static `dist/`.
- Files: `index.html`, `src/style.css`, `src/main.js`, `vite.config.js`, `package.json`.

## 8. Success criteria
- Loads on :4300, no console errors, no dashboard port conflict.
- All sections present, responsive, palette matches the student app.
- Builds to static `dist/` with `npm run build`.
