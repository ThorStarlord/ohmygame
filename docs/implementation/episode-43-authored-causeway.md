# Episode 43 — Authored Causeway

**Status:** local candidate from Episode 42 `a398b88`; not canonical, not pushed.

## Files

- `game/scripts/world/causeway_landscape.gd` — camera-visible art pass: terrain UVs and subtle noise albedo, three tree forms with colour variation, box ravine cliff walls, Waykeeper refuge, stone kept flat.
- `game/ruined_causeway.tscn` — isometric camera offset `(8,10,8)` → `(8,8,8)`; no ownership/input change.
- `docs/assets/ep43-before/`, `ep43-after/`.

## Art direction

Target: warm stone road framed by a Waykeeper refuge and gatehouse, narrowing onto a visible bridge over a dark ravine with rock walls, mixed pine/broadleaf woodland behind, route continuing toward the gate mass.

Production is hybrid authored/recomposed: local Blender was unavailable, so forms are GDScript-authored meshes with authored composition and materials; existing KayKit architecture and gameplay geometry retained. No external assets or licenses added.

## Changes

- Camera lowered by 2 m (y offset 10→8); same offset x/z, same target and screen-relative aiming.
- Terrain: UVs at 0.06 scale; generated FastNoiseLite albedo (512, seed 4301) ramped 0.72–1.0; vertex colours retained.
- Trees: 88 placed instances now choose conifer cone, broadleaf sphere or two-tier conifer; per-tree crown colour/height variation; ridge clustering.
- Ravine: cliff walls 9 m tall at z=−8/−16 outside the bridge span, plus talus; no collision.
- Waykeeper refuge at x=−8.6, z=5: stone/timber shelter, supply shelf/crates, route board, warm lamp; outside playable footprint.
- Stone materials kept flat after a speckled full-noise test was rejected.

## Authority

No collision, navigation, gate, encounter, progression, travel, History, Chronos or profile change. Camera offset presentation-only; input ownership and screen-relative behavior unchanged.

## Evidence

`ep43-before/00-approach-before.png`; `ep43-after/00-approach-start.png`, `01-bridge.png`, `02-courtyard.png`, `03-bridge-crop.png`, `art-sequence.gif` (3 frames). Actual-input walk.

## Performance / tests

Landscape nodes 402 (from 313); terrain texture generated at runtime; draw-call/frame-time not measured. Environment smoke passes; full verifier pending.

## Fresh

Fresh 43a still reads a well-lit model of a courtyard: no horizon/sky, flat plane beyond, hard terrace seam, vacant centre, generic/repeated architecture, enemies not readable without labels, and the bridge far side unresolved.

## Engineering conditions repaired

- Refuge relocated outside the gatehouse tower/lintel and seated on terrain.
- Buried talus removed.
- Cliff boxes moved outside bridge footprint.
- Terrain normals derived from heightfield slopes.
- Noise texture cached statically; tree crown materials shared; boss-east conifers pruned.
- Smoke normal check accepts true up-facing slope normals.

## Limits

No local modeling tool; primitive-derived assets; box cliffs; repetitive woodland; generic regional identity; restoration unchanged; no human qualification; fresh/engineering pending.

## Receipt

- Parent `a398b88`; code/verifier `f5e8585`.
- Atlas main `19a7c5a` / origin `6aa20c8` preserved.
- OhMyGame PR pending.
