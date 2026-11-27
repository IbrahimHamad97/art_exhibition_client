# Project Status

Last updated: 2026-11-27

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

## In progress

- (none)

## Next

### Concrete follow-ups
- Confirm whether “Brho's store” stays as the final brand name + bio copy
- Replace footer social URLs with real Twitter / Instagram profiles
- Replace gradient washes with real illustration images
- Wire gallery + detail pages to a backend API / CMS
- Accessibility pass (focus states, reduced motion, image alt text)

### Idea suggestions for later
- **Shop / cart** — pick format (print vs sticker) on the detail page, then a soft cart drawer
- **Commissions page** — form for OC requests, status of open/closed slots
- **Wishlist / favorites** — heart pieces; useful before checkout exists
- **Artist journal** — short posts about process, WIPs, convention dates
- **Print care / shipping info** — tiny FAQ so buyers know paper size, packing, etc.
- **Random “surprise me”** — button that opens a random artwork detail
- **Homepage featured from data** — pull `featured: true` pieces instead of hard-coded tiles
- **Light motion stickers** — tiny doodle accents that react on hover without clutter
- **Multi-language labels** — if the artist wants EN + another language later
- **Admin-lite upload UI** — simple future tool to add pieces without touching code

## Notes

- Frontend only for now; no backend yet
- Purchasing is a future goal — Artwork already includes price + product types
- Social links are placeholders until real accounts are provided
