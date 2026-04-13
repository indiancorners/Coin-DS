# Spacing

**Foundation:** Spacing  
**Token file:** `tokens/sizing.json` → `spacing`  
**CSS variables:** `tokens/index.css` → `--coin-space-*`

---

## Scale

CoinPoker uses a base-2 spacing scale starting at 2px. Every spacing value in the UI must come from this scale — no arbitrary values.

| Step | Value | Variable | Common use |
|------|-------|----------|-----------|
| `0`  | 0px   | `--coin-space-0`  | Reset / no gap |
| `1`  | 2px   | `--coin-space-1`  | Micro gap, icon-to-text tight |
| `2`  | 4px   | `--coin-space-2`  | Component inner padding (tight), badge padding |
| `3`  | 8px   | `--coin-space-3`  | Default icon gap, inline spacing |
| `4`  | 12px  | `--coin-space-4`  | Button padding (tight), list item gap |
| `5`  | 16px  | `--coin-space-5`  | Button padding default, form field inner |
| `6`  | 20px  | `--coin-space-6`  | Card inner padding (compact), nav items |
| `7`  | 24px  | `--coin-space-7`  | Card padding default, section gap |
| `8`  | 28px  | `--coin-space-8`  | Component section spacing |
| `9`  | 32px  | `--coin-space-9`  | Panel padding, modal inner |
| `10` | 40px  | `--coin-space-10` | Large section gap |
| `11` | 48px  | `--coin-space-11` | Page section header bottom padding |
| `12` | 56px  | `--coin-space-12` | Major vertical rhythm |
| `13` | 64px  | `--coin-space-13` | Page top padding, hero spacing |
| `14` | 80px  | `--coin-space-14` | Large layout gaps |
| `15` | 96px  | `--coin-space-15` | Section margins |
| `16` | 120px | `--coin-space-16` | Max content bottom padding |

---

## Layout Grid — Desktop (1512px)

CoinPoker's DS is designed for a **1512px desktop canvas**.

| Property | Value |
|----------|-------|
| Canvas width | 1512px |
| Content max-width | 1416px |
| Side padding (each) | 48px |
| Content columns | 12 |
| Column gutter | 24px |

```
|← 48px →|←————————— 1416px content area ————————→|← 48px →|
         |  col  | gap |  col  | gap |  col  | ...  |
         |  104px| 24px|  104px| 24px|  104px|      |
```

**Implementation:**
```css
.coin-page {
  max-width: 1512px;
  padding: 0 48px;
  margin: 0 auto;
}

.coin-container {
  max-width: 1416px;
  width: 100%;
}
```

---

## DS Documentation Layout

The internal DS pages (as seen in `CP_Desktop-System`) use:
- `SectionHeader` top padding: **48px** from page edge
- `DSComponents` content top: **161px** from page top
- Component block inner padding: **28px** horizontal, **20px** vertical

These values map to `--coin-space-11` (48px) and approximate `--coin-space-7` (24px) multiples.

---

## Component Spacing Conventions

### Padding inside components
- Use `--coin-space-2` (4px) for the smallest interactive targets (toggle padding)
- Use `--coin-space-3` (8px) for compact components
- Use `--coin-space-5` (16px) for standard interactive components
- Use `--coin-space-7` (24px) for cards and panels

### Gap between elements
- Icon + label: `--coin-space-2` (4px) or `--coin-space-3` (8px)
- Form fields in a stack: `--coin-space-5` (16px)
- Section blocks: `--coin-space-9` (32px)

---

## Usage Rules

**Do:**
- Always use a spacing token — never set padding/margin with raw pixel values
- Use even steps for related spacings (e.g. don't mix step-3 and step-5 in the same component)
- Align component height to spacing multiples where possible (e.g. button heights: 32px, 40px, 48px, 56px)

**Don't:**
- Use `--coin-space-1` (2px) for anything other than micro adjustments or border-radius building blocks
- Create components with internal padding below `--coin-space-2` (4px)
- Use spacing outside this scale (e.g. 10px, 15px, 18px are not valid spacing values)
