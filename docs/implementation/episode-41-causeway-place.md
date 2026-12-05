# Episode 41 — Causeway Place Foundation

**Status:** local candidate `feat/episode-41-causeway-place`, from Episode 40 docs `7f125a9`. Not canonical, not pushed.

## Files

- `game/scripts/world/causeway_landscape.gd` — presentation-only valley/cliff/gatehouse/bridge/arcade/beacon/lamps; 213 child nodes; no collision.
- `game/ruined_causeway.tscn` — `CausewayLandscape` node; DirectionalLight warm 0.78, shadow bias 0.18/normal 3.0.
- `game/scripts/visual/kit_box_dressing.gd` — floor MultiMesh shadow casting off; warm stone override.
- `game/visual/causeway_environment.tres` — deep blue-green background/fog; ambient 0.42; fog density 0.012.
- `tests/smoke_ep41_environment.gd`; `tests/play_ep40_walk.gd` reused for legitimate capture.
- `docs/assets/ep41-before/`, `ep41-after/`.

## Artifact diagnosis

Coplanar thin floor tiles in a `MultiMesh` were casting directional shadows from a shallow sun onto themselves. That produced stable diagonal acne stripes, not z-fighting. The fix removes floor cast shadows and increases shadow bias/normal bias. Characters and architecture still cast; only floor dressing stops self-shadowing.

## Geography

- Valley floor at −9 m; lower rock shelves; platform cliff faces and moss lips under Hearth/Approach/Bridge/Courtyard edges.
- Ravine wall band, near/far ridges, four distant mesas, far lantern mast.
- Bridge piers/arches/refuges/caps below the crossing.
- Approach gatehouse (two towers, teal caps, retaining walls, lamps, fallen lintel beside the road).
- Courtyard: left roofed arcade, right open colonnade, inspection house, well, table; beacon tower with warm light.
- Six route lamps at Bridge/Courtyard.

No collision, encounters, gates, camera, input, progression or restoration state changed.

## Route and authority

The actual-input walk clears Approach, opens the gate, crosses Bridge, enters Courtyard. All after frames are from that run. The environment does not add collision or suggest new traversable routes; cliffs/valley are outside existing collision.

## Evidence

Before `ep41-before/00-causeway-before.png`; after `ep41-after/00..05`, `traversal-sequence.gif` (4 frames).

## Engineering blockers repaired

- `GateMass/GateCrown` moved from `z=-45` (inside the boss arena) to `z=-65`, behind it.
- `RimWest/RimEast` moved outside the ±11 m playable width; tops below floor, so they cannot cover ground telegraphs.
- Well, inspection table, fallen lintel, retaining walls and lantern posts moved outside playable footprints.
- Scatter Y corrected from 20/22 to −8.6/−0.3; squashed sphere proportions fixed.
- `06-boss-sightline.png` verifies the boss-approach camera is not blocked by the gate mass.

## Cost

Draw calls 548 with landscape / 421 hidden = **+127**; 213 nodes. No frame-time measurement. This is a significant but bounded cost for the place foundation; merging repeated boxes into material-batched MultiMeshes is the obvious next optimization if this corridor is extended.

## Tests / limits

`smoke_ep41_environment` checks no landscape collision and no floor self-shadow. Full verifier/fresh/engineering pending. Architecture is block-level, not production detail; the valley is not a river; restoration is unchanged; no human qualification.

## Receipt

- Parent `7f125a9`; code/verifier `0c0ef08`.
- Atlas main `19a7c5a` / origin `6aa20c8` preserved.
- OhMyGame PR pending.
