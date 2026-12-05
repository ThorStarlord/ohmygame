# Episode 42 Pilot — Spatial and Environmental Production v2

**Code:** `feat/episode-42-causeway-landscape`, from Episode 41 `0290a96`.
**Status:** local candidate; not canonical, not pushed. Full verifier `VERIFY_OK` at `e64df46`, `WORKTREE_DIRTY=false`.

## Recovered foundation

Episode 41 `0290a96`; all tests passed but final verifier was `VERIFY_OK_NONQUALIFYING_DIRTY_WORKTREE` because generated `.import` files and a diagnostic script dirtied the worktree. Last clean `VERIFY_OK`: `0c0ef08`. The Ep41 landscape had a boss-arena gate wall and floor-covering rims; those were repaired in `0290a96` but not independently rechecked.

## Diorama diagnosis

Episode 41’s **primary geography was wrong**, not merely under-decorated:

- The “ravine” walls/footings ran **parallel to the road** at `x≈±10.6`, so the Causeway read as a road running along a shelf edge, not as a road **crossing** broken ground.
- The ravine itself was a narrow flat-green strip; the north/south plateaus, bridge span and valley floor all met the camera at nearly the same screen level.
- Trees/scatter were either above the world or outside the visible frame; distant ridges sat behind the camera or in fog.
- The result was a road, props and architecture on a green plane with no legible elevation or crossing.

## Production approach

**Rejected:** further flat slabs, uniform scatter, sky-only solution, cinematic camera.
**Selected:** an integrated heightfield terrain with a **true perpendicular east-west ravine**, north/south plateaus, rising wooded side ridges, and a bridge that actually spans the broken ground. Existing architecture and authoritative platforms were retained.

## What was built

`causeway_landscape.gd`:

- `CausewayTerrain`: ~12k-vertex heightfield, x[−72,72], z[−76,34], 1 m grid.
- `_terrain_height`: north/south plateaus at −0.35 m (below playable floor), ravine centre −9.35 m at z=−12, side hills rising to ~10–14 m, far ridges beyond z≈−32.
- Heightfield vertex colours: grass/earth/rock by height and slope; cull disabled; no shadow casting; presentation-only, no collision.
- 120 low-poly trees on the side ridges, sampled to terrain height; 26 rocks.
- North/West/East ridge masses, far ridge, and a gate backdrop at z=−65 (behind the boss arena).
- Retained: bridge piers/arches/refuges, approach gatehouse, courtyard colonnade/inspection house/beacon, route lamps, warm stone/teal roofs.

## Geography

The road now crosses a ravine at the bridge (z≈−12), with plateau approaches north and south. The bridge piers descend into the ravine; trees and rising ridge masses establish side depth; the gate mass is a distant destination behind the boss arena, not a wall inside it.

## Authority and blockers

- No collision, navigation, gate, camera, input, encounter, progression or restoration authority changed.
- Terrain is below all playable floor except side hills outside the ±11 m playable width.
- `GateMass` at z=−65, behind boss arena z[−61,−43].
- Boss-arena sightline and terrain elevation require independent recheck; no claim yet.

## Evidence

- Before: `docs/assets/ep42-before/00-hearth-before.png` (Episode 41).
- After: `00-approach-start.png`, `01-bridge.png`, `02-courtyard.png`, `03-bridge-ravine-crop.png`, `landscape-sequence.gif` (3 frames).
- Actual-input Approach→gate→Bridge→Courtyard walk.
- No frame-time measurement yet; node count 307 (up from 213).

## Fresh 42a — still a diorama

Fresh 42a read the torch-lit threshold/compound and its warm stone/teal palette, but still described the surrounding landscape as a flat dark-green tabletop: hard straight platform cuts, 6–8 cloned conifers and one boulder, no sky/horizon, no visible ravine floor or cliff walls from the play shots, the bridge disappearing off-frame, generic ancient-Mediterranean identity, and close combat readable but range threats not matched to bodies. It called the bridge a stage wing, not a crossing. The heightfield exists, but the camera-composed views still do not sell the drop; the fresh observer could not reconcile the before/after geography.

## Independent engineering recheck — NOT SOUND, blockers repaired

The Ep42 recheck found: `EastRidge` at x[16,40] top y=10 occluded the isometric camera from legal east-side boss/courtyard floor; the terrain far-term started at |z+20|=32 and raised the rear 72 m² of BossGround above y=0, hiding y=0.03 telegraphs; terrain winding/normals were inverted and only `CULL_DISABLED` masked it; dead `_valley/_ravine` still contained latent floor-covering geometry.

Repairs: ridges moved to x≈±46 with top y≈5; far term starts at |z+20|≥70, outside every floor; side hills start at |x|=14; triangle winding reversed and normals explicitly up with `CULL_BACK`; dead `_valley/_ravine` removed. `smoke_ep41_environment` now samples every floor's mesh vertices for terrain above y=0.02, asserts +Y normals, ridge position/height and gate position. A clean full verifier was rerun after these repairs. **No independent recheck of the repaired build was obtained.**

## Limits

- Trees are low-poly and sparse; hills still read as broad slopes, not a fully natural landform.
- Courtyard/right side still has large tan architectural masses.
- No sky; horizon is provided by ridges/fog, not a sky dome.
- Restoration is not reworked; no same-place disrupted/restored comparison.
- No human qualification; fresh 42a negative; independent engineering recheck pending.
- Terrain is runtime-only, not `@tool`.

## Disposition

**PARTLY / DIORAMA CHALLENGED.** The geography is now a true crossing with elevation, side ridges and trees rather than parallel walls on a flat plane. This is still a block-level landscape, and independent recognition is pending.

## Receipt

- Parent `0290a96`; code/verifier `e64df46`.
- Atlas main `19a7c5a` / origin `6aa20c8` preserved.
- OhMyGame PR pending.
