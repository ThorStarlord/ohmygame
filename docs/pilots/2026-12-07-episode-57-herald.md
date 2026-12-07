# Episode 57 (continued) — Overcome the Silence

**Status:** retained local candidate, **INTEGRATED ADVENTURE SUBSTANTIAL**. Runtime/tests pending final commit.

## Executive verdict

The Herald now has a distinctive confrontation built around its own silence.

- The Herald begins with **Unbroken Silence**, a visible barrier that reduces all incoming damage to zero.
- Its **first Absolute Stillness** is the opening: the barrier breaks when the cast is interrupted, or when the Stillness resolves.
- **With the Cantor's account read**, the barrier is breakable by an interrupt during that first cast. The reading makes the opening legible; the party still has to interrupt it.
- **Without the reading**, an interrupt does not break the barrier; the Stillness resolves, Hushes the party, and the barrier then breaks. The fight remains completable.
- Ordinary evidence: `cast_captured=true`, `barrier_broken=true`, `barrier_interrupted=true`, HP 100. The first Stillness actually occurred and was interrupted in ordinary play.

This gives the Herald a coherent identity as an obstacle to speech/intellectual activity, and makes the Cantor account practically useful without a new button, mandatory waiting or artificial health inflation.

## Why the earlier experiment failed

- The earlier recitation stone forced a new interaction and did not survive ordinary timing.
- The forced opening cast hung because the Herald was initialised before its target and the state path was incomplete.
- The current barrier instead uses the existing cast/interrupt authority and makes the first Stillness survivable to reach.

## Implemented

- `SilenceHerald`:
  - starts with `_barrier_active`, `combatant.damage_taken_multiplier = 0.0`;
  - visible barrier mesh + label;
  - first `Absolute Stillness` is protected by the barrier;
  - `receive_ability_hit` breaks the barrier **only if** `ArchiveRunState.index_read` and the cast is active;
  - `_resolve_stillness` breaks the barrier even without an interrupt;
  - no automatic counter.
- `ArchiveRunState` is in the `archive_run_state` group; `index_read` is session-local.
- `smoke_ep57_index`: read + forced Stillness + interrupt -> barrier broken, no Hush.
- `smoke_ep57_barrier`: no reading + interrupt -> Stillness continues, barrier remains; after resolve barrier breaks without `barrier_interrupted`.
- Registered in `scripts/verify.ps1`.

## Ordinary route

`tests/play_ep57_ordinary.gd` — actual input, disposable profile:

- Threshold.
- Scriptorium; folio.
- Choir.
- Cantor; account read.
- Herald; barrier cast captured; barrier interrupted; Herald defeated.
- Return to restored catalogue.

Manifest: `ordinary=true`, `prepared=false`, `cantor_folio=true`, `index_read=true`, `cast_captured=true`, `barrier_broken=true`, `barrier_interrupted=true`, **HP 100**.

Evidence: `docs/assets/ep57-ordinary/2026-12-07T07-47-24/` — folio, lectern, barrier cast, Herald down, restored reading room, manifest, `silence-broken.gif`.

## Eira and Sigrid

- The visual warning on the prepared barrier names Eira: the cast is the opening.
- The ordinary run records a party interrupt at the Stillness; the barrier break is attributable to the interrupt, not to an automatic rule.
- The exact actor of the ordinary interrupt is not independently logged; the prepared tests establish the ability/interrupt path.
- Sigrid's protection remains available but is not separately demonstrated at the Herald.

## Verification

- `EP57_INDEX_OK`.
- `EP57_BARRIER_OK`.
- **Full verifier `VERIFY_OK` at `84af614`, `WORKTREE_DIRTY=false`.**
- Ordinary First Journey 3/3, 0 defeats.

## Limits

- The ordinary interrupt actor is not logged (party interrupt, likely Eira's Ranger interrupt; not claimed as certain).
- The barrier is a protected phase, not a new boss phase; after the first Stillness the Herald is the existing fight.
- Sigrid has no new Archive-specific role.
- No ordinary no-read route capture.
- No fresh/human review.
