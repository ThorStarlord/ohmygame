# Episode 51 — Causal Combat Feedback v1

**Status:** retained episode candidate, **macro-causal exchange achieved with conditions**. Not canonical, not pushed.

The courtyard exchange is now readable as:

1. Bombardier `THROW` → filled area disc under the player.
2. Bulwark `LINE` → directional rectangle from the Bulwark.
3. Player evade executes; the disc is left behind and the Bombardier area resolves with **0 targets hit**.
4. Bulwark line resolves with **1 target hit for 16**; HP drops 100→84 and the screen flashes red.
5. The area's outcome is a small pale ring at the old centre, not a damage burst.

Fresh observation calls this a **recognizable causal exchange at the macro level**. It is not a fully readable tactical instructor: source-to-warning is label/geometry-based, neither warning has a legible countdown, the evade is only weakly perceptible, and the two resolutions are ~87 ms apart.

## Verified entry state

- Workspace: `H:\GithubRepositories\atlas-ep51` (isolated continuation from Ep50 `6ffe508`).
- Runtime at entry: `179fb3d`; game tree identical to the Ep50-verified runtime.
- Ep50 full verifier: `VERIFY_OK` at `42a3fac`.
- Ep50 disposition accepted: warning existence/extent improved; causal exchange not achieved.
- Worktree was clean; unrelated candidates preserved.

## Recovered authority

- Area strike: `enemy_actor.gd` creates `PrototypeAreaStrike` with Bombardier `(radius 2.0, delay 1.35, damage 16)` and `source_actor = self`; radius/delay/damage/targeting unchanged.
- Line strike: Bulwark `(width 3.2, length 3.8, delay 0.8, damage 16)`; unchanged.
- `Combatant.take_damage` applies multipliers, consumes barrier, then health. The returned value is health damage; barrier absorption is measured by the caller.
- Player evade: `Input.is_action_just_pressed("evade")` + `spend_stamina(25)`; impulse 10, deceleration 34, walk 5.5 m/s. The new `evaded` signal fires only inside that paid branch.
- Warning and resolution already shared the strike's own `delay_seconds`; no authority change was made.

## Corrected diagnosis

The Ep50 16-point loss at t=492 ms did not come from the Bombardier area. In the retained Ep51 run:

- Area outcome: `[0 hits, 0 applied, 0 absorbed]` at t=13384.
- Line outcome: `[1 hit, 16 applied, 0 absorbed]` at t=13451.
- HP: 100 at frame 35, 84 at frame 37; no other HP change.
- The red screen flash fires from actual `Combatant.health_changed` on the player.
- The player executed an evade (stamina cost, `evaded=1`, displacement 4.26 m) and the disc was left behind.

This separates:
- correct overlapping attacks,
- executed avoidance without readable feedback,
- actual line damage,
- the area's harmless detonation.

The earlier 8-point losses in other runs were Reaver melee, not the area.

## Retained changes

- `area_strike.gd`
  - `resolved(hit_count, applied, absorbed)` from actual target evaluation.
  - Outcome-aware impact: no-hit pale/gold small ring, mitigated blue, harmful orange burst.
  - Larger, brighter projectile/source glow.
  - Per-strike warning remains bound to `delay_seconds`; reticle descent and area progress.
- `line_strike.gd`
  - `resolved(...)` from actual hit evaluation.
  - Moving sweep over the strike's own delay; white pre-resolution state attempt.
  - Hit flash placed at the first actual hit position; outcome colours.
- `player_controller.gd`
  - `evaded(direction)` signal only when the paid evade executes.
- `combat_presentation.gd`
  - Evade cyan screen flash and ground ring/streak.
  - Player-damage red screen flash driven by actual health loss.
  - Source cue sync from live strikes (`THROW`/`LINE`), including when the first action signal was missed; cue cleanup.
  - Enemy marker beacons shortened to reduce clutter.
- Tests
  - `tests/diag_ep51_exchange.gd`: isolated single-Bombardier diagnostic; actual evade, displacement, area miss.
  - `tests/play_ep51_exchange.gd`: recording starts before pack commitment; per-frame health/barrier/positions/camera; source/strike metadata; asserts evade, area miss, line hit and displacement.

## Evidence

- Run: `docs/assets/ep51-after/2026-12-06T09-01-32/`.
- 61 native 1280×720 stills in `frames/`; `causal-native.gif` and `causal-crop.gif` are downscaled/cropped derivatives.
- Capture 22.9 fps, prepared courtyard entry at `(0, 0.9, -20)`.
- Frames 0–1 are pre-pack; pack starts at frame 2; the first area is observed at frame 2.
- Inputs: actual `evade` + `move_up` when the first authoritative area appears; held 20 frames.
- Outcome: area 0 hits; line 1 hit / 16 applied; HP 100→84; evade displacement 4.26 m; stamina cost observed.
- [native GIF](H:/GithubRepositories/atlas-ep51/docs/assets/ep51-after/2026-12-06T09-01-32/causal-native.gif), [frame 0](.../frame-0.png), [frame 2](.../frame-2.png), [frame 20](.../frame-20.png), [hit frame 37](.../frame-37.png), [frame 50](.../frame-50.png).

## Fresh recognition

Fresh observer on the retained run (without docs/source):

- **Macro-causal exchange: yes.** "Telegraph → leave the disc → throw misses; second telegraph → line fires → −16 + flash."
- **Warning:** large filled area and directional rectangle are unmistakable; source tags `THROW`/`LINE` are visible.
- **Source:** partly. Bulwark→line is strongest (geometry + label); Bombardier→disc is label/inference only, with no visible throw or projectile.
- **Timing:** no legible countdown on either warning; the white pre-impact attempt is not perceptible. The two resolutions are close (~87 ms), so attribution can still slip to the wrong attack.
- **Response:** evade executes and the player ends outside the disc; the cyan flash is visible, but the dodge silhouette is weak.
- **Outcome:** line hit + red screen flash + HP are understandable; the area's silent fizzle is ambiguous (miss vs cancel).
- **Baseline:** substantially clearer than the occluded Ep50 baseline.
- **Meaningful improvement:** yes; **fully causal** only at macro level.

## Engineering

Recheck: **SOUND WITH CONDITIONS**.

Sound:
- Outcome signals use actual `take_damage`/barrier deltas.
- Red flash uses actual player health loss, not strike claims.
- Evade signal is inside the paid evade branch.
- Per-strike timers, no shared clock; no combat-authority change.
- Source cues now sync from live strikes and clean up.

Conditions / defects:
- The **pre-impact "white flash" is not delivered**: materials are unshaded, so emission changes do not reach the screen. The claim is withdrawn.
- Area ring **emission** is constant; only albedo/scale are outcome-coded. Claim restricted accordingly.
- Evidence manifest `worktree_dirty:true` is a test bug: `OS.execute` returns `[""]` on a clean tree and `dirty_files` is `[""]`; the runtime tree is clean.
- `source_actor` is an auto-generated node name; `bombardier_action_ms` is -1 because the first action happened before the test connected. Source attribution rests on the live strike identity and `THROW`/`LINE` cues, not that timestamp.
- No Ep51 smoke is registered in `verify.ps1`/`verify.sh`.
- No area-hit path is exercised; only area miss + line hit.
- The area and line resolve ~87 ms apart; a Reaver melee can add an 8-point hit in other runs and confound.

## Verification

- `EP51_CAUSAL_OK` on the retained run; assertions: evade, area miss, line hit, displacement. Health-delta consistency and visible-flash presence are not asserted; no Ep51 smoke is registered.
- `EP50_AREA_PRESENTATION_SMOKE_OK`; EP39/EP40 combat smokes pass.
- **Full verifier `VERIFY_OK` at `e54be3a`, `WORKTREE_DIRTY=false`**; runtime game tree at `21defc9` is the reviewed game tree.
- No human qualification; no performance measurement.
- Native stills are 1280×720; GIFs are derivatives.

## Limits

- Source-to-warning is still label/geometry-based, not a perceptible throw/projectile.
- No legible countdown; the pre-impact flash was not delivered.
- Evade execution is real but its silhouette is weak; the camera cut hides the initial input.
- Area miss is silent; the two effects can still be confused.
- Overlapping orange telegraphs and stacked nameplates remain.
- HUD state (ACTION/STATUS) stays inert during the exchange.
- Prepared entry, not ordinary traversal.
- No human usability/enjoyment claim.

## Repositories

- Runtime `21defc9`; evidence `e54be3a`. Full verifier `VERIFY_OK` at `e54be3a`.
- Not pushed, no Atlas PR, not merged; main `19a7c5a`, origin `6aa20c8`.
