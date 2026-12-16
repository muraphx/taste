# DESIGN.md — `high-craft-dark`

Hardware & developer tool precision. Deep obsidian canvas, crisp zinc typography, 1px hairline separation, and disciplined signal orange.

## 1. Color System & Contrast

| Token | Value | Role |
| --- | --- | --- |
| `--bg-canvas` | `#0C0C0E` | Primary application background |
| `--bg-surface` | `#141417` | Panels, sidebars, cards |
| `--bg-elevated` | `#1C1C21` | Hover states, active rows, popovers |
| `--border-hairline` | `#27272E` | 1px structural borders & dividers |
| `--ink-primary` | `#F4F4F5` | Primary headings, labels, data values |
| `--ink-muted` | `#A1A1AA` | Secondary labels, timestamps, metadata |
| `--accent-signal` | `#FF4D00` | Active hardware/CLI states, primary action (max 5%) |

- **Contrast floor:** `>= 4.5:1` for body and labels (`#F4F4F5` on `#0C0C0E` = ~18.1:1; `#A1A1AA` on `#0C0C0E` = ~7.6:1). `>= 3:1` for large text.
- **No invented hexes:** every color must resolve to `tokens.css`.

## 2. Typography & Measure

- **Sans (`--font-sans`):** `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
- **Mono (`--font-mono`):** `'JetBrains Mono', 'IBM Plex Mono', ui-monospace, monospace`
- **Reading measure:** `68ch` (`65ch–75ch`) for documentation and logs.
- **Display tracking:** `-0.03em` (`--tracking-display`) for headings and numeric readouts.
- **Tabular figures:** `font-variant-numeric: tabular-nums` mandatory for telemetry, latencies, prices, and tables.

## 3. Geometry & Concentric Radii

- **Instrument precision:** `4px` (`--radius-sm`) for buttons/inputs, `8px` (`--radius-md`) for panels, `12px` (`--radius-lg`) for outer shells.
- **Concentric rule:** `outerRadius = innerRadius + padding`.
- **Border over shadow:** separate surfaces with `1px solid var(--border-hairline)`, never glowing drop shadows.

## 4. Motion & Restraint

- **Single authored curve:** `cubic-bezier(0.16, 1, 0.3, 1)` (`--ease-out-expo`), `150ms` (`--duration-fast`).
- **Snappy over theatrical:** instant feedback on keyboard navigation and command execution.
- **`prefers-reduced-motion`:** disable all transitions and animations cleanly.

## 5. Browser Surface Polish

- `::selection`: `#FF4D00` background with `#0C0C0E` text.
- `:focus-visible`: `2px solid #FF4D00` with `2px` offset.
- Scrollbars: `8px` width, `--bg-canvas` track, `--border-hairline` thumb.

## 6. Explicit Anti-Slop Bans

- **No purple/blue SaaS gradients** or ambient radial blobs behind hero sections.
- **No neon glow** (`box-shadow: 0 0 24px ...` halos).
- **No glassmorphism** (`backdrop-filter: blur(...)` translucent cards).
- **No eyebrows/kickers** above headings.
- **No emoji icons** in UI controls, statuses, or headings (use crisp `currentColor` SVGs).
- **No filler 3-column icon-card grids** when direct specs, terminal output, or structured tables fit better.
