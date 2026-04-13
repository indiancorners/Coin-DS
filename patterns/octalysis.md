# Octalysis — Gamification Framework

**Pattern type:** Motivation Design  
**Applies to:** All features at CoinPoker  
**Owner:** Design Lead / Gamification Lead  
**Reference:** `guidelines/AI-UX-OS.md` — Section 04

---

## What is Octalysis?

Octalysis is a human motivation framework developed by Yu-kai Chou. It maps all human motivation into eight Core Drives (CDs). At CoinPoker, we apply it as a **design lens** — every feature must activate at least 3 Core Drives to ship with sufficient engagement depth.

Octalysis is not decoration or a post-design checklist. It is run at PRD intake (via AI), at flow review, and at iteration check.

---

## The Eight Core Drives

### CD1 — Epic Meaning & Calling
**Question:** Does the user feel they are part of something bigger — a community, a journey, a status system?

**At CoinPoker:**
- Poker journey narrative — progression from beginner to regular
- VIP status system — belonging to a tier above the average
- Community tournaments — "you're competing against the best"

**UX Levers:** Onboarding narrative, hero moments, milestone celebrations, journey maps

---

### CD2 — Development & Accomplishment
**Question:** Is progress clearly visible? Are small wins acknowledged before big ones?

**At CoinPoker:**
- Visible chip stack growth
- Tournament rank progression
- Session stats showing improvement

**UX Levers:** Progress bars, XP feedback, level-up states, streak UI, hand count milestones

---

### CD3 — Empowerment of Creativity & Feedback
**Question:** Can the user make meaningful choices that change their experience? Does the UI give real-time feedback on decisions?

**At CoinPoker:**
- Strategy tools, hand analysis, stat displays
- HUD customization options
- In-game decision feedback

**UX Levers:** Customizable widgets, strategy tools, in-game feedback systems, real-time stat updates

---

### CD4 — Ownership & Possession
**Question:** What does the user own — chips, badges, history, rank, identity? Is the feeling of loss palpable when about to leave something behind?

**At CoinPoker:**
- Chip stack (tangible possession)
- Earned badges and achievements
- Hand history and session records
- Profile identity and avatar

**UX Levers:** Portfolio / history displays, earned badge collection, profile equity, chip stack visualization

---

### CD5 — Social Influence & Relatedness
**Question:** Where does peer comparison, social proof, or competition surface?

**At CoinPoker:**
- Leaderboards
- Friend activity feeds
- Public hand histories
- Table presence and chat

**UX Levers:** Leaderboards, friend feeds, public hand histories, table presence display, social proof on tournament entry

---

### CD6 — Scarcity & Impatience
**Question:** Are there limited-time rewards, exclusive access states, or countdowns? Does the user feel urgency without feeling manipulated?

**At CoinPoker:**
- Limited-entry tournaments
- Time-limited promotions
- Exclusive badge windows

**UX Levers:** Countdown timers, limited-entry indicators, exclusive badge expiry, tournament seat availability

---

### CD7 — Unpredictability & Curiosity
**Question:** Is there mystery, surprise, or randomized reward? Does the user wonder what comes next?

**At CoinPoker:**
- Mystery reward chests
- Randomized promotion reveals
- Surprise bonus triggers
- Natural poker card randomness

**UX Levers:** Mystery reward chests, randomized promotions, surprise bonus reveals, reward animation sequences

---

### CD8 — Loss & Avoidance
**Question:** What does the user stand to lose? Is that visible in the UI? Is loss aversion being used to motivate, not punish?

**At CoinPoker:**
- Expiring streaks
- Rank demotion warnings
- Seat reservation pressure
- Chip stack diminishment cues

**UX Levers:** Expiring streak indicators, rank protection warnings, seat reservation UI, near-miss communication

---

## Drive Activation Analysis

### How to run it (AI-assisted)

At feature intake, prompt AI with:
```
"Run an Octalysis analysis on this feature. 
Which Core Drives does it activate? Which are missing? 
Where is motivation likely to drop across the user flow?"
```

Output: Drive activation map showing which CDs are active, over-leveraged, or absent.

### Minimum threshold

**Minimum 3 active Core Drives** per feature before moving to wireframes.

If fewer than 3 are active:
1. Identify the motivation gap in the user flow
2. Design in the missing drive — do not polish without it
3. Document the mechanic added and which CD it addresses

### Drive balance

| Too much | Risk |
|----------|------|
| CD8 only (Loss Avoidance) | Feels punishing, anxiety-inducing |
| CD6 only (Scarcity) | Feels manipulative, erodes trust |
| CD2 only (Accomplishment) | Feels hollow without social/ownership layer |

---

## Octalysis at the Flow Level

After generating a user flow, run a step-level motivation check:

```
"At which step in this flow is the user most likely to feel 
confused, bored, or unmotivated? 
Which Octalysis drive is absent at that point?"
```

Each step should have at least one drive active. Steps with no drive support are **motivation dead zones** — inject the appropriate lever before shipping.

### Common dead zones in poker products

| Flow step | Common gap | Suggested lever |
|-----------|-----------|-----------------|
| Registration completion | CD1 missing | Add narrative framing: "Your poker journey starts here" |
| Lobby browsing (no game joined) | CD2 + CD5 missing | Show personal stats + active friends |
| Tournament registration | CD4 missing | Show "what you're protecting" — rank, streak |
| Post-session summary | CD7 missing | Add surprise element: unexpected stat reveal, hidden badge unlock |
| Cashout / withdrawal | CD8 triggered negatively | Reframe: show cumulative winnings, not just loss framing |

---

## Component-Level Octalysis

When designing individual components, identify which CD the component primarily serves:

| Component | Primary CD | How |
|-----------|-----------|-----|
| Toggle (on state) | CD3 | User feels control over their experience |
| Progress bar | CD2 | Visible development and momentum |
| Leaderboard row | CD5 | Social comparison, rank visibility |
| Countdown timer | CD6 | Urgency and scarcity |
| Achievement badge | CD2 + CD4 | Accomplishment + ownership |
| Mystery chest | CD7 | Curiosity and unpredictability |
| Expiring streak | CD8 | Loss avoidance motivation |
| Streak milestone | CD1 + CD2 | Epic progress + achievement |

---

## Documentation in Notion

Every feature card in Notion must include an **Octalysis section** after intake:

```
Octalysis Analysis — [Feature Name]
Active Drives:     CD2, CD4, CD5
Missing Drives:    CD1, CD7
Motivation gaps:   [Step X] — no drive active here
Mechanics added:   [X] addresses CD7 via [description]
```

This lives on the SRTC card before any flow work starts.

---

## Octalysis Ideation Workshop

Run this workshop when engagement or retention metrics are the primary feature outcome.

**Structure:**
1. Map current drives active in the feature area
2. Identify missing drives
3. Ideate mechanics per missing CD
4. Score mechanics by implementation effort vs engagement impact
5. Pick 1–2 mechanics to build into the feature

**AI pre-work prompt:**
```
"For this [feature area], which Octalysis drives are currently 
active in the existing product? Which are missing? 
For each missing drive, give me 3 mechanic ideas appropriate 
for a poker product with [user segment description]."
```
