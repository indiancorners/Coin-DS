# Design Operating System (DOS)

**Document type:** Internal Operating Standard  
**Audience:** All designers at CoinPoker  
**Status:** v1.0 · Active — Apr 2026  
**Reference file:** `dos-reference.html` (full interactive version)

---

## What is the DOS?

The operating standard for the CoinPoker design team. Not a style guide. Not a process checklist. The way we think, prioritize, communicate, and own outcomes — across every project, at every level.

---

## Reporting Structure

```
Product Designer → Design Lead → VP Design
```

**No PM layer.** Design owns its roadmap. More autonomy — and more responsibility for clarity, sequencing, and stakeholder communication. DOS fills the structure that a PM layer would otherwise provide.

---

## 01 · Three-Layer Model

| Layer | Scope | Key questions |
|-------|-------|---------------|
| **Initiative** | Org-level product goal | What metric does this move? Who approves? What does failure cost? |
| **Assignment** | Scoped deliverable inside an initiative | What is the single output? What's blocked until this is done? Has scope been confirmed? |
| **Task** | Smallest unit of execution — completable in one session | Which assignment does this belong to? Is this the right task? Any blocker before starting? |

> **Rule:** Never execute a task without knowing its assignment and initiative context. If unclear — ask the Design Lead before starting, not after.

---

## 02 · S.R.T.C. Framework

Run before every task starts.

**S — Scope**
- What screens, flows, states are included?
- What is explicitly out of scope?
- What triggers a scope change request?

**R — Responsibility**
- Which designer owns this end-to-end?
- Is Design Lead review required before handoff?
- Who does engineering receive this from?

**T — Timeline**
- What is the hard handoff date to engineering?
- When is design review scheduled?
- Is the timeline accounting for QA and revision rounds?

**C — Communication**
- Who needs async updates?
- What format — Notion update, Figma comment, stand-up?
- When does a blocker escalate beyond the team?

> **Rule:** SRTC is a pre-flight check. No task starts without all four confirmed.

---

## 03 · Priority System

| Priority | Category | Rule |
|----------|----------|------|
| **P0** | Core Product Work — live features, critical flows, monetization/retention work, eng-ready handoffs | Never delayed. Blocker escalated same day. |
| **P1** | System & Design Infrastructure — design system, components, Figma org, shared patterns | Multiplies team output. Treat as strategic investment. |
| **P2** | Explorations & Concept Work — speculative features, experiments, next-quarter thinking | Scheduled in roadmap. Not reactive or ad hoc. |
| **P3** | Internal Visibility & Documentation — case studies, retrospectives, onboarding docs | Batched. Never at cost of P0–P2. |

**Conflict rule:** Always resolve P0 → P1 → P2 → P3.

---

## 04 · Roadmap Integration

| Horizon | Contents |
|---------|---------|
| **Now · Active Sprint** | P0 items in execution, SRTC confirmed, Design Lead review scheduled, blockers in stand-up |
| **Next · Queued** | P0+P1 scoped and SRTC'd, dependencies identified, ownership assigned, VP Design aligned |
| **Later · Horizon** | Speculative features, design system investments, platform UX improvements, research |

**Cadence:** Roadmap reviewed weekly at Design Lead level. VP Design sync bi-weekly or on initiative kickoff.

---

## 05 · Mode Shift Expectation

| Mode | Description | When acceptable |
|------|-------------|-----------------|
| **Executor** | Completes assigned tasks, follows direction, waits for next steps | Onboarding only (first 30 days) |
| **Owner** ← team default | Understands assignment goal, proactively improves, flags risks before they escalate | Expected from all designers after onboarding |
| **Leader** ← aim here | Connects work to product outcome, drives decisions, builds systems, reduces Design Lead burden | Expected from Design Leads |

---

## 06 · Task Execution Checklist

**Before starting:**
- [ ] Initiative context clear?
- [ ] Scope defined — not assumed?
- [ ] SRTC completed with Design Lead?
- [ ] Dependencies mapped?
- [ ] Solving the right problem, not just the next task?

**During execution:**
- [ ] Solving root cause or surface symptom?
- [ ] Can this become a reusable component?
- [ ] Any scope drift? Flag immediately.
- [ ] Any blocker needing escalation today?

**After execution:**
- [ ] Update shared — Done / Next / Blocker
- [ ] Output reviewed against brief?
- [ ] New patterns documented in design system?
- [ ] Figma file clean and handoff-ready?

---

## 07 · System Thinking Rule

> Any design pattern done more than **twice** must be identified, built as a reusable component/token/template, documented in Notion + Figma library, and shipped to the team.

Efficiency > Effort. If any designer is redoing the same pattern for a third time without a system, that's a P1 debt item.

---

## 08 · Communication Protocol

**Standard update template — every status, every time:**

| Field | Content |
|-------|---------|
| **Done** | What was completed. Specific — not "worked on X." Link Figma frames. |
| **Next** | What is being worked on next. Confirms direction with Design Lead. |
| **Blocker** | Anything slowing or stopping progress. No blocker = state that explicitly. |
| **ETA** | Expected delivery date. If changed, say why. |
| **Review needed** | Does this need Design Lead review before proceeding? If yes, book it. |

> **No silent execution.** With no PM layer, the design team IS the communication layer.

---

## 10 · Escalation Logic

| Situation | Level | Escalate to | Deadline |
|-----------|-------|-------------|---------|
| P0 task blocked — eng handoff at risk | Critical | Design Lead → VP Design | Same day |
| Scope creep identified mid-task | Critical | Design Lead — document in Notion | Before continuing |
| Eng handoff timeline at risk | High | Design Lead + engineering | 48hrs before deadline |
| Cross-team dependency missing | High | Design Lead to broker | Within 24hrs |
| Brief or initiative context unclear | Medium | Design Lead | Before task starts |
| Design system conflict found | Medium | Design Lead for P1 scheduling | Log same day |

---

## 12 · Failure Modes vs Success Signals

**Failure modes — avoid:**
- Task execution with no initiative context
- Starting without SRTC confirmation
- Silent work — no updates across multiple days
- Swallowing blockers until they become crises
- Scope creep absorbed without flagging it
- Reinventing patterns instead of using the design system
- Executor mode beyond first 30 days

**Success signals — growing:**
- Asking sharper questions before starting
- Rework decreasing sprint over sprint
- Feeding the design system — not just consuming it
- Flagging blockers before they break deadlines
- Delivering at Owner mode consistently
- Reducing Design Lead review burden over time
- Building systems, not just screens
