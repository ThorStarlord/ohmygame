# Episode 38 — Character Foundation Development

**Status:** local candidate on `feat/episode-38-character-foundation`, from Episode 37 docs `f229b60`. Code `5a155c4`. Not canonical, not pushed.

## Files

- `game/scripts/visual/companion_personal_visual.gd` — corrected bone attachment; simplified personal meshes.
- `tests/smoke_ep36_companions.gd` — added head-offset assertion.
- `tests/play_ep38_combat.gd` — spawned-reaver combat capture.
- `tests/measure_ep37_performance.gd` — draw-call measurement.
- `docs/assets/ep38-before/`, `ep38-after/`.

No new assets, systems, persistence, quests, mechanics or scheduler.

## Root cause

Episode 37's `_attach_group` assigned `attachment.global_transform = group.global_transform` while the group origin was at the model root, then `reparent(..., true)`. That moved the BoneAttachment to the model root and kept the group's children at model-space heights, so face/mantle/coat appeared one bone-height above the body.

This reproduced in the delivered `f229b60` build. It was not stale evidence or animation timing.

## Repair

```
bone_rest = skeleton.get_bone_global_rest(bone).origin
group.reparent(attachment, false)
group.position = -bone_rest
```

- Head face offset: Sigrid 0.377, Eira 0.349.
- Chest mantle offset: Sigrid 0.356.
- Hips coat offset: Sigrid 0.404.
- Held tools remain hand-bone attached.
- No duplicate personal roots.

## Test change

The smoke now computes `skeleton.global_transform * get_bone_global_pose(head).origin` and asserts the face is within 0.65 units. This directly detects the Episode 37 double offset. Default and fixed-fps runs pass.

## Simplification

Removed boot cuffs, buckle, map/record caps, ink fingertip, spectacle lenses and separate braid links; one braid tail remains.

Draw calls: **1337 → 1286** visible, hidden **1175**, delta **+162 → +111**. Nodes 776 → 765.

## Evidence

- Before: `ep38-before/00-hearth-separated.png`, `01-separation-crop.png`, `02-combat-before.png`.
- After: `00-hearth-coherent.png`, `01-hearth-working.png`, `02-mutual-attention.png`, `03-mutual-settled.png`, `04-combat-coherent.png`, `05-coherent-crop.png`, `hearth-coherent-motion.gif`.
- Combat is a spawned-reaver probe, not an official encounter route.

## Hearth

Real table anchor; mutual turn at 4.4 s, head/tool gestures, return at 6.6 s. The prior failure to observe the turn is attributed to timing/occlusion plus the earlier displaced head; fresh confirmation pending.

## Verification

- `smoke_ep36_companions` at default and `--fixed-fps 60`: `EP36_COMPANION_IDENTITY_SMOKE_OK`.
- Full verifier `VERIFY_OK` at `2019571`; final pivot/label head `5a155c4` has its own exact-head verifier.
- Fresh 38a confirmed body coherence; labels were detached and no mutual turn was observed. Labels are now actor-anchored and lowered; mutual attention still not independently confirmed. Engineering recheck: SOUND WITH CONDITIONS, then pivot/label repairs (no second recheck).

## Limits

- Shared KayKit body; simple faces/hands.
- +111 draw calls.
- Combat probe only.
- No human qualification.
- Fresh/independent recheck pending.

## Receipt

- Code `5a155c4`; parent `f229b60`.
- Atlas local main `19a7c5a`, origin main `6aa20c8`; preserved.
- OhMyGame PR pending.
