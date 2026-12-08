# Episode 59 — Heroic Development: Waykeeper Training

**Status:** retained local candidate, **HEROIC-DEVELOPMENT PARTIAL**. Runtime/tests pending final commit.

## Executive verdict

The automatic rescue barrier was replaced by a legitimate training choice.

The Causeway rescue records `history.causeway.waykeeper_rescue`, but grants no combat power by itself. It opens a **Waykeeper teaching** at Larkspur's Hearth. The player must come to the teaching with Vanguard training and choose it; this records `history.guardian.waykeeper_training`. Only then does **Protect** grant a companion a one-time **20 barrier / 6 s**.

The B+C composition is preserved: the rescue is biography and opportunity; the capability comes from a deliberate training act.

## Implementation

- `WaykeeperTraining` Area3D at Larkspur `(0,0.9,13)`.
- Requires rescue History and Vanguard.
- Records `history.guardian.waykeeper_training` through a new transactional `ProgressionService.record_training` (clone, durable save, idempotent command, progression event).
- No new Job discipline, skill tree, currency, profile field or stat system.
- Training is idempotent through the existing applied-command authority; no duplicate History or direct store save.
- Companion Protect checks rescue History **and** the training History.
- `_waykeeper_gift_used` remains once per scene.
- Baseline Protect is unchanged for everyone who does not train.

`EP59_WAYKEEPER_OK` covers trained and untrained cases.

## Practical relationship

- The rescue alone changes no combat numbers.
- Training is an explicit optional act at an ordinary Hearth.
- After training, Protect carries an opening barrier once per scene.
- The player can choose not to train; the rescue remains meaningful biography.
- Alternative builds and direct approaches are untouched.

## Limits

- Training is proven by prepared History, not an ordinary walk-to-Hearth interaction.
- No ordinary cross-Saga use of the barrier in Archive or Hunger.
- No alternative training cost or trade-off; training is free once the rescue happened.
- No custom feedback beyond the existing barrier visual.
- No fresh/human review.
- **Full verifier `VERIFY_OK` at `f86c24a`, `WORKTREE_DIRTY=false`.**

## Verification

- `EP59_WAYKEEPER_OK`.
- **Full verifier `VERIFY_OK` at `3bba95d`.**
