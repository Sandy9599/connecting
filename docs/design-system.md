# Connecting — Design System (Playbook V3)

## Brand
Connecting — a refined, editorial B2B directory with a modern European
commercial feel. Headline: “Discover business in Cyprus.” Supporting copy:
“Explore ten established companies, their industries and the information
that connects them to the wider business world.” Selection is curated, never
presented as an objective ranking. Original wordmark + connecting-node emblem
(local SVG in `src/components/BrandMark.tsx`); original monograms and Lucide
sector icons only — no company logos (unauthorised reuse), no stock imagery.

## Tokens (`src/index.css`, `:root`)
| Token | Value | Use |
|---|---|---|
| `--ink` | `#10243B` | Main text, dark hero |
| `--accent` | `#087F83` | Links, primary actions |
| `--accent-dark` | `#066366` | Hover |
| `--canvas` | `#F7F9FB` | Page background |
| `--surface` | `#FFFFFF` | Cards, panels |
| `--muted` | `#526477` | Secondary text |
| `--border` | `#DDE5EA` | Dividers, card boundaries |
| `--warm` | `#B58B51` | Small decorative details only, never low-contrast text |

## Typography
- Display: Manrope 700/800 (self-hosted via Fontsource, Latin subset only).
- Body: Inter 400/500/600/700 (Fontsource, Latin subset only).
- Scale: hero `clamp(1.9rem, 5vw, 3.25rem)`, section titles 26–32px,
  body 15–17px, metadata 13–14px. Line length ~60–75ch.
- No remote font dependency; no other font families.

## Spacing / layout
- 4/8px system; section spacing 48–80px desktop, 32–48px mobile.
- Content width 1220px; radii 12–18px; restrained shadows; 1px borders.
- Grid: 3 columns desktop, 2 tablet (≤1024px), 1 phone (≤640px).
- Profile: 2/3 main + 1/3 sticky facts panel desktop; stacks on mobile.

## Components (`src/components/`, `src/pages/`)
`BrandMark`, `SiteHeader`, `SiteFooter`, `Hero` (+ `DirectoryFacts` strip),
`CompanyCard` (+ `CompanyMonogram`, `SectorLabel`), `CompanyFacts`
(definition list + official links), `SourceList`, `Breadcrumbs`,
`CompanyProfileHeader` (in `CompanyProfile.tsx`), `NotFound`, `EmptyState`
(exhibitions empty state). One icon family: Lucide React, imported
individually. Transitions 150–220ms on hover/focus only; `prefers-reduced-motion`
disables them. Skip link, semantic headings, visible focus, aria-current
breadcrumb, accessible link labels.

## Deliberate non-choices
- No Tailwind: the existing CSS was already well structured; adding a second
  styling system for ten static pages would churn the codebase. Tokens live
  in CSS variables in `src/index.css`.
- No shadcn/Radix: no interactive primitives are needed (no menus, dialogs,
  forms). No Motion library: CSS transitions suffice.
- No search, filters, sorting, pagination, accounts, payments or fake
  enquiries — out of scope by design.
- Card descriptions are clamped to 4 lines; the full summary is on the profile.
