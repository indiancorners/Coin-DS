# Contributing to Coin DS

This guide covers how to add new components, update existing ones, and maintain quality standards in the repo.

---

## Who contributes

All designers and developers working on CoinPoker products. Contributions must be reviewed by the Design Lead before merging to `main`.

Coin DS follows the same operating principles as the Design Operating System (`guidelines/dos.md`). SRTC confirmation before any contribution work starts.

---

## Contribution types

| Type | Description | Branch prefix |
|------|-------------|--------------|
| New component | Adding a fully documented component | `feat/component-[name]` |
| WIP → Published | Completing a stub to full spec | `feat/complete-[name]` |
| Token update | Adding or correcting token values | `fix/tokens-[description]` |
| Doc fix | Correcting documentation | `fix/docs-[description]` |
| Foundation update | Adding/updating foundation docs | `feat/foundation-[name]` |
| Breaking change | Token rename, removal, API change | `breaking/[description]` |

---

## Branch naming

```
feat/component-button
feat/complete-checkbox
fix/tokens-red-scale-correction
fix/docs-toggle-a11y
breaking/rename-semantic-tokens
```

---

## Component spec template

Every component README must include all of the following sections before it can be promoted from WIP → Published. Copy this template when starting a new component.

```markdown
# [ComponentName]

**Token path:** `comp/[name]/*`
**Figma node:** `[nodeId]` — `[component name in Figma]`
**Status:** ✅ Published | ⏳ WIP
**Last updated:** YYYY-MM-DD

---

## Overview

[2–3 sentences describing what the component does and when to use it.]

---

## Variants

| Property | Values |
|----------|--------|
| `[prop]` | `[values]` |

---

## Sizes

| Size | [dim A] | [dim B] | Figma Symbol |
|------|---------|---------|--------------|
| ... |

---

## States & Color Tokens

| State | [property] | [property] | Token |
|-------|-----------|-----------|-------|
| ... |

CSS variables:
\`\`\`css
--coin-comp-[name]-[token]: [value];
\`\`\`

---

## Anatomy

\`\`\`
[ASCII diagram of component layers]
\`\`\`

**Layer structure:**
\`\`\`
ComponentRoot
  └── ...
\`\`\`

---

## CSS Implementation

\`\`\`css
/* Full CSS for the component */
\`\`\`

---

## HTML Reference

\`\`\`html
<!-- All main variants with correct attributes -->
\`\`\`

---

## Accessibility

- Root element and role
- Required ARIA attributes
- Keyboard interactions
- Focus ring specification
- Screen reader expectations

---

## Usage Guidelines

**Do:**
- ...

**Don't:**
- ...

---

## Motion

[Transition specification or "No motion — static component"]

---

## WIP / Upcoming

- [ ] Upcoming variants
- [ ] Known gaps
```

---

## Token spec template

Each published component also requires a `[component].tokens.json` file:

```json
{
  "$meta": {
    "component": "[ComponentName]",
    "figmaNodeId": "[nodeId]",
    "tokenPath": "comp/[name]/*",
    "version": "1.0.0",
    "status": "published"
  },

  "variants": {
    "[variant name]": { "figmaSymbol": "[id]", "width": 0, "height": 0 }
  },

  "tokens": {
    "[token-name]": { "value": "[hex or rgba]", "cssVar": "--coin-comp-[name]-[token]" }
  },

  "geometry": {
    "[size]": {
      "[element]": { "[prop]": 0 }
    }
  }
}
```

---

## Checklist before opening a PR

### For new components (WIP → Published)

- [ ] `README.md` follows the spec template — all sections present
- [ ] `[component].tokens.json` created with correct schema
- [ ] CSS implementation uses only `--coin-*` CSS variables — no hardcoded values
- [ ] HTML reference covers all main variants
- [ ] All states documented (default, hover, focus, active, disabled, error)
- [ ] Accessibility section complete with role, ARIA, and keyboard spec
- [ ] `prefers-reduced-motion` handled if animated
- [ ] `components/README.md` updated — component moved from WIP to Published table
- [ ] Token values added to `tokens/colors.json` and `tokens/index.css` if new tokens introduced
- [ ] Design Lead has reviewed the Figma spec and signed off

### For token updates

- [ ] Primitive value changed in `tokens/colors.json` (or `typography.json` / `sizing.json`)
- [ ] CSS variable updated in `tokens/index.css`
- [ ] All component tokens that reference the changed value updated
- [ ] No hardcoded hex values introduced
- [ ] If renaming a token: old name kept as deprecated alias for one version, noted in PR description

### For breaking changes

- [ ] `CHANGELOG.md` entry added describing what changed and migration path
- [ ] Design Lead and at least one developer on the team notified in Slack `#design-system` before merging
- [ ] Version bump in `package.json` (major version increment)

---

## Review process

1. Open PR against `main` with the correct branch prefix
2. Tag the Design Lead as reviewer
3. Design Lead reviews: spec completeness, token correctness, consistency with existing system
4. If approved: squash merge to `main`
5. Update `components/README.md` status table after merge

---

## Version bump rules

| Change | Version bump |
|--------|-------------|
| Doc fixes, typo corrections | None — direct to main |
| New component added (WIP stub) | None |
| WIP → Published | Patch `1.0.x` |
| New tokens added | Minor `1.x.0` |
| Token renamed / removed | Major `x.0.0` |

---

## Where to get help

- Design Lead — all spec and direction questions
- `#design-system` Slack channel — announcements, breaking changes, questions
- `guidelines/dos.md` — operating rules for the team
- Figma source: `https://www.figma.com/design/ImB0aJrCZQcdXp38hSf75Y/CP_Desktop-System`
