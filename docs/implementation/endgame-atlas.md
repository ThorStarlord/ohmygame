# Endgame Atlas

**Status:** CANONICAL SYSTEM OVERVIEW. Packages 26–33 were reconciled against the
runtime and repaired in Episode 64; **Rift Echo is composed end to end as “A
Veteran's Return.”** **Echo Chorus is composed end to end in Episode 65** with its
retained data/reward authority, a bounded hub selection surface, and a
Hushed/Split presentation layer. Product-depth extensions remain governed by
explicit future decisions.

## Purpose

Endgame Atlas is the veteran replay system for **familiar places under transformed present-tense rules**.

It exists to create long-term mastery, build expression, and challenge depth without deleting the long-lived hero, replacing handcrafted geography with anonymous procedural maps, replaying ordinary Saga progression, forcing a seasonal reset, or creating a second durable progression authority.

> **The veteran returns to a place they know, recognizes it immediately, and must solve it again under a new Conceptual rule.**

## Relationship to ordinary Saga play

Ordinary Saga play establishes the original catastrophe, Attunement, Hearth restoration, canonical Saga History, and first-time world progression.

Atlas assumes that history already exists. It does not re-award ordinary Saga milestones, original completion History, ordinary first-clear item rewards, or original Hearth restoration.

## Atlas versus Chronos

Chronos is **historical reactivation**. Atlas is **present-tense transformed challenge play**.

Chronos preserves access to mastered history. Atlas changes the rules imposed on familiar geography after the original Saga is already part of the hero's biography.

The contexts are isolated:

- Atlas cannot begin during active Chronos historical context;
- Chronos cannot open during active Atlas context;
- ordinary Saga travel is unavailable while Atlas is active.

## Eligibility

Current implemented eligibility requires a recognized Corruption definition, canonical source-Saga History, a Connected and unbreached source Hearth, and presence in the source scene.

## Session authority

The Endgame Atlas session owns only transient challenge selection: active Corruption, origin scene, and in-run transformed encounter completion state.

It does not own durable progression. Atlas session state is not serialized into PlayerProfile.

## Corruption anatomy

A Corruption currently defines:

- stable Corruption ID and display name;
- source Saga and scene;
- required History;
- completion History;
- deterministic reward entitlement;
- completion pack;
- authored modifier concepts;
- encounter-start pressure;
- canonical-to-transformed pack mapping;
- presentation tokens.

A Corruption is authored content, not a random bundle of affixes.

## Encounter transformation

Reusable runtime contract:

    canonical encounter request
    -> active Corruption resolves transformed pack
    -> transformed enemies spawn
    -> Atlas-specific pressure applies
    -> telemetry may record both identities
    -> authored map gate receives canonical encounter identity

This protects familiar geography as a stable mastery surface while allowing challenge content to change.

## Current Corruptions

### Rift Echo

- source: Ruined Causeway;
- baseline: Reinforced Ecology;
- pre-entry authored choice: Fracture Echo or Rift Barrage;
- Fracture Echo preserves cleanse/incoming-damage pressure;
- Rift Barrage replaces encounter-start Fracture with Bombardier-heavy transformed packs;
- first-clear History: history.atlas.ruined_causeway.rift_echo;
- reward entitlement: unlock.atlas.focus.resonant;
- reward expression: Resonant Focus;
- composed adventure: enter with **O** at the restored Causeway, fight the five
  transformed responsibilities, receive the first-clear History/unlock, return with
  O, and replay idempotently;
- optional **Tidewise passage** when Tideweave's Compact and portable Hearth
  Connection are present: the approach is read in advance, opening a side route to
  the bridge while the remaining responsibilities stay. Baseline viability is
  preserved.

### Echo Chorus

- source: Silent Archive;
- baseline: Forked Echology;
- pre-entry authored choice: Hushed Pulse or Split Resonance;
- Hushed Pulse preserves encounter-start stamina/resource pressure;
- Split Resonance removes opening Hushed and makes Choir/Scriptorium wing responsibilities more asymmetric;
- first-clear History: history.atlas.silent_archive.echo_chorus;
- reward entitlement: unlock.atlas.focus.lucid;
- reward expression: Lucid Focus;
- composed adventure: enter with **O** at the Silent Archive hub after Archive
  mastery, select Hushed Pulse/Split Resonance and the Standard step at the hub
  anchors, fight the five transformed responsibilities, receive the first-clear
  History/unlock, return with **O**, and replay idempotently;
- presentation: a bounded primitive Hushed veil or Split wing-spire layer, hidden
  in ordinary Archive play;
- Standard is the retained Archive step with no additional enemy overlay; no
  second Archive difficulty tier was authored;
- Resonant Focus is deliberately not a gate here: its interrupt bonus only feeds
  the existing `interrupt_power > 0` checks, so it creates no distinct Echo
  Chorus interruption window without a new magnitude threshold.

## Reward philosophy

> **Veteran biography + deterministic build expression, not repeat-farmed vertical power.**

First clear may grant one durable Atlas History and one deterministic build-expression entitlement. Replay does not repeatedly mint the same durable reward.

Current Atlas rewards reuse the Evergreen Core focus system rather than creating a parallel gear ladder.

**Veteran progression clarification (2026-12-02):** mature builds are legitimate; new contexts should expand repertoire, mastery and biography rather than force endless upgrades. Preserve rewarding mastery and credible earned entry routes, avoid circular mandatory equipment dependencies, and assess cumulative reward-throughput advantages. See [Veteran Progression, Equipment Investment, and Bounded Feedback Loops](../decisions/veteran-progression-and-equipment-loops.md). This does not change implemented eligibility, reward receipts, difficulty rules or settle future Pinnacle access.

**Biographical veteran identity (2026-12-02):** connect power, versatility, mastery and genuine accomplishments through retained history and meaningful contextual expression. Prefer experiences worth remembering over a biography checklist. See [Biographical Progression and Veteran Identity](../decisions/biographical-progression-and-veteran-identity.md); existing first-clear, eligibility and replay authorities are unchanged, and new reward or recognition mechanisms remain unselected.

## Persistence boundary

Atlas reuses existing durable authorities: HistoryRecord, permanent unlocks, PersistentItem crafted focus, and transactional ProgressionService.

No Atlas-specific PlayerProfile schema is required by Packages 26–30.

## Failure boundary

Current Atlas has no consumable entry currency, destructive character reset, permanent loss on ordinary challenge failure, or repeated first-clear farming.

Detailed retry semantics are governed by:

    docs/systems/failure-recovery-and-difficulty.md

## Presentation grammar

Active Atlas should visibly read as transformed challenge play while retaining recognizable geography.

The shared layer communicates Corruption identity, modifier labels, controlled lighting treatment, and a reliable return control. When Atlas is inactive, the source scene remains ordinary.

Authority:

    docs/decisions/endgame-atlas-presentation-grammar.md

## Modifier philosophy

Current modifiers are **authored semantic rules**, not randomized item-like rolls.

Packages 30–31 establish the shared authored-choice seam across Rift Echo and Echo Chorus:

- selection occurs before entry;
- the active choice is frozen for the run;
- selection is session-only;
- effective modifier provenance may be recorded in first-clear History;
- reward authority does not change;
- no new global input action is added.

Decision authority:

    docs/decisions/endgame-atlas-authored-modifier-selection.md

Not yet canonical:

- random modifier acquisition;
- modifier rarity or tiers;
- rotating schedules;
- multi-modifier loadouts;
- modifier unlock progression;

- reward multipliers by modifier count.

## Difficulty and Pinnacles

Package 32 establishes exactly one bounded authored mastery step on Rift Echo:

- **Standard Echo** preserves the existing Corruption behavior;
- **Interlocked Trial** overlays one additional specialist responsibility per canonical encounter;
- the selected modifier remains active and meaningful;
- no enemy-health or enemy-damage multiplier is introduced;
- no difficulty-dependent reward, entry currency, or schema field is added.

Difficulty selection is session-only, frozen at run entry, and recorded as first-clear History provenance. Echo Chorus exposes its retained Standard step as a visible hub anchor; it adds no second Archive mastery tier.

Decision authority:

    docs/decisions/endgame-atlas-bounded-difficulty.md

This is one retained example, not a universal tier ladder.

Pinnacle encounters remain a future direction. Before implementation, access authority, retry semantics, relationship to Corruptions, and reward authority must be chosen explicitly.

## Related production authorities

- `docs/vision/production-visual-grammar.md`
- `docs/vision/audio-and-music-identity.md`
- `docs/vision/ui-and-interaction-grammar.md`

## Production presentation

Package 33 adds one bounded Rift Echo production-direction slice.

It preserves familiar Ruined Causeway geometry while layering authored Concept markers at three beats:

- Bridge fracture pylons;
- Courtyard Rift focal marker + localized light;
- Boss Rift focal marker + stronger localized light.

The environment layer is hidden in ordinary context and revealed only while Rift Echo is active.

This remains a presentation-only seam. It does not change collision, encounter, progression, modifier, difficulty, or reward authority.

Decision authority:

    docs/decisions/endgame-atlas-rift-presentation-slice.md

Still future:

- final production art;
- creature transformation;
- production VFX;
- audio/music transformation;
- final materials/color grading;
- accessibility/field readability validation.

## Extension rule

Generalize only under retained content pressure.

Move behavior into shared Atlas authority only when multiple retained Corruptions need the same contract, or when keeping it local would create contradictory truths.

## Explicit non-goals of the current foundation

- procedural map generation;
- random affix maps;
- key/entry-item economy;
- seasonal resets;
- separate Atlas character progression;
- endless difficulty scaling;
- generic greater-rift structure;
- automatic third-Corruption requirement;
- final Pinnacle progression.

## Current depth state

The post-Package-28 depth decision selected authored modifier choice and Package 30 implements its first bounded retained example.

Resolved decision:

    docs/decisions/post-package-28-endgame-atlas-depth.md

Package 30 decision authority:

    docs/decisions/endgame-atlas-authored-modifier-selection.md

Two-example contract:

    docs/decisions/endgame-atlas-two-example-modifier-choice.md

Further depth should be selected from post-Package-30 evidence rather than assuming automatic modifier-system generalization.

## Design test

Ask:

1. Does this deepen mastery of a familiar place?
2. Does it preserve the long-lived hero?
3. Does it avoid replaying ordinary Saga progression?
4. Does it create a meaningful responsibility rather than generic inflation?
5. Does it need shared system authority, or can it remain authored content?
6. Does it avoid a second gear treadmill?
7. Does failure remain informative rather than punitive?
8. Does presentation preserve readable beautiful transformation?
9. Does this belong in Atlas rather than Chronos or ordinary Saga play?

> **Know the place. Relearn the rules. Keep the history.**