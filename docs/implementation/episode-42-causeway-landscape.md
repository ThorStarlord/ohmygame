# Episode 42 — Causeway Landscape

**Status:** local candidate, from Episode 41 `0290a96`; not canonical, not pushed.

## Files

- `game/scripts/world/causeway_landscape.gd` — replaced parallel ravine slabs with a true perpendicular heightfield ravine, side hills, ridge masses, 120 trees, 26 rocks; retained architecture; added gate backdrop at z=−65.
- `tests/smoke_ep41_environment.gd` — now checks the terrain mesh exists, extends beyond the camera footprint, adds no collision, and floor dressing remains self-shadow-free.
- `docs/assets/ep42-before/`, `ep42-after/`.

## Terrain

- Grid x[−72,72], z[−76,34], 1 m step.
- North/south plateaus at −0.35 m; ravine at z=[−16,−8], centre −9.35 m; side hills start at |x|≈10 and rise to ~10–14 m; far ridges beyond |z+20|≈32.
- Vertex-coloured grass/earth/rock; `CULL_DISABLED`; no shadow cast; one mesh, no collision.
- 120 trees sampled to terrain height, 26 rocks; ridge masses at x≈±28 and z≈−82; gate mass z=−65.

## Authority

No collision/navigation/gate/camera/input/encounter/progression/restoration changes. Terrain is below playable floor; side hills are outside the ±11 m play area. Boss arena remains z[−61,−43]; gate mass is behind it.

## Evidence

Before `ep42-before/00-hearth-before.png`; after `00-approach-start.png`, `01-bridge.png`, `02-courtyard.png`, `03-bridge-ravine-crop.png`, `landscape-sequence.gif` (3 frames).

## Tests

`smoke_ep41_environment` asserts terrain exists, extends >100×80 m, no landscape collision, and floor shadow casting off. Episode 40 route/combat and Episode 39 presentation remain registered.

## Performance / lifecycle

313 landscape nodes (up from 213); terrain mesh ~12k vertices; 120 trees are separate meshes, not instanced. Draw-call cost not yet measured for the final tree count. Terrain is built synchronously on scene entry.

## Fresh

Fresh 42a still reads a flat green tabletop, cloned trees, no sky/horizon, and a bridge whose ravine is asserted by architecture/labels rather than visible landform. The heightfield did not resolve the camera-composed diorama.

## Blockers repaired after independent recheck

- Ridges moved outward/lower to keep the camera line above terrain.
- Far terrain term moved beyond every playable floor; per-floor mesh sampling now asserts no vertex above y=0.02.
- Winding reversed, normals up, cull back.
- Dead `_valley/_ravine` removed.
- Environment smoke now checks floor clearance, normals, ridge placement and gate.

## Limits

Low-poly trees, broad slopes, no sky, restoration unchanged, no human qualification, no independent recheck, no frame-time measurement.

## Receipt

- Parent `0290a96`; code/verifier `e64df46`.
- Atlas main `19a7c5a` / origin `6aa20c8` preserved.
- OhMyGame PR pending.
