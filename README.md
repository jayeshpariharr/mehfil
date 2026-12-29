<p align="center">
  <img src="public/images/mehfil-logo.png" alt="Mehfil" width="220" />
</p>

<h3 align="center">You bring your people. We bring it all together.</h3>

<p align="center">
  A full-stack celebration & experience marketplace for pre-wedding shoots, bachelor & bachelorette parties, private stays, curated trips, and multi-vendor event coordination across India.
</p>

<p align="center">
  <a href="https://jayeshpariharr.github.io/mehfil/"><strong>Live Shareable Prototype →</strong></a>
</p>

---

> **Development / Demo Mode Notice**  
> All vendors, venues, reviews, bookings, settlements, and sandbox payments in this repository are **fictional demonstration records** (`is_demo = 1`). No real payments, SMS, emails, WhatsApp messages, or external LLM API calls are triggered. By default the server runs with `MEHFIL_ENV=development` (`demo_mode=True`).

---

## Highlights

- **Consumer Marketplace (`src/components/mehfil/`)**: Unified discovery across **Mehfil Party**, **Mehfil Studios**, **Mehfil Stays**, **Mehfil Experiences**, **Mehfil Signature**, **Mehfil Moments**, and **Mehfil Business**.
- **3 Core Customer Journeys**:
  - **Explore Experiences** — Canonical villa deduplication (e.g., 20 competing organiser packages grouped cleanly under `Casa Coral Cliffs`), 10-factor explainable fair ranking, grid/map toggle, filters, numbered pagination, and 12 visual Mood tiles.
  - **Build My Own** — Interactive 14-step package builder with live server pricing, upgrades, draft save/resume, and a server-side Compatibility Engine (`BLOCKING CONFLICT` / `WARNING` / `RECOMMENDATION`, including Gujarat alcohol compliance and venue sound-curfew checks).
  - **Plan It For Me (AI Planner)** — Deterministic rule-based planner over live SQLite inventory supporting natural-language refinements (e.g., *"Remove the DJ and change Goa to Lonavala"*).
- **Mehfil Circle**: Collaborative group trip planning with backend-enforced **Surprise Mode** redaction, activity polls, and exact integer rupee contribution splitting.
- **Mehfil Reels (Watch & Book)** & **Mehfil Studios**: Vertical muted preview feed linked to live inventory plus 13 pre-wedding visual concepts (`Book This Look` & inspiration upload).
- **Multi-Role Ecosystem & RBAC**: Shared REST API powering Customer, **Partner (Vendor)**, **Organiser**, **Coordinator (Mobile Field Ops)**, **Business (Corporate B2B)**, and **Admin Console** (Recharts analytics, ranking weight tuning, CSV exports, and refund/dispute workflows).
- **Zero-Dependency Backend**: Pure Python 3.10+ stdlib (`ThreadingHTTPServer` + `sqlite3` in WAL mode with `BEGIN IMMEDIATE` atomic slot holds, `X-Idempotency-Key` booking protection, and PBKDF2 password hashing).

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite 5, Tailwind CSS 3, Lucide React, Recharts, Canvas Confetti |
| Backend API & SPA Server | Python 3.10+ stdlib (`http.server`, `sqlite3`, `hashlib`) |
| Database | SQLite (49+ relational tables, WAL mode, `PRAGMA foreign_keys = ON`) |
| Design System | Deep Plum `#491039` · Coral `#FF485B` · Warm Ivory `#FFF9F2` · Charcoal `#222222` · Champagne Gold `#D4AF77` |
| Typography | Plus Jakarta Sans, Manrope, DM Sans (+ Playfair Display selectively) |

---

## Getting Started

### Prerequisites

- **Node.js** 18+ and `npm`
- **Python** 3.10+

### 1. Install dependencies & build frontend

```bash
npm install
npm run build
```

### 2. Start the API & web app server

The server automatically creates and seeds `server/mehfil.db` on first startup if it doesn't exist yet.

```bash
npm run server
# or: PORT=8787 python3 server/app.py
```

Open **`http://127.0.0.1:8787`** in your browser.

To reset the demo SQLite database at any time:

```bash
npm run seed
# or: python3 server/seed.py --reset
```

### Development mode (hot reload)

Run the API server in one terminal and Vite in another (Vite proxies `/api` to `http://127.0.0.1:8787`):

```bash
# Terminal 1
npm run server

# Terminal 2
npm run dev
```

---

## Portal Routes & Demo Accounts

Every demo account uses password **`mehfil123`**. You can also switch roles in one click from the **Switch Demo Portal** menu in the top-right Profile dropdown.

| Portal | Hash Route | Demo Email |
|---|---|---|
| Consumer Homepage | `/#/` | Browse without login |
| Explore Marketplace | `/#/explore` | — |
| Mehfil Party | `/#/party` | — |
| Mehfil Studios | `/#/studios` | — |
| Stays / Experiences / Signature / Moments | `/#/stays` · `/#/experiences` · `/#/signature` · `/#/moments` | — |
| Explore by Mood | `/#/moods` | — |
| All 22 Destinations | `/#/destinations` | — |
| Build Your Own (14 Steps) | `/#/builder` | — |
| Plan My Mehfil (AI Planner) | `/#/ai-planner` | — |
| Mehfil Circle (Group + Surprise Mode) | `/#/circle` | `aarav@demo.mehfil.local` |
| Mehfil Reels (Watch & Book) | `/#/reels` | — |
| My Mehfil & Memories Gallery | `/#/my-mehfil` | `aarav@demo.mehfil.local` |
| Partner Portal (Vendors) | `/#/partner` | `partner@demo.mehfil.local` |
| Organiser Portal | `/#/organiser` | `organiser@demo.mehfil.local` |
| Coordinator Portal (Mobile Field Ops) | `/#/coordinator` | `coordinator@demo.mehfil.local` |
| Business Portal (Corporate B2B) | `/#/business` | `business@demo.mehfil.local` |
| Admin Console | `/#/admin` | `admin@demo.mehfil.local` |
| Live QA Suite (18 API Journeys) | `/#/qa-testing` | Auto-runs against live DB |

---

## Seeded Demo Inventory

Running `server/seed.py` populates:

- **22 Destinations** — 16 domestic (`Vapi`, `Daman`, `Silvassa`, `Valsad`, `Surat`, `Ahmedabad`, `Mumbai`, `Lonavala`, `Igatpuri`, `Goa`, `Udaipur`, `Jaipur`, `Jaisalmer`, `Manali`, `Rishikesh`, `Kerala`) + 6 upcoming international destinations (`Bali`, `Dubai`, `Thailand`, `Maldives`, `Vietnam`, `Sri Lanka`)
- **42 Canonical Properties / Villas** (including `prop-casa-coral` offered by 20 competing organiser packages)
- **97 Vendors**, **10 Organisers**, and **4 Coordinators**
- **120 Packages**, **29 Standalone Services**, and **12 Watch & Book Reels**
- **1 Mehfil Circle group** (Surprise Mode active), **3 bookings**, and **4 demo reviews**

---

## Project Structure

```text
.
├── index.html                  # App shell, metadata & fonts
├── package.json                # npm scripts (dev, build, preview, seed, server)
├── public/
│   ├── favicon.svg
│   └── images/                 # Mehfil logo variants & app icon
├── server/
│   ├── app.py                  # REST API, RBAC, holds, idempotency & SPA static server
│   ├── db.py                   # SQLite schema (49+ tables), WAL config & PBKDF2 auth
│   ├── engine.py               # Ranking, canonical grouping, compatibility & AI planner
│   └── seed.py                 # Idempotent demo dataset generator
├── src/
│   ├── App.tsx                 # Active hash-routed Mehfil application
│   ├── config/brandConfig.ts   # Brand tokens & color palette
│   ├── context/MehfilContext.tsx
│   ├── lib/api.ts              # Typed REST client
│   ├── types/mehfil.ts
│   └── components/mehfil/      # Active Mehfil consumer & role portals
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts              # Vite build & /api proxy to port 8787
```

---

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `PORT` | `8787` | HTTP port for `server/app.py` |
| `MEHFIL_ENV` | `development` | Set to `production` to disable `demo_mode` flags |
| `MEHFIL_HOLD_TTL_MIN` | `15` | Inventory hold expiration window in minutes |
