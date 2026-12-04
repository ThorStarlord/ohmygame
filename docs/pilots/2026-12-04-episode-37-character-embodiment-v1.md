# Episode 37 Pilot — The Body That Carries the Person

**Code:** `feat/episode-37-character-embodiment`, branched from Episode 36 documentation pin `de53b9a`. Episode 37 code `379f72e`.
**Status:** local candidate; not canonical, not pushed. Full verifier `VERIFY_OK` at `1fc5254`, `WORKTREE_DIRTY=false`.

## Mission

Can an autonomous creative developer make a character's identity remain coherent and expressive throughout the actual movement and conduct of that person?

## Recovered foundation

Episode 36 was recovered at `de53b9a`, code `39a3c7f`, verifier `d1a45c1`, `VERIFY_OK`, clean. The original Episode 36 findings were treated as specific defects:

- personal clothing fixed to the model root;
- Sigrid's replacement head undersized;
- Eira's hair bun inside the Mage head;
- facial/hand expression minimal;
- native recognition dependent on names/tools/HUD;
- Hearth moment predominantly a posed tableau;
- final table anchor, staff stow and authority guard not independently re-observed;
- no combat presentation;
- no performance measurement.

Episode 36's own receipt history was preserved; its earlier negative observations were not rewritten.

## Actual rig baseline

The shared KayKit skeleton has 41 bones. The relevant rest-global positions are:

- hips `0.406`, chest `0.973`, head `1.241` (local model).
- `Barbarian_Head`/`Mage_Head` mesh AABB width ≈ `1.085`; body width ≈ `0.82`.
- Sigrid's first personal face was `0.31` wide, Eira's hair bun `0.225` wide and centred inside the head.

The Episode 36 personal layer was a direct child of the model, so the head, hair, mantle, coat, satchel and boots stayed fixed while the skeleton animated underneath.

## Selected approach

**Repair and selectively adapt the existing KayKit rig**, not a new character-model program:

- Keep the existing bodies, Job equipment, animation set and controller.
- Hide the class-specific Barbarian/Mage heads/hats.
- Build personal head/face/hair at coherent scale.
- Group the personal parts into **HeadIdentity / ChestIdentity / HipsIdentity**.
- Attach each group with `BoneAttachment3D` and `reparent(..., true)` to bones `head`, `chest`, `hips`, preserving authored world alignment so the parts then follow actual bone motion.
- Keep the held map/notebook on `handslot.l`.
- Raise party visual scale to `0.92` (already from the Episode 36 repair).

No external assets were added; the personal geometry remains original procedural low-poly meshes. Kit license/provenance unchanged (KayKit, already in the repository).

## Head and proportion repair

- **Sigrid:** hidden Barbarian hat/head; own neck, face (`0.54` world wide), eyes, nose, auburn hair cap/fringe and braid. The previous `0.31`-wide pinhead is gone.
- **Eira:** hidden Mage hat **and** Mage head; own neck, face, eyes, white hair back/bun and spectacles. The bun is now outside the head volume rather than intersecting it.
- Both retain a coherent adult silhouette against the `0.82`-wide body; heads are no longer oversized eggs or tiny masks.
- Clothing masses remain: Sigrid's mantle/coat/route case/badge/belt/boots; Eira's scarf/apron/satchel/record tube/ink fingers.

## Skeletal movement

`HeadIdentity`, `ChestIdentity` and `HipsIdentity` are now children of bone attachments. The smoke test:

- asserts each group's parent is a `BoneAttachment3D`;
- asserts Sigrid's face width is at least `0.4`;
- plays `Running_A` and asserts the face's global position moves more than `0.01` with the skeleton.

Held tools remain on the hand bone. Combat visibility of Eira's staff is restored outside the ordinary moment.

## Hearth ordinary conduct

The table is anchored to the real morning table (`z=11.0`, top `y=0.81`); companions stage north of it and settle against its collision near `z=9.9`; props sit on the tabletop.

The exchange now has a small conduct sequence:

1. **2–4 s:** Sigrid holds the folded route map over the strip (`show_map`); Eira writes in the notebook (`write`).
2. **4.4 s:** both actors turn toward each other; their head groups look toward the other; Eira keeps the notebook raised and writing.
3. **4.5–6.4 s:** the second lines exchange while they face each other.
4. **6.6 s:** both turn back to the table; Sigrid gives a small nod; Eira keeps writing.
5. **9 s:** tools stow, AI/camera/rotations restore.

The exchange remains authored ordinary work, not a new dialogue/relationship system. No state is written.

## Authority

The moment still refuses unless both companions are present, free-AI, in **FOLLOW** with no focus/protect target. It saves/restores actor rotations and camera target; it cancels on player departure or hostile proximity. Episode 36's tactical-authority guard is preserved.

Combat uses the existing `CompanionController`/`JobRuntime`; no damage, cooldown, threat, AI priority or balance change. A probe spawned two reavers near the Hearth (not an encounter-authority route) and captured the personal identities during real AI combat at `docs/assets/ep37-after/03-combat.png`.

## Performance

Measured on this machine in the Hearth scene:

- personal layers visible: **1337** draw calls;
- head/chest/hips hidden: **1175** draw calls;
- **+162 draw calls** for ~30 personal meshes across two companions;
- 776 scene nodes.

This is a meaningful cost, not a negligible one. The identity is perceptible, but the next production pass should reduce mesh/material count or merge static components where that does not cost expression.

## Evidence

- Before: `docs/assets/ep37-before/00-hearth-before.png`, `01-heads-before.png`, `02-36b-side-before.png`, `03-36c-final-before.png`.
- After: `docs/assets/ep37-after/00-hearth-working.png`, `01-hearth-mutual.png`, `02-hearth-settled.png`, `03-combat.png`, `04-mutual-crop.png`, `hearth-conduct.gif`.
- Episode 36 closure: `ep37-closure/`.
- Combat is a spawned-hostile probe, not a full encounter.

## Fresh and independent recheck

The first independent engineering and fresh-player subagents failed before returning.

**Fresh 37b (after the final build):** readily identified Sigrid by the SIGRID tag and a coherent brown bob, pale face, green tunic and chest strap; the head sat flush with no neck gap, though deliberately oversized. Eira was only a cream-hooded back at the side table: face, hair, hands and tool unreadable. Across a ~4 s still pair and the 9.5 s end frame, **neither companion changed head orientation, gesture or stance toward the other**; the two barks played independently and the nameplates floated well above the speakers. This contradicts the intended mutual turn, so the mutual-attention claim is **not independently confirmed**. A replacement engineering recheck did not return before closure; **no finding-specific independent engineering recheck exists**.

## Limits

- The KayKit body remains the base; identity is integrated overlay, not a bespoke skinned character.
- Faces are simple geometry; hands/contact remain approximate.
- The Hearth exchange is a short authored sequence, not full conversational animation.
- Combat continuity is a visual survival check under spawned reavers, not a complete encounter.
- +162 draw calls is a real cost.
- No human visual, auditory, attachment or comfort qualification.

## Receipt

- Branch `feat/episode-37-character-embodiment`; worktree `H:\GithubRepositories\atlas-ep37`
- Code `379f72e`; parent Episode 36 docs `de53b9a`
- Full verifier `VERIFY_OK` at `1fc5254`, `WORKTREE_DIRTY=false`
- Atlas local main `19a7c5a`, origin main `6aa20c8`; preserved
- OhMyGame PR pending
