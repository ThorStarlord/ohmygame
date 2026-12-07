# Episode 56 (continued) — Implementation

Status: **INTEGRATED ADVENTURE PARTIAL**. Runtime/tests `b9c84bf`; full verifier passed.

## Rescue input

- `CausewayRescue._unhandled_input` handles `world_interact`; press semantics.
- `tests/smoke_ep56_rescue.gd` sends an `InputEventAction` and asserts History + 7 traffic children.
- `tests/play_ep56_rescue.gd` uses the same event path; windowed capture records rescue=true with no direct fallback.

## Courtyard winch

- `game/scripts/world/causeway_winch.gd`: `CausewayWinch` at `(4.8, 0.9, -24)`.
- Visible only when `history.causeway.waykeeper_rescue` exists and a Bombardier is alive.
- Hold `world_interact` 1.4 s; removes the Bombardier via `queue_free`, shows the terrace portcullis, hides the winch.
- No effect without rescue History; Bombardier remains fightable.
- `tests/smoke_ep56_winch.gd` asserts both paths.
- Registered in `scripts/verify.ps1`.

## Survivor identity

- Red scarf added to the Bridge Waykeeper, Courtyard Waykeeper and the extra restored-traffic walker.
- No new character system or affinity.

## Limits

- Winch is not persisted across reload; only rescue History is durable.
- Prepared captures; no ordinary rescue traversal.
- Full verifier `VERIFY_OK` at `b9c84bf`.
