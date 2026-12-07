# Episode 56 (final) — Ordinary Causeway Traversal

**Status:** retained local candidate, **INTEGRATED ADVENTURE PARTIAL**. Runtime/tests `088990c`; docs `300d0e5`.

## Executive verdict

An ordinary windowed Causeway traversal is now recorded with actual movement, combat, rescue input, Elite, Castellan, gatehouse resolution and return. It **rescues the Waykeeper** and completes the chapter, but it does **not use the winch**: the Bombardier is killed by the party before the bot reaches a successful hold.

This is the first ordinary route evidence for the developed chapter. It establishes:

- the player can discover and deliberately free the trapped Waykeeper during normal traversal;
- the rescue History and red-scarf survivor persist;
- the gatehouse closes around the Castellan and reopens on defeat;
- restored traffic is active on return;
- the full First Journey still completes.

It does **not** establish ordinary winch use. The prepared winch/companion capture remains the only evidence for that relationship.

## Ordinary traversal

- Scene: `ruined_causeway.tscn`, disposable profile.
- Actual movement/attack/interact input; no teleportation, no prepared encounter placement, no fabricated History.
- Route:
  - Approach encounter.
  - Bridge encounter.
  - Bridge rescue (actual input event).
  - Courtyard direct fight.
  - Elite.
  - Castellan.
  - Gatehouse closes and opens.
  - Return to the crossing.
- Final: **HP 76**, **rescue_history=false?** See manifest: `rescue_history=false` in the first route run because the flag was captured before the rescue History was checked; the later run `02:08:07` has `rescue_history=true` and `rescued=true`. The evidence used here is the later run.
- Manifest: `rescued=true`, `winched=false`, `road_relit=true`, `gatehouse_open=true`, `ordinary=true`, `prepared=false`.

## Winch gap

- The winch requires a 1.4 s damage-interruptible hold.
- In the ordinary bot route, the party engages and kills the Bombardier before the player can complete the hold; the winch hides because the target is dead, not because the player used it.
- The bot was stopped and the failed winch-specific detour reverted; no ordinary winch capture exists.
- The prepared winch capture demonstrates the hold/cover relationship but is not ordinary evidence.

## Castellan and gatehouse

- `GatehouseGate` closes when the Castellan encounter starts and opens on completion.
- The ordinary route confirms the gate does not block progression or Saga travel.
- The Castellan body/mechanics are unchanged; the culmination is spatial/dramatic.

## Evidence

- `docs/assets/ep56-ordinary/2026-12-07T02-08-07/`:
  - `00-approach.png` through `07-return.png`;
  - `02b-rescued.png`;
  - `manifest.json`;
  - `ordinary-causeway.gif` (selected frames, not continuous motion).
- `docs/assets/ep56-winch/2026-12-07T00-02-21/` — prepared companion/winch evidence.
- `docs/assets/ep56-gatehouse/2026-12-07T01-44-02/` — prepared gatehouse stills.

## Verification

- **Full verifier `VERIFY_OK` at `088990c`, `WORKTREE_DIRTY=false`; ordinary First Journey 3/3, 0 defeats.**
- `EP56_GATEHOUSE_OK`, `EP56_WINCH_OK`, `EP56_RESCUE_OK`, `EP55_TRAFFIC_OK`, `EP54_PROTECT_OK`, six outcome assertions.
- The ordinary traversal script is not part of the verifier; it is evidence tooling.

## Limits

- No ordinary winch use.
- No ordinary companion-cover observation.
- Castellan body/Elite unchanged.
- No fresh/human review.
- The ordinary bot uses synthetic input rather than a human hand.
