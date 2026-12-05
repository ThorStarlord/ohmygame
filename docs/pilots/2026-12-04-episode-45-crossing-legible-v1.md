# Episode 45 Pilot — Make the Crossing Legible

**Status:** local candidate from Ep44 `e16d297`; not canonical, not pushed.

## Baseline

Ep44's forty freestanding authored cliffs read as pale walls/boulders around the bridge; the refuge was a closed box. At the Bridge camera they obscured the span and offered no far bank. Verified baseline: `docs/assets/ep45-before/00-approach.png`, `01-bridge.png`.

## Artistic target

From the normal isometric camera: a warm stone road between a readable Waykeeper shelter and the gatehouse, narrowing onto a bridge whose low, continuous ravine-bank faces and piers make the drop legible; the far courtyard on the opposite bank; woodland and route lamps supporting depth without blocking combatants.

## Selected direction

Replace the forty freestanding cliff instances with **four coordinated authored ravine-bank meshes** (two per bank, both sides), with low irregular tops and continuous rock faces. Re-author the refuge with an open front, overhanging roof and visible supplies. Keep the Blender pipeline and all gameplay authority.

## Actual changes

- Blender: added `bank()` authoring (subdivided/displaced 30×2.6×9 m bank strips, moss-limited tops) and exported `causeway_bank_a/b/c.glb`; re-authored refuge with open +Z front, back/side only, four posts, overhang roof, front shelf/crates/board/lantern.
- Godot: four authored banks replace forty cliffs; refuge rotation removed; authored-bank metadata and environment test updated (≥4 banks, no floor clearance change).
- Landscape nodes 317 (from 353); no collision, route, encounter, camera, progression or restoration change.
- Actual-input Approach→gate→Bridge→Courtyard; full First Journey 3/3, 0 defeats.

## Evidence

`ep45-before/00-approach.png`, `01-bridge.png`; `ep45-after/00-approach.png`, `01-bridge.png`, `02-courtyard.png`, `crossing-sequence.gif` (3 frames).

## Limits

- The banks remain low-poly displaced cubes; from the Bridge camera the right bank reads as a green/pale shelf, and the ravine/far bank is still not strongly legible.
- The refuge now has an open front and visible interior, but still reads as a small boxy shelter.
- No sky/horizon; the base slab edge remains.
- No fresh observer or independent engineering recheck of this revision; no frame-time measurement.
- Full verifier `VERIFY_OK` at `73c788a`, `WORKTREE_DIRTY=false`.

## Disposition

**PARTLY.** The forty-cliff wall and closed-box refuge were replaced with coordinated banks and an open shelter; the crossing composition is improved but still not convincingly legible. This may be the point to stop iterating the Causeway and transfer the authored capability to a more tractable subject.

## Receipt

- Parent `e16d297`; code/verifier `73c788a`.
- Atlas main `19a7c5a` / origin `6aa20c8` preserved.
- OhMyGame PR pending.
