# Episode 56 (continued) — Implementation

Status: **INTEGRATED ADVENTURE PARTIAL**. Runtime/tests `91cdb5e`; full verifier passed.

## Winch isolation

- `PrototypeEncounterDirector.remove_enemy_nonlethal` removes an enemy from `_active_enemies` without progression/History and completes only when the remaining pack is empty.
- `CausewayWinch._isolate`:
  - removes Bombardier from `hostile`;
  - disables process/physics/collision;
  - cancels authored area/line strikes whose source is the Bombardier;
  - calls the director’s nonlethal removal;
  - moves the Bombardier behind the terrace gate.
- No `queue_free`; Bombardier remains alive.
- `CausewayWinch` hold is 1.4 s; damage interrupts; release/range departure resets.

## Companion cover

- No new companion behavior. The winch is interruptible by damage; existing Sigrid Protect/Challenge and Acolyte Ward make the hold survivable.
- Capture: Acolyte, Sigrid barrier 28, all hostiles target Sigrid, player HP 100, winch completes.

## Castellan support — reverted

`CausewayBossSupport` was attempted, then removed. It added a Bombardier reinforcement when the terrace was unsealed; the full ordinary playthrough timed out at SagaTravel, and the design was incoherent because the direct route already kills the Bombardier in the Courtyard.

`CausewayRunState` remains session-local and currently has no boss effect. The Castellan body is unchanged.

## Evidence

`docs/assets/ep56-winch/2026-12-07T00-02-21/` prepared but uses actual held winch input. Rescue evidence at `docs/assets/ep56-rescue/2026-12-06T23-42-21/`.

## Limits

No ordinary full traversal; prepared captures; Castellan body unchanged; session-local winch.
