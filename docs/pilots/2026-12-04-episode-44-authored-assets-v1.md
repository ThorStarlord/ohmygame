# Episode 44 Pilot — Artistic Production Capability Development v1

**Tool:** Blender **4.5.5 LTS** (build 2025-11-18), official portable Windows x64 ZIP from `https://download.blender.org/release/Blender4.5/blender-4.5.5-windows-x64.zip`; SHA256 `0674f9ce87d65d35015645a24dd0a3221f93b95d81a5b2be72c49991f32f23af`; extracted to `H:\GithubRepositories\.tools\blender-4.5.5\blender-4.5.5-windows-x64\blender.exe`. Not committed.

**Status:** local candidate from Ep43 `d3956ab`; not canonical, not pushed. Full verifier `VERIFY_OK` at `97bc9ff`, `WORKTREE_DIRTY=false`.

## Capability actually exercised

- Ran `blender.exe --background --factory-startup --python tools/art/author_causeway_assets.py` successfully.
- Authored 4 editable `.blend` sources in `art/source/causeway/` (Godot-ignored through `art/.gdignore`):
  - `causeway_cliff_a.blend`, `causeway_cliff_b.blend` — displaced/decimated icosphere rock masses, faceted, flat-shaded, two variants, moss limited to high upward faces.
  - `causeway_rock_a.blend` — small moss-capped rock.
  - `causeway_refuge.blend` — integrated stone/timber/teal Waykeeper shelter with plinth, floor, back/side walls, posts, lintel, roof, shelf, crates, board and lantern.
- Exported GLB + rendered 720×520 previews; sources/GLBs/previews retained.
- Integrated `causeway_cliff_a/b.glb` as the ravine cliff family (replacing box walls) and `causeway_refuge.glb` replacing the box refuge; `causeway_rock_a.glb` available but not yet used.
- Runtime does **not** require Blender; Godot imports the GLBs.

## Revisions from actual render

- First cliff was a low round boulder; revised to tall vertical masses with stronger noise/decimation and no random moss triangles.
- First refuge had a detached sloped roof and rear-facing preview; revised to a flat teal roof and rotated the in-game refuge open toward the road.
- Revised assets re-exported and re-imported.

## Integration / authority

- No collision, navigation, gate, encounter, progression, travel, History, Chronos, profile or input changes.
- Authored cliffs/refuge are presentation-only; floor clearance/normal/ridge tests still pass.
- Landscape nodes 357 (down from 376) because two box families were replaced.

## Evidence

`ep44-before/00-approach-before.png` (Ep43); `ep44-after/00-approach-start.png`, `01-bridge.png`, `02-courtyard.png`, `authored-sequence.gif` (3 frames); Blender previews `causeway_*_preview.png`.

## Fresh 44a — capability visible, composition not

Fresh 44a recognized that the cliff is genuinely no longer a box: irregular faceted mass, uneven silhouette, useful enclosing mass at overview. It also found: the bridge frame dominated by one pale rock plane with no span/parapet/far side; the refuge still reads as a literal open-topped box with a clipped flat teal panel; a new courtyard cube reads as placeholder/target; characters largely identified by detached labels; enemies not visible as bodies; no sky/horizon; flat green plane/hard slab edge remains. The after was judged weaker than the before around the mid-ground because the authored cliff/refuge replaced a more authored gatehouse/stall. The authored cliffs were then scaled down and moved outside the bridge, but there is no fresh re-observation of that revision.

## Engineering recheck — NOT SOUND, blockers repaired

Independent engineering found the refuge authored on the wrong Blender axis (roof a vertical panel, ~5.4 m tall in-game), cliffs still cutting the bridge deck and standing 3.88 m above floor, no authored-asset test, dead rock/lamp/shadows and stale docs. Repairs: cube helper now converts (x,height,z) to Blender (x,z,y); refuge re-exported with a horizontal roof; cliffs moved to |x|≈10.2 and scaled to 0.55 height so their tops stay below the deck; lamp repositioned; authored asset metadata + smoke assertions for 40 cliffs, refuge AABB height, and no cliffs near the bridge. No independent recheck of the repairs was obtained.

## Limits

- Geometry remains faceted/low-poly and material-only; no UV textures authored.
- The cliffs read as a pale quarry wall from the Approach and still do not fully resolve the crossing composition.
- Refuge is visible but blank-walled from some angles.
- Fresh 44a pre-repair negative; independent repair recheck pending; no performance measurement.
- Tool/licence: Blender is GPL; original assets authored by this session, no external asset licences.

## Receipt

- Parent `d3956ab`; code/verifier `97bc9ff`.
- Atlas main `19a7c5a` / origin `6aa20c8` preserved.
- OhMyGame PR pending.
