# Changelog

All notable changes to Coin DS are documented here.  
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).  
Versioning follows [Semantic Versioning](https://semver.org/).

---

## [1.0.0] — 2026-04-13

### Added

**Tokens**
- `tokens/colors.json` — Full color token system: primitives (red, grey, white, green, gold), semantic layer (background, brand, text, border, status), and component tokens (toggle, segmented)
- `tokens/typography.json` — Type scale (2xs–6xl), font weights, line heights, letter spacing, and named text styles
- `tokens/sizing.json` — Spacing scale (0–120px), border radius, border width, elevation/shadow, z-index, and motion (duration + easing)
- `tokens/index.css` — All tokens as CSS custom properties (`--coin-*`)

**Components**
- `components/Toggle` — Default binary toggle. Full spec: two sizes (medium 44×24, small 36×20), two states (on/off), all color tokens, CSS implementation, HTML reference, accessibility, motion spec
- `components/SegmentedToggle` — Two-option selector. Full spec: default (56px) and compact (40px) heights, selected/inactive states, all color tokens, CSS implementation, HTML reference, accessibility, motion spec

**Component stubs (WIP)**
- `components/Button` — Stub
- `components/Badge` — Stub
- `components/Card` — Stub
- `components/Input` — Stub
- `components/Checkbox` — Stub
- `components/Radio` — Stub
- `components/Dropdown` — Stub
- `components/Modal` — Stub
- `components/Toast` — Stub
- `components/Tooltip` — Stub
- `components/Table` — Stub
- `components/Tabs` — Stub
- `components/Avatar` — Stub
- `components/Chip` — Stub

**Foundations**
- `foundations/color.md` — Full brand palette, semantic system, usage rules, contrast ratios, contribution process
- `foundations/typography.md` — Font families, type scale, weights, line heights, letter spacing, named text styles, Figma style mapping
- `foundations/spacing.md` — Spacing scale, layout grid (1512px desktop), component spacing conventions
- `foundations/elevation.md` — Shadow scale (0–4), z-index system
- `foundations/motion.md` — Duration scale, easing curves, component motion standards, reduced-motion handling, Octalysis motion link
- `foundations/grid.md` — Desktop canvas (1512px), page structure, layout tokens, responsive notes

**Guidelines**
- `guidelines/AI-UX-OS.md` — AI-powered UX operating system: requirement intake, PRD parsing, Octalysis application, flow creation, workshop protocol, moodboard, iteration model, AI tool discipline, do/don't
- `guidelines/illustration-sop.md` — AI illustration standard operating procedure: style lanes, reference protocol, chat discipline, motion planning, file hygiene
- `guidelines/dos.md` — Design operating system: org structure, three-layer model, SRTC framework, priority system, roadmap integration, mode shift, communication protocol, escalation logic
- `guidelines/AI-UX-OS-reference.html` — Original interactive HTML version
- `guidelines/illustration-sop-reference.html` — Original interactive HTML version
- `guidelines/dos-reference.html` — Original interactive HTML version

**Patterns**
- `patterns/octalysis.md` — Full Octalysis framework: all 8 Core Drives with CoinPoker-specific UX levers, AI analysis prompts, drive activation minimum threshold, flow-level motivation check, component-level drive mapping, workshop format
- `patterns/motion.md` — 10 reusable motion patterns: state toggle, selection switch, hover, dropdown, modal, toast, progress fill, achievement unlock, streak pulse, rank change

**Repo infrastructure**
- `README.md` — Full system overview, quick start, token naming convention, Figma source, component status table, versioning, contributing
- `components/README.md` — Published vs WIP component index
- `.github/CONTRIBUTING.md` — Contribution guide, spec templates, PR checklist, review process, version rules

---

## Upcoming

**v1.1.0** — First component batch (when Figma pages published)
- Button (Primary, Secondary, Ghost, Destructive)
- Badge (status, count, label)
- Input (default, error, disabled)
- Chip (filter, select)

**v1.2.0** — Second component batch
- Card variants
- Table
- Tabs
- Dropdown

**v1.3.0** — Overlay components
- Modal
- Toast
- Tooltip

**v2.0.0** — Theme modes
- Dark mode (current) + Light mode token layer
- CSS variable overrides per theme
- Component token updates for light mode
