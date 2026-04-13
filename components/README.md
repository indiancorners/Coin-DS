# Components

All components in the Coin Design System. Each component folder contains:

- `README.md` — full spec, variants, tokens, CSS implementation, HTML reference, accessibility
- `*.tokens.json` — machine-readable token spec (published components only)

---

## Published ✅

| Component | Token path | Figma Node | Docs |
|-----------|-----------|------------|------|
| [Toggle](./Toggle/README.md) | `comp/toggle/*` | `1428:78` | Full spec |
| [Segmented Toggle](./SegmentedToggle/README.md) | `comp/toggle/segmented/*` | `1428:171` | Full spec |

---

## WIP ⏳

These components are being designed in Figma. Stubs are present — full docs added when Figma pages are published.

| Component | Token path | Notes |
|-----------|-----------|-------|
| [Button](./Button/README.md) | `comp/button/*` | Primary, Secondary, Ghost, Destructive |
| [Badge](./Badge/README.md) | `comp/badge/*` | Status, count, label variants |
| [Card](./Card/README.md) | `comp/card/*` | Lobby card, tournament card, reward card |
| [Input](./Input/README.md) | `comp/input/*` | Text input with label + helper text |
| [Checkbox](./Checkbox/README.md) | `comp/checkbox/*` | Including indeterminate state |
| [Radio](./Radio/README.md) | `comp/radio/*` | Radio group |
| [Dropdown](./Dropdown/README.md) | `comp/dropdown/*` | Select + contextual menu |
| [Modal](./Modal/README.md) | `comp/modal/*` | Confirmation, form, multi-step |
| [Toast](./Toast/README.md) | `comp/toast/*` | Success, error, info, warning |
| [Tooltip](./Tooltip/README.md) | `comp/tooltip/*` | Icon button tooltips |
| [Table](./Table/README.md) | `comp/table/*` | Lobby listings, hand history |
| [Tabs](./Tabs/README.md) | `comp/tabs/*` | Horizontal tab navigation |
| [Avatar](./Avatar/README.md) | `comp/avatar/*` | User identity |
| [Chip](./Chip/README.md) | `comp/chip/*` | Filter tags, multi-select |

---

## Adding a new component

See [`.github/CONTRIBUTING.md`](../.github/CONTRIBUTING.md) for the process and template.

A component cannot move from WIP → Published without:
- [ ] All size variants documented
- [ ] All states and color tokens listed
- [ ] CSS implementation written and reviewed
- [ ] HTML reference provided
- [ ] Accessibility requirements listed
- [ ] Design Lead sign-off
