# Grid & Layout

**Foundation:** Grid  
**Source:** CP_Desktop-System Figma canvas (1512px width)

---

## Desktop Canvas

CoinPoker's design system is **desktop-first** at 1512px. This matches a standard 1440–1512px viewport range common for poker desktop applications.

| Property | Value |
|----------|-------|
| Canvas / viewport | 1512px |
| Content max-width | 1416px |
| Horizontal padding | 48px each side |
| Column count | 12 |
| Column gutter | 24px |
| Approx column width | ~104px |

---

## Page Structure

Based on the Figma DS layout structure extracted from `CP_Desktop-System`:

```
Page (1512px)
  └── Main Content (full bleed)
        └── Container (1512px)
              ├── SectionHeader (1416px wide, 48px from left, 48px from top)
              │     ├── Heading (1136px wide)
              │     └── Divider line
              └── Content Area (48px from left, 161px from top)
                    └── Component blocks, tables, demos
```

The **161px top offset** from page top to content area = `48px` header padding + `48px` heading height + `48px` gap + `~17px` divider area.

---

## Layout Tokens

```css
/* Page wrapper */
.coin-page {
  width: 100%;
  min-height: 100vh;
  background: var(--coin-bg-base);
}

/* Content container */
.coin-container {
  max-width: 1416px;
  margin: 0 auto;
  padding: 0 var(--coin-space-11); /* 48px */
}

/* Section header */
.coin-section-header {
  padding-top: var(--coin-space-11);    /* 48px */
  padding-bottom: var(--coin-space-7);  /* 24px */
  border-bottom: 1px solid var(--coin-border-subtle);
  margin-bottom: var(--coin-space-9);   /* 32px */
}
```

---

## Component Layout Conventions

### Card inner padding
- Compact: `16px` (`--coin-space-5`)
- Default: `24px` (`--coin-space-7`)
- Spacious: `32px` (`--coin-space-9`)

### Modal widths
- Narrow (confirmation): 400px
- Default (form): 560px
- Wide (multi-step): 720px
- Full (flow): 960px

### Sidebar / panel widths
- Compact sidebar: 240px
- Default panel: 320px
- Wide drawer: 480px

---

## Responsive Notes

This DS is currently **desktop-only**. Mobile and tablet specs are not yet defined. When mobile specs are added, they will be documented in a separate `grid-mobile.md` and use responsive CSS custom properties at breakpoints.

Placeholder breakpoints (to be defined):
```css
/* These are not yet active — placeholders only */
--coin-breakpoint-sm:  640px;
--coin-breakpoint-md:  768px;
--coin-breakpoint-lg:  1024px;
--coin-breakpoint-xl:  1280px;
--coin-breakpoint-2xl: 1512px;
```
