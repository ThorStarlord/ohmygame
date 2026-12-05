# Episode 47 Pilot — The Making of a Fair Copy

**Status:** attempted; **reverted**. Final candidate is Ep46 `6449e00` (runtime code `8426667`). No Episode 47 gameplay change retained. Not canonical, not pushed.

## Entry / inherited recheck

- Entry `6449e00`; runtime code `8426667`; full verifier previously `VERIFY_OK` at `8426667`, clean.
- Focused recheck: authored hall present; columns/lintel absent; hall floor seated at -0.18; HUD detail fits 720p (smoke assertion); player visible in prompt state; route sign visible; x=0 back-wall return cut; orphan shelf lamp absent; `.blend1` removed locally.
- Reading interaction/History/Chronos/copy contracts still pass (`EP29_ARCHIVE_READING_OK`).

## Attempt

A bounded attempt developed:
- `archive_scene_actor.gd`: articulated capsule/box bodies with head/torso pivots, two-bone IK arms, hands, seated reader and standing copyist.
- Five-beat activity loop: examine -> interpret -> transcribe -> compare -> preserve, with damaged original, fair copy, quill/ink and four-copy satchel.
- Test-only east-side inspection camera and five timestamped phase captures.

## Failure

The attempt was **not artistically convincing** and was reverted:

- At ordinary camera distance the actors are ~40–60 px; their arm/document relationships are not perceptible even in a closer inspection.
- The player (Guardian) and Sigrid/Eira occupy the same reading floor; the player occludes the table at the default approach and the companions clutter the foreground.
- The fair copy and original are thin, table-coloured and read as generic slabs; the quill/ink are too small.
- Phase images look effectively static; the five-beat change is not legible at gameplay scale.
- A camera retarget helped inspection but risked breaking player-relative control and was removed.
- No independent/fresh observer judged the attempt; no motion evidence was convincing.

**Decision:** revert `game`/`tests` to `6449e00`. Preserve the attempt evidence under `ep47-attempt/` and this negative record rather than retain a scene that does not improve the player experience.

## Evidence

- `ep47-before/00-reading-room.png` — Ep46 baseline.
- `ep47-attempt/00-workbench.png`, `01-transcribe.png`, `02-compare.png` — attempted activity under test inspection.
- The attempt images are evidence of failure, not a retained candidate.

## Remaining limits

- The Archive still does not show its manuscript work without HUD explanation.
- Character foundation and perceptual scale are the demonstrated blockers, not another architecture/prop pass.
- No final-revision independent observation, no human qualification, no performance measurement.

## Disposition

**NOT ACHIEVED / REVERTED.** The attempt produced useful negative evidence and a small articulated-actor prototype, but no retained scene. Do not claim activity recognition.

## Next responsibility

**Character embodiment and perceptual scale** (or a bounded scene-presentation study) is warranted before another Archive activity attempt. The next scene must first establish that two distinguishable workers and their documents are readable at ordinary camera scale, then add the copying sequence.

## Receipt

- Runtime reverted to `6449e00` / `8426667`.
- Atlas main `19a7c5a` / origin `6aa20c8` preserved.
- OhMyGame PR pending.
