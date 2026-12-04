# Episode 34 — Mossbell: The Living Body of a Concept

**Status:** local candidate on `feat/episode-34-mossbell-brambleback`, branched from Episode 33 documentation pin `2712ed5`. Episode 34 code `e8d93cc`. Not canonical, not pushed, not merged; canonical Atlas `main` remains `6aa20c8`.

## Foundation reconciliation

- OhMyGame `dev`: `32f19f8`, clean; PR #61 merged; 74 systemic / 149 relations, 94 / 170 overall.
- Episode 33: code `5830cd4`, verifier `22d4d15`, docs `2712ed5`. `git diff 5830cd4..2712ed5` is eight documentation/evidence files only.
- Atlas local `main`: `19a7c5a` (PR #81, divergent KayKit visual branch); `origin/main`: `6aa20c8` (PR #101). The discrepancy is real and preserved; neither was reset. Episode 34 starts from `2712ed5`, not from either main. PR #96 and older candidates untouched.

## Files

- `game/scripts/world/brambleback_body.gd` — new articulated six-legged body and three conditions.
- `game/scripts/world/mossbell_ordinary_practice.gd` — feeding approach, eat, settle, guarded refusal, bell visibility, prompt/state, restored configuration.
- `game/scripts/world/hunger_foraging_brambleback.gd` — new body, seek/wait behaviour, no rest.
- `game/scripts/world/mossbell_hunger_expression.gd` — shared yard fence, same body plan.
- `game/scripts/world/mossbell_audio.gd` — new original Mossbell audio, 3D sources, F9, prior-mute preservation.
- `game/scripts/world/larkspur_hearth_audio.gd` — prior-mute preservation/status reuse.
- `game/mossbell_day.tscn` / `mossbell_hunger.tscn` — audio nodes, day focus camera, 560 px left HUD, hunger F9 line.
- `game/assets/audio/ep34_*.wav` — nine original mono 44.1 kHz synthesized assets.
- `tools/generate_ep34_audio.py` — deterministic generator.
- `tests/smoke_ep34_brambleback.gd` — production contract.
- `tests/play_ep34_mossbell_production.gd` — rendered three-state and Master-bus capture probe.
- `tests/measure_ep34_performance.gd` — local performance observation.
- `tests/ep34_player_bridge.gd` / `ep34_bridge_cmd.py` — three-state fresh-player bridge.
- `tests/ep34_mossbell_entry.gd` — bridge-free human entry.
- `scripts/verify.ps1` / `.sh` — registered Episode 34 smoke.
- `docs/assets/ep34-before/`, `ep34-after/`, `ep34-audio/`.

## Creature

Canonical Brambleback: six legs, broad feet, barklike plates, moss/lichen, working harness. The body is a hierarchy of low-poly parts (body, belly, five bark plates, moss, neck/head/snout/eyes/ears/horns, six hip/knee/foot chains, chest/girth straps, saddle, rings, side bag, tail). No collision objects. `configure(condition, scale)` is the only builder; `_ready` is empty. Condition:

- ordinary: bark/olive, moss, leather harness;
- hunger: luminous moss/eyes, seven tendrils with fruit, four blooms, three spines;
- restored: three emissive scar blooms on one flank.

Animation: breathing, head pitch/yaw, walk phase, tail/ear motion, blink from stored base scale, folded rest pose, guarded refusal target reset. The walk/idle/rest foot positions are consistent at -0.60.

## Practice

Ordinary: approach from the camera side, 70 frames; head into trough; three 20-frame dips while roots disappear; 48-frame move to rest; body lowers/flattens, legs fold, rest held; `ONE MEASURE · RESTING · RECOVERY`. Second L is guarded; the animal rises/turns, a second basket appears, `ENOUGH · TURNS AWAY`. Bell rings only if `is_visible_in_tree()`; ordinary does not ring the history-gated bell. Restoration uses the same body with scar and bell.

No profile, completion, History, consequences, travel, combat or encounter authority is written.

## Hunger and restoration

Hunger forager uses the same body in `Condition.HUNGER`, scale 1.15; it moves among three overfull troughs, dips, and never rests. The shared well and a broken fence repeat ordinary vocabulary. Combat unchanged.

Restoration is the day scene with Hunger History; same body plus scar, measured beds, bell, changed records. The handler's practice, not a new object count, carries the change.

## Camera/UI

Day focus center (11,0,3), radius 5.5, offset (7.6,9.4,7.6), FOV 62; base 10/12/10 and FOV 75 outside. Hunger keeps 12/14/12 and no focus. Day HUD: panel 20–560 × 440–696; title 446; body 480–598; companion 602–650; prompt 654–682. Hunger keeps its combat HUD plus F9 line. This is narrower than Larkspur's 540 panel and uses a different focus point.

## Audio

Nine original WAVs: day/hunger ambience, breath, feed, eating, settle, refuse, seek, bell. `MossbellAudio` loads them, loops ambience/breath/seek, positions creature/trough/bell/seek 3D at the visible objects. F9 toggles Master; M remains `item_refine_quality`. Prior Master mute is captured and restored; Larkspur's prior-mute display is fixed.

Actual Master-bus recording via `AudioEffectRecord`: feed 8.17 s RMS 0.0172 peak 0.081; Hunger 1.86 s RMS 0.0076 peak 0.049; restored bell 5.15 s RMS 0.0274 peak 0.192. Bell correlation is present. Feed/eating/refusal/seek are not independently demonstrated by correlation; no listening.

## Tests and performance

`smoke_ep34` covers: body/condition/six leg records; HUD bands; focus; audio playing; no collision; feeding head pitch; settle/rest; guarded refusal/second basket; F9 and Master state; Hunger body/eye/bloom scale, no rest, movement; restored condition/scar/bell ring; profile unchanged. Full verifier pending final commit.

Performance: day 1042 vs 829.5 hidden draw calls (+212.5, +26%); Hunger 1048; process_ms fixed 15.0 (not discriminating); 10 load/free cycles +2 objects, 0 orphans; smoke exit warns 4 ObjectDB/2 resources (pre-existing audio pattern).

## Authority and limits

- No new Saga, economy, persistence, hunger meter, creature XP, rewards, mandatory care, NPC scheduler or universal framework.
- No Atlas push/merge/publication; OhMyGame docs only via PR.
- Human qualification outstanding.
- Six-leg silhouette not fully legible; head frequently behind trough/handler; feeding/refusal nuance/recovery remain partly textual; Hunger same-species recognition weaker than day↔restored; scar subtle; prepared-state evidence rather than natural three-state play.

## Receipt

- Worktree `H:\GithubRepositories\atlas-ep34`; branch `feat/episode-34-mossbell-brambleback`
- Code `e8d93cc` (docs and evidence at `1f1ab32` plus final receipt commit); parent Episode 33 docs `2712ed5`
- Full verifier: `VERIFY_OK` at `e8d93cc`, `WORKTREE_DIRTY=false`
- OhMyGame PR: pending
