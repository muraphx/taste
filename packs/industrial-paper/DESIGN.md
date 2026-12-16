# DESIGN.md — `industrial-paper`

Minimalismo Utilitário Industrial (`mzphx` signature). Warm archival paper, carbon ink, 1px structural gridlines, and restrained signal orange.

## 1. Color System & Contrast

| Token | Value | Role |
| --- | --- | --- |
| `--bg-paper` | `#F4F3EF` | Primary page canvas |
| `--bg-panel` | `#EFEEE9` | Secondary panels, cards, sidebars |
| `--border-grid` | `#DCDAD3` | 1px structural hairlines & dividers |
| `--surface-shade` | `#D9D8D2` | Hover states, pressed surfaces, table stripes |
| `--ink-primary` | `#141413` | Headings, body copy, primary controls |
| `--ink-muted` | `#575652` | Metadata, captions, secondary labels |
| `--accent-signal` | `#FF4D00` | Active indicators, primary CTAs (max 5% viewport area) |

- **Contrast floor:** `>= 4.5:1` for body and labels (`#141413` on `#F4F3EF` = ~14.7:1; `#575652` on `#F4F3EF` = ~6.4:1). `>= 3:1` for large display headings.
- **No invented hexes:** every color in CSS/HTML/SVG must reference a token in `tokens.css`.

## 2. Typography & Measure

- **Sans (`--font-sans`):** `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
- **Mono (`--font-mono`):** `'JetBrains Mono', 'IBM Plex Mono', ui-monospace, monospace`
- **Reading measure:** `68ch` (`65ch–75ch` ceiling) for prose blocks.
- **Display tracking:** `-0.03em` (`--tracking-display`) for headings `>= 24px`.
- **Tabular figures:** enforce `font-variant-numeric: tabular-nums` on all prices, counters, timestamps, and metrics.

## 3. Geometry, Grid & Concentric Radii

- **Sharp utilitarianism:** default radius is `4px` (`--radius-sm`), outer containers `8px` (`--radius-md`), pills `9999px` only for status badges.
- **Concentric rule:** `outerRadius = innerRadius + padding`. Never nest identical radii.
- **Depth via hairlines:** use `1px solid var(--border-grid)` instead of drop shadows.

## 4. Motion & Restraint

- **Single authored curve:** `cubic-bezier(0.16, 1, 0.3, 1)` (`--ease-out-expo`), duration `180ms` (`--duration-fast`).
- **No gratuitous motion:** if a state change feels snappier without transition, remove it.
- **`prefers-reduced-motion`:** disable all transitions and animations cleanly.

## 5. Browser Surface Polish

- `::selection`: `#FF4D00` background with `#F4F3EF` text.
- `:focus-visible`: `2px solid #FF4D00` with `2px` offset.
- Scrollbars: `8px` width, `--bg-panel` track, `--surface-shade` thumb.

## 6. Explicit Anti-Slop Bans

- **No purple/blue SaaS gradients** on backgrounds, buttons, or text.
- **No neon glow** (`box-shadow` colored halos around cards or buttons).
- **No glassmorphism** (`backdrop-filter: blur(...)` floating cards).
- **No eyebrows/kickers** above every heading (start directly with the headline).
- **No emoji icons** in UI controls, lists, or headings (use crisp `currentColor` SVGs with uniform `stroke-width`).
- **No filler 3-column icon-card grids** when a single table, spec list, or direct action works better.
