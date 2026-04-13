# Toggle

**Token path:** `comp/toggle/*`  
**Figma node:** `1428:78` — `Default Toggle`  
**Status:** ✅ Published  
**Last updated:** 2026-04-10

---

## Overview

The Toggle component controls a binary on/off state. Used for settings panels, feature flags, and preference switches. CoinPoker uses a pill-track toggle with a circular thumb, consistent with platform conventions.

---

## Variants

| Property | Values |
|----------|--------|
| `size`   | `medium`, `small` |
| `state`  | `off`, `on` |

---

## Sizes

| Size     | Track W | Track H | Thumb Ø | Figma Symbol |
|----------|---------|---------|---------|--------------|
| `medium` | 44px    | 24px    | 20px    | `1428:70` / `1428:72` |
| `small`  | 36px    | 20px    | 16px    | `1428:74` / `1428:76` |

**Inner geometry:**
- Track padding: `2px` on all sides
- Inner track (usable): `track - 4px` on W and H
- Thumb sits at `x: 2px` (off) or `x: track_w - thumb - 2px` (on)

---

## States & Color Tokens

| State | Track Fill | Thumb Fill | Token |
|-------|-----------|------------|-------|
| Off   | `rgba(255,255,255,0.24)` | `#FFFBFC` | `comp/toggle/track-off` |
| On    | `#C0180C` | `#FFFBFC` | `comp/toggle/track-on` |

CSS variables:
```css
--coin-comp-toggle-track-off:  rgba(255,255,255,0.24);
--coin-comp-toggle-track-on:   #C0180C;
--coin-comp-toggle-thumb:      #FFFBFC;
```

---

## Anatomy

```
┌──────────────────────────┐
│  ╔═══════╗               │  ← Track (pill, radius: full)
│  ║  ●    ║               │    Off state: thumb on left
│  ╚═══════╝               │
└──────────────────────────┘

┌──────────────────────────┐
│               ╔═══════╗  │  ← Track
│               ║    ●  ║  │    On state: thumb on right
│               ╚═══════╝  │
└──────────────────────────┘
```

**Layer structure:**
```
Toggle (root)
  └── Container (track)
        └── Container (inner track)
              └── Container (thumb position)
                    └── Icon (thumb circle)
```

---

## CSS Implementation

```css
/* ── Base Toggle ── */
.coin-toggle {
  position: relative;
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  user-select: none;
}

.coin-toggle__track {
  width:           var(--coin-comp-toggle-track-w-md);
  height:          var(--coin-comp-toggle-track-h-md);
  border-radius:   var(--coin-radius-full);
  background:      var(--coin-comp-toggle-track-off);
  padding:         2px;
  transition:      background var(--coin-duration-normal) var(--coin-ease-standard);
  position:        relative;
}

.coin-toggle__thumb {
  width:            var(--coin-comp-toggle-thumb-inner-md);
  height:           var(--coin-comp-toggle-thumb-inner-md);
  border-radius:    var(--coin-radius-full);
  background:       var(--coin-comp-toggle-thumb);
  position:         absolute;
  top:              2px;
  left:             2px;
  transition:       left var(--coin-duration-normal) var(--coin-ease-standard);
}

/* On state */
.coin-toggle[data-state="on"] .coin-toggle__track {
  background: var(--coin-comp-toggle-track-on);
}

.coin-toggle[data-state="on"] .coin-toggle__thumb {
  left: calc(var(--coin-comp-toggle-track-w-md) - var(--coin-comp-toggle-thumb-inner-md) - 4px);
}

/* ── Small size modifier ── */
.coin-toggle--sm .coin-toggle__track {
  width:   var(--coin-comp-toggle-track-w-sm);
  height:  var(--coin-comp-toggle-track-h-sm);
}

.coin-toggle--sm .coin-toggle__thumb {
  width:   var(--coin-comp-toggle-thumb-inner-sm);
  height:  var(--coin-comp-toggle-thumb-inner-sm);
}

.coin-toggle--sm[data-state="on"] .coin-toggle__thumb {
  left: calc(var(--coin-comp-toggle-track-w-sm) - var(--coin-comp-toggle-thumb-inner-sm) - 4px);
}

/* ── Disabled state ── */
.coin-toggle[disabled] {
  opacity: 0.4;
  cursor: not-allowed;
  pointer-events: none;
}
```

---

## HTML Reference

```html
<!-- Medium, Off -->
<button
  class="coin-toggle"
  role="switch"
  aria-checked="false"
  data-state="off"
  aria-label="Enable feature"
>
  <span class="coin-toggle__track">
    <span class="coin-toggle__thumb"></span>
  </span>
</button>

<!-- Medium, On -->
<button
  class="coin-toggle"
  role="switch"
  aria-checked="true"
  data-state="on"
  aria-label="Enable feature"
>
  <span class="coin-toggle__track">
    <span class="coin-toggle__thumb"></span>
  </span>
</button>

<!-- Small size -->
<button
  class="coin-toggle coin-toggle--sm"
  role="switch"
  aria-checked="false"
  data-state="off"
>
  <span class="coin-toggle__track">
    <span class="coin-toggle__thumb"></span>
  </span>
</button>
```

---

## Accessibility

- Root element: `<button role="switch">`
- Required attribute: `aria-checked="true|false"` — mirrors `data-state`
- Required attribute: `aria-label` or visible label via `aria-labelledby`
- Keyboard: `Space` or `Enter` toggles the state
- Do not use `<div>` — must be keyboard-focusable and screen-reader-announced
- Focus ring: use `:focus-visible` with `outline: 2px solid var(--coin-brand)` + `outline-offset: 2px`

---

## Usage Guidelines

**Do:**
- Use for persistent binary settings that take effect immediately
- Always show current state clearly (track color communicates on/off)
- Label the toggle with what the ON state means, not what the action does
  - ✅ "Notifications" (turning this on = enable notifications)
  - ❌ "Toggle notifications"
- Use `medium` as the default, `small` only in dense table/list rows

**Don't:**
- Use as a submit action or irreversible operation — use a Button instead
- Use for multi-value choices — use Segmented Toggle or Radio Group instead
- Change the thumb color — `#FFFBFC` (warm white) is the only approved thumb fill
- Override `track-on` color without design system approval

---

## Motion

Toggle state transition: `200ms cubic-bezier(0.4, 0, 0.2, 1)`  
Properties animated: `background` (track), `left` (thumb position)

For reduced-motion:
```css
@media (prefers-reduced-motion: reduce) {
  .coin-toggle__track,
  .coin-toggle__thumb {
    transition: none;
  }
}
```

---

## WIP / Upcoming

- [ ] Disabled state visual spec
- [ ] Label-left and label-right layout variants
- [ ] Dark/light theme mode tokens (when theme modes are added to DS)
- [ ] Icon variant (thumb with icon)
