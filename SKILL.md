---
name: taste
description: Use when bootstrapping or auditing UI tokens and DESIGN.md to eliminate AI slop.
---

# `@mzphx/taste` — Anti-Slop Design Packs

Use this skill when starting a frontend project, generating UI components, or replacing generic AI-slop styling with a strict `DESIGN.md` + `tokens.css` contract.

## Commands

List available packs:
```bash
npx @mzphx/taste list
```

Initialize a pack in the current repo or a target directory:
```bash
npx @mzphx/taste init industrial-paper
npx @mzphx/taste init editorial-spine --out ./design
npx @mzphx/taste init high-craft-dark --out ./src/styles --force
```

## Available Packs

| Pack | Surface | Ink | Accent | Best For |
| --- | --- | --- | --- | --- |
| `industrial-paper` | `#F4F3EF` | `#141413` | `#FF4D00` | Product tools, conversion pages, `mzphx` signature |
| `editorial-spine` | `#FDFDFC` | `#18181B` | `#B91C1C` | Docs, long-form reading (`72ch`), calm SaaS |
| `high-craft-dark` | `#0C0C0E` | `#F4F4F5` | `#FF4D00` | Developer tools, CLIs, hardware dashboards |

## Mandatory Rules When Applying a Pack

1. **Bind every value to `tokens.css`:** never invent one-off hex colors, arbitrary box shadows, or ad-hoc border radii.
2. **Respect concentric radii:** `outerRadius = innerRadius + padding`.
3. **Keep browser surface polish intact:** `::selection`, `:focus-visible`, custom scrollbars, `tabular-nums` for numbers/metrics, and `@media (prefers-reduced-motion: reduce)`.
4. **Enforce the Anti-Slop Ban List:**
   - Zero purple/blue SaaS gradients
   - Zero neon glow (`box-shadow` color halos)
   - Zero glassmorphism (`backdrop-filter: blur(...)` cards)
   - Zero eyebrows/kickers above headings
   - Zero emoji icons (use clean `currentColor` SVGs)
   - Zero filler 3-column icon card grids
