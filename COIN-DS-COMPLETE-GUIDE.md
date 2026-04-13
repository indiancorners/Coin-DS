# Coin DS — Complete Guide

**Version:** 1.0.0  
**Covers:** How to build it, what's in it, how to maintain it, how to use it with AI tools

---

---

# PART 1 — HOW TO BUILD THIS FROM SCRATCH

A step-by-step guide to recreating Coin DS from zero, or creating a design system repo for any new product at CoinPoker.

---

## Prerequisites

- A Figma file with components and documented token tables
- Git + GitHub access
- A text editor (VS Code recommended)
- Node.js installed (for future token tooling)

---

## Step 1 — Set up the repo skeleton

```bash
mkdir coin-ds && cd coin-ds

# Create all directories
mkdir -p tokens foundations patterns guidelines .github
mkdir -p components/Toggle components/SegmentedToggle
# Add more component folders as Figma pages are published

git init
git branch -M main
```

---

## Step 2 — Extract tokens from Figma

### Method A — From Figma component documentation tables (what we did)

The Figma DS file (`CP_Desktop-System`) documents each component's color tokens in a table on each page. For every component:

1. Open the page in Figma
2. Read the "States & Color Tokens" table — it shows: state, fill value (hex/rgba), and token name
3. Transfer each value into `tokens/colors.json` under the `component` key

Example from the Toggle page:
```
State = Off  |  Track Fill = rgba(255,255,255,0.24)  |  Token = comp/toggle/track-off
State = On   |  Track Fill = #C0180C               |  Token = comp/toggle/track-on
```

Becomes in `colors.json`:
```json
"component": {
  "toggle": {
    "track-off": { "$value": "rgba(255,255,255,0.24)" },
    "track-on":  { "$value": "#C0180C" }
  }
}
```

### Method B — From Figma Variables API (when token is refreshed)

If your Figma account has a valid Personal Access Token and the file has Variables published:

```bash
curl -H "X-Figma-Token: YOUR_TOKEN" \
  "https://api.figma.com/v1/files/ImB0aJrCZQcdXp38hSf75Y/variables/local" \
  | jq '.meta.variables' > raw-variables.json
```

Then map the raw output into the token JSON structure.

### Method C — Via Claude with Figma MCP (fastest when API token is live)

In a Claude conversation with Figma MCP connected:
```
"Extract all variables and styles from this Figma file:
https://www.figma.com/design/[fileKey]/[fileName]
Output as design tokens in W3C DTCG format (JSON)"
```

---

## Step 3 — Create the token files

Four files required:

### `tokens/colors.json`
Three layers: primitives → semantic → component
```json
{
  "primitives": { "red": { "600": { "$value": "#C0180C", "$type": "color" } } },
  "semantic":   { "brand": { "primary": { "$value": "{primitives.red.600}" } } },
  "component":  { "toggle": { "track-on": { "$value": "#C0180C" } } }
}
```

### `tokens/typography.json`
Font families, size scale, weights, line heights, letter spacing, named text styles.

### `tokens/sizing.json`
Spacing scale, border radius, border width, elevation/shadows, z-index, motion (duration + easing).

### `tokens/index.css`
All tokens as CSS custom properties. This is the single file consumers import.

```css
:root {
  /* Follow pattern: --coin-{category}-{name} */
  --coin-brand:          #C0180C;
  --coin-bg-base:        #111214;
  --coin-text-primary:   #FFFFFF;
  /* ... all tokens */
}
```

---

## Step 4 — Write foundation docs

One markdown file per visual foundation. Minimum required set:

| File | What to cover |
|------|--------------|
| `foundations/color.md` | Palette, semantic layer, usage rules, contrast ratios |
| `foundations/typography.md` | Families, scale, text styles, Figma style names |
| `foundations/spacing.md` | Scale table, layout grid dimensions, component conventions |
| `foundations/elevation.md` | Shadow scale, z-index system |
| `foundations/motion.md` | Duration scale, easing curves, component transition specs |
| `foundations/grid.md` | Canvas size, container widths, column system |

---

## Step 5 — Document each component

For every published Figma component, create a folder and README following this template:

```
components/
  ComponentName/
    README.md          ← Full spec (required for Published status)
    component.tokens.json  ← Machine-readable token spec
```

**Minimum README sections:**
1. Overview + status
2. Variants table (properties + values)
3. Sizes table (dimensions + Figma symbol IDs)
4. States & color tokens table
5. Anatomy (ASCII diagram + layer structure)
6. CSS implementation (using only `--coin-*` variables)
7. HTML reference
8. Accessibility (role, ARIA, keyboard, focus)
9. Usage guidelines (Do / Don't)
10. Motion spec
11. WIP / Upcoming

---

## Step 6 — Write patterns and guidelines

Copy existing operational docs into markdown:

```
patterns/octalysis.md   ← Gamification framework + UX levers
patterns/motion.md      ← Reusable motion patterns
guidelines/AI-UX-OS.md  ← AI-powered UX operating system
guidelines/dos.md       ← Design operating system
guidelines/illustration-sop.md  ← AI illustration SOP
```

Keep the original HTML files as reference versions. Place them alongside the `.md` files.

---

## Step 7 — Add repo infrastructure

```
README.md          ← System overview, quick start, component status table
CHANGELOG.md       ← Version history using Keep a Changelog format
.github/CONTRIBUTING.md  ← Spec templates, PR checklist, version rules
package.json       ← Name, version, file manifest
.gitignore         ← node_modules, .DS_Store, dist/
```

---

## Step 8 — Commit and push

```bash
git add -A
git commit -m "feat: [SystemName] v1.0.0 — initial release"
git remote add origin https://github.com/[org]/[repo].git
git push -u origin main
```

---

## Time estimates

| Task | Time |
|------|------|
| Repo skeleton + token files | 2–3 hours |
| Foundation docs (6 files) | 3–4 hours |
| Per published component (full spec) | 1–2 hours each |
| Patterns + guidelines (from existing docs) | 2–3 hours |
| Repo infrastructure | 30 min |

For Coin DS at current scope: approximately 12–16 hours total for the first version, faster for subsequent components once the template is established.

---

---

# PART 2 — CONTENT SUMMARY

What is in Coin DS v1.0.0 and what each file covers.

---

## Tokens (4 files)

### `tokens/colors.json`
The complete color system in three layers:
- **Primitives:** Raw hex values for red (100–900), grey (50–900), white (+ alpha variants), green (100–600), gold (100–600), black (+ alpha variants)
- **Semantic:** Background (base/surface/elevated/overlay), Brand (primary/hover/active), Text (primary/secondary/disabled/inverse), Border (default/subtle/emphasis), Status (success/warning/error/info)
- **Component:** Toggle (track-off, track-on, thumb), Segmented Toggle (container, selected, inactive, text states)

Key values confirmed from Figma:
- Brand red: `#C0180C`
- Toggle track on: `#C0180C`
- Toggle track off: `rgba(255,255,255,0.24)`
- Toggle thumb: `#FFFBFC`
- Segmented container: `#202125`
- Segmented inactive text: `#BDBDBD`

### `tokens/typography.json`
- Font families: Inter (primary), Cabinet Grotesk (display), JetBrains Mono (mono)
- Size scale: 10px–48px (2xs through 6xl)
- Weights: 400–900 (regular through black)
- Line heights: 1.1–2.0 (tight through loose)
- Letter spacing: -0.03em through 0.2em
- 11 named text styles: heading-1 through caption + code

### `tokens/sizing.json`
- Spacing scale: 0–120px (17 steps)
- Border radius: none through full (pill)
- Border width: 0–4px
- Component geometry: exact toggle and segmented toggle dimensions
- Shadow scale: 5 levels (0 = none, 4 = deep overlay)
- Z-index scale: base through tooltip (0–600)
- Motion: 5 durations (0–500ms), 4 easing curves (standard, enter, exit, bounce)

### `tokens/index.css`
Single import file. 130+ CSS custom properties covering every token. Follows `--coin-{category}-{name}` naming. This is the file developers import into their projects.

---

## Foundations (6 files)

### `foundations/color.md`
Full brand palette documentation. Explains the three-layer model, lists every primitive with hex and CSS variable, documents all semantic tokens with their primitive aliases and use cases, covers accessibility contrast ratios for key pairings, and defines rules for adding new colors.

### `foundations/typography.md`
Font family decisions with fallback stacks. Complete type scale table. All font weight options. Line height and letter spacing scales. 11 complete named text style specs with CSS. Figma style name mapping. Usage rules and minimums.

### `foundations/spacing.md`
17-step spacing scale from 0 to 120px. Desktop layout grid — 1512px canvas, 1416px content, 48px padding. Column system. Component spacing conventions (card padding, form field gaps, section spacing). Layout CSS utilities.

### `foundations/elevation.md`
5 shadow levels with exact CSS box-shadow values. Z-index scale with 8 named levels. Usage context for each level. Note on dark-surface shadow calibration.

### `foundations/motion.md`
5 duration tokens. 4 easing curve tokens with cubic-bezier values. Component transition specs (toggle, segmented, dropdown, modal, toast). Reduced motion implementation. Link to Octalysis CD7 connection.

### `foundations/grid.md`
Desktop canvas spec (1512px). Full page structure breakdown extracted from Figma node tree. Layout tokens and CSS utilities. Component dimension conventions (modal widths, sidebar widths, card padding scales). Responsive breakpoint placeholders for future mobile work.

---

## Components (18 files)

### `components/Toggle/README.md` — PUBLISHED ✅
Full spec for the binary toggle. Two sizes (medium: 44×24px, small: 36×20px). Two states (off/on). Complete layer anatomy. Full CSS with transitions. HTML reference with correct ARIA. Accessibility spec. Motion spec with reduced-motion handling.

### `components/Toggle/toggle.tokens.json` — PUBLISHED ✅
Machine-readable component spec. All Figma symbol IDs. Token values with CSS variable references. Geometry for both sizes.

### `components/SegmentedToggle/README.md` — PUBLISHED ✅
Full spec for the two-option selector. Two heights (56px interactive, 40px compact). Three element states (container, selected, inactive). Complete CSS implementation. HTML with ARIA tablist pattern. Usage guidelines (2-option only rule).

### `components/[14 WIP stubs]`
Button, Badge, Card, Input, Checkbox, Radio, Dropdown, Modal, Toast, Tooltip, Table, Tabs, Avatar, Chip. Each has a stub README with component description and placeholder token path, ready to be completed when Figma pages are published.

### `components/README.md`
Master index. Published vs WIP status for all components. Links to each component README.

---

## Guidelines (6 files)

### `guidelines/AI-UX-OS.md` (+ HTML reference)
The full AI-powered UX operating system. Four requirement intake types. Three-step PRD parsing process with AI prompt sequences. Octalysis drive check protocol. User flow creation methodology (skeleton → stress-test → segmentation → motivation heatmap). Workshop trigger rules and four workshop types. Moodboard protocol. Iteration model. AI tool discipline table. Do/Don't.

### `guidelines/illustration-sop.md` (+ HTML reference)
AI illustration standard operating procedure. Style lane definition protocol. Reference image rules. One-chat-per-style-family rule. Seven-step operating model. Motion planning before finalization. Team roles. Pre-start checklist. File and documentation hygiene rules.

### `guidelines/dos.md` (+ HTML reference)
Design operating system. Org structure (no PM layer). Three-layer model (Initiative → Assignment → Task). SRTC framework. P0–P3 priority system. Roadmap integration cadence. Mode shift expectations (Executor → Owner → Leader). Task execution checklist. System thinking rule. Communication protocol template. Onboarding plan (30-day structure). Escalation logic table. Failure modes vs success signals.

---

## Patterns (2 files)

### `patterns/octalysis.md`
Full Octalysis gamification framework applied to CoinPoker UX. All 8 Core Drives documented with: description, CoinPoker-specific examples, UX levers for each. Drive activation analysis — AI prompt template, minimum 3-drive threshold rule. Flow-level motivation check. Common motivation dead zones in poker products with fixes. Component-level drive mapping (which component activates which CD). Notion documentation template. Octalysis ideation workshop structure.

### `patterns/motion.md`
10 reusable motion patterns with full CSS implementation:
P1 State Toggle, P2 Selection Switch, P3 Hover Response, P4 Dropdown Open/Close, P5 Modal Enter/Exit, P6 Toast Notification, P7 Progress Fill, P8 Achievement Unlock, P9 Streak Pulse, P10 Rank Change Indicator. Each includes trigger, properties, duration, easing, and Octalysis CD activated. Reduced motion global override. Motion audit checklist.

---

## Repo Infrastructure

### `README.md`
System overview, quick start (CSS import + JS usage), full token naming convention table, Figma source link, component status table with Published/WIP flags, versioning rules, contributing pointer.

### `CHANGELOG.md`
Full v1.0.0 entry documenting every file added. Roadmap for v1.1.0 through v2.0.0 with planned component batches and theme mode work.

### `.github/CONTRIBUTING.md`
Complete contribution guide. Branch naming conventions. Full component README template (copy-paste ready). Token spec JSON template. Pre-PR checklist for new components, token updates, and breaking changes. Review process steps. Version bump rules.

### `package.json` + `.gitignore`
Standard repo metadata. Private package, no public publish.

---

---

# PART 3 — HOW TO MAINTAIN AND UPDATE

---

## The maintenance rhythm

| Trigger | Action | Who |
|---------|--------|-----|
| New Figma component page published | Complete the WIP stub → full README + tokens.json | Product Designer |
| Token value changed in Figma | Update colors.json + index.css → bump patch version | Design Lead |
| New component added to Figma | Create new folder + stub README | Product Designer |
| Token renamed in Figma | Update token file + add deprecated alias + major version bump | Design Lead |
| New pattern identified (used 3+ times) | Add to patterns/ or create new component | Whoever builds it 3rd time |
| Guidelines updated | Update .md file + HTML reference | Design Lead |

---

## Adding a new component (WIP → Published)

When a Figma component page is published and documented:

**1. Extract from Figma**
- Open the component's page in `CP_Desktop-System`
- Read the Sizes table → note all width × height values and Figma symbol IDs
- Read the States & Color Tokens table → copy every hex/rgba value and token name
- Note the component token path (shown in the header of each component block, e.g. `comp/button/*`)

**2. Add tokens**

In `tokens/colors.json`, add under `component`:
```json
"button": {
  "bg-primary":    { "$value": "#C0180C", "$type": "color" },
  "bg-secondary":  { "$value": "transparent", "$type": "color" },
  "text-primary":  { "$value": "#FFFFFF", "$type": "color" }
}
```

In `tokens/index.css`, add the CSS variables:
```css
--coin-comp-button-bg-primary:   #C0180C;
--coin-comp-button-bg-secondary: transparent;
--coin-comp-button-text-primary: #FFFFFF;
```

**3. Write the component README**

Use the template in `.github/CONTRIBUTING.md`. Fill every section:
- Overview, Variants, Sizes, States & Color Tokens, Anatomy, CSS, HTML, Accessibility, Usage, Motion, WIP

**4. Create the tokens JSON**

Create `components/[Name]/[name].tokens.json` using the schema from `Toggle/toggle.tokens.json` as a reference.

**5. Update the component index**

In `components/README.md`, move the component from the WIP table to the Published table.

**6. Update CHANGELOG.md**

Add a new version entry:
```markdown
## [1.1.0] — YYYY-MM-DD

### Added
- `components/Button` — full spec: [brief description]
```

**7. Commit and push**

```bash
git add -A
git commit -m "feat: complete Button component spec

- Two sizes: large (48px), medium (40px)
- Four variants: Primary, Secondary, Ghost, Destructive
- Full token set: comp/button/*
- CSS implementation, HTML reference, a11y spec"

git push origin main
```

---

## Updating a token value

If a color changes in Figma (e.g. brand red shifts):

```bash
# 1. Update tokens/colors.json — change the $value
# 2. Update tokens/index.css — change the CSS variable value
# 3. Check all component/*.tokens.json — update if they hardcode the old value
# 4. Update CHANGELOG.md with a patch version
# 5. Commit with clear message

git commit -m "fix: update brand red from #C0180C to #[newvalue]

Aligns with Figma DS update on [date]
Affects: toggle track-on, segmented selected, button bg-primary"
```

---

## Renaming a token (breaking change)

Token renames break any code that uses the old CSS variable name. Handle carefully:

```css
/* In tokens/index.css — keep the old name as deprecated for one version */
--coin-brand-red:  #C0180C;        /* DEPRECATED — use --coin-brand */
--coin-brand:      #C0180C;        /* New name */
```

In CHANGELOG:
```markdown
## [2.0.0] — YYYY-MM-DD

### Breaking changes
- Renamed `--coin-brand-red` → `--coin-brand`
  Migration: find/replace all instances of `var(--coin-brand-red)` with `var(--coin-brand)`
  Deprecated alias kept in v2.0.0, removed in v3.0.0
```

Announce in `#design-system` Slack before merging any breaking change.

---

## Version rules quick reference

| Change type | Version | Example commit |
|-------------|---------|----------------|
| Doc fix, typo | No bump | `fix: docs typo in toggle readme` |
| WIP stub added | No bump | `feat: add Modal stub` |
| WIP → Published | Patch `1.0.x` | `feat: complete Badge component` |
| New tokens added | Minor `1.x.0` | `feat: add button tokens` |
| Token renamed/removed | Major `x.0.0` | `breaking: rename brand-red to brand` |

---

## Figma sync checklist (run when DS file updates)

- [ ] Did any token values change? → Update `tokens/colors.json` + `index.css`
- [ ] Did any component sizes change? → Update `tokens/sizing.json` + component README
- [ ] Were new components added to Figma? → Create stub folders
- [ ] Were any components renamed? → Update token paths + component folders
- [ ] Did any Figma symbol IDs change? → Update `tokens.json` variant IDs
- [ ] Version bump required? → Update `package.json` + `CHANGELOG.md`

---

---

# PART 4 — HOW TO USE COIN DS WITH AI TOOLS

How to load Coin DS into Claude (or any AI tool) when creating UX flows, components, or design decisions, so AI output is always system-correct and token-accurate.

---

## The core principle

Without context, AI generates generic UI. With Coin DS loaded as context, AI generates CoinPoker-specific UI — correct tokens, correct brand values, correct component behaviour, correct gamification logic.

**Load the system before asking the question.**

---

## What to load for different task types

| Task | Files to load |
|------|--------------|
| Designing a new feature flow | `guidelines/AI-UX-OS.md` + `patterns/octalysis.md` + `foundations/color.md` |
| Generating component CSS | `tokens/index.css` + relevant `components/[Name]/README.md` |
| Writing a component spec | `components/Toggle/README.md` (as template) + `.github/CONTRIBUTING.md` |
| Running an Octalysis check | `patterns/octalysis.md` |
| Creating illustration prompts | `guidelines/illustration-sop.md` |
| Reviewing design work against DOS | `guidelines/dos.md` |
| Planning motion/animation | `patterns/motion.md` + `foundations/motion.md` |

---

## Method 1 — Paste file contents directly (fastest)

For any Claude conversation, paste the relevant file content at the start:

```
[Paste contents of tokens/index.css]
[Paste contents of components/Toggle/README.md]

Now using the tokens above, generate a settings panel with three toggles 
for notifications, sounds, and auto-rebuy. Use only --coin-* variables.
```

---

## Method 2 — Reference the GitHub repo (when public or accessible)

```
The Coin DS is at: https://github.com/indiancorners/Coin-DS

Using the token system and component specs in that repo, specifically:
- tokens/index.css for all CSS variables
- components/Toggle/README.md for toggle implementation
- patterns/octalysis.md for motivation design

Design a tournament registration flow with Octalysis analysis.
```

---

## Method 3 — Use `claude.md` as the system context loader

The `claude.md` file in the project already defines the AI execution framework. When starting any Claude project conversation, load it first:

```
[Paste claude.md contents]

Context loaded. Now proceed with:
[Your task]
```

This ensures AI knows: one chat per feature, SRTC before execution, Octalysis at intake, system-first approach.

---

## Prompt patterns for common tasks

### Generate a component using DS tokens

```
Using the Coin DS token system (tokens/index.css), implement a [ComponentName].
Requirements:
- Use only --coin-* CSS custom properties
- Follow the component token naming pattern: --coin-comp-[name]-[property]
- Match the layer structure in the anatomy diagram
- Include all states: default, hover, focus, disabled
- Include prefers-reduced-motion override
- Output: HTML + CSS only, no frameworks
```

### Run an Octalysis analysis on a feature

```
Using the Octalysis framework from patterns/octalysis.md:

Analyze this feature: [describe feature]

Output:
1. Which Core Drives (CD1–CD8) does this feature activate?
2. Which are missing?
3. Where in the user flow are the motivation dead zones?
4. What specific mechanics would address each missing drive?
5. What is the minimum viable drive set to ship this feature?
```

### Parse a PRD into a UX brief

```
Using the AI-UX-OS process from guidelines/AI-UX-OS.md:

PRD: [paste PRD content]

Step 1: Extract all user-facing touchpoints, screens, states, edge cases, 
        and missing UX logic
Step 2: Map user questions for new user (0-30 sessions) and power user (90+ sessions)
Step 3: Run Octalysis drive check — which drives activate, which are missing?
Step 4: Output a structured design brief ready for SRTC confirmation

Format output as: Screens / States / Gaps / Questions / Drives / Brief
```

### Create a user flow

```
Feature: [name]
User segment: [new / regular / power]

Using the flow methodology from guidelines/AI-UX-OS.md (Section 05):

1. Generate the skeleton flow — entry points, success path, error states, exit points
2. Stress-test it — where does it break? What does a confused user do at each step?
3. Segment it — where do new vs power user paths diverge?
4. Run Octalysis heatmap — which steps have no drive support?
5. Output: annotated numbered flow, ready for Figma

Include: step number, screen name, user action, system response, 
         Octalysis drive active (if any), risk flag (if any)
```

### Validate a design against the DS

```
Using Coin DS v1.0.0:

Review this design/spec: [paste description or link]

Check:
1. Are all colors from the token system? Flag any hardcoded values.
2. Are spacing values on the scale? Flag any off-scale values.
3. Do interactive components match their spec? (Toggle, SegmentedToggle)
4. Is motion within the defined duration/easing system?
5. Are at least 3 Octalysis Core Drives active?
6. Are accessibility requirements met? (roles, ARIA, keyboard)

Output: Pass / Fail per check, with specific corrections for any failures.
```

### Generate a SRTC for a new task

```
Using the SRTC framework from guidelines/dos.md:

Task: [describe the design task]
Initiative: [which product goal this connects to]

Generate a complete SRTC pre-flight:
- Scope: what screens/flows/states are in and out
- Responsibility: who owns what, who reviews, who receives handoff
- Timeline: design complete, review, eng handoff dates
- Communication: what updates are needed, to whom, in what format

Flag anything ambiguous that needs Design Lead confirmation before starting.
```

---

## Loading context efficiently

For long sessions, load only what's relevant. Full token file = ~130 lines. Component README = 100–200 lines. Loading everything at once can hit context limits.

**Recommended loading order for a full feature session:**

```
1. claude.md (operating rules — load once per project)
2. tokens/index.css (all CSS variables)
3. guidelines/AI-UX-OS.md (process)
4. patterns/octalysis.md (motivation design)
5. [specific component READMEs as needed]
```

---

## When AI gets it wrong — correction prompts

**Wrong token used:**
```
That CSS uses a hardcoded hex value. Replace with the correct 
--coin-* variable from the token system. Brand red should be 
var(--coin-brand), not #C0180C directly.
```

**Missing Octalysis:**
```
This flow has no motivation layer. Run the Octalysis check from 
patterns/octalysis.md. Identify which steps have no active Core Drive 
and add the appropriate UX lever before continuing.
```

**Wrong component behaviour:**
```
The toggle implementation doesn't match the spec in 
components/Toggle/README.md. The thumb should be 
var(--coin-comp-toggle-thumb) (#FFFBFC), not white (#FFFFFF). 
Re-implement using only --coin-comp-toggle-* variables.
```

**Off-scale spacing:**
```
The padding value 10px is not in the Coin DS spacing scale. 
The closest valid values are --coin-space-3 (8px) or 
--coin-space-4 (12px). Which is more appropriate for this component?
```

---

## One-line context primer (ultra-compact)

When you can't paste whole files, use this as the minimum context anchor:

```
Coin DS context:
- Brand red: --coin-brand (#C0180C)
- Dark bg: --coin-bg-base (#111214), surface: --coin-bg-surface (#18191D)
- Text: --coin-text-primary (#FFF), secondary: --coin-text-secondary (#9A9BA3)
- Toggle: track-off rgba(255,255,255,0.24), track-on #C0180C, thumb #FFFBFC
- Segmented: container #202125, selected #C0180C, inactive text #BDBDBD
- All tokens in tokens/index.css as --coin-* variables
- Minimum 3 Octalysis Core Drives per feature (patterns/octalysis.md)
- SRTC before every task (guidelines/dos.md)
```

This 10-line primer anchors AI output to the correct system even without full file loading.
