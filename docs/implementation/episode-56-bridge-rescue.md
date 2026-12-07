# Episode 56 — Implementation

Status: **INTEGRATED ADVENTURE PARTIAL**. Runtime/tests `da2de60`; full verifier passed.

## CausewayRescue

- Node3D at Bridge `(1.6, 0.9, -14)`.
- Trapped Waykeeper capsule/head, rubble beam, "TRAPPED WAYKEEPER" label.
- 2 m Area3D detects `human_player`; `world_interact` calls `_rescue`.
- Adds `HistoryRecord` `history.causeway.waykeeper_rescue` (`kind=world_event`) to the existing profile, saves through `Progression.store`, animates the NPC away and hides the node.
- It does not alter combat, damage, targeting, progression completion or saves beyond one History record.

## Traffic

- `CausewayTraffic` adds one extra walker when the rescue History is present.
- Existing road-relit consequence still gates all traffic.

## Verification

- `tests/smoke_ep56_rescue.gd`: asserts rescue History via actual `world_interact`, then 7 traffic children after completion.
- Registered in `scripts/verify.ps1`.
- Full verifier `VERIFY_OK` at `da2de60`.

## Limits

- Optional objective only; no full encounter progression.
- Prepared capture fallback; no ordinary rescue playthrough.
