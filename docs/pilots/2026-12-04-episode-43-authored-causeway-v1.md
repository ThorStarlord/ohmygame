# Episode 43 Pilot — Environmental Art Direction and Asset Production v1

**Code:** `feat/episode-43-authored-causeway`, from Episode 42 docs `a398b88` (code `e64df46`).
**Status:** local candidate; not canonical, not pushed. Full verifier `VERIFY_OK` at `bf74c36`, `WORKTREE_DIRTY=false`.

## Recovered foundation

Episode 42 fixed the diagonal floor acne, closed the Ep41 boss-arena/rim/prop blockers, rebuilt a true perpendicular ravine and obtained **`VERIFY_OK` at `e64df46`, clean**. Independent engineering then found and I repaired the new EastRidge camera occlusion, BossGround terrain intrusion, inverted normals and dead floor-covering code; the clean verifier was rerun at `e64df46`. Fresh 42a still called the result a fragment on a green tabletop.

## Artistic diagnosis

The persistent diorama is **combined**:

- **Composition:** the isometric camera at `(8,10,8)/fov68` looked down onto a nearly level green surface; the ravine was mostly hidden by the deck/shadow and platform edge.
- **Asset:** 120 separately placed trees with a single canopy form, 26 round rocks, blockout architecture with flat materials.
- **Material:** terrain had flat vertex colours; architecture had a single flat stone colour; no surface variation at gameplay distance.
- **Production method:** many individual boxes and props, added incrementally, without one authoritative framing composition.

Asset fidelity alone was not assumed to be the answer; camera framing, composition and a small number of authored forms were selected together.

## Visual target

**Approach-to-Bridge, gameplay camera:** a warm stone road runs between a low Waykeeper refuge on the left and the gatehouse/pylon, then narrows onto a bridge whose dark ravine and rock walls are visible below; mixed pine/broadleaf woodland rises behind, and the road continues toward a distant gate mass.

Foreground: road, characters, refuge. Middle: bridge, ravine cliffs, supports, lamps. Background: wooded ridge and gate silhouette. Subordinate: clutter and small props.

## Production approach selected

**Hybrid authored recomposition**, because no Blender executable was found in PATH or `C:\Program Files\Blender Foundation`, and no external asset acquisition was authorized. Production used:

- GDScript-authored heightfield with explicit UVs, subtle procedural noise texture (ramp 0.72–1.0), indexed materials.
- Three authored tree forms: conifer cone, broadleaf sphere, stacked two-tier conifer, with per-tree colour/height variation and clustered ridge placement.
- Box-authored irregular ravine cliff walls and talus at z=−8/−16, outside the bridge span and below playable floor.
- A Waykeeper route refuge: stone/timber shelter, supply shelf/crates, route board and warm lamp, placed outside the approach footprint.
- A bounded camera change from `(8,10,8)` to `(8,8,8)`, lowering the view to reveal more terrain/horizon and ravine; input remains screen-relative and camera ownership unchanged.
- Stone materials kept flat rather than noisy after a test showed speckled over-contrast.

**Rejected:** more uniform tree count, stone noise at full contrast, a cinematic camera, additional flat green plane, asset-heavy import without local modeling capability.

## Authority

No collision, navigation, encounter, gate, progression, camera ownership, input mapping or restoration state changed. Terrain/cliffs/refuge are presentation-only, outside playable footprints or below floor. Camera offset change is presentation-only; existing screen-relative basis remains.

## Evidence

- `docs/assets/ep43-before/00-approach-before.png` (Episode 42).
- `docs/assets/ep43-after/00-approach-start.png`, `01-bridge.png`, `02-courtyard.png`, `03-bridge-crop.png`, `art-sequence.gif` (3 frames).
- Actual-input Approach→gate→Bridge→Courtyard walk.
- No frame-time measurement; landscape nodes 402 (from 313).

## Fresh 43a — still a model of a courtyard

Fresh 43a recognized real gains: a lower camera, warm directional key, long soft shadows, varied conifer/round treeline, lit gatehouse, teal accents and a bridge view that reads as dusk architecture. It still called the result a well-lit *model* of a courtyard, not a place in a landscape: no horizon/sky, flat green plane beyond the terrace, hard bevel/black seam, vacant centre, props as isolated islands, no functional door/stairs/gate/cart/well, four architectural vocabularies, identical repeated panels/ornaments, and enemies that read as pale sacks or rubble without labels. The bridge’s far side and what it crosses remain black fill.

## Engineering recheck — SOUND WITH CONDITIONS

Independent engineering confirmed no blocking collision/navigation/authority defect and preserved screen-relative input, but found major presentation conditions: the refuge intersected the gatehouse tower/lintel and floated; all 20 talus boxes were buried; the terrain noise caused a ~110 ms per-load first-frame hitch; trees were 88 placed, not 120; normals were all +Y; camera edge occlusions (boss-east conifer, courtyard-east arcade lintel) appeared; smoke did not cover the new work.

Repairs: refuge relocated to x=-8.6,z=9 outside the tower and seated on terrain; buried talus removed; cliff boxes moved outside the bridge footprint; terrain normals derived from the heightfield; noise texture statically cached and tree crown materials shared; boss-east conifers pruned; smoke normal check now accepts true up-facing slope normals. The ~110 ms first-load texture generation was not re-measured; no independent recheck of the repairs was obtained. Camera edge occlusions remain a minor limitation.

## Limits

- No local modeling tool; authored meshes remain primitive-derived, not production sculpts.
- Trees are varied but still low-poly and clustered with visible repetition.
- Ravine cliffs are box segments, not authored rock forms; the bridge still reads partly as a stage pier.
- The larger Lantern Vale regional identity remains generic.
- No same-place restoration production.
- No human qualification; fresh 43a negative; independent repair recheck pending.

## Disposition

**PARTLY.** The composition now has a lower camera, a visible Waykeeper refuge, mixed woodland, ravine cliff walls and subtle terrain material variation. Whether this is enough to stop reading as a diorama is unproven.

## Receipt

- Parent `a398b88`; code/verifier `bf74c36`.
- Atlas main `19a7c5a` / origin `6aa20c8` preserved.
- OhMyGame PR pending.
