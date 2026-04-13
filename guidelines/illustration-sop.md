# AI Illustration SOP

**Document type:** Internal Standard Operating Procedure  
**Audience:** Illustration, Game Art, Product Design, Motion  
**Status:** v1.0 · Active  
**Reference file:** `illustration-sop-reference.html` (full interactive version)

---

## Core Principle

Use AI as a **controlled visual system** — not as an open-ended brainstorming box. The quality of output depends entirely on the quality of the style lane, the references, and the prompt discipline.

---

## What We've Learned

1. **Partner, not generator** — ChatGPT works best as an art-direction and iteration partner. One-shot prompting with no context produces unreliable results.
2. **Project context improves quality** — Personalized project context raises the output quality bar.
3. **One chat per style family** — Mixing styles in one thread causes context drift. One chat per icon style or asset family.
4. **References are non-negotiable** — Reference images lock material finish, composition, detail level, and shape language. Prompting without references is guesswork.
5. **Think about motion early** — Illustrations that need alternate states or layered parts must be planned before finalization.
6. **One variable at a time** — Changing multiple things in one prompt makes feedback loops unclear.

---

## Process Flow

```
Define Style Lane → Prepare References → Prompt in Dedicated Chat 
→ Plan Variants & Motion → Review & Handoff
```

Each step is a gate. Skipping any step compromises the next one.

---

## Step-by-Step Operating Model

### Step 1 — Define the Style Lane
Before opening any chat:
- Identify the asset family: icon, badge, chip, card element, empty state, lobby artwork, trophy, illustration scene
- State the visual lane: 3D matte, semi-metallic 3D, premium casino render, flat illustration, engraved token, or other approved family
- Capture the target surface: table UI, lobby tile, modal, banner, profile section, reward surface
- Lock non-negotiables: angle, finish, color discipline, texture level, transparency needs

### Step 2 — Personalize the Project Context
Brief the model before generating anything:
- Explain the design objective
- Share visual references for approved themes or styles
- Describe the quality bar: clean render quality, controlled shine, accurate perspective, UI-friendly composition
- Mention known preferences — matte vs metallic, top-down vs 3/4 angle, plain vs textured edges

### Step 3 — Use One Dedicated Chat Per Style Family
- One working thread for one visual style only. No exceptions.
- Do not mix unrelated assets or different material systems in the same chat.
- Name clearly: *"CoinPoker gold coin style"*, *"matte reward badges"*, *"casino lobby empty states"*

### Step 4 — Prepare Reference Input
- Add one primary reference that defines the target style
- Call out exactly what should transfer and what should not
- Use explicit transfer language: *"keep shape unchanged"*, *"match material only"*, *"keep plain coin edges"*

### Step 5 — Prompt with Intent, Constraints, and Output Criteria

**Prompt structure template:**
```
Asset + use case
→ Target style / family
→ Reference transfer instructions
→ Material / angle / lighting
→ Constraints — what must not change
→ Export / output requirements
```

### Step 6 — Think About Motion Before Finalizing
- Does this asset need idle animation, hover response, state transitions, reward reveals?
- Decide static-only or multi-state before final generation
- Create layered or alternate versions: open/closed states, separated parts, glow/no-glow, directional variants
- If the asset will rotate, bounce, flip, or pulse — protect clarity and silhouette at the generation stage

### Step 7 — Review, Select, Refine, Hand Off
- Review against the style lane, not just visual attractiveness
- Check family consistency with related existing assets
- Document: prompt used, reference images, chosen version, animation notes

---

## Team Roles

| Role | Owns | Output |
|------|------|--------|
| Art Director / Lead Designer | Visual Direction | Approved style lanes, reference sets, quality bar |
| Illustrator / Asset Designer | Static Asset Set | Final selected outputs, refined variations |
| Motion Designer | Motion-Ready Plan | Alternate state specs, animation-ready asset requirements |
| Product / Implementation Partner | Handoff Requirements | Platform constraints, size specs |

---

## Pre-Start Checklist

- [ ] Is this asset part of an existing style lane?
- [ ] Is the reference image clear enough? (material, angle, finish obvious)
- [ ] Is the chat dedicated to only this style family?
- [ ] Do we know whether motion is needed?
- [ ] Do we know output formats and usage context?

---

## Do / Don't

**Do:**
- Reuse strong chats for the same style family
- Use references deliberately and describe transfer rules clearly
- Think about animation before finalizing any asset
- Refine with focused, single-variable change requests
- Document prompt setups that consistently produce quality

**Don't:**
- Mix multiple visual styles in one thread
- Give vague prompts like "make it better" without visual direction
- Finalize assets without checking whether motion variants are needed
- Approve a visually attractive output that breaks family consistency
- Treat generated outputs as final without review against brief

---

## File & Documentation Hygiene

| Item | Rule |
|------|------|
| Style Family Tracker | One simple tracker per approved family — references, prompt notes, approved outputs |
| Animation Flag | Mark animation-likely assets explicitly in filename or handoff note |
| Family Summary Doc | One lightweight summary per family — what it is, where it's used, prompt rules |
| Project Folder Structure | References and final variants in the same project folder |
| Chat Naming | `CP gold coin style`, `matte reward badges`, `lobby empty states` |
| Winning Prompt Archive | Log prompts that reliably produce quality — next designer starts from knowledge, not scratch |

---

## Bottom Line

The goal is not "use AI to generate an illustration." The goal is a repeatable, scalable illustration pipeline that every designer on this team can operate at the same quality bar — regardless of who is running it.
