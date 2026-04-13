# AI-Powered UX Operating System

**Document type:** Internal Guideline  
**Audience:** All designers at CoinPoker  
**Status:** v1.0 · Active  
**Reference file:** `AI-UX-OS-reference.html` (full interactive version)

---

## Core Principle

AI is not a shortcut — it's a **thinking accelerator**. We use it to decompose requirements faster, map user flows with higher fidelity, and apply Octalysis-driven motivation analysis at every design decision layer — from raw PRD input to shipped screen. The human judgment call stays with the designer. Always.

---

## 01 · Requirement Intake — Four Entry Types

Every requirement enters through one of four gates. No work starts without the intake type confirmed.

| Type | Examples |
|------|---------|
| **PRD / Feature** | Product requirement doc, new feature brief, OKR-linked requests, monetization specs |
| **System-Level** | Design system gaps, cross-feature pattern standardization, token updates, Figma library changes |
| **Exploration** | Speculative feature direction, blue-sky sprints, competitive audit outputs, horizon roadmap |
| **Fix / Audit** | UX audit findings, bug-surface corrections, QA feedback requiring redesign |

Each type has a different AI prompting strategy, decomposition method, and team ownership path.

---

## 02 · How We Use AI to Parse PRDs

**Step 1 — Extract the UX skeleton**
Paste the full PRD into a dedicated AI chat.  
Prompt: *"Extract all user-facing touchpoints, decision points, edge cases, and missing UX logic from this PRD."*  
Output: screens, flows, states, gaps.

**Step 2 — Map user questions**
Prompt: *"Given this PRD, what would an early user (0–30 sessions) ask at each step? What would a power user ask?"*  
Output: segmented question map across user cohorts.

**Step 3 — Apply Octalysis before flows**
Prompt: *"Run an Octalysis analysis on this feature. Which Core Drives does it activate? Which are missing? Where is motivation likely to drop?"*  
Output: Drive activation map. Document in Notion under the SRTC card.

**AI Prompt sequence:**
```
Raw PRD → Extract: screens/states/flows → Layer: user questions by segment 
→ Apply: Octalysis drive check → Identify: UX gaps → Output: structured design brief
```

> **Rule:** One dedicated AI chat per feature brief. Never mix feature contexts — model drift corrupts gap analysis output.

---

## 03 · Requirement Decomposition Model

| Layer | Scope | Questions |
|-------|-------|---------|
| **Initiative** | Org-level | What metric? Which segment? Which drives activate? Who approves? What's failure cost? |
| **UX Brief** | Assignment | Screens, flows, states, edge cases, guardrails, key decisions |
| **Task** | Individual | Each flow/screen = one task unit. SRTC confirmed. Owner assigned. |

AI is most useful at Layer 1 and 2. Human takes full ownership at Layer 3.

---

## 04 · Octalysis — Applied to UX

Run Octalysis at intake on every feature. If fewer than 3 Core Drives are active, the design needs a motivation layer — not more visual polish.

| CD | Drive | UX Levers |
|----|-------|-----------|
| CD1 | Epic Meaning & Calling | Onboarding narrative, milestone celebrations, hero moments |
| CD2 | Development & Accomplishment | Progress bars, XP feedback, level-up states, streaks |
| CD3 | Empowerment of Creativity | Customizable widgets, strategy tools, real-time feedback |
| CD4 | Ownership & Possession | Portfolio displays, earned badges, profile equity |
| CD5 | Social Influence | Leaderboards, friend feeds, public hand histories |
| CD6 | Scarcity & Impatience | Countdown timers, limited-entry tournaments, exclusive badge windows |
| CD7 | Unpredictability & Curiosity | Mystery reward chests, randomized promotions, surprise reveals |
| CD8 | Loss & Avoidance | Expiring streaks, rank protection warnings, seat reservation UI |

---

## 05 · Creating User Flows with AI

**Step 1:** Generate skeleton, then challenge it  
Prompt: *"Map a user flow for [feature]. Include entry points, success path, error states, and exit points."*  
Follow with: *"Where does this flow break? What would a confused user do at step 3?"*

**Step 2:** Segment by user type  
Prompt: *"Run this flow from a new user (0–30 sessions) perspective, then a regular (90–180 sessions). Where do the experiences diverge?"*

**Step 3:** Map motivation drop-points  
Prompt: *"At which step is the user most likely to feel confused, bored, or unmotivated? Which Octalysis drive is absent?"*

**AI Prompt sequence:**
```
Feature scope + user segment → Generate: skeleton flow → Stress-test: break points 
→ Segment: new vs power user → Octalysis: motivation heatmap → Figma-ready annotated flow
```

---

## 06 · Workshop Protocol

**Trigger rule:** Workshop required when requirement has stakeholder ambiguity, cross-team dependency, or competing design principles that can't be resolved async. AI pre-work is mandatory before any workshop.

| Workshop type | When to run | AI role |
|--------------|-------------|---------|
| Problem Alignment | Problem is unclear or contested | Generate 20 HMW prompts from PRD |
| User Journey Mapping | Flow involves multiple teams | Pre-generate baseline journey map |
| Design Sprint Kickoff | New P0 features, significant redesigns | Reference examples, constraint list |
| Octalysis Ideation | Engagement/retention is primary outcome | Pre-run drive analysis, produce ideation prompts |

**Post-workshop:** Use AI to structure raw observations: *"Organize these notes into: agreed decisions, open questions, blocked items, next actions."*

---

## 07 · Moodboard Exercise

Moodboarding is a strategic tool, not aesthetic. Align on visual language before any screen is designed.

1. **Reference pull** — Pinterest + AI-assisted prompting. Pull 30–40 images wide.
2. **Filter to 8–12** — eliminate aspirational but undeliverable references.
3. **Annotate intent** — for each image: what transfers? Color? Motion? Density? Spatial logic?
4. **Align and lock** — Design Lead approves direction before iteration starts.
5. **Archive in Figma** — annotated moodboard frame, locked, referenced throughout.

---

## 08 · Iteration Model

```
Skeleton → AI Gap Check → Direction → Octalysis Drive Check → Polish → Sign-off
```

**One variable per iteration.** Change visual treatment OR flow logic — never both in the same round.

---

## 12 · AI Tool Discipline

| Task | Who | Type | Expected output |
|------|-----|------|----------------|
| PRD parsing and UX skeleton extraction | Product Designer | AI-first | Screens, states, gaps |
| Octalysis drive analysis | Design Lead | AI-first | Drive activation map |
| User flow skeleton generation | Product Designer | AI-first | Step-by-step flow |
| Flow adversarial stress-test | Product Designer | AI-first | Break points, drop-offs |
| Workshop HMW generation | Design Lead / UX | AI-first | 15–20 HMW prompts |
| Moodboard direction decision | Design Lead | Human only | Approved visual direction |
| Final flow / screen approval | Design Lead | Human only | Brief-match confirmed |

---

## Do / Don't

**Do:**
- Feed the full PRD to AI before drawing a single wireframe
- Run Octalysis at intake — not at design review
- Use dedicated chats per feature — protect context integrity
- Adversarially stress-test AI-generated flows
- Document workshop observations within 30 minutes
- Change one variable per iteration

**Don't:**
- Treat AI output as final — always challenge it
- Mix multiple features in one AI chat
- Run Octalysis post-design and retrofit drives into finished screens
- Walk into a workshop cold — AI pre-work is mandatory
- Approve a visually strong design that fails the Octalysis drive check

---

## Bottom Line

The standard is not "we used AI." The standard is: did the AI make the thinking sharper, the flows more robust, and the motivation design more deliberate — at every stage — so that any designer on this team can reproduce the same quality output on any feature, any time.
