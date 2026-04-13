# Color

**Foundation:** Color  
**Token file:** `tokens/colors.json`  
**CSS variables:** `tokens/index.css` → `--coin-red-*`, `--coin-grey-*`, `--coin-brand`, etc.

---

## Overview

CoinPoker's color system is built in three layers:

1. **Primitives** — raw hex values, no semantic meaning, named by hue and scale
2. **Semantic tokens** — primitives aliased to purpose (background, text, border, status)
3. **Component tokens** — semantic or primitive values scoped to a specific component

Never use primitive tokens directly in component code. Always go through semantic or component tokens. This keeps theming and future dark/light mode switches manageable.

---

## Brand Color

CoinPoker's primary brand color is **Red 600**.

| Name | Hex | CSS Variable | Usage |
|------|-----|-------------|-------|
| Brand Red | `#C0180C` | `--coin-brand` | Primary CTAs, active states, selection indicators |

This value appears across multiple contexts:
- Toggle track (on state): `comp/toggle/track-on`
- Segmented toggle selected segment: `comp/segmented/selected`
- Primary button background (upcoming)
- Focus ring accent

---

## Primitive Scale

### Red

| Token | Hex | CSS Variable |
|-------|-----|-------------|
| `red-900` | `#7B0A06` | `--coin-red-900` |
| `red-800` | `#A01109` | `--coin-red-800` |
| `red-700` | `#B5140C` | `--coin-red-700` |
| `red-600` | `#C0180C` | `--coin-red-600` ← Brand Red |
| `red-500` | `#E0241A` | `--coin-red-500` |
| `red-400` | `#F0453B` | `--coin-red-400` |
| `red-300` | `#F87C74` | `--coin-red-300` |
| `red-200` | `#FBB0AA` | `--coin-red-200` |
| `red-100` | `#FDE3E1` | `--coin-red-100` |

### Grey

| Token | Hex | CSS Variable | Notes |
|-------|-----|-------------|-------|
| `grey-900` | `#111214` | `--coin-grey-900` | App background |
| `grey-800` | `#18191D` | `--coin-grey-800` | Card / panel surface |
| `grey-700` | `#202125` | `--coin-grey-700` | Elevated surface; segmented toggle container |
| `grey-600` | `#2C2D32` | `--coin-grey-600` | Default border |
| `grey-500` | `#3D3E44` | `--coin-grey-500` | Dividers |
| `grey-400` | `#6B6C73` | `--coin-grey-400` | Disabled text |
| `grey-300` | `#9A9BA3` | `--coin-grey-300` | Secondary text |
| `grey-200` | `#BDBDBD` | `--coin-grey-200` | Inactive text (segmented toggle) |
| `grey-100` | `#E0E0E0` | `--coin-grey-100` | Light dividers |
| `grey-50`  | `#F5F5F5` | `--coin-grey-50`  | Lightest surface (rarely used) |

### White

| Token | Value | CSS Variable | Notes |
|-------|-------|-------------|-------|
| `white` | `#FFFFFF` | `--coin-white` | Text on dark, segment selected text |
| `white-warm` | `#FFFBFC` | `--coin-white-warm` | Toggle thumb fill |
| `white-a24` | `rgba(255,255,255,0.24)` | `--coin-white-a24` | Toggle track (off state) |
| `white-a16` | `rgba(255,255,255,0.16)` | `--coin-white-a16` | Emphasis borders |
| `white-a08` | `rgba(255,255,255,0.08)` | `--coin-white-a08` | Subtle overlays |

### Green

| Token | Hex | CSS Variable |
|-------|-----|-------------|
| `green-600` | `#1B7F3B` | `--coin-green-600` |
| `green-500` | `#21A04A` | `--coin-green-500` |
| `green-400` | `#35C060` | `--coin-green-400` ← success |
| `green-300` | `#6DD98A` | `--coin-green-300` |
| `green-100` | `#D6F5DF` | `--coin-green-100` |

### Gold

| Token | Hex | CSS Variable |
|-------|-----|-------------|
| `gold-600` | `#9A7200` | `--coin-gold-600` |
| `gold-500` | `#C49400` | `--coin-gold-500` |
| `gold-400` | `#F0B800` | `--coin-gold-400` ← warning |
| `gold-300` | `#F5CC4D` | `--coin-gold-300` |
| `gold-100` | `#FEF6D0` | `--coin-gold-100` |

---

## Semantic Layer

Semantic tokens give meaning to primitives. Use these in component CSS — not raw primitives.

### Background

| Token | Value (alias) | CSS Variable | Use |
|-------|--------------|-------------|-----|
| `bg-base` | `grey-900` | `--coin-bg-base` | App-level page background |
| `bg-surface` | `grey-800` | `--coin-bg-surface` | Cards, panels, drawers |
| `bg-elevated` | `grey-700` | `--coin-bg-elevated` | Modals, dropdowns, popovers |
| `bg-overlay` | `black-a60` | `--coin-bg-overlay` | Scrim behind modals |

### Text

| Token | Value (alias) | CSS Variable | Use |
|-------|--------------|-------------|-----|
| `text-primary` | `white` | `--coin-text-primary` | All body text on dark surfaces |
| `text-secondary` | `grey-300` | `--coin-text-secondary` | Subtitles, metadata, labels |
| `text-disabled` | `grey-400` | `--coin-text-disabled` | Disabled state text |
| `text-inverse` | `grey-900` | `--coin-text-inverse` | Text on light surfaces |
| `text-on-brand` | `white` | `--coin-text-on-brand` | Text placed on brand red bg |

### Border

| Token | Value (alias) | CSS Variable | Use |
|-------|--------------|-------------|-----|
| `border` | `grey-600` | `--coin-border` | Default borders, table dividers |
| `border-subtle` | `grey-700` | `--coin-border-subtle` | Subtle separators, hairlines |
| `border-emphasis` | `white-a16` | `--coin-border-emphasis` | Highlighted borders, focus rings |

### Status

| Token | Hex | CSS Variable | Use |
|-------|-----|-------------|-----|
| `status-success` | `#35C060` | `--coin-status-success` | Positive outcomes, win states |
| `status-warning` | `#F0B800` | `--coin-status-warning` | Alerts, caution states |
| `status-error` | `#E0241A` | `--coin-status-error` | Errors, destructive actions |
| `status-info` | `#4FC3F7` | `--coin-status-info` | Informational content |

---

## Component Token Layer

Component tokens scope specific values to individual components. They may alias semantic tokens or set direct values.

Documented in each component's `*.tokens.json` and `README.md`. Current coverage:

| Component | Token path |
|-----------|-----------|
| Default Toggle | `comp/toggle/*` |
| Segmented Toggle | `comp/segmented/*` |

---

## Usage Rules

**Do:**
- Always use the semantic or component token in component code
- Reference primitives only in the token definition files themselves
- Use `--coin-brand` for primary interactive elements — not `--coin-red-600` directly
- Use `--coin-text-secondary` for metadata text, not `--coin-grey-300`

**Don't:**
- Hard-code hex values in component stylesheets
- Use primitive tokens in components (bypass semantic layer)
- Invent new colors outside the primitive scale without DS approval
- Override component token values locally — update the token definition centrally

---

## Contrast & Accessibility

All text/background pairings used in production must meet WCAG 2.1 AA minimum (4.5:1 for normal text, 3:1 for large text).

Key checked pairs:

| Text | Background | Ratio | Pass |
|------|-----------|-------|------|
| `#FFFFFF` | `#C0180C` | 4.6:1 | ✅ AA |
| `#FFFFFF` | `#202125` | 15.3:1 | ✅ AAA |
| `#FFFFFF` | `#111214` | 19.7:1 | ✅ AAA |
| `#BDBDBD` | `#202125` | 5.1:1 | ✅ AA |
| `#9A9BA3` | `#18191D` | 4.7:1 | ✅ AA |

---

## Adding New Colors

1. Add the primitive to `tokens/colors.json` under the correct hue group
2. Add the CSS variable to `tokens/index.css`
3. If it's a new semantic meaning, add a semantic alias
4. Document the use case in this file
5. Never add a color for a single component — create a component token instead

New color additions require Design Lead approval before merging.
