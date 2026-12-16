# DESIGN.md — `editorial-spine`

Calm, high-legibility editorial system built around a `72ch` reading spine, crisp hairline rules, and restrained oxblood emphasis.

## 1. Color System & Contrast

| Token | Value | Role |
| --- | --- | --- |
| `--bg-page` | `#FDFDFC` | Primary reading canvas |
| `--bg-subtle` | `#F6F6F4` | Blockquotes, code blocks, secondary containers |
| `--border-hairline` | `#E4E4E0` | Section rules, table borders, structural hairlines |
| `--surface-hover` | `#ECECE8` | Subtle interactive hover surface |
| `--ink-primary` | `#18181B` | Primary headings and body prose |
| `--ink-muted` | `#52525B` | Dates, footnotes, secondary navigation |
| `--accent-editorial` | `#B91C1C` | Active links, key callouts, editorial markers (max 5%) |

- **Contrast floor:** `>= 4.5:1` for body and labels (`#18181B` on `#FDFDFC` = ~17.5:1; `#52525B` on `#FDFDFC` = ~7.4:1). `>= 3:1` for display text.
- **No invented hexes:** bind every surface, border, and ink value to `tokens.css`.

## 2. Typography & Measure

- **Serif Display (`--font-serif`):** `'Newsreader', 'Instrument Serif', Georgia, serif`
- **Sans UI (`--font-sans`):** `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
- **Mono (`--font-mono`):** `'JetBrains Mono', ui-monospace, SFMono-Regular, monospace`
- **Reading spine:** `72ch` (`--measure-spine: 72ch`) centered with generous horizontal breathing room.
- **Display tracking:** `-0.025em` (`--tracking-display`) for headings.
- **Tabular figures:** `font-variant-numeric: tabular-nums` on footnotes, dates, tables, and indexes.

## 3. Geometry & Concentric Radii

- **Restrained radii:** `2px` (`--radius-sm`) for inline code/tags, `6px` (`--radius-md`) for panels, `10px` (`--radius-lg`) for outer frames.
- **Concentric rule:** `outerRadius = innerRadius + padding`.
- **Single-column discipline:** avoid side-by-side dashboard clutter on reading surfaces.

## 4. Motion & Restraint

- **Single authored curve:** `cubic-bezier(0.16, 1, 0.3, 1)` (`--ease-out-expo`), `160ms` (`--duration-fast`).
- **Zero scroll-jacking:** never animate prose blocks into view on scroll.
- **`prefers-reduced-motion`:** disable all transitions and animations cleanly.

## 5. Browser Surface Polish

- `::selection`: `#18181B` background with `#FDFDFC` text.
- `:focus-visible`: `2px solid #B91C1C` with `2px` offset.
- Scrollbars: `8px` width, `--bg-subtle` track, `--border-hairline` thumb.

## 6. Explicit Anti-Slop Bans

- **No purple/blue SaaS gradients** anywhere in the UI.
- **No neon glow** or colored `box-shadow` halos.
- **No glassmorphism** (`backdrop-filter: blur(...)`).
- **No eyebrows/kickers** above headings.
- **No emoji icons** in navigation, lists, or headings (use clean `currentColor` SVGs).
- **No filler 3-column icon-card grids** replacing clear prose or structured tables.
