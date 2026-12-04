# Episode 36 — Expressive Character Identity

**Status:** local candidate on `feat/episode-36-companion-identity`, from Episode 35 docs `11ce3e2`. Code `39a3c7f`. Not canonical, not pushed.

## Files

- `game/scripts/visual/companion_personal_visual.gd` — original procedural personal layer for Sigrid/Eira; head/hair, clothing masses, equipment, held tools.
- `game/scripts/visual/character_visual_catalog.gd` — hides Sigrid's Barbarian hat/head and Eira's Mage hat; keeps the existing body/Job profiles.
- `game/scripts/visual/actor_visual.gd` — attaches the personal layer, exposes `set_companion_moment`; does not touch gameplay.
- `game/scripts/world/companion_hearth_moment.gd` — bounded presentation on the existing Hearth L; staging, props, nameplates, lines, camera retarget, interruption.
- `game/scripts/world/larkspur_morning_circuit.gd` — calls the moment only for the primary Hearth interaction.
- `game/scripts/fixed_isometric_camera.gd` — `set_presentation_target` for the bounded moment; caller restores the player target.
- `game/larkspur_commons.tscn` — moment node; Hearth camera focus 5.4/6.8/5.4 FOV48.
- `tests/smoke_ep36_companions.gd` — contract for personal layer, held tool, staging, cancellation, AI restore, Job continuity, reentry, no duplicate actors.
- `scripts/verify.ps1` / `.sh` — registered Episode 36 smoke.
- `docs/assets/ep36-before/`, `ep36-after/`, `ep36-fresh-player/`, `ep36-closure/`.

No new Saga, relationship currency, companion progression, persistence authority, NPC scheduler, voice or combat mechanic.

## Personal layer

`CompanionPersonalVisual` builds boxes/cylinders/spheres/torus meshes with plain StandardMaterial3D. It is a child of the KayKit model, inherits its scale, and does not add collision.

- **Sigrid:** hidden class hat/head; own skin face, eyes, nose, auburn hair cap/fringe, braid links; shoulder mantle, high collar, split coat panels/hems, route belt/buckle, back-left map case and brass cap, route badge, boot cuffs; held folded route map at `handslot.l`.
- **Eira:** hidden Mage hat; white hair bun, spectacles; ochre scarf and falling tail, apron/hem, shoulder satchel/flap/strap, record tube/cap, ink fingertips; held notebook/page/pencil at `handslot.l`.

The existing body, Job equipment/weapons, animations, Combatant, JobRuntime, AbilityExecutor and controller are untouched. A Job change keeps the personal layer (`smoke_ep36`).

## Hearth moment

Triggered only by the existing primary Hearth L. Conditions:

- both companions present and `ai_enabled`; otherwise no staging;
- player within 7 units of the table;
- no combat lock.

Sequence:

1. Safely disable AI for both and stage at table-side marks, facing the table.
2. Retarget the existing `FixedIsometricCamera` to a table marker (bounded presentation); show table route strip/incident ledger, nameplates and two lines.
3. At 4.5–6.4 s swap to the second exchange.
4. Finish at 9 s, or cancel on player departure beyond 8.5 units or a hostile within 13 units.
5. Hide props/labels, restore personal moment and AI following, restore the camera target to the player.

No player input lock; the player can leave at any time. No roster/History/profile writes. A human-controlled companion is never moved because the moment refuses unless both `ai_enabled`.

## Displayed conduct

- Sigrid: route exposure (“East span is holding water.”), operational closure (“Close it before the next convoy.”), map and route case in use.
- Eira: pattern recognition (“Three reports agree. That is a pattern.”), preservation (“I will write it once, for the next steward.”), notebook in use.
- Relationship: complementary judgments, no Guardian address, no command hierarchy.

## Evidence and tests

- Baseline: `docs/assets/ep36-before/00-hearth-before.png`, `01-table-before.png`.
- After: `docs/assets/ep36-after/00-hearth-moment-a.png` … `03-moment-before-camera.png`, `04-sigrid-eira-names.png`, `05-table-crop.png`, `hearth-moment.gif`.
- Episode 35 closure: `docs/assets/ep36-closure/00-hearth-porter-final.png`, `01-brambleback-rest-final.png`.
- Fresh: `docs/assets/ep36-fresh-player/` (36a/36b; 36c added when available).
- Targeted tests: `COMPANION_IDENTITY_RELATIONSHIP_SMOKE_OK`, `EP32_HOMECOMING_SMOKE_OK`, `EP33_PRODUCTION_SMOKE_OK`, `EP34_BRAMBLEBACK_SMOKE_OK`, `EP36_COMPANION_IDENTITY_SMOKE_OK`.
- Full verifier `VERIFY_OK` at `d1a45c1`, `WORKTREE_DIRTY=false`.

## Limits

- Shared KayKit body; personal identity is overlay/staging, not a bespoke rig.
- Minimal faces/hands; contact and exact tools are small at native distance.
- The Hearth moment is a posed tableau with short lines; the camera retarget is a bounded presentation and should not be the only ordinary view.
- No combat capture; Job continuity tested only for Sigrid/vanguard.
- No new audio; no human qualification; no performance measurement of the personal meshes.

## Receipt

- Code `39a3c7f`; parent `11ce3e2`; worktree clean after final commit.
- Atlas local main `19a7c5a`, origin main `6aa20c8`; preserved.
- OhMyGame PR: Episode 36 pilot/implementation/evidence/knowledge.
