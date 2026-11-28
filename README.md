# Brho's store — Art Exhibition Client

A cozy, cute front-end gallery for soft anime-inspired OC illustrations. Built for a friend who draws adorable characters — not a formal museum site, just a warm place to show the work.

## What this is

- **Now:** Frontend site (homepage, Gallery, detail pages, Commissions) + FastAPI backend with seeded catalog + commission requests
- **Later:** Real artwork uploads, artist pages, and possibly purchasing / commissions through the site
- **Stack:** Next.js (App Router), React, TypeScript, Tailwind CSS · FastAPI + optional MongoDB in `../art_exhibition_server`

Working brand name for now: **Brho's store**.

## Art card model (front-end)

Each piece (`types/artwork.ts`) currently carries:

- `title`, `description`, `price`, `currency`
- `productTypes` — can be several (A4 print, sticker, pen, …)
- `categoryTags` — OC, anime, video game, fanart, original
- `franchiseTags` — specific series / game (e.g. Expedition 33)
- `previewWash`, `available`, optional `featured`, `createdAt`

Catalog data now comes from the FastAPI backend (`../art_exhibition_server`). Seed/fake pieces live there until real uploads exist.

## Getting started

Start the API first (memory seed, no Mongo required):

```bash
cd ../art_exhibition_server
.\.venv\Scripts\activate
uvicorn app.main:app --reload --port 8000
```

Then the Next app:

```bash
npm install
npm run dev
```

Copy `.env.example` → `.env.local` if needed (`NEXT_PUBLIC_API_URL=http://localhost:8000`).

Open [http://localhost:3000](http://localhost:3000) · Gallery at [/gallery](http://localhost:3000/gallery) · Commissions at [/commissions](http://localhost:3000/commissions).

Footer social URLs live in `lib/social.ts` (placeholders until real profiles are set).

## Project docs

| File | Purpose |
|------|---------|
| `STATUS.md` | What’s done, what’s next |
| `REFERENCES.md` | Local ground rules for how we work (gitignored) |

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start local development server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint |

## Folder notes

- `app/` — routes (`/`, `/gallery`, `/gallery/[urlName]`, `/commissions`)
- `components/layout/` — Header, Footer, NavLinks, SocialIcons
- `components/home/` — Homepage sections
- `components/gallery/` — search, filters, cards, pagination, detail
- `components/commissions/` — status banner, tiers, request form
- `types/` · `lib/api/` · `lib/gallery/` · `lib/commissions/` — models, API clients, helpers
- `lib/social.ts` — Twitter / Instagram profile links
- `components/ui/` — Shared UI pieces (buttons, etc.)
