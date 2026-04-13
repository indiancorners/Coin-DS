# Coin DS

**CoinPoker Design System — v1.0.0**

The single source of truth for all UI produced at CoinPoker. Coin DS covers design tokens, component specifications, foundations, and operational guidelines that govern every product surface — from the poker lobby to reward flows to settings panels.

This repo is the design-to-dev bridge. Designers reference it for component behaviour, token values, and usage rules. Developers use it to implement pixel-accurate, token-correct UI without reinterpreting Figma.

---

## What's in this repo

```
coin-ds/
├── tokens/                   Design tokens — colors, type, spacing, motion
│   ├── colors.json           Primitives + semantic + component tokens
│   ├── typography.json       Type scale, weights, families, text styles
│   ├── sizing.json           Spacing, radius, shadow, z-index, motion
│   └── index.css             All tokens as CSS custom properties (--coin-*)
│
├── foundations/              Core visual language documentation
│   ├── color.md              Brand palette, semantic usage, token map
│   ├── typography.md         Type system, scale, usage rules
│   ├── spacing.md            Spacing scale, layout principles
│   ├── elevation.md          Shadow levels, usage contexts
│   ├── motion.md             Duration, easing, animation principles
│   └── grid.md               Desktop layout grid (1512px base)
│
├── components/               One folder per component
│   ├── Toggle/               Default (binary) toggle
│   ├── SegmentedToggle/      Two-option selector
│   ├── Button/               (WIP)
│   ├── Badge/                (WIP)
│   ├── Card/                 (WIP)
│   ├── Input/                (WIP)
│   ├── Checkbox/             (WIP)
│   ├── Radio/                (WIP)
│   ├── Dropdown/             (WIP)
│   ├── Modal/                (WIP)
│   ├── Toast/                (WIP)
│   ├── Tooltip/              (WIP)
│   ├── Table/                (WIP)
│   ├── Tabs/                 (WIP)
│   ├── Avatar/               (WIP)
│   └── Chip/                 (WIP)
│
├── guidelines/               Process and workflow documentation
│   ├── AI-UX-OS.md           AI-powered UX operating system
│   ├── illustration-sop.md   AI illustration standard operating procedure
│   └── dos.md                Design operating system — team rules and structure
│
├── patterns/                 Reusable UX patterns and interaction logic
│   ├── octalysis.md          Gamification framework applied to UX
│   └── motion.md             Motion design patterns and principles
│
└── .github/
    └── CONTRIBUTING.md       How to add and update components
```

---

## Quick start

### Using tokens in CSS

```css
/* Import all tokens */
@import 'coin-ds/tokens/index.css';

/* Use in your styles */
.my-button {
  background: var(--coin-brand);          /* #C0180C */
  color:      var(--coin-text-primary);   /* #FFFFFF */
  border-radius: var(--coin-radius-md);   /* 4px */
  padding: var(--coin-space-3) var(--coin-space-5);  /* 8px 16px */
  font-size:  var(--coin-text-sm);        /* 14px */
  font-weight: var(--coin-fw-medium);     /* 500 */
}
```

### Using tokens in JavaScript / TypeScript

```ts
import tokens from 'coin-ds/tokens/colors.json';

const brand = tokens.semantic.brand.primary.$value;   // "#C0180C"
const trackOn = tokens.component.toggle['track-on'].$value;  // "#C0180C"
```

---

## Token naming convention

All CSS custom properties follow: `--coin-{category}-{name}`

| Prefix | Category |
|--------|----------|
| `--coin-red-*` | Red primitive scale |
| `--coin-grey-*` | Grey primitive scale |
| `--coin-white-*` | White primitives + alpha |
| `--coin-brand` | Semantic brand color |
| `--coin-bg-*` | Background semantic tokens |
| `--coin-text-*` | Text semantic tokens |
| `--coin-border-*` | Border semantic tokens |
| `--coin-status-*` | Status/feedback colors |
| `--coin-comp-toggle-*` | Toggle component tokens |
| `--coin-comp-segmented-*` | Segmented toggle tokens |
| `--coin-space-*` | Spacing scale |
| `--coin-radius-*` | Border radius scale |
| `--coin-shadow-*` | Elevation / shadow |
| `--coin-font-*` | Font family |
| `--coin-text-*` | Font size (also prefixed by semantic layer) |
| `--coin-fw-*` | Font weight |
| `--coin-duration-*` | Motion duration |
| `--coin-ease-*` | Motion easing curves |
| `--coin-z-*` | Z-index scale |

---

## Figma source

**File:** `CP_Desktop-System`  
**URL:** `https://www.figma.com/design/ImB0aJrCZQcdXp38hSf75Y/CP_Desktop-System`  
**Published site:** `https://cpdesktop.figma.site/`

Every component in this repo maps to a named page and node in the Figma file. Each component README includes the `figmaNodeId` for direct reference.

---

## Component status

| Component | Figma | Tokens | CSS | Docs | Status |
|-----------|-------|--------|-----|------|--------|
| Toggle (Default) | ✅ | ✅ | ✅ | ✅ | Published |
| Segmented Toggle | ✅ | ✅ | ✅ | ✅ | Published |
| Button | ⏳ | ⏳ | ⏳ | ⏳ | WIP |
| Badge | ⏳ | ⏳ | ⏳ | ⏳ | WIP |
| Card | ⏳ | ⏳ | ⏳ | ⏳ | WIP |
| Input | ⏳ | ⏳ | ⏳ | ⏳ | WIP |
| Checkbox | ⏳ | ⏳ | ⏳ | ⏳ | WIP |
| Radio | ⏳ | ⏳ | ⏳ | ⏳ | WIP |
| Dropdown | ⏳ | ⏳ | ⏳ | ⏳ | WIP |
| Modal | ⏳ | ⏳ | ⏳ | ⏳ | WIP |
| Toast | ⏳ | ⏳ | ⏳ | ⏳ | WIP |
| Tooltip | ⏳ | ⏳ | ⏳ | ⏳ | WIP |
| Table | ⏳ | ⏳ | ⏳ | ⏳ | WIP |
| Tabs | ⏳ | ⏳ | ⏳ | ⏳ | WIP |
| Avatar | ⏳ | ⏳ | ⏳ | ⏳ | WIP |
| Chip | ⏳ | ⏳ | ⏳ | ⏳ | WIP |

---

## Versioning

Coin DS follows [Semantic Versioning](https://semver.org/).

- **Patch** `1.0.x` — Token value corrections, doc fixes, typos
- **Minor** `1.x.0` — New components added, new tokens added (non-breaking)
- **Major** `x.0.0` — Token renames, removed tokens, breaking API changes

All breaking changes must be communicated in the team Slack `#design-system` channel before merging.

---

## Contributing

See [`.github/CONTRIBUTING.md`](.github/CONTRIBUTING.md) for the full contribution guide.

The short version: every new component requires a README with tokens, CSS implementation, HTML reference, and accessibility notes before it can be merged as `Published`.

---

## Owners

**Design System Lead:** Design Lead, CoinPoker  
**Repo:** `https://github.com/indiancorners/Coin-DS`  
**Internal doc:** See `guidelines/dos.md` for team operating rules

---

*This repo is internal to CoinPoker. Not for external distribution.*
