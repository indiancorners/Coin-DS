# Elevation

**Foundation:** Elevation  
**Token file:** `tokens/sizing.json` → `elevation`  
**CSS variables:** `tokens/index.css` → `--coin-shadow-*`

---

## Shadow Scale

CoinPoker uses five elevation levels. Each level corresponds to a perceived depth, driven by shadow intensity.

| Level | CSS Variable | Value | Use |
|-------|-------------|-------|-----|
| 0 | `--coin-shadow-0` | `none` | Flat elements, inline content, disabled states |
| 1 | `--coin-shadow-1` | `0px 1px 2px rgba(0,0,0,0.24)` | Cards, list rows, table cells |
| 2 | `--coin-shadow-2` | `0px 4px 8px rgba(0,0,0,0.32), 0px 1px 2px rgba(0,0,0,0.24)` | Dropdowns, tooltips, select menus |
| 3 | `--coin-shadow-3` | `0px 8px 16px rgba(0,0,0,0.40), 0px 2px 4px rgba(0,0,0,0.24)` | Modals, floating panels, drawers |
| 4 | `--coin-shadow-4` | `0px 16px 32px rgba(0,0,0,0.48), 0px 4px 8px rgba(0,0,0,0.24)` | Full-screen overlays, dialogs |

---

## Z-Index Scale

| Name | Value | Variable | Use |
|------|-------|----------|-----|
| base | 0 | `--coin-z-base` | Normal document flow |
| raised | 10 | `--coin-z-raised` | Sticky table headers, raised cards |
| dropdown | 100 | `--coin-z-dropdown` | Dropdown menus, select options |
| sticky | 200 | `--coin-z-sticky` | Sticky nav bars |
| overlay | 300 | `--coin-z-overlay` | Scrim behind modals |
| modal | 400 | `--coin-z-modal` | Modal dialogs |
| toast | 500 | `--coin-z-toast` | Toast notifications |
| tooltip | 600 | `--coin-z-tooltip` | Tooltips (always on top) |

---

## Usage Rules

- Never skip elevation levels — move one step at a time as content layers increase
- On dark surfaces (CoinPoker's default), shadow opacity needs to be higher than on light surfaces — the scale is calibrated for dark mode
- All modal backdrops use `--coin-bg-overlay` (`rgba(0,0,0,0.60)`) as the scrim color
