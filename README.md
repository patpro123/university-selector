# University Selector

A mobile-friendly web portal to help shortlist universities across **Arts & Humanities**,
**Psychology**, and **Journalism / Media** (THE & QS subject rankings 2026), tailored to an
**international student from India**.

- Mark each university **D**ream / **R**eachable / **B**ackup — saved automatically.
- **"My picks only"** view to focus on marked universities.
- **Drill-down** per university (all three areas): minimum entry requirements, English test,
  humanities/relevant UG courses, international UG tuition, and duration — **editable**, with a
  link to the official page and a "Refresh from site" button.
- **Notes** per university.
- Everything persists to a shared cloud board; edits are gated by a passphrase (reads are open).

## Stack

- **Frontend:** static HTML/CSS/JS (ES modules) in `public/` — no build step.
- **Backend:** Vercel serverless functions in `api/` (Node, ESM).
- **Database:** Neon Postgres.

Chosen over a separate Render service to avoid free-tier cold starts and CORS — one Vercel
project serves both the page and the API.

## Project layout

```
public/
  index.html            UI (design + markup)
  app.js                UI logic, persistence, drill-down, edit
  data/rankings.js      static THE/QS ranking data + official URLs
  data/slug.js          slugify() shared with the seed script
  data/seed-details.js  curated STARTER drill-down data (single source of truth:
                        loaded as offline base in app.js AND read by db/seed.mjs)
api/
  state.js              GET all saved state (open)
  picks.js              PUT a D/R/B mark (auth)
  notes.js              PUT a university note (auth)
  details/[slug]/[area].js  GET/PUT a drill-down card (PUT auth)
lib/
  db.js                 Neon client
  auth.js               passphrase check + body parsing
db/
  schema.sql            tables
  migrate.mjs           apply schema
  seed.mjs              load curated starter data (from public/data/seed-details.js)
```

## Setup

1. **Create a Neon project** and copy the pooled connection string.
2. **Configure env vars.** Copy `.env.example` → `.env` (local) and set the same in Vercel:
   - `DATABASE_URL` — Neon connection string
   - `BOARD_PASSPHRASE` — the passphrase required to edit
3. **Install & initialise the DB:**
   ```bash
   npm install
   node db/migrate.mjs     # create tables  (needs DATABASE_URL in env)
   node db/seed.mjs        # load curated starter data
   ```
4. **Run locally:**
   ```bash
   npm run dev             # vercel dev — serves public/ + /api together
   ```
   (Without a backend, the page still works and saves to the browser via localStorage.)

## Deploy (Vercel)

1. Push this folder to a Git repo and **Import** it in Vercel (framework preset: *Other*).
2. Add `DATABASE_URL` and `BOARD_PASSPHRASE` in **Project → Settings → Environment Variables**.
3. Deploy. Run `node db/migrate.mjs` and `node db/seed.mjs` once against the same `DATABASE_URL`
   (locally with `vercel env pull`, or from any machine with the env set).

## Notes on the drill-down data

The curated fields are a **starter** — fees and requirements change and vary by course. Each card
links to the official admissions page and shows *"Starter data — verify at source"* until someone
edits it. Editing stamps the update time and marks it as human-verified. Re-running `seed.mjs`
never overwrites human-edited cards.
