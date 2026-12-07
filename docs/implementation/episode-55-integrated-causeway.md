# Episode 55 — Implementation

Status: **INTEGRATED ADVENTURE PARTIAL**. Runtime/tests commit pending; docs pending.

## CausewayTraffic

`game/scripts/world/causeway_traffic.gd`:
- `CausewayTraffic` Node3D, presentation-only.
- Reads `WorldConsequenceCatalog.CAUSEWAY_ROAD_RELIT`; observes `Progression.profile_loaded` and `profile_changed`.
- On activation builds two handcarts and four Waykeeper figures; one lantern light.
- Carts move linearly +Z from z=-14 to z=14 and loop; walkers bob and follow a staggered path.
- Hidden when `ChronosSession.is_historical_context_active()`.
- No collision, damage, targeting, progression or save writes.

`game/ruined_causeway.tscn`: adds the node/script.

## Verification

- `tests/smoke_ep55_traffic.gd` asserts before/after/historical/restored visibility and registration.
- `scripts/verify.ps1` registers the traffic smoke.
- Existing Episode 54 Protect/outcome checks retained.
- Full verifier pending.

## Evidence

Prepared return capture `docs/assets/ep55-return/2026-12-06T22-52-41/` with before/after stills and manifest. Not ordinary traversal.

## Limits

Simple primitive art; no encounter/player-agency change; no fresh final observation.
