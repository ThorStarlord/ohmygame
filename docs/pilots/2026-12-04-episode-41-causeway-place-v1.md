# Episode 41 Pilot — Spatial and Environmental Production v1

**Code:** `feat/episode-41-causeway-place`, from Episode 40 docs `7f125a9` (verifier `ef02f64`).
**Status:** local candidate; not canonical, not pushed.

## Recovered foundation

Episode 40 code `ef02f64`, docs `7f125a9`, `VERIFY_OK`, clean; full First Journey 3/3. Enemy bodies, truthful area/line/hook boundaries, compact readout and the legitimate Approach→Bridge→Courtyard route are retained.

## Selected place

The **Ruined Causeway**: Hearth staging, Approach, Bridge, Courtyard, with the damaged gate and the restored/return layer already present. The bounded production corridor is the Approach/Bridge/Courtyard and their surrounding valley.

## The original limitation

The Causeway was a set of box platforms with tiled floors floating in a black void. There was no visible crossing context, no bridge substructure, no regional material identity, no distant route landmark, and no evidence of maintenance or civilian purpose. The floor also carried dense diagonal stripe artifacts.

## Rendering artifact — actual cause

The stripes were **not** z-fighting from duplicate ground planes. The floor dressing is a `MultiMesh` of thin coplanar tiles whose shadow casters intersect the directional shadow map; with the baked shadow bias/normal bias, this produced stable diagonal shadow acne across the whole floor.

**Repair:**
- Floor dressing `MultiMeshInstance3D.cast_shadow = OFF` (floor tiles no longer self-shadow; characters still cast).
- Directional `shadow_bias = 0.18`, `shadow_normal_bias = 3.0`.
- After: clean floor in the native still (`04-hearth-overview.png`).

## Geography constructed

`causeway_landscape.gd` is presentation-only (no collision):

- A green valley floor at −9 m and two lower shelves, with the playable platforms standing above them.
- Rock cliff faces and moss lips at the platform edges, so the platforms read as built infrastructure above a drop rather than floating slabs.
- A ravine wall band and near/far ridge masses, plus four distant mesas and a far lantern mast.
- Scattered valley rocks and rim tufts (159 instanced small meshes).
- Bridge piers, footings, arch blocks, side refuges and bridge caps beneath the crossing.
- An Approach gatehouse with two towers, caps, teal roofs, retaining walls, lantern posts and a fallen lintel beside the road.
- A Courtyard arcade (left roofed/back-walled, right open columns), inspection house, well, inspection table and low props.
- A tall beacon tower with warm light at the Courtyard's far edge.
- Six warm route lamps at the Bridge and Courtyard approach.

All geometry is original simple mesh construction; architecture uses the existing KayKit-derived material language (warm stone, teal roof, dark timber, warm lamps). No new external assets or licenses.

## Architectural and route identity

- **Approach:** gatehouse towers and retaining walls frame departure; the fallen lintel signals damage without blocking the road.
- **Bridge:** piers/arches and side refuges establish a built crossing; lamps mark the crossing and its continuation.
- **Courtyard:** colonnade, inspection house, well and table suggest a maintained inspection/logistics stop; the beacon is a visible destination.
- **Far route:** the gate mass and far mast give the road a destination silhouette beyond the Courtyard.
- Playable vs non-playable: cliffs and valley are below/outside the existing collision; no new collision was added.

## Lighting and atmosphere

- Background/fog moved from near-black to a deep blue-green night haze; ambient 0.32→0.42; directional light warm 0.6→0.78.
- Warm route/beacon lamps contrast with the cool valley.
- Enemy fill lights and combat readout remain; Episode 40 enemy/telegraph/rules unchanged.

## Evidence

- Before: `docs/assets/ep41-before/00-causeway-before.png` (Episode 40 black void).
- After: `docs/assets/ep41-after/00-bridge-arrival.png`, `01-bridge-contact.png`, `02-courtyard-arrival.png`, `03-courtyard-contact.png`, `04-hearth-overview.png`, `05-place-crop.png`, `traversal-sequence.gif` (4 frames, not continuous motion).
- All after frames are from the actual-input Approach→gate→Bridge→Courtyard walk, not a teleport.
- **Performance:** 548 draw calls with landscape vs 421 hidden = **+127**; 213 landscape child nodes. No frame-time or memory measurement.

## Verification

- `smoke_ep41_environment` asserts the landscape exists, adds no collision, floor dressing is self-shadow-free, and player/camera remain.
- Episode 40 legitimate-route/camera/combat tests still pass; full First Journey 3/3, 0 defeats.
- Full verifier `VERIFY_OK` at `0c0ef08`, `WORKTREE_DIRTY=false`; fresh 41a pre-horizon evidence; engineering recheck pending.

## Engineering recheck — NOT SOUND, blockers repaired

An independent engineering recheck found the no-collision claim mechanically true but the layer not presentation-only in effect: `GateMass` sat inside the live boss arena at `z=-45`, hiding boss/player from the unchanged camera; `RimWest/RimEast` covered playable side strips 0.4 m above the floor, hiding ground telegraphs; scatter Y was 20–22 m above the world; well/table/lintel/lanterns stood inside playable footprints. The first two were spatial-authority/readability blockers.

Repairs: `GateMass/GateCrown` moved to `z=-65`, behind the `z[-61,-43]` boss arena; rim slabs moved outside the ±11 m playable width with their top below floor; well/table/lintel/retaining walls/lanterns moved outside playable footprints; scatter Y corrected to −8.6/−0.3 and sphere proportions fixed. A prepared boss-approach still (`06-boss-sightline.png`) shows no wall across the arena; no independent recheck of the repairs was obtained.

## Limits

- Architecture is simple block construction; it establishes place hierarchy but is not production-detail art.
- The right Courtyard edge still reads as a large tan mass from the Bridge camera.
- The valley is a green shelf/rock composition, not a depicted river; no water authority was invented.
- Restoration is not reworked; the existing return layer remains authoritative.
- No human environmental qualification; no frame-time measurement; +127 draw calls is significant.
- The 4-frame GIF is not continuous traversal evidence.

## Disposition

**PARTLY / PLACE FOUNDATION ESTABLISHED.** The Causeway is no longer a black void and its floor artifact is resolved. The Bridge now has substructure and lamps, the Approach a gatehouse, and the Courtyard an arcade/inspection/beacon hierarchy. The result is a recognizable regional crossing rather than a finished production environment.

## Receipt

- Parent `7f125a9`; code/verifier `0c0ef08`.
- Atlas main `19a7c5a` / origin `6aa20c8` preserved.
- OhMyGame PR pending.
