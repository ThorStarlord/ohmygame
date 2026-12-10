# Endgame Atlas Reward and Context Authority

**Status:** CANONICAL DIRECTION / IMPLEMENTED AND RUNTIME-RECONCILED IN EPISODE 64

## Decision

Endgame Atlas Corruptions are **present-tense transformed challenge contexts**, not historical replay and not a seasonal reset.

Chronos and Endgame Atlas therefore have different responsibilities:

- **Chronos** reactivates mastered historical Saga context while preserving the present.
- **Endgame Atlas** reuses familiar geography under newly imposed challenge rules after the source Saga has already become History.

A Corruption does not erase, replay, or re-award the source Saga's progression.

## Entry model

The first bounded implementation uses:

- mastered source-Saga History as eligibility;
- a Connected, unbreached source Hearth;
- no consumable entry fee;
- no destructive failure cost;
- no separate character or seasonal reset.

This supports the product thesis:

> hardcore depth without the hardcore stress.

## Reward model

The initial reward philosophy is:

> **veteran biography + deterministic build expression, not repeat-farmed vertical power.**

First completion may create:

- one durable Atlas History record;
- one deterministic build-expression unlock.

Replay does not repeatedly mint the first-clear reward.

Package 26 uses:

- History: `history.atlas.ruined_causeway.rift_echo`;
- unlock: `unlock.atlas.focus.resonant`;
- crafted focus: **Resonant Focus**.

Package 27 adds:

- History: `history.atlas.silent_archive.echo_chorus`;
- unlock: `unlock.atlas.focus.lucid`;
- crafted focus: **Lucid Focus**.

Resonant Focus emphasizes stability/interrupt expression. Lucid Focus emphasizes modest mitigation/resource expression. Neither creates a new multiplicative damage tier.

**Episode 64 reconciliation:** the intended `record_atlas_corruption_completed`
transaction, Resonant/Lucid definitions, unlock gate and idempotent replay path are
now implemented and exercised. The first clear writes exactly one History and one
unlock through the existing `_commit`; no Gold/Ore first-clear grant or schema bump
is added. Focus cycling skips locked veteran foci.

## Persistence boundary

Package 26 does not introduce a new profile schema.

Existing authorities are reused:

- `HistoryRecord` for veteran biography;
- `permanent_unlocks` for deterministic reward entitlement;
- existing Evergreen Core crafted-focus persistence.

The active Corruption and its in-run encounter state remain session state.

## Encounter boundary

An active Corruption may transform:

- pack composition;
- encounter-start pressure;
- presentation;
- later, other explicitly authored challenge rules.

It must not silently route transformed pack IDs through ordinary Saga milestone progression.

## Generalization rule

Do not build a universal Atlas engine from one Corruption.

Generalize only after a second materially different source Saga applies pressure to the same seam.
