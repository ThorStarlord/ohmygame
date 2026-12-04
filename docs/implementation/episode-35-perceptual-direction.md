# Episode 35 — Perceptual Direction and Integrated Audiovisual Identity

**Status:** local candidate on `feat/episode-35-perceptual-direction`, from Episode 34 docs `303c274`. Code `0871e8f`. Not canonical, not pushed.

## Files

- `game/scripts/world/mossbell_ordinary_practice.gd` — yard recomposition, subject pad/fill, label removal, side-on animal, trough/handler/rest move.
- `game/mossbell_day.tscn` — focus 7.0/8.7/7.0 FOV58, HUD 480 px.
- `game/scripts/world/hearth_commons_morning.gd` — porter at (6.1,8.5), three-quarter camera-facing orientation.
- `game/larkspur_commons.tscn` — focus 7.2/9.2/7.2 FOV56.
- `docs/assets/ep35-before/`, `ep35-after/`, `ep35-fresh-player/`.

No new assets, state, progress, input action, audio, collision, or persistence.

## Composition

Brambleback yard:
- front fence rail removed; back rail at z=1.1, side posts only.
- animal (12.8,0,3.6), rotation PI/2, scale 1.10; side profile to the fixed camera.
- trough (13.9,3.6), east of the animal; handler (14.8,1.4), behind.
- rest mat (11.4,2.4); measure (11.3,4.5); harness rack (9.2,3.8); water barrel (14.3,2.4).
- subject pad (13.0,3.4) 1.55 radius, no shadow; warm Omni fill (13.2,2.4,3.9), 0.65 energy, no shadow.
- rest label hidden; one state label at (13.0,3.05,3.4); static `BRAMBLEBACK` and `ONE MEASURE` labels removed.
- animal starts west (11.8,3.6), walks ~1.1 east to the trough; rest west and keeps PI/2 side-on; refusal turns -1.25 away from the trough.

HUD: panel 20–480 × 440–696; text/companion/prompt to 464; title 446; body 480–590; companion 596–660; prompt 664–686. Focus 7.0/8.7/7.0 FOV58.

Larkspur: focus 7.6/9.6/7.6 FOV58; porter (5.5,12.2) north of the cart with rotation PI, facing south toward both cart and camera; carried sack moved forward; cart unchanged; HUD/card unchanged. Restored bell at (10.8,0,4.9), west of the animal/trough.

## Preservation

`PrototypeJourneyStatus`, History, consequences, travel, companions, Chronos, profile, feeding/refusal session state and combat/encounter topology are untouched. No collision objects added. `M` remains `item_refine_quality`; Mossbell uses F9.

## Evidence

- Before: `docs/assets/ep35-before/00-brambleback-yard.png` … `04-hearth-porter.png`.
- After: `docs/assets/ep35-after/00-brambleback-yard.png` … `06-hearth-porter.png`.
- Fresh: `docs/assets/ep35-fresh-player/` (35a Mossbell; 35b Hearth pre-porter).
- Motion: the current Episode 34 motion GIFs remain the only motion sequence; Episode 35 did not regenerate them after recomposition.
- Audio: unchanged from Episode 34; captures remain in `docs/assets/ep34-audio/`. No listening.

## Verification

- `smoke_ep33_production`, `smoke_ep34_brambleback`, `smoke_ep31_mossbell_civic`, `smoke_ep32_homecoming` pass locally.
- Full verifier: `VERIFY_OK` at `a94a7cf`, `WORKTREE_DIRTY=false`.
- No new performance measurement; the composition removes foreground rails/posts and does not add costly geometry; the Omni fill is shadowless.

## Limits

The animal's head/legs/harness still merge at 1280×720; six-leg count remains weak. Feeding contact is subtle. The final porter orientation and 480/464 HUD were not independently observed after the repair. An independent creative critic found the resting rotation, duplicate labels, 504 px text width and first porter no-op; all were repaired. No human visual or audio qualification.

## Receipt

- Code `0871e8f`; docs/evidence `a94a7cf` (receipt commit follows); parent `303c274`; worktree clean; `VERIFY_OK`.
- Atlas local main `19a7c5a`, origin main `6aa20c8`; preserved.
- OhMyGame PR pending.
