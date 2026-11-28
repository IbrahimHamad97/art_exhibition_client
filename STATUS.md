# Project Status

Last updated: 2026-11-28

## Done

- Scaffolded Next.js app (`art_exhibition_client`) with App Router + Tailwind
- Added local ground rules in gitignored `REFERENCES.md`
- Rewrote `README.md` for this art exhibition site
- Built cozy homepage shell: Header, Footer, Hero, Featured preview, About snippet
- Soft pastel theme + friendly fonts (display + body)
- Rethemed UI; locked brand colors: primary `#8e44ad` + plum / berry / coral / butter
- Simplified header (in-flow, no sticky floating bar)
- Gallery page with Artwork model, mock catalog, search, multi-filters, pagination (20/page, URL state)
- Header nav trimmed to Home + Gallery with active-page highlight
- Footer Twitter / Instagram icons (placeholder profile URLs in `lib/social.ts`)
- Artwork detail page at `/gallery/[urlName]` listing all art-card fields
- Prices display in QR; artwork link field renamed from slug → `urlName`
- FastAPI backend in `art_exhibition_server` with seed/fake catalog, list/get endpoints, optional Mongo
- Wired Next.js gallery + detail pages to FastAPI via `NEXT_PUBLIC_API_URL`
- Commissions page with open/closed slots, soft price sheet, request form + API endpoints

## In progress

- (none)

## Next

### Concrete follow-ups
- Confirm whether “Brho's store” stays as the final brand name + bio copy
- Replace footer social URLs with real Twitter / Instagram profiles
- Confirm Atlas IP allowlist / password rotation hygiene for production deploys
- Replace gradient washes with real illustration images / uploads
- Accessibility pass (focus states, reduced motion, image alt text)
- Point Netlify `NEXT_PUBLIC_API_URL` at the Render API once it’s live
- Frontend live preview: https://cinamonsgallery.netlify.app/

### Idea suggestions for later
- **Shop / cart** — pick format (print vs sticker) on the detail page, then a soft cart drawer
- **Wishlist / favorites** — heart pieces; useful before checkout exists
- **Artist journal** — short posts about process, WIPs, convention dates
- **Print care / shipping info** — tiny FAQ so buyers know paper size, packing, etc.
- **Random “surprise me”** — button that opens a random artwork detail
- **Homepage featured from data** — pull `featured: true` pieces instead of hard-coded tiles
- **Light motion stickers** — tiny doodle accents that react on hover without clutter
- **Multi-language labels** — if the artist wants EN + another language later
- **Admin-lite upload UI** — simple future tool to add pieces without touching code

## Notes

- Backend seed data lives in `art_exhibition_server/app/data/seed_artworks.py` until real uploads
- Without `MONGODB_URI`, API serves that catalog from memory
- Client gallery/detail require the API running locally (`localhost:8000`)
- Purchasing is a future goal — Artwork already includes price + product types
- Social links are placeholders until real accounts are provided
