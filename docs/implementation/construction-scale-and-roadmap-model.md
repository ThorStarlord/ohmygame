# Construction Scale and Roadmap Model

**Status:** CANONICAL construction-selection framework. The dimensions and epochs are qualitative decision aids, not numeric maturity scores or a second runtime/state authority.

## Purpose

Atlas has reached the point where "the next adjacent missing package" is no longer a sufficient construction strategy.

The repository already contains substantial personal progression, world continuity, companion, Job/build, economy, and co-op infrastructure. Continued package-by-package growth without a higher-level selection rule can produce a larger codebase without producing a proportionally larger player experience.

This document defines:

1. four dimensions of game scale;
2. a qualitative **Scale Frontier** used to choose what kind of growth matters next;
3. strategic construction epochs that group bounded implementation packages by player-facing purpose;
4. an explicit exit rule so an epoch does not continue merely because another adjacent subsystem can be imagined.

It does not replace the product thesis, package receipts, ROADMAP, STATUS, or evidence/qualification policy.

## Core construction law

> **Choose the smallest bounded responsibility that advances the currently warranted Scale Frontier and unlocks the greatest amount of already-built product capability.**

A package should not be selected merely because it is technically adjacent to the previous package.

The stronger question is:

> **Which missing capability currently prevents the largest amount of existing Atlas value from becoming a coherent player experience?**

## Scale A — World & Content Breadth

**Question:** How much materially distinct game world and authored content does Atlas contain?

This dimension includes:

- regions and Hearth communities;
- Sagas and Incursions;
- ordinary-life locations;
- companion identities;
- Jobs and enemy/ecology families;
- bosses and historical contexts;
- later Endgame Atlas contexts.

Typical growth moves from a single encounter or Saga toward an inhabited region, then toward materially different regions and eventually release-scale breadth.

Breadth is valuable only when new content expresses a real difference in culture, continuity strategy, ecology, pressure, or player responsibility. A cosmetic reskin does not represent meaningful Scale-A growth.

## Scale B — System & Build Depth

**Question:** How many meaningful ways can the player combine and master what already exists?

This dimension includes:

- Job disciplines;
- mastery and Legacy Techniques;
- itemization and contextual imprints;
- crafting/economy;
- companion tactical differences;
- cross-system build interactions;
- long-term mastery and replayability.

Depth is not measured by raw option count. A new choice should create a new decision, interaction, or identity rather than another equivalent branch.

## Scale C — World Continuity & Consequence

**Question:** How deeply does the world remember, adapt to, and express what has happened?

This is a defining Atlas dimension.

It includes:

- persistent player History;
- persistent companion relationships and reactions;
- Hearth development;
- regional capabilities;
- before/after Incursion states;
- Living Restoration;
- institutional and ecological change;
- Chronos historical context;
- later consequences that refer back to earlier crises.

The long-term aspiration is not combinatorial branching. It is **accumulated authored history plus scalable soft reactivity**: the player's version of civilization should become increasingly historically specific.

## Scale D — Playable Integration & Social Scope

**Question:** How completely do implemented systems form an operable player-facing game?

This dimension includes:

- isolated mechanics becoming connected loops;
- presentation and readability;
- persistence and travel;
- companion participation;
- complete Saga/session flows;
- host-authoritative co-op;
- client presentation;
- host/join operation;
- disconnect/recovery;
- eventually production multiplayer boundaries.

Scale D is not merely networking depth. It measures whether existing capabilities can actually be experienced together as one game.

## Interpretation rules

The four dimensions are intentionally qualitative.

They are **not**:

- numeric scores;
- percentages;
- quotas;
- a requirement that all dimensions remain equal;
- a deterministic package router;
- a replacement for evidence or judgment.

Different dimensions may be intentionally asymmetric.

A dimension can be sufficiently developed for current pressure without being "finished."

### Scale Imbalance Principle

> **Adding more to the most developed dimension can create less player value than strengthening the dimension that prevents existing systems from becoming visible together.**

For example, adding a ninth Job can deepen Scale B while leaving the already-built world, companion, and co-op systems fragmented. Improving playable integration may instead unlock value from A, B, and C simultaneously.

Therefore the weakest or least complete dimension is not automatically selected. The selected frontier is the dimension whose bounded growth currently unlocks the most warranted product value.

## Scale Frontier selection

At each strategic reconciliation, evaluate candidate work with these questions:

1. **Which scale dimension does this candidate materially increase?**
2. **Which existing capabilities become newly useful, visible, or testable if it succeeds?**
3. **Does it create a qualitatively new player experience, or mostly add quantity?**
4. **Is another dimension currently limiting the value of this work?**
5. **What evidence would establish that the current frontier is sufficiently developed?**
6. **What is the explicit exit condition for the current epoch?**

Do not convert these questions into a numeric ranking formula.

## Strategic construction epochs

Packages remain useful as bounded implementation units. They are not themselves the strategic roadmap.

The higher-level construction sequence is:

### Epoch I — Proof

**Purpose:** establish that the core tactical ARPG premise functions.

Representative scope:

- movement/combat substrate;
- initial Jobs;
- companion party;
- encounter ecology;
- first playable Saga.

**State:** substantially constructed.

### Epoch II — Persistence

**Purpose:** allow one hero to accumulate durable identity and history.

Representative scope:

- Identity;
- Attunement;
- History;
- Hearth continuity;
- persistent items/imprints;
- Chronos historical reactivation.

**State:** substantially constructed.

### Epoch III — Living World

**Purpose:** make civilization feel inhabited, capable, connected, and worth preserving.

Representative scope:

- Lantern Vale;
- Living Continuity network;
- Larkspur and Mossbell ordinary-life expression;
- creature ecology;
- persistent companions as world characters;
- personal continuity;
- Living Restoration.

**State:** substantially constructed at bounded proof scale.

### Epoch IV — Build Ecosystem

**Purpose:** support long-term mechanical identity and mastery.

Representative scope:

- eight production Jobs;
- world-integrated training;
- disciplines;
- mastery;
- one-slot Legacy Technique;
- production Core crafting/economy.

**State:** substantially constructed at current scope.

### Epoch V — Integrated Cooperative Game

**Purpose:** make the already-built host-authoritative co-op architecture visible and operable as one bounded Atlas play experience.

**State:** exit condition reconciled **2026-12-10**; bounded local co-op path
accepted at the required running-session evidence class and held. See
[Epoch V Exit Reconciliation](epoch-v-exit-reconciliation.md). Do not extend this
epoch into prediction, rollback, Internet traversal, matchmaking or broad
production networking.

Current evidence already includes:

- host/guest session and party-seat authority;
- guest reward reconciliation;
- remote-intent validation;
- replicated entity handles and snapshots;
- remote ability-target validation;
- host-registered guest interaction;
- strict wire serialization;
- localhost ENet transport;
- directional session protocol;
- ordered client replica projection.

The active frontier is therefore **Scale D — Playable Integration & Social Scope**.

Current bounded sequence:

1. client replica presentation proxies;
2. visible guest-controlled participation without client simulation authority;
3. minimum host/join operation required for the bounded proof;
4. one complete co-op Saga/session path through existing authority;
5. disconnect/recovery and companion-seat restoration;
6. epoch reconciliation.

#### Epoch V exit condition

Epoch V is sufficiently constructed when repository-owned runtime evidence demonstrates an operable local co-op path in which:

- host and guest can enter the same bounded session;
- both sides receive visible authoritative world/actor presentation;
- the guest can move, use allowed abilities, and interact through host authority;
- eligible participation rewards reconcile to the guest's own progression authority;
- disconnect restores the released party seat/companion state;
- client presentation does not gain Combatant, AbilityExecutor, encounter, progression, or world-mutation authority.

This exit condition does **not** require prediction, rollback, Internet traversal, relay infrastructure, matchmaking, or broad production networking.

Once the exit condition is satisfied, do not continue deeper into co-op infrastructure merely because another adjacent networking problem exists. Reconcile scale before selecting further work.

### Epoch VI — Consequential World

**Purpose:** deepen Scale C so accumulated history changes later lived experience.

**State:** **RECONCILED and CLOSED 2026-12-10.** The three consequence classes
are evidenced at the repository-runtime class; see
[Epoch VI reconciliation](../analysis/2026-12-10-epoch-vi-reconciliation.md) and
[Epoch VII transition](epoch-vii-transition.md). Program:
[Epoch VI Developmental Program](../analysis/2026-12-10-epoch-vi-developmental-program.md).

Candidate pressure includes:

- stronger visible Living Restoration;
- post-Incursion institutional/ecological differences;
- later companion reactions;
- later content acknowledging prior History;
- consequential regional capability changes.

Prefer authored persistent consequences and soft reactivity over combinatorial branching.

#### Epoch VI exit condition

Epoch VI is sufficiently constructed when repository-owned runtime evidence
demonstrates that at least **three materially distinct durable accomplishments** —
one Saga restoration, one interpretive/knowledge act, and one companion or Guardian
relationship — each change a **later playable interaction** in a different place or
activity, with at least one reachable through ordinary play on the
critical/Continue path; and no second durable world-state authority or new
progression schema is introduced where existing History suffices.

It does not require human qualification, release readiness, combinatorial
branching, a settlement-history simulation, or a consequence for every Saga beat.

### Epoch VII — Second-Region Test

**Purpose:** increase Scale A only after Lantern Vale's current grammar has been sufficiently integrated.

**State:** **RECONCILED and CLOSED 2026-12-10** under owner direction in the
Episode 64 mission. See
[Epoch VII reconciliation](epoch-vii-reconciliation.md) and the retained
[assessment](../analysis/2026-12-10-epoch-vii-assessment.md). Scale A is held as
sufficient for the bounded second-region test; Scale B becomes active under Epoch
VIII; Scale C is retained; Scale D is held.

Build one materially different region to test whether Atlas's world model generalizes beyond Lantern Vale.

The second region should differ meaningfully in continuity strategy, ecology, institutions, Hearth arrangement, aesthetics, politics, professions, or Incursion response. It should not be a cosmetic reskin.

#### Epoch VII exit condition

Epoch VII is sufficiently constructed when repository-owned runtime evidence
demonstrates one bounded, materially distinct region with a distinctive continuity
strategy visible in ordinary civic life and institutions; one Saga-shaped
Concept-derived pressure expressed through that life; a playable Guardian
intervention that ordinary competent people could not perform alone; an observable
restoration or adapted continuation written through existing History/Hearth
authority and visible on a later visit; reuse of existing progression, combat,
interaction, History, Hearth and travel authorities without a second durable
world-state authority or new progression schema; and at least one arrival or
consequence reachable through ordinary travel or a disclosed diagnostic entry with
a clear future integration path. The completed First Journey must remain intact.

It does not require a complete second-region campaign, a region-sized content set,
human qualification or release readiness.

### Epoch VIII — Endgame Atlas

**Purpose:** determine whether endgame can reuse accumulated build, world, and historical identity instead of becoming a disconnected treadmill.

**State:** **RECONCILED and CLOSED 2026-12-11** by owner direction in the Episode 66
mission; see [Epoch VIII reconciliation](epoch-viii-reconciliation.md). Rift Echo and
Echo Chorus remain the working endgame baseline; companion participation and
biographical consequence remain distinct evidence. Epoch IX is current.

Earlier Endgame Atlas PR work is retained as evidence/input for this epoch. Its age or existence does not make it automatically canonical or merge-worthy.

Reconcile older Endgame experiments against the current product thesis and scale model before reuse.

### Epoch IX — Production Breadth

**Purpose:** expand proven grammars into release-scale content.

**State:** **CURRENT EPOCH from 2026-12-11.** Owner-adopted in the Episode 66
mission; see [Epoch IX transition](epoch-ix-transition.md). Scale A is the active
frontier; Scale B and C are retained/composed; Scale D is held. The finite program is
one complete Tideweave Saga (Episode 66) plus one additional production proof and a
release-shaped coherence pass, selected by DSR. The epoch is not closed.

Only after prior epochs establish their reusable patterns should the repository substantially increase:

- region count;
- Saga count;
- companion roster breadth;
- bosses and encounter families;
- build/content permutations;
- Endgame Atlas configurations.

### Epoch X — Field / Release Qualification

**Purpose:** obtain the human evidence deliberately deferred during repository-owned construction and prepare release-quality convergence.

This includes the retained Package-8 / FP-001 field-qualification responsibility and later readability, feel, trust, attachment, balance, and production-quality evidence.

## Current scale diagnosis

The present construction state is interpreted qualitatively as:

- **Scale A — World & Content Breadth:** **ACTIVE FRONTIER** under Epoch IX; one
  complete Tideweave Saga is the first production proof.
- **Scale B — System & Build Depth:** **RETAINED** (endgame choices, equipment,
  preparation); no new treadmill.
- **Scale C — World Continuity & Consequence:** **RETAINED / EXERCISED** through
  restored Causeway/Archive/Tideweave and later-life consequences.
- **Scale D — Playable Integration & Social Scope:** reconciled 2026-12-10 for the
  bounded local co-op path; **HOLD**.

The intended near-term sequence is:

```text
D — bounded visible/integrated co-op
        ↓
reconciled 2026-12-10
        ↓
C — consequential Living Restoration/history (reconciled)
        ↓
A — one materially distinct second region (reconciled)
        ↓
B — endgame reuse of accumulated build and biography (reconciled)
        ↓
A — production breadth: complete Tideweave Saga (CURRENT)
        ↓
one additional production proof (not automatically started)
```

This is a current strategic direction, not an irrevocable schedule. New evidence may warrant a different frontier.

## Relationship to package planning

A package is justified when it is the smallest useful retained construction step inside the selected epoch.

Use:

```text
selected Scale Frontier
        ↓
epoch purpose + exit condition
        ↓
smallest bounded responsibility
        ↓
package implementation
        ↓
verification
        ↓
reconciliation
```

Avoid:

```text
previous package
        ↓
nearest adjacent missing subsystem
        ↓
next package
        ↓
repeat indefinitely
```

Future package numbers are intentionally not canonized here. Number them only when the bounded responsibility is actually selected.

## Relationship to source-history reconciliation

Older construction PRs should be classified by retained value, not age:

- superseded implementation;
- still-valid design insight;
- unique capability worth porting;
- intentionally abandoned experiment.

In particular, older Endgame Atlas work should be treated as input to Epoch VIII rather than silently merged or discarded.

## Construction exit discipline

"Construction precedes field testing" does not mean "construction continues until no imaginable feature remains."

Repository-owned construction is sufficiently complete for the post-construction field phase when:

1. the selected construction epochs for the current product envelope have met their explicit exit conditions;
2. remaining work is primarily breadth multiplication, production polish, external infrastructure, or human-evidence-dependent refinement;
3. no unresolved repository-owned integration gap prevents the intended bounded product experience from operating;
4. STATUS explicitly records the transition.

This rule exists to prevent open-ended package adjacency from indefinitely postponing field evidence.

## Anti-goals

Do not use this model to:

- score Atlas numerically;
- force equal development across A/B/C/D;
- create a second master product thesis;
- invent packages solely to fill an epoch;
- treat every feature as a scale increase;
- reopen settled product/world identity without contradicting evidence;
- continue an epoch after its exit condition merely because more engineering is possible;
- claim human/player evidence from automated repository construction.

## Concise rule

> **Atlas should grow by validated scale transitions: integrate what exists, deepen what makes the game distinctive, broaden only after the grammar proves reusable.**
