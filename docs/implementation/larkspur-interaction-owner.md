# Larkspur interaction owner (Episode 62 corrective)

Status: implemented and focused-tested on `feat/episode-59-lantern-vale`
(HEAD `078132d` plus shared Episode 62 work-in-progress). No Git write
commands were run; the owner's saves were not read or written.

## Defect evidence

The Larkspur Commons scene let every interaction `Area3D` read `world_interact`
in its own `_process`. Any geometric overlap therefore resolved twice.

Demonstrated Artificer / Sigrid double dispatch:

- `SigridPersonalStory` at `(-16, 1.2, 4)`, `Shape_station` `9x3x9`
  (x `-20.5..-11.5`, z `-0.5..8.5`).
- `ArtificerTraining` at `(-16, 1.2, 6)`, `Shape_travel` `4x3x4`
  (x `-18..-14`, z `4..8`), fully inside the personal-story volume.
- A prepared profile whose personal story and Artificer training were both
  eligible stood at `(-16, 0.9, 4)` and pressed `world_interact` once.
  Observed: revision `15 -> 17`, both `companion_relationship:<...>` and
  `job_training:job.artificer` applied, and the HUD prompt still read
  `Enter a civic space to notice ordinary work.` The press had two recipients
  and the visible prompt named neither.

Same-shape overlaps found by the same probe (all real `world_interact`
recipients):

- `EiraPersonalStory` x `ArcanistTraining` at `(16, 1.2, 4)` / `(16, 1.2, 6)`.
- `SigridPersonalStory` x `RenewalYard` in the x `-14.5..-11.5` strip.
- `EiraPersonalStory` x `TeachingTerrace` in the x `11.5..14.5` strip.
- `WaykeeperTraining` x `OriginAcolyte` at the old teaching rim.

Waykeeper usability evidence: the teaching volume was at `(0, 0.9, 24)` with
`Shape_station` `9x3x9`, so its z span was `19.5..28.5`, while the north
boundary wall's inner face is z `20.05`. A player capsule (radius 0.5) can only
reach z `19.55`, so only the south rim (z ~19.0-19.5) was reachable and the
volume centre and label sat behind the wall. The earlier pair guard in
`origin_job_selection_area.gd` and the Hearth Commons disable hack in
`waykeeper_training.gd` were targeted mitigations of the same ownership defect.

## Chosen fix

A small explicit scene owner, not a universal framework:

- `game/scripts/world/larkspur_interaction_owner.gd` (new
  `LarkspurInteractionOwner`, node `InteractionOwner` in
  `game/larkspur_commons.tscn`) collects the scene's interaction targets, sets
  each target's `interaction_input_deferred` flag so none of them reads the
  input actions itself, and becomes the single dispatcher.
- Each input action picks exactly one overlapping target. Ranking is explicit:
  1. a currently actionable target outranks an idempotent/completed one
     (`availability`),
  2. then an explicit per-target `priority`
     (one-time personal story / Waykeeper teaching `100`, Job training / Origin /
     mastery `60`, Legacy Technique `40`, ordinary station `10`),
  3. then proximity, with node-name order as the deterministic tie-break.
- The chosen target is called exactly once. The owner never retries a second
  target when the chosen action fails or is already complete, so a failed save
  or a completed milestone cannot fall through to another durable command in the
  same press.
- While the player is inside an overlap with at least one actionable target, the
  owner owns `HUD/InteractionPrompt` and prints the L (and, when relevant, K)
  recipient. When the overlap clears or nothing is actionable the prompt is
  released back to the station controller / default text.
- `world_interact_alt` is arbitrated separately among targets that expose an
  alternate action, preserving the legitimate K actions (station alternate,
  Legacy Technique clear).
- The two targeted mitigations are removed: the Origin/teaching pair guard in
  `origin_job_selection_area.gd`, and the Hearth Commons process/monitoring
  toggling in `waykeeper_training.gd`.
- The Waykeeper teaching volume moves from `(0, 0.9, 24)` with `9x3x9` to
  `(0, 0.9, 19.0)` with a new `9x3x3` shape. Its centre is now inside the
  walkable commons (reachable capsule centre limit is z `19.55`), the label
  moved with it, and the zone still overlaps `OriginAcolyte` at z `19.0-19.5`
  so the teaching-first-then-Origin ordering remains exercisable.

The participants keep their own eligibility, labels and durable calls. They
implement a scene-local contract only (`interaction_priority`,
`interaction_available`, `interaction_supports_alternate`,
`interaction_prompt`, `interaction_perform`); no input action, save format,
progression rule, scene-flow or player-controller path changed.

## What it preserves

- `ProgressionService` remains the only durable authority: every action still
  goes through the existing `attempt_*` / `cycle_*` / station controller path,
  with the same eligibility checks and the same candidate-profile save-then-adopt
  commit. Save schema and game rules are untouched.
- Legitimate alternate actions still work (`K` station alternate views / repair
  priority, Legacy Technique clear).
- Ordinary non-overlapping interactions still behave as before: one press, one
  response. The player controller and HUD scripts were not modified.
- A completed interaction stays idempotent; a failed durable write leaves the
  live profile unchanged and the same overlap can be retried.

## Tests and results

New fail-closed regression: `tests/smoke_ep62_interaction_owner.gd`. It uses
`_require` + `quit(1)` (no bare asserts), per-stage completion guards before the
success marker, and real `world_interact` presses on the ordinary scene with
disposable profiles under `user://tests/ep62-interaction-owner/`.

Stages:

1. `overlap` — press at `(-16, 0.9, 4)` commits exactly one command (the
   personal-story milestone, not Artificer), the prompt names the story first
   and the training second; a repeat press trains Artificer; a third press is
   idempotent; a story-only press does not fall through.
2. `ownership` — ordinary Hearth Commons station press (no durable write),
   Origin-only press selects Acolyte, moving into the teaching overlap makes the
   unrecorded teaching win, and the repeated settled press is idempotent.
3. `persistence` — with a non-writable store, the milestone press fails closed
   (revision unchanged, no Artificer fall-through, owner dispatch result reports
   failure); restoring the store makes the retry commit exactly one command.
4. `usability` — walks the ordinary scene from spawn onto the teaching centre,
   proves the centre is inside the reachable north edge and inside the north
   wall, proves the teaching prompt, then presses: teaching first, Origin second,
   settled press idempotent.

Required focused results (Godot `4.7.2.stable`, `--headless`):

```
tests/smoke_ep62_interaction_owner.gd              exit=0  EP62_INTERACTION_OWNER_OK
tests/smoke_ep61_interaction_ownership.gd          exit=0  EP61_INTERACTION_OWNERSHIP_OK
tests/smoke_ep59_waykeeper.gd                      exit=0  EP59_WAYKEEPER_OK
tests/smoke_ep59_discipline_integrity.gd           exit=0  EP59_DISCIPLINE_INTEGRITY_OK
tests/play_ep61_courage_to_trust.gd                exit=0  EP61_COURAGE_TO_TRUST_OK
tests/smoke_package_22_job_training_origin.gd      exit=0  PACKAGE_22_JOB_TRAINING_ORIGIN_SMOKE_OK
tests/smoke_ep30_larkspur_civic.gd                 exit=0  EP30_LARKSPUR_CIVIC_SMOKE_OK
```

Additional affected-scene checks run as a safety net:

```
tests/smoke_larkspur_ordinary_life.gd              exit=0  LARKSPUR_ORDINARY_LIFE_SCENE_SMOKE_OK
tests/smoke_package_16_larkspur_lived_expression.gd exit=0 PACKAGE_16_LARKSPUR_LIVED_EXPRESSION_SMOKE_OK
tests/smoke_package_17_companion_personal_continuity.gd exit=0 PACKAGE_17_COMPANION_PERSONAL_CONTINUITY_SMOKE_OK
tests/play_ep59_homecoming_brambleback.gd          exit=0  EP59_HOMECOMING_BRAMBLEBACK_OK
tests/play_ep60_teaching_index.gd                  exit=0  EP60_TEACHING_INDEX_OK
```

Two non-required runs are not code regressions: `play_ep30_larkspur_circuit.gd`
fails only in its screenshot capture under the headless dummy renderer
(`capture image unavailable`), and `smoke_package_15_larkspur_ordinary_life.gd`
fails on its ambient-creature species assertion, which is unrelated to the files
touched here (no creature/ambient code was changed). The full verifier was not
run, per the lead's instruction.

## Limits

- Scope is Larkspur Commons. `mossbell_day.tscn` also uses
  `OrdinaryLifeStation` / `CompanionPersonalStoryArea` / `JobTrainingArea` and
  still has per-area input dispatch; it was deliberately not migrated.
- Contested-strip prompts use the participant's short action labels rather than
  the station controller's richer situational text (for example the Renewal
  Yard's Shared Authority council wording) while the overlap owns the prompt;
  stepping clear restores the controller prompt.
- The owner assumes the scene's single `Player` (the Larkspur scene has one and
  no guest-replica interaction path). It falls back to per-area input if no
  player is found.
- `interaction_input_deferred` is a plain runtime flag set by this owner only.
  In scenes without an owner the flag stays `false` and behavior is unchanged.
- The teaching volume relocation is a scene-geometry correction, not a change
  to training eligibility; `smoke_ep61_interaction_ownership.gd` still exercises
  the same reachable overlap band.

## Exact files changed

- `game/scripts/world/larkspur_interaction_owner.gd` (new owner)
- `game/larkspur_commons.tscn` (owner node, teaching volume reshaped/moved)
- `game/scripts/world/ordinary_life_station.gd`
- `game/scripts/world/companion_personal_story_area.gd`
- `game/scripts/world/origin_job_selection_area.gd`
- `game/scripts/world/job_training_area.gd`
- `game/scripts/world/job_mastery_reflection_area.gd`
- `game/scripts/world/legacy_technique_area.gd`
- `game/scripts/world/waykeeper_training.gd`
- `tests/smoke_ep62_interaction_owner.gd` (new regression)
- `docs/implementation/larkspur-interaction-owner.md` (this document)
