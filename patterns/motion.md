# Motion Patterns

**Pattern type:** Interaction Design  
**Token reference:** `foundations/motion.md`  
**CSS variables:** `--coin-duration-*`, `--coin-ease-*`

---

## Overview

This document covers reusable motion patterns — not just timing values. Each pattern defines the full interaction: what triggers it, what properties animate, and what the motion communicates to the user.

Motion at CoinPoker has two modes:

1. **Functional motion** — communicates state changes, confirms interactions, guides attention (fast, subtle, always present)
2. **Expressive motion** — rewards, celebrations, reveals (slower, more elaborate, used sparingly and with purpose)

---

## Pattern Library

### P1 — State Toggle

**Trigger:** User clicks a binary control (toggle, checkbox)  
**Properties:** background-color, transform (thumb position)  
**Duration:** `200ms`  
**Easing:** `standard`  
**CD activated:** CD3 (control/feedback)

```css
/* Applied to: Toggle, Checkbox */
transition: background 200ms var(--coin-ease-standard),
            transform  200ms var(--coin-ease-standard);
```

---

### P2 — Selection Switch

**Trigger:** User switches between two options (segmented toggle, tabs)  
**Properties:** background-color, color  
**Duration:** `200ms`  
**Easing:** `standard`  
**CD activated:** CD3

```css
/* Applied to: SegmentedToggle, Tabs */
transition: background 200ms var(--coin-ease-standard),
            color      200ms var(--coin-ease-standard);
```

---

### P3 — Hover Response

**Trigger:** Mouse enters an interactive element  
**Properties:** background-color (tint), transform (micro-lift optional)  
**Duration:** `100ms`  
**Easing:** `standard`

```css
/* Applied to: Buttons, Cards, Rows */
transition: background 100ms var(--coin-ease-standard);
```

For cards with lift:
```css
transition: background  100ms var(--coin-ease-standard),
            box-shadow  100ms var(--coin-ease-standard),
            transform   100ms var(--coin-ease-standard);

&:hover {
  transform: translateY(-1px);
  box-shadow: var(--coin-shadow-2);
}
```

---

### P4 — Dropdown Open/Close

**Trigger:** User clicks trigger element  
**Properties:** opacity, transform (translateY)  
**Duration:** `150ms` open, `100ms` close  
**Easing:** `enter` for open, `exit` for close

```css
/* Enter */
@keyframes dropdown-in {
  from { opacity: 0; transform: translateY(-4px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* Exit */
@keyframes dropdown-out {
  from { opacity: 1; transform: translateY(0); }
  to   { opacity: 0; transform: translateY(-4px); }
}

.coin-dropdown[data-state="open"] {
  animation: dropdown-in 150ms var(--coin-ease-enter) forwards;
}

.coin-dropdown[data-state="closed"] {
  animation: dropdown-out 100ms var(--coin-ease-exit) forwards;
}
```

---

### P5 — Modal Enter/Exit

**Trigger:** Modal dialog opens/closes  
**Properties:** opacity, scale  
**Duration:** `300ms` enter, `200ms` exit  
**Easing:** `enter` / `exit`  
**Backdrop:** fade in/out with `200ms`

```css
@keyframes modal-in {
  from { opacity: 0; transform: scale(0.96); }
  to   { opacity: 1; transform: scale(1); }
}

@keyframes modal-out {
  from { opacity: 1; transform: scale(1); }
  to   { opacity: 0; transform: scale(0.96); }
}

.coin-modal {
  animation: modal-in 300ms var(--coin-ease-enter) forwards;
}

.coin-modal[data-closing] {
  animation: modal-out 200ms var(--coin-ease-exit) forwards;
}

.coin-backdrop {
  transition: opacity 200ms var(--coin-ease-standard);
}
```

---

### P6 — Toast Notification

**Trigger:** System event (action completed, error, info)  
**Properties:** opacity, translateY  
**Duration:** `300ms` enter, `200ms` exit  
**Easing:** `bounce` for enter (feel alive), `exit` for dismiss  
**CD activated:** CD7 (unexpected feedback surprise)

```css
@keyframes toast-in {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes toast-out {
  from { opacity: 1; transform: translateY(0); }
  to   { opacity: 0; transform: translateY(-8px); }
}

.coin-toast {
  animation: toast-in 300ms var(--coin-ease-bounce) forwards;
}

.coin-toast[data-dismissing] {
  animation: toast-out 200ms var(--coin-ease-exit) forwards;
}
```

---

### P7 — Progress Fill

**Trigger:** Data loads or value updates  
**Properties:** width (progress bar fill)  
**Duration:** `500ms`  
**Easing:** `standard`  
**CD activated:** CD2 (visible progress = accomplishment)

```css
.coin-progress__fill {
  transition: width 500ms var(--coin-ease-standard);
}
```

For initial load animation (bar starts at 0, fills to value):
```css
/* Apply after mount with a small delay */
.coin-progress__fill {
  width: 0%;
  transition: width 600ms var(--coin-ease-enter);
}

.coin-progress__fill.is-visible {
  width: var(--progress-value); /* Set via inline style */
}
```

---

### P8 — Achievement Unlock (Expressive)

**Trigger:** User unlocks a badge, achievement, or milestone  
**Properties:** scale, opacity (badge), then label fade-in  
**Duration:** `500ms` badge reveal, `300ms` label  
**Easing:** `bounce` for badge pop  
**CD activated:** CD2 + CD4 + CD7 (accomplishment + ownership + surprise)

```css
@keyframes badge-pop {
  0%   { opacity: 0; transform: scale(0.4); }
  60%  { transform: scale(1.15); }
  80%  { transform: scale(0.95); }
  100% { opacity: 1; transform: scale(1); }
}

@keyframes label-appear {
  from { opacity: 0; transform: translateY(4px); }
  to   { opacity: 1; transform: translateY(0); }
}

.coin-achievement__badge {
  animation: badge-pop 500ms var(--coin-ease-bounce) forwards;
}

.coin-achievement__label {
  animation: label-appear 300ms var(--coin-ease-enter) 400ms both;
}
```

---

### P9 — Streak Pulse (Loss Warning)

**Trigger:** Streak about to expire (e.g. last day of streak active window)  
**Properties:** scale pulse, color shift  
**Duration:** Loop — `1000ms` per cycle  
**Easing:** `standard`  
**CD activated:** CD8 (loss avoidance — don't break the streak)

```css
@keyframes streak-pulse {
  0%, 100% { transform: scale(1); }
  50%       { transform: scale(1.06); }
}

.coin-streak--expiring {
  animation: streak-pulse 1000ms var(--coin-ease-standard) infinite;
  color: var(--coin-status-warning);
}
```

---

### P10 — Rank Change Indicator

**Trigger:** User's rank changes after a tournament or hand  
**Properties:** translateY (number rolls up/down)  
**Duration:** `400ms`  
**Easing:** `standard` for drop, `bounce` for rise  
**CD activated:** CD2 + CD5 (accomplishment + social comparison)

```css
@keyframes rank-up {
  from { transform: translateY(12px); opacity: 0; }
  to   { transform: translateY(0); opacity: 1; }
}

@keyframes rank-down {
  from { transform: translateY(-12px); opacity: 0; }
  to   { transform: translateY(0); opacity: 1; }
}

.coin-rank--rising  { animation: rank-up   400ms var(--coin-ease-bounce) forwards; }
.coin-rank--falling { animation: rank-down 400ms var(--coin-ease-standard) forwards; }
```

---

## Reduced Motion

All patterns above must be wrapped in a reduced-motion override:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

Expressive patterns (P8, P9, P10) should collapse to instant state changes, not be removed — the user still needs to understand what happened.

---

## Motion Audit Checklist

Before shipping a component with animation:
- [ ] Does it use a token from `--coin-duration-*` and `--coin-ease-*`?
- [ ] Does it have a `prefers-reduced-motion` override?
- [ ] Is the duration ≤ 200ms for functional motion?
- [ ] Does expressive motion activate at least one Octalysis Core Drive?
- [ ] Is the animation non-blocking (doesn't prevent interaction)?
- [ ] Has it been tested at 0.5x and 2x speeds for naturalness?
