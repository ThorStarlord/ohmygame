# Episode 37 — The Body That Carries the Person

**Status:** local candidate on `feat/episode-37-character-embodiment`, from Episode 36 docs `de53b9a`. Code `379f72e`. Not canonical, not pushed.

## Files

- `game/scripts/visual/companion_personal_visual.gd` — rebuilt personal layer with head/chest/hips groups, bone attachment, coherent head/hair scale, held tools, gestures.
- `game/scripts/visual/actor_visual.gd` — personal layer added to the model before configuration so bone attachment can preserve alignment; `set_companion_moment`, `set_ordinary_equipment`.
- `game/scripts/visual/character_visual_catalog.gd` — hides Barbarian hat/head and Mage hat/head; party scale 0.92.
- `game/scripts/world/companion_hearth_moment.gd` — mutual turn at 4.4–6.6 s, head gestures, tool gestures, rotation restore, real table anchor.
- `tests/smoke_ep36_companions.gd` — bone-parent assertions, face-size assertion, Running_A face displacement assertion.
- `tests/measure_ep37_performance.gd` — draw-call delta for the personal layers.
- `docs/assets/ep37-before/`, `ep37-after/`, `ep37-closure/`.

No new Saga, quest, relationship system, persistence, combat mechanic, scheduler or character engine.

## Bone integration

`CompanionPersonalVisual.configure` creates `HeadIdentity`, `ChestIdentity`, `HipsIdentity` groups as model-local children, builds the parts, then:

```
BoneAttachment3D.bone_name = "head"/"chest"/"hips"
attachment.global_transform = group.global_transform
group.reparent(attachment, true)
```

This preserves the authored alignment once, then the group follows the animated bone. The held map/notebook remains a `BoneAttachment3D` on `handslot.l`. No personal geometry remains directly on the model root.

Test evidence: group parents are `BoneAttachment3D`; Sigrid face width ≥ 0.4; Running_A moves the face > 0.01 world units.

## Heads and proportions

- Sigrid's Barbarian hat/head hidden; own neck, face, eyes, nose, auburn hair cap/fringe and braid. Face width now ~0.54 world, against a 0.82-wide body.
- Eira's Mage hat/head hidden; own neck, face, eyes, white hair back/bun, spectacles. The bun is outside the head volume.
- The class-specific heads and hats no longer dominate the silhouette. The personal heads are still simple geometry, not a bespoke face rig.

## Hearth conduct

- Real table anchor: `z=11.0`, top `y=0.81`; marks settle near `z=9.9` against the table collision.
- 2–4 s: Sigrid holds the route map; Eira writes.
- 4.4 s: both actors turn toward each other; head groups orient; Eira still writes.
- 4.5–6.4 s: second exchange while facing.
- 6.6 s: return to table; Sigrid nods; Eira writes.
- 9 s: stow tools, restore rotations, camera, AI.
- Authority: both present/free AI/FOLLOW/no focus/protect; cancel on departure/hostile; no profile writes.

## Combat continuity

A probe spawned two reavers near the Hearth and captured the personal companions during real AI combat. The personal heads, clothing and tools remained attached and the staff was visible outside the ordinary moment. This is visual survival under combat, not a complete encounter-authority test. No combat balance or tactical behavior changed.

## Performance

Hearth scene, rendered:

- personal visible: **1337** draw calls;
- head/chest/hips hidden: **1175**;
- **+162** draw calls for ~30 meshes across two companions;
- 776 nodes.

This is a meaningful cost. The identity is perceptible, but mesh/material reduction is warranted in the next production pass.

## Verification

- Fresh 37b recognized Sigrid as coherent but Eira only as a cream-hooded back; it did not see a mutual turn, and reported detached nameplates. The mutual-attention claim is not independently confirmed.
- A replacement independent engineering recheck did not return before closure. The verifier is green; this is not a finding-specific SOUND recheck.
- `smoke_ep36_companions`: bone parents, face size, Running_A displacement, staging, authority, Job/reentry.
- Targeted: companion identity/relationship, Episode 32/33/34, Package 16/17/18.
- Full verifier `VERIFY_OK` at `1fc5254`, `WORKTREE_DIRTY=false`.

## Limits

- Shared KayKit body; identity is bone-attached overlay, not a fully skinned bespoke character.
- Simple faces/hands; table hides lower bodies.
- Hearth remains a short authored sequence.
- Combat probe is spawned-hostile, not encounter flow.
- +162 draw calls unoptimized.
- No human/audio qualification.

## Receipt

- Code `379f72e`; parent `de53b9a`; worktree clean after final commit.
- Atlas local main `19a7c5a`, origin main `6aa20c8`; preserved.
- OhMyGame PR pending.
