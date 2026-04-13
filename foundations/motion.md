# Motion

**Foundation:** Motion  
**Token file:** `tokens/sizing.json` → `motion`  
**CSS variables:** `tokens/index.css` → `--coin-duration-*`, `--coin-ease-*`

---

## Principles

Motion at CoinPoker serves one purpose: **make the interface feel alive without getting in the way**. In a poker product where every millisecond of perceived latency matters during gameplay, motion must be fast and purposeful.

The four rules:

1. **Fast by default** — most UI transitions should complete in 100–200ms
2. **Eased, not linear** — linear motion feels mechanical; always use an easing curve
3. **One thing at a time** — avoid animating position and opacity simultaneously unless they're the same component entering/exiting
4. **Respect reduced-motion** — always implement `prefers-reduced-motion` fallback

---

## Duration Scale

| Name | Value | Variable | Use |
|------|-------|----------|-----|
| instant | 0ms | `--coin-duration-instant` | State changes with no perceived delay (toggle thumb snap at 0 for testing) |
| fast | 100ms | `--coin-duration-fast` | Micro-interactions: hover state, focus ring appearance |
| normal | 200ms | `--coin-duration-normal` | Most UI transitions: toggle, segmented selection, button active |
| slow | 300ms | `--coin-duration-slow` | Dropdowns opening, modals entering, drawers sliding |
| slower | 500ms | `--coin-duration-slower` | Page-level transitions, reward reveals, celebratory moments |

---

## Easing Curves

| Name | Value | Variable | Use |
|------|-------|----------|-----|
| standard | `cubic-bezier(0.4, 0, 0.2, 1)` | `--coin-ease-standard` | Default for most UI transitions |
| enter | `cubic-bezier(0.0, 0, 0.2, 1)` | `--coin-ease-enter` | Elements entering the screen (decelerate in) |
| exit | `cubic-bezier(0.4, 0, 1, 1)` | `--coin-ease-exit` | Elements leaving the screen (accelerate out) |
| bounce | `cubic-bezier(0.34, 1.56, 0.64, 1)` | `--coin-ease-bounce` | Reward reveals, achievement unlocks, chip animations |

---

## Component Motion Standards

### Toggle
```css
transition: background 200ms var(--coin-ease-standard),   /* track color */
            left       200ms var(--coin-ease-standard);    /* thumb position */
```

### Segmented Toggle
```css
transition: background 200ms var(--coin-ease-standard),
            color       200ms var(--coin-ease-standard);
```

### Dropdown (opening)
```css
transition: opacity    150ms var(--coin-ease-enter),
            transform  150ms var(--coin-ease-enter);
/* From: opacity: 0, translateY(-4px) */
/* To:   opacity: 1, translateY(0) */
```

### Modal (entering)
```css
transition: opacity    300ms var(--coin-ease-enter),
            transform  300ms var(--coin-ease-enter);
/* From: opacity: 0, scale(0.96) */
/* To:   opacity: 1, scale(1) */
```

### Toast (entering)
```css
transition: transform  300ms var(--coin-ease-bounce),
            opacity    200ms var(--coin-ease-enter);
/* From: translateY(16px), opacity: 0 */
/* To:   translateY(0), opacity: 1 */
```

---

## Reduced Motion

All animated components must include this override:

```css
@media (prefers-reduced-motion: reduce) {
  /* Replace transition with instant state change */
  .coin-toggle__track,
  .coin-toggle__thumb,
  .coin-segmented__option,
  .coin-dropdown,
  .coin-modal,
  .coin-toast {
    transition: none;
    animation: none;
  }
}
```

---

## Octalysis & Motion — CD7 (Unpredictability)

CoinPoker's Octalysis-driven design uses surprise moments to activate Core Drive 7. Motion is a primary delivery mechanism:

- **Mystery reward reveals:** use `bounce` easing + `500ms`
- **Win state animations:** larger scale, longer duration, particle effects (outside DS scope — handled per-feature)
- **Streak activation:** pulse + scale up using `bounce` at `300ms`
- **Achievement unlocks:** staggered entrance of badge elements using `enter` easing

These are intentionally outside the standard motion scale — they're designed to feel exceptional.
