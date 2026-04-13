# Typography

**Foundation:** Typography  
**Token file:** `tokens/typography.json`  
**CSS variables:** `tokens/index.css` → `--coin-font-*`, `--coin-text-*`, `--coin-fw-*`, `--coin-leading-*`, `--coin-tracking-*`

---

## Font Families

| Role | Family | Variable | Use |
|------|--------|----------|-----|
| **Primary** | `Inter` → `Helvetica Neue` → `Arial` | `--coin-font-sans` | All body, labels, UI text |
| **Display** | `Cabinet Grotesk` → `Inter` | `--coin-font-display` | Headings, hero numbers, large titles |
| **Mono** | `JetBrains Mono` → `Fira Code` | `--coin-font-mono` | Token values, code, technical labels |

CoinPoker's Figma DS documentation uses Cabinet Grotesk for section headings and Fira Code for code/token labels. Inter is the primary product typeface.

---

## Type Scale

| Step | Size | Variable | Role |
|------|------|----------|------|
| `2xs` | 10px | `--coin-text-2xs` | Caption, badge labels, chip labels |
| `xs` | 12px | `--coin-text-xs` | Small body, metadata, timestamps |
| `sm` | 14px | `--coin-text-sm` | Body default, button labels, nav items |
| `md` | 16px | `--coin-text-md` | Large body text |
| `lg` | 18px | `--coin-text-lg` | Sub-heading, card titles |
| `xl` | 20px | `--coin-text-xl` | Heading 4, component section labels |
| `2xl` | 24px | `--coin-text-2xl` | Heading 3 |
| `3xl` | 28px | `--coin-text-3xl` | Heading 2 in dense layouts |
| `4xl` | 32px | `--coin-text-4xl` | Heading 1 compact |
| `5xl` | 40px | `--coin-text-5xl` | Heading 1, hero section |
| `6xl` | 48px | `--coin-text-6xl` | Display / marketing headings |

---

## Font Weights

| Name | Value | Variable | Use |
|------|-------|----------|-----|
| Regular | 400 | `--coin-fw-regular` | Body text |
| Medium | 500 | `--coin-fw-medium` | Labels, nav, table headers |
| Semibold | 600 | `--coin-fw-semibold` | Subtitles, card headings |
| Bold | 700 | `--coin-fw-bold` | Headings, section titles |
| Extrabold | 800 | `--coin-fw-extrabold` | Major headings |
| Black | 900 | `--coin-fw-black` | Hero, display, largest headings |

---

## Line Height

| Name | Value | Variable | Use |
|------|-------|----------|-----|
| `tight` | 1.1 | `--coin-leading-tight` | Large display headings |
| `snug` | 1.25 | `--coin-leading-snug` | Section headings |
| `normal` | 1.5 | `--coin-leading-normal` | Body text default |
| `relaxed` | 1.75 | `--coin-leading-relaxed` | Long-form content, descriptions |

---

## Letter Spacing

| Name | Value | Variable | Use |
|------|-------|----------|-----|
| `tight` | -0.03em | `--coin-tracking-tight` | Large headings (Cabinet Grotesk) |
| `normal` | 0 | `--coin-tracking-normal` | Body text |
| `wide` | 0.08em | `--coin-tracking-wide` | Button labels, nav items |
| `wider` | 0.12em | `--coin-tracking-wider` | Metadata, dates |
| `widest` | 0.2em | `--coin-tracking-widest` | All-caps labels, badges, tags |

---

## Named Text Styles

These map directly to Figma's text styles and should be applied as complete blocks.

### `heading-1`
```css
font-family: var(--coin-font-display);
font-size: 40px;
font-weight: 900;
line-height: 1.1;
letter-spacing: -0.03em;
```
**Use:** Page hero headings, primary tournament names

### `heading-2`
```css
font-family: var(--coin-font-display);
font-size: 32px;
font-weight: 800;
line-height: 1.25;
letter-spacing: -0.03em;
```
**Use:** Section headings, screen titles

### `heading-3`
```css
font-family: var(--coin-font-sans);
font-size: 24px;
font-weight: 700;
line-height: 1.25;
```
**Use:** Card headers, modal titles, panel headings

### `heading-4`
```css
font-family: var(--coin-font-sans);
font-size: 20px;
font-weight: 700;
line-height: 1.25;
```
**Use:** Component section headings in DS documentation (used at this exact size in the Figma DS file), sub-section labels

### `body-lg`
```css
font-family: var(--coin-font-sans);
font-size: 16px;
font-weight: 400;
line-height: 1.5;
```

### `body-md`
```css
font-family: var(--coin-font-sans);
font-size: 14px;
font-weight: 400;
line-height: 1.5;
```
**Use:** Primary body text across all product screens

### `body-sm`
```css
font-family: var(--coin-font-sans);
font-size: 12px;
font-weight: 400;
line-height: 1.5;
```
**Use:** Supporting text, descriptions, timestamps

### `label-md`
```css
font-family: var(--coin-font-sans);
font-size: 14px;
font-weight: 500;
line-height: 1.25;
letter-spacing: 0.08em;
```
**Use:** Button text, navigation labels, table column headers

### `label-sm`
```css
font-family: var(--coin-font-sans);
font-size: 12px;
font-weight: 500;
line-height: 1.25;
letter-spacing: 0.08em;
```

### `caption`
```css
font-family: var(--coin-font-sans);
font-size: 10px;
font-weight: 400;
line-height: 1.5;
letter-spacing: 0.2em;
```
**Use:** Token labels in DS, badge text, all-caps annotations, chip labels. Note: 10px minimum — never go smaller in product UI.

### `code`
```css
font-family: var(--coin-font-mono);
font-size: 12px;
font-weight: 400;
line-height: 1.75;
```
**Use:** Code snippets, token path labels (e.g. `comp/toggle/track-on`), technical values

---

## Usage Rules

**Do:**
- Apply named text styles from this spec, not ad-hoc font-size values
- Use `--coin-font-display` (Cabinet Grotesk) only for headings and large display text
- Use `--coin-font-mono` for any token path, code block, or technical label
- Maintain minimum 14px for interactive labels (buttons, nav) — never go below
- Use `letter-spacing: var(--coin-tracking-widest)` for all-caps text

**Don't:**
- Set `font-size` with unitless px values in components — always use CSS variables
- Use Cabinet Grotesk for body copy — it's a display face only
- Mix font families on the same line unless intentionally contrasting (e.g. label + code)
- Use `font-weight: 600` (semibold) for body text — reserve it for subtitles and card titles
- Override line-height below 1.4 for body text — readability break point

---

## Figma Text Styles

The following text style names are documented in the Figma DS file and map directly to the styles above:

| Figma style name | Maps to |
|-----------------|---------|
| `Heading 2` | `heading-2` |
| `Heading 4` | `heading-4` (used in DS component blocks at 20px) |
| `Paragraph` | `body-md` |
| Token/code labels | `code` (Fira Code, 12px, in the DS page UI) |
