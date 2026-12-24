# Project: thabetamer.com

Personal site for Thabet Amer — AI & technology strategy leader.

## Stack

- **Framework:** Astro 5 (SSR on Cloudflare via `@astrojs/cloudflare`)
- **Styling:** plain CSS with nesting in `src/styles/site.css` (tokens at the top)
- **Interactivity:** no framework. Two scripts in `src/scripts/`
- **Hosting:** Cloudflare Pages (Wrangler for dev/deploy)
- **Build:** `npx astro build` → verify with `npx astro dev`

## Architecture

### One page, two languages

`/` (English) and `/ar/` (Arabic, RTL) both render `src/components/Home.astro` with a `lang` prop. The same markup serves desktop and mobile.

```
src/
├── components/     # Home.astro (the page), Icon.astro, AgentTools.astro (WebMCP)
├── data/           # work, services, experience, credentials, brands, writing; home.ts gathers them per language
├── scripts/        # home.ts (theme, menu, filter, map, portrait), line.ts (the gold line)
├── i18n/           # en.json, ar.json, ui.ts (t() helper + Lang type)
├── layouts/        # BaseLayout.astro (SEO, JSON-LD, fonts)
├── pages/          # index.astro, ar/index.astro, 404.astro, api/mcp.ts
└── styles/         # site.css
```

Other components, `components/mobile/` and `styles/global.css` belong to the previous design and are not used.

### The gold line

`line.ts` draws one path through every `[data-via]` element, in document order, as the page scrolls. Move the line by moving those markers in `site.css`. After changing copy or spacing, check that it does not cross text in both languages and at phone width.

### Text that lives in more than one place

`src/data/*` and `src/i18n/en.json` feed the page, `/api/mcp` and `AgentTools.astro`. `public/llms.txt`, `public/llms-full.txt`, `public/humans.txt` and `public/.well-known/*` are separate copies: update them by hand.

### i18n pattern

- `src/i18n/ui.ts` exports `t(lang, key)` and `type Lang = 'en' | 'ar'`
- Translations in `src/i18n/en.json` and `src/i18n/ar.json`
- `lang` prop is threaded through all components
- RTL handled via `dir={getDir(lang)}` on `<html>`

## Conventions

Read `DESIGN.md` before changing how anything looks, and update it when a token or component changes.

### Fonts
- Mona Sans (Latin) and Alexandria (Arabic) from Google Fonts, as a normal stylesheet in BaseLayout: the line is measured from laid-out text

### Theme
- `.dark` class on `<html>`, saved in `localStorage.theme`; dark is the default
- Gold tokens: `--acc` text, `--fill`/`--onf` buttons, `--ln` the line

### Images
- `/images/*` is cached for a year: use a new file name when an image changes
- Credential badges are imported from `src/assets`, so they are bundled
- Add explicit `width`/`height` to `<img>` tags

### Motion
- Respect `prefers-reduced-motion`; content must be readable without scripts running the animation

## Commands

```bash
npm run dev        # Local dev server (Astro)
npm run build      # Production build (npx astro build)
npm run preview    # Preview production build
```
