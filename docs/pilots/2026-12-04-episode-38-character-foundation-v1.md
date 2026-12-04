# Episode 38 Pilot — Coherent Moving Bodies

**Code:** `feat/episode-38-character-foundation`, branched from Episode 37 docs `f229b60`. Episode 38 code `5a155c4`.
**Status:** local candidate; not canonical, not pushed. Full verifier `VERIFY_OK` at `2019571`; final pivot/label head `5a155c4` with its own verifier.

## Mission

Establish a coherent character-production foundation: two recognizable people who appear and move as physically coherent bodies rather than collections of animated components.

## Reproduced defect and root cause

Episode 37's committed stills showed heads floating well above bodies. The defect reproduced at `f229b60`.

`_attach_group` created a `BoneAttachment3D`, then set:

```
attachment.global_transform = group.global_transform
group.reparent(attachment, true)
```

The personal group's origin was at the model root, not at the bone. That assignment moved the **attachment itself** to the model root; `reparent(..., true)` then kept the group at the model root. The group's authored child positions (face y=1.65, mantle y=1.36, coat y=0.78) were therefore added **above the bone**, not relative to it: the face landed at roughly `head_bone + 1.65` instead of `head_bone + 0.4`.

**This was a double-offset transform bug, not animation timing, stale evidence, or scale alone.**

The Episode 37 smoke passed because it checked:
- node existence,
- `BoneAttachment3D` parent,
- face width,
- nonzero displacement under `Running_A`.

It did **not** check the face's offset from the head bone, so a face floating a bone-height above the body passed.

## Fix

`_attach_group` now:

```
bone_rest = skeleton.get_bone_global_rest(bone).origin
group.reparent(attachment, false)
group.position = -bone_rest
```

The attachment keeps its bone transform; the group origin moves to the bone-rest origin, preserving the authored model-space positions. No global overwrite.

Measured offsets after repair:

- Sigrid face → head bone: **0.377**
- Sigrid mantle → chest: **0.356**
- Sigrid coat → hips: **0.404**
- Eira face → head bone: **0.349**

The before/after crops show the head sitting on the neck/shoulder line instead of floating.

## Regression strengthening

`smoke_ep36_companions` now asserts the face is **within 0.65 world units of the head bone**, in addition to bone parents, face width, and `Running_A` displacement. Both default and `--fixed-fps 60` pass. This is the check that would have caught the Episode 37 defect.

## Simplification

Removed perceptually negligible personal meshes:

- boot cuffs (2),
- belt buckle,
- map-case cap and record-tube cap,
- ink fingertip,
- Eira's spectacle lenses (2),
- four separate braid links replaced by one braid tail.

Performance in the Hearth scene:

- Episode 37: 1337 visible / 1175 hidden = **+162** draw calls.
- Episode 38: 1286 visible / 1175 hidden = **+111** draw calls.

Same identity, fewer fragments, still a real cost. Draw calls are not frame time.

## Motion evidence

- `docs/assets/ep38-after/hearth-coherent-motion.gif` — coherent staging through the first exchange.
- `docs/assets/ep38-after/00-hearth-coherent.png` — heads attached.
- `docs/assets/ep38-after/04-combat-coherent.png` — spawned-reaver combat: Eira's head/body/staff and Sigrid's head/body stay together during tactical motion.
- Combat is a probe, not a completed encounter route.

## Hearth mutual attention

The Episode 37 turn was investigated. The actor-turn code was not overwritten by the companion controller; the earlier failure to observe it was likely timing/occlusion plus the head displacement dominating the image. After the alignment repair:

- 2–4 s: Sigrid holds the route map; Eira writes.
- 4.4 s: both actors turn toward each other; head groups orient.
- 4.5–6.4 s: second exchange while facing.
- 6.6 s: return to table; Sigrid nods; Eira writes.
- `docs/assets/ep38-after/02-mutual-attention.png` is the 5 s frame.

**Fresh 38a** saw coherent bodies: heads sat in the collars, the straw hat, white bun, coat, straps and ledger conformed to the torso; no detached heads or floating clothing. But it could not attach the SIGRID/EIRA labels to bodies: the labels sat at fixed marks over empty ground, and it saw no mutual turn across 8–10 s. The label placement was then changed to follow each actor's head every frame, and lowered to head height (`00-q5.png` at 5 s shows the second exchange and both labels near their bodies). The mutual turn remains unconfirmed by a fresh observer.

## Authority and scope

- No new Saga, quest, relationship system, persistence, combat mechanic or scheduler.
- Moment still refuses HOLD/FOCUS/PROTECT and human-controlled companions; restores rotations, camera, AI, tools.
- Existing companion, Job, roster, History, Chronos, profile authorities preserved.
- No external assets; KayKit provenance unchanged; original procedural personal geometry.

## Fresh and independent qualification

- **Fresh 38a:** body/head/hair/clothing coherence **confirmed**; no separation. Nameplates were detached and no mutual turn was seen. Label anchoring repaired after the observation; mutual attention still not independently confirmed.
- **Engineering recheck 38:** in progress at the time of this draft; result recorded in the final receipt. If it does not return, that is an explicit limitation, not a SOUND verdict.

## Limits

- Shared KayKit body; simple faces/hands.
- Eira's ordinary read still depends on tags/tool; fresh confirmation pending.
- Combat probe only.
- +111 draw calls unoptimized.
- No human qualification.

## Receipt

- Code `5a155c4`; parent `f229b60`
- Full verifier `VERIFY_OK` at `2019571`; final pivot/label head `5a155c4`
- Atlas local main `19a7c5a`, origin main `6aa20c8`; preserved
- OhMyGame PR pending
