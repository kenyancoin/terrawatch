# TerraWatch — Conservancy & Sustainable Infrastructure Advocacy

Multi-page civic advocacy site for forests, responsible roads, sustainable infrastructure, and watershed protection in Kenya.

## Pages
- `index.html` — Looping real forest video hero, Kenyan landscape gallery, Before & After slider
- `focus-areas.html` — Forests, Roads, Sustainable Infrastructure, Water & Waste pillars
- `projects.html` — Road & infrastructure audit tracker with EIA statuses, filters, notes & PDF print
- `campaigns.html` — Filterable petitions with progress bars & local support persistence
- `resources.html` — Kenyan environmental rights, letter generator, checklist & verified hotlines
- `report.html` — Interactive Leaflet map, photo uploads, search/filters & PDF evidence export
- `join.html` — Volunteer signup, upcoming actions & newsletter form

## Key Modules & Config
- `styles.css` — Core layout & glittering golden-green borders
- `config.js` — Paste your map API key (`mapbox`/`maptiler`/`stadia`) and Supabase URL/anon key (ignored by `.gitignore`)
- `schema.sql` — Run once in Supabase SQL Editor to activate the live database with RLS policies
- `backend.js` — Zero-dependency Supabase REST helper (falls back cleanly to `localStorage`)
- `share.css` / `share.js` — WhatsApp, X, Facebook & Copy Link buttons
- `i18n.css` / `i18n.js` — English / Kiswahili (`EN | SW`) header toggle
- `theme.css` / `theme.js` — Light / Dark Emerald mode toggle
- `media-tools.css` / `media-tools.js` — Before & After slider + full-screen photo lightbox
- `brand.ps1` — Run `.\brand.ps1` in PowerShell to customize name, logo, email, WhatsApp & counties

## Deploy Free
- Drag the folder into **Netlify Drop** (`app.netlify.com/drop`), or deploy via **GitHub Pages** / **Vercel**.
