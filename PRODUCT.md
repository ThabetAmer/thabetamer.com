# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary (confirmed by the owner): leaders at companies looking for a fractional CTO, architect, advisor or trainer. They are checking whether to trust one person with a senior technical role, and should end up booking a call.
Secondary (inferred): founders and investors, development-sector programme leads, recruiters.

## Product Purpose

thabetamer.com presents Thabet Amer, AI and technology strategy leader. Success is a booked call (Calendly) or a direct message.

## Positioning

Leads with AI and technology strategy (confirmed by the owner, 2026-12-24): decides where AI is worth the investment, sets the strategy, leads the team that delivers it. Backed by an AWS AI certificate, an MBA in strategic management, 10+ startups advised, 15+ years of delivery, English and Arabic, and own ventures (Kawkaba, Venda).

## Capabilities and Constraints

- Astro 5 SSR on Cloudflare Workers, plain CSS (`src/styles/site.css`), one page component with two small scripts. No React in use.
- English at `/`, Arabic at `/ar/` (RTL). Equal siblings with the same content.
- Light and dark modes both stay.
- `src/data/*` also feeds the MCP endpoint, WebMCP tools and `public/llms*.txt`; facts must agree everywhere.
- The strict Content-Security-Policy lives in `src/middleware.ts`.

## Brand Commitments

- The line-drawn portrait (`src/assets/images/profile.png`) stays as the main image. Size, colour and presentation may change (confirmed).
- Thabet leads the page: name, portrait and point of view come first (confirmed).
- Wording, section order and the dark default may change; facts may not.
- Kawkaba's location is "Palestine" only. Do not use the English word "constellation" for it.

## Evidence on Hand

- Projects, roles, credentials, clients and services in `src/data/`. Client logos in `public/images/brands/` (use approved by the owner).
- No testimonials, prices or case-study metrics beyond those in `src/data/work.ts`. Do not invent any.

## Accessibility & Inclusion

Keyboard operable, reduced motion respected, readable contrast in both themes and both scripts.
