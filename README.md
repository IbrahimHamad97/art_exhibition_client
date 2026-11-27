# Brho's store — Art Exhibition Client

A cozy, cute front-end gallery for soft anime-inspired OC illustrations. Built for a friend who draws adorable characters — not a formal museum site, just a warm place to show the work.

## What this is

- **Now:** Frontend-only site with homepage, Gallery (search / filters / pagination), and artwork detail pages
- **Later:** Real artwork uploads, artist pages, and possibly purchasing / commissions through the site
- **Stack:** Next.js (App Router), React, TypeScript, Tailwind CSS

Working brand name for now: **Brho's store**.

## Art card model (front-end)

Each piece (`types/artwork.ts`) currently carries:

- `title`, `description`, `price`, `currency`
- `productTypes` — can be several (A4 print, sticker, pen, …)
- `categoryTags` — OC, anime, video game, fanart, original
- `franchiseTags` — specific series / game (e.g. Expedition 33)
- `previewWash`, `available`, optional `featured`, `createdAt`

Mock catalog lives in `data/artworks.ts` until a backend exists.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) · Gallery at [/gallery](http://localhost:3000/gallery) · details at `/gallery/[urlName]`.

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

- `app/` — routes (`/`, `/gallery`, `/gallery/[urlName]`)
- `components/layout/` — Header, Footer, NavLinks, SocialIcons
- `components/home/` — Homepage sections
- `components/gallery/` — search, filters, cards, pagination, detail
- `types/` · `data/` · `lib/gallery/` — art model, mocks, filter helpers
- `lib/social.ts` — Twitter / Instagram profile links
- `components/ui/` — Shared UI pieces (buttons, etc.)
