# `@mzphx/taste`

Free, zero-dependency, open-source `DESIGN.md` + `tokens.css` packs built to eliminate generic AI slop from frontend interfaces.

---

## English

### Why

AI coding agents default to purple gradients, glassmorphism, neon glows, eyebrows above every heading, and emoji icons. `@mzphx/taste` gives your repo a concrete `DESIGN.md` specification and a production-ready `tokens.css` file so both humans and agents stay locked to real surface, typography, geometry, and browser-polish constraints.

### Quick Start

Requires Node.js 20+. Zero external dependencies.

```bash
# List available packs
npx @mzphx/taste list

# Copy DESIGN.md + tokens.css into your current directory
npx @mzphx/taste init industrial-paper

# Copy into a specific directory (use --force to overwrite)
npx @mzphx/taste init high-craft-dark --out ./src/styles
```

### Packs

- **`industrial-paper`** — `mzphx` signature. Warm paper (`#F4F3EF`), carbon ink (`#141413`), signal orange (`#FF4D00` max 5%), crisp 1px grid borders (`#DCDAD3`).
- **`editorial-spine`** — Calm, high-legibility editorial layout. Off-white (`#FDFDFC`), zinc ink (`#18181B`), `72ch` reading measure, oxblood accent (`#B91C1C`).
- **`high-craft-dark`** — Hardware & developer tool precision. Obsidian canvas (`#0C0C0E`), crisp zinc ink (`#F4F4F5`), signal orange (`#FF4D00`).

### What Every Pack Includes

- **`DESIGN.md`**: Color & contrast rules (`>= 4.5:1`), typography & reading measure, concentric radii (`outer = inner + padding`), motion restraint (`cubic-bezier(0.16, 1, 0.3, 1)`), and an explicit AI-slop ban list.
- **`tokens.css`**: Ready-to-import CSS custom properties plus browser surface polish (`::selection`, `:focus-visible`, scrollbars, `tabular-nums`, `prefers-reduced-motion`).
- **`SKILL.md`**: Drop-in instruction file for AI coding agents.

---

## Português (PT-BR)

### Por quê

Agentes de código tendem a gerar gradientes roxo/azul, glassmorphism, brilho neon, eyebrows acima de todo título e ícones de emoji. O `@mzphx/taste` entrega um contrato `DESIGN.md` objetivo e um `tokens.css` pronto para uso, prendendo humanos e agentes a tokens reais de superfície, tipografia, geometria e acabamento de navegador.

### Uso Rápido

Requer Node.js 20+. Zero dependências externas.

```bash
# Listar packs disponíveis
npx @mzphx/taste list

# Copiar DESIGN.md + tokens.css para o diretório atual
npx @mzphx/taste init industrial-paper

# Copiar para uma pasta específica (use --force para sobrescrever)
npx @mzphx/taste init editorial-spine --out ./src/styles
```

### Packs Disponíveis

- **`industrial-paper`** — Assinatura `mzphx`. Papel quente (`#F4F3EF`), tinta carbono (`#141413`), laranja de sinal (`#FF4D00` máx. 5%), bordas de grade 1px (`#DCDAD3`).
- **`editorial-spine`** — Layout editorial calmo e legível. Off-white (`#FDFDFC`), tinta zinco (`#18181B`), largura de leitura `72ch`, acento editorial (`#B91C1C`).
- **`high-craft-dark`** — Precisão de ferramenta dev e hardware. Fundo obsidiana (`#0C0C0E`), texto zinco (`#F4F4F5`), laranja de sinal (`#FF4D00`).

### O que cada pack traz

- **`DESIGN.md`**: Regras de cor e contraste (`>= 4.5:1`), tipografia e medida de leitura, raios concêntricos (`outer = inner + padding`), contenção de movimento (`cubic-bezier(0.16, 1, 0.3, 1)`) e lista explícita de banimentos contra *AI slop*.
- **`tokens.css`**: Variáveis CSS prontas para importar + polimento de superfície do navegador (`::selection`, `:focus-visible`, scrollbars, `tabular-nums`, `prefers-reduced-motion`).

---

## License

MIT
