# Segmented Toggle

**Token path:** `comp/toggle/segmented/*`  
**Figma node:** `1428:171` — `Segmented Toggle`  
**Status:** ✅ Published  
**Last updated:** 2026-04-10

---

## Overview

The Segmented Toggle presents two mutually exclusive options in a pill container. A single active segment is highlighted with the brand red background. Common use: Cash vs Tournament mode selector, tab-style option pickers in dense UI.

This is a **two-option control** only. For 3+ options, use a Tab Bar or Dropdown.

---

## Variants

| Property  | Values |
|-----------|--------|
| `option`  | `Option 1` (Cash), `Option 2` (Tournament), or any 2-label pair |
| `state`   | `selected`, `inactive` |

Figma symbols:
- `1428:161` — `option=Option 1`
- `1428:166` — `option=Option 2`

---

## Sizes

| Variant     | Total H | Segment inner H | Figma name |
|-------------|---------|-----------------|------------|
| Default     | 56px    | 48px            | Interactive |
| Compact     | 40px    | 32px            | Static / inline |

Outer container is always full-width relative to parent. Segment padding: `4px` on all sides.

---

## States & Color Tokens

| Element   | State    | Background  | Text Color | Token |
|-----------|----------|-------------|------------|-------|
| Container | Default  | `#202125`   | —          | `comp/segmented/container` |
| Segment   | Selected | `#C0180C`   | `#FFFFFF`  | `comp/segmented/selected` |
| Segment   | Inactive | `transparent` | `#BDBDBD` | `comp/segmented/inactive` |

CSS variables:
```css
--coin-comp-segmented-container:  #202125;
--coin-comp-segmented-selected:   #C0180C;
--coin-comp-segmented-inactive:   transparent;
--coin-comp-segmented-text-on:    #FFFFFF;
--coin-comp-segmented-text-off:   #BDBDBD;
```

---

## Anatomy

```
┌──────────────────────────────────────────┐  ← Container (#202125, radius: full)
│  ┌───────────────────┐  ┌──────────────┐ │
│  │  ● CASH           │  │  TOURNAMENT  │ │
│  └───────────────────┘  └──────────────┘ │
│    ↑ Selected (#C0180C)   ↑ Inactive (transparent)
└──────────────────────────────────────────┘
  4px padding all sides to inner segments
  Inner segments also radius: full
```

**Layer structure:**
```
SegmentedToggle (root container)
  ├── Button/Segment 1 (selected)
  │     └── Text
  └── Button/Segment 2 (inactive)
        └── Text
```

---

## CSS Implementation

```css
/* ── Segmented Toggle Container ── */
.coin-segmented {
  display:          inline-flex;
  align-items:      center;
  background:       var(--coin-comp-segmented-container);
  border-radius:    var(--coin-radius-full);
  padding:          var(--coin-comp-segmented-padding);
  gap:              0;
  height:           var(--coin-comp-segmented-height);
  box-sizing:       border-box;
}

/* ── Individual Segment ── */
.coin-segmented__option {
  flex:             1;
  display:          flex;
  align-items:      center;
  justify-content:  center;
  height:           100%;
  border-radius:    var(--coin-radius-full);
  background:       var(--coin-comp-segmented-inactive);
  color:            var(--coin-comp-segmented-text-off);
  font-family:      var(--coin-font-sans);
  font-size:        var(--coin-text-sm);
  font-weight:      var(--coin-fw-medium);
  cursor:           pointer;
  transition:       background var(--coin-duration-normal) var(--coin-ease-standard),
                    color var(--coin-duration-normal) var(--coin-ease-standard);
  user-select:      none;
  white-space:      nowrap;
  padding:          0 var(--coin-space-5);
  border:           none;
}

/* Selected state */
.coin-segmented__option[aria-selected="true"],
.coin-segmented__option[data-state="selected"] {
  background: var(--coin-comp-segmented-selected);
  color:      var(--coin-comp-segmented-text-on);
}

/* Hover on inactive */
.coin-segmented__option:hover:not([aria-selected="true"]) {
  color: var(--coin-white);
}

/* ── Compact size ── */
.coin-segmented--compact {
  height: var(--coin-comp-segmented-height-sm);
}

.coin-segmented--compact .coin-segmented__option {
  font-size: var(--coin-text-xs);
}

/* ── Full-width variant ── */
.coin-segmented--full {
  width: 100%;
}

/* ── Disabled ── */
.coin-segmented[aria-disabled="true"] {
  opacity: 0.4;
  pointer-events: none;
}
```

---

## HTML Reference

```html
<!-- Default (interactive, full height) -->
<div
  class="coin-segmented"
  role="group"
  aria-label="Game type"
>
  <button
    class="coin-segmented__option"
    role="tab"
    aria-selected="true"
    data-state="selected"
  >
    Cash
  </button>
  <button
    class="coin-segmented__option"
    role="tab"
    aria-selected="false"
    data-state="inactive"
  >
    Tournament
  </button>
</div>

<!-- Compact variant -->
<div class="coin-segmented coin-segmented--compact" role="group" aria-label="View mode">
  <button class="coin-segmented__option" role="tab" aria-selected="true">Cash</button>
  <button class="coin-segmented__option" role="tab" aria-selected="false">Tournament</button>
</div>
```

---

## Accessibility

- Container: `role="group"` or `role="tablist"` with `aria-label`
- Each option: `role="tab"` or `role="radio"` with `aria-selected`
- Keyboard: Arrow keys navigate between options; `Space`/`Enter` selects
- Only one option active at a time — manage `aria-selected` state in JS
- Focus ring: `:focus-visible` on the active segment button

---

## Usage Guidelines

**Do:**
- Use for exactly 2 mutually exclusive options
- Label options concisely — 1–2 words per segment
- Default to the most common/expected option being selected
- Use the compact variant inside tables, cards, or tight toolbars

**Don't:**
- Use for 3+ options — use Tabs or a Dropdown
- Use if one option is unavailable — use a disabled Dropdown instead
- Override `#C0180C` selected background without design system approval
- Use as a form radio group — this is a navigation/filter control, not a form input

---

## Motion

Segment switch transition: `200ms cubic-bezier(0.4, 0, 0.2, 1)` on `background` and `color`

```css
@media (prefers-reduced-motion: reduce) {
  .coin-segmented__option {
    transition: none;
  }
}
```

---

## WIP / Upcoming

- [ ] 3-option variant design spec
- [ ] Icon + label variant
- [ ] Disabled individual segment (not full group)
- [ ] Theme mode tokens (dark/light)
