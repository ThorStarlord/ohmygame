# Episode 50 Pilot — The Readable Encounter

**Status:** PARTIAL retained candidate from Ep48 runtime `f5cc2d2` (Ep49 reverted); not canonical, not pushed.

## Encounter selected

**Courtyard `pack.courtyard` — Bulwark, Bombardier, Reaver** in `game/ruined_causeway.tscn`.

Rationale: this is the only route encounter with existing anticipation. The Bombardier's area strike has a 1.35 s delay and 2.0 m radius; the Bulwark's line strike has 0.8 s. Reaver melee and Hexer fracture resolve inside the same decision call, so making them anticipatory would require changing combat timing/AI, which is out of scope. The area/line strike scripts are shared by later encounters, so the presentation improvement transfers.

## Baseline diagnosis

Prepared courtyard observation (teleport into the trigger, no movement, basic attack):

- Player HP fell `76 → 60 → 44 → 28` in 5.2 s from 16-point strike hits.
- One area strike existed for six sampled frames.
- The only visible warning was a thin orange arc at the base of the gate; the player's feet and most of the ground circle were hidden by the gate wall.
- Bombardier's `1H_Ranged_Shoot` animation ended long before the 1.35 s area impact; no projectile or impact cue existed.
- The tactical readout's ACTION line remained `--`; the HUD did not indicate a pending hostile attack.

**Dominant weakness:** the warning geometry was correct but spatially occluded at the courtyard threshold, and the source-to-impact chain was not perceptible.

## Creative solution

Presentation-only, tied to existing authority:

- **Source cue:** a projectile is authored to arc from the Bombardier to the exact area center over the existing `delay_seconds`; in the fresh native observation it was not perceptible and the Bombardier appeared static.
- **Spatial cue:** the full-radius ground fill and rim remain the actual damage boundary; a tall orange beacon and rotating reticle at the center survive the gate occlusion, without drawing the ground boundary through geometry.
- **Commit cue:** when a hostile `action_started` fires, `CombatPresentation` checks for a live area/line strike with that `source_actor` and briefly appends `THROW`/`LINE` to that enemy's marker. Reaver/Hexer instant actions cannot trigger a false cue.
- **Impact:** a brief expanding ring/flash at the strike center when the strike resolves. Fresh observation read it as a red-to-gold disc colour change rather than a convincing blast.
- **Honesty:** the earlier `no_depth_test` rim overlay was removed; the boundary is not drawn through the gate. No damage, delay, radius, targeting, AI, camera or encounter topology changed.

## Final gameplay evidence

- Prepared courtyard entry at `(0, 0.9, -20)`, actual `pack.courtyard` spawn.
- Real input: basic attack until the warning appears, then **evade + move-up** at the warning, held for 20 frames.
- 90 native 1280x720 frames at **30.47 fps**; warning visible from frame 0, area resolves at **t=1362ms**, and the strike is gone by frame 50. The fresh observer could not perceive a convincing impact frame.
- Area strike was live from **t=35ms to t=1362ms**. Player HP dropped **60 → 44 at t=492ms**, while the area was still pending; there is no HP change at area resolution. The 16-point hit is therefore consistent with the overlapping **Bulwark line strike** (the `LINE` cue is visible in frame 00), not the Bombardier area. The area caused no HP change at resolution, but the fresh observer saw no legible player evade and the run does **not** prove a clean dodge.
- [Native GIF](H:/GithubRepositories/atlas-ep50/docs/assets/ep50-after/2026-12-06T06-40-24/artillery-native.gif), [crop GIF](H:/GithubRepositories/atlas-ep50/docs/assets/ep50-after/2026-12-06T06-40-24/artillery-crop.gif), [warning frame](H:/GithubRepositories/atlas-ep50/docs/assets/ep50-after/2026-12-06T06-40-24/00.png), [frame 20](H:/GithubRepositories/atlas-ep50/docs/assets/ep50-after/2026-12-06T06-40-24/20.png), [after impact](H:/GithubRepositories/atlas-ep50/docs/assets/ep50-after/2026-12-06T06-40-24/50.png).
- Baseline: `docs/assets/ep50-before/baseline-telegraph.png`.
- Threshold diagnostic: `docs/assets/ep50-threshold/2026-12-06T06-30-48/threshold.png` — at the occluded gate position the tall beacon, reticle and Bombardier `THROW` pulse remain visible above the parapet; the ground area is still mostly occluded.

## Evidence conditions

- The prepared test teleports into the courtyard trigger and uses a disposable profile; this is **not ordinary traversal**.
- `manifest.worktree_dirty` is true because the evidence directory was untracked at capture; runtime code is clean at `179fb3d`.
- The player's evade/up input is actual input, triggered by the warning's existence; it is not a scripted teleport. The area produced no HP change at resolution, but a clean evade is not visually demonstrated.
- HUD text remains present; the test does not remove essential interface.

## Independent recognition

Fresh observer on the retained run (without docs/source):

- The **area warning is now immediately visible** in the open courtyard: filled orange ellipse, tall beacon/reticle, Bombardier `THROW` and Bulwark `LINE` cues.
- The **Bombardier is recognizable** as a hooded bomb-headed ranged enemy; the Bulwark is visible as the shielded brute; the Reaver remains partly hidden at the gate.
- **Source-to-zone link is weak**: the fresh observer saw no projectile or throw; the Bombardier appeared completely static. The authored projectile is not perceptible at native scale.
- **Timing cue does not match damage**: the column/hoop descends toward the ground while the only HP loss occurs at 0.45 s, 0.8 s before the visual resolution; the gold flare itself changes no HP.
- **Impact reads as a colour change / disc**, not a convincing blast; no hit reaction or damage number.
- **Damage causality is mistimed/ambiguous**: HP 60→44 at 492 ms, while the area resolves at 1362 ms with no HP change; the hit belongs to the overlapping Bulwark line. A viewer can attribute the damage to the wrong attack.
- **Player response is not legible as an evade**; the fresh observer saw the player stand through the red phase, with no step, roll, backstep or shield raise. Whether the area was avoided is visually undecidable.
- **Threshold occlusion remains**: at the gate the full ground circle is still clipped and the labels stack; the tall beacon/marker are the surviving cues.
- Verdict: **warning existence/extent is clearly improved; source, response and outcome are not yet recognizable. The encounter remains PARTIAL.**

## Engineering

- Recheck: **SOUND WITH CONDITIONS**. The impact tween/lifetime, real-radius assertions, shell+PowerShell smoke registration, capture assertions and threshold evidence were fixed.
- **Major correction:** the 16-point damage was attributed to the Bombardier area in an earlier draft; timing shows it belongs to the overlapping Bulwark line. The docs above now state that.
- Remaining minor: `_action_pulse` entries are not pruned; the “native” GIF is a 640×360 downscale; smoke does not cover cue/LINE; no performance measurement.
- **Full verifier `VERIFY_OK` at `42a3fac`**, `WORKTREE_DIRTY=false`; `game/` tree at `42a3fac` is identical to runtime `179fb3d`. Later commits are tests/docs/evidence only.
- No human qualification.

## Limits

- Prepared, not natural traversal; no human qualification.
- Bombardier is still small/far and did not visibly animate in the fresh observation; the marker carries the source read, not the projectile.
- The descending column/hoop reads as a timer but does not predict the damage timing, which can teach the wrong dodge moment.
- The 16-point HP loss belongs to the overlapping Bulwark line; the Bombardier area's detonation is visible but did not damage the player in this run. The warning and two-threat consequence are legible; clean avoidance of both is not proven.
- Bulwark's line strike now gets a `LINE` marker pulse; its spatial line remains less readable than the area circle.
- The area impact reads as a red-to-gold colour change, not a blast; no hit reaction, damage number or knockback connects it to the HP loss.
- The final run contains two overlapping threats; the area's detonation and the line's HP damage are separated in time but can still be attributed to the wrong attack by a viewer.
- `manifest.worktree_dirty` is true only because the evidence directory was untracked; the runtime tree was clean.
- The “native” GIF is a 640x360 downscale; the 1280x720 stills are the native evidence.
- Other HUD panels remain dense; no interface redesign.
- No complete combat-system realization, no claim about all encounters or the whole First Journey.

## Repositories

- Runtime `179fb3d`; final docs `aaf8179` + this record. Ep50 full verifier `VERIFY_OK` at `42a3fac`, whose `game/` tree is identical to `179fb3d`; later changes are tests/docs only. Not pushed, no Atlas PR, not merged. Main `19a7c5a` / origin `6aa20c8`.
- OhMyGame PR pending.
