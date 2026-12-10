# Mossbell interaction owner (Episode 63 corrective)

Status: implemented and focused-tested on `feat/episode-59-lantern-vale`
(HEAD `1ef6dcc` plus shared Episode 63 work-in-progress). No Git write commands
were run; the owner's live save was not read, written or replaced. Episode 63
Tideweave files and the Larkspur owner files were not modified.

## Defect evidence

`mossbell_day.tscn` used the same participant scripts as Larkspur
(`OrdinaryLifeStation`, `CompanionPersonalStoryArea`, `JobTrainingArea`), and
each participant polled `world_interact` in its own `_process`. The scene had
no interaction owner, and all participant `interaction_input_deferred` flags
were `false`. Three real geometric overlaps therefore resolved twice:

1. **Sigrid's hunger moment x Biomancer training** (durable x durable)
   - `SigridHungerMoment` at `(-15, 1.2, 8)` with `Shape_station` `9x3x9`,
     spanning x `-19.5..-10.5`, z `3.5..12.5`.
   - `BiomancerTraining` at `(-15, 1.2, 12)` with `Shape_travel` `4x3x4`,
     spanning x `-17..-13`, z `10..14`.
   - Overlap: x `-17..-13`, z `10..12.5`. A player capsule can stand at
     `(-15, 0.9, 11)` on the flat ground.
2. **Sigrid's hunger moment x Garden Terraces** (durable x station)
   - `GardenTerraces` at `(-11, 1.2, 3)` with `9x3x9`, spanning x
     `-15.5..-6.5`, z `-1.5..7.5`.
   - Overlap with the story: x `-15.5..-10.5`, z `3.5..7.5`; the reachable
     point `(-13, 0.9, 5)` is inside both.
3. **Eira's hunger moment x Brambleback Yard** (durable x station)
   - `EiraHungerMoment` at `(15, 1.2, 8)` with `9x3x9` and
     `BramblebackYard` at `(11, 1.2, 3)` with `9x3x9`; the reachable point
     `(13, 0.9, 5)` is inside both. This overlap is also used below to prove
     the station's legitimate alternate action still works.

Bounded reproduction on the unmodified scene, with a disposable profile whose
Hunger Saga was complete (so both the Sigrid personal story and Biomancer
training were eligible), one real `world_interact` press at
`(-15, 0.9, 11)`:

```
PROBE overlap story=true training=true deferred=false/false
PROBE prompt_before=Enter a working space to notice ordinary Mossbell.
PROBE revision_delta=2 added=[&"companion_relationship:<...>", &"job_training:job.biomancer"]
PROBE story_complete=true biomancer_unlocked=true
PROBE prompt_after=Enter a working space to notice ordinary Mossbell.
```

The press committed two durable commands (revision `+2`), unlocked Biomancer
and completed the personal story together, and the HUD prompt named neither
recipient. This is the same defect shape as the demonstrated Larkspur
Artificer/Sigrid dispatch, not an inference from script similarity.

The overlap that already had a focused test was not covered by it:
`smoke_ep31_mossbell_civic.gd` presses at the six station centres, and the
Garden Terraces / Brambleback centres sit just outside the story volumes
(z `3` vs story z `>= 3.5`). No test pressed at the training overlap.

`mossbell_hunger.tscn` was inspected and has no participant scripts (it uses
encounter triggers, the Hearth service, trough, and expression nodes), so it
needs no owner and was not changed.

## Chosen fix

A small Mossbell-specific scene owner using the participant contract introduced
for Larkspur, not a universal interaction framework:

- `game/scripts/world/mossbell_interaction_owner.gd` (new
  `MossbellInteractionOwner`, node `InteractionOwner` in
  `mossbell_day.tscn`) collects the scene's nine interaction targets (six
  stations, two personal-story areas, Biomancer training), sets each target's
  `interaction_input_deferred` flag, and becomes the single dispatcher.
- Each input action picks exactly one overlapping target:
  1. a currently actionable target outranks an idempotent/completed one
     (`interaction_available`),
  2. then the participant's explicit priority (personal story `100`, Job
     training `60`, ordinary station `10`),
  3. then proximity, with node-name order as the deterministic sort order.
- The chosen target is called exactly once through its existing
  `interaction_perform` path. The owner never tries a second target when the
  chosen action fails or is already complete, so a failed save or a completed
  milestone cannot fall through to another durable command in the same press.
- `world_interact_alt` is arbitrated separately among targets that expose an
  alternate. In an overlap of Eira's story and Brambleback Yard, L selects the
  story while K still performs the station's harness check.
- While the player is inside an overlap with at least one actionable target,
  the owner owns `HUD/InteractionPrompt` and prints the L (and, when relevant,
  K) recipient. When the overlap clears or nothing is actionable, the prompt is
  released. `MossbellDayCircuit.refresh_prompt()` was added so release restores
  the focused station's prompt, or the ordinary Mossbell prompt when no station
  is focused.

The participant scripts themselves were not changed. They already carry the
scene-local contract from the Episode 62 Larkspur corrective
(`interaction_priority`, `interaction_available`,
`interaction_supports_alternate`, `interaction_prompt`,
`interaction_perform`) and continue to own eligibility, labels and durable
calls. No Larkspur file, scene geometry, save format, progression rule, or
player-controller path changed.

## What it preserves

- `ProgressionService` remains the only durable authority. Every personal-story
  and training action still goes through the existing
  `record_companion_relationship_milestone` / `train_job` candidate-profile
  save-then-adopt path with the same eligibility checks and save schema.
- Ordinary Mossbell station behaviour is unchanged: entering a station focuses
  it, L performs its primary action, K performs its declared alternate, and
  visits/results/companion lines still come from `MossbellDayCircuit`.
- Legitimate alternate actions still work both outside and inside an overlap
  (the owner arbitrates `world_interact_alt` separately and the station's
  existing `interaction_perform(true)` path is used).
- Completed interactions stay idempotent; a failed durable write leaves the
  live profile unchanged and the same overlap can be retried.
- Prompt/action agreement holds during an overlap: the prompt names the
  recipient the next L press will use, and moves to the remaining recipient
  once the one-time story settles.

## Tests and results

New fail-closed regression: `tests/smoke_ep63_mossbell_owner.gd`. It uses
`_require` + `quit(1)` (no bare asserts), per-stage completion guards, real
`world_interact` / `world_interact_alt` input on the actual `mossbell_day.tscn`,
and disposable profiles under `user://tests/ep63-mossbell-owner/`. The owner's
live save is never touched.

Before the fix, the regression failed closed at the missing owner:

```
EP63_MOSSBELL_OWNER_FAILED: overlap: interaction owner missing   exit=1
```

After the fix, all stages pass (Godot `4.7.2.stable`, `--headless`):

```
tests/smoke_ep63_mossbell_owner.gd
  EP63_MOSSBELL_OWNER_OVERLAP_OK first_press_delta=1 one_command_per_press=true
  EP63_MOSSBELL_OWNER_STATION_OVERLAP_OK story_first=true station_second=true
  EP63_MOSSBELL_OWNER_OWNERSHIP_OK stations=true alternates=true overlap_alt=true
  EP63_MOSSBELL_OWNER_PERSISTENCE_OK fail_closed=true retry_once=true
  EP63_MOSSBELL_OWNER_OK one_command_per_press=true prompt_matches_recipient=true alternates=true fail_closed=true
  exit=0
```

Stages cover:

1. **overlap** — at `(-15, 0.9, 11)`, the prompt names Sigrid's story; one
   press commits exactly the personal-story milestone (revision `+1`), not
   Biomancer training; the prompt moves to Biomancer training; the second press
   trains only Biomancer; the third press on the settled overlap commits
   nothing.
2. **station_overlap** — at `(-13, 0.9, 5)`, the story wins one press without
   the Garden Terraces station also recording a visit; the station remains a
   legitimate second press; stepping clear restores its ordinary prompt and
   repeated station presses do not change the visit count.
3. **ownership** — ordinary non-overlapping Greenward Commons and Route /
   Habitat Table presses still work; both station actions (L habitat crossing,
   K evacuation margin) are preserved; the Eira story / Brambleback overlap
   handles L as story and K as station, with no durable command from K and no
   story consumption.
4. **persistence** — with a non-writable store, the milestone press fails
   closed (revision unchanged, no command, no Biomancer fall-through, owner
   dispatch reports the failing Sigrid recipient); restoring the store makes
   the retry commit exactly one command.

Required focused regressions and additional affected-scene checks pass:

```
tests/smoke_ep31_mossbell_civic.gd              exit=0  EP31_MOSSSBELL_CIVIC_SMOKE_OK
tests/smoke_package_19_mossbell_ordinary_life.gd exit=0 PACKAGE_19_MOSSBELL_ORDINARY_LIFE_SMOKE_OK
tests/smoke_ep62_interaction_owner.gd           exit=0  EP62_INTERACTION_OWNER_OK
tests/smoke_ep59_waykeeper.gd                   exit=0  EP59_WAYKEEPER_OK
tests/smoke_ep34_brambleback.gd                 exit=0  EP34_BRAMBLEBACK_SMOKE_OK
tests/smoke_package_20_infinite_hunger_scene.gd exit=0 PACKAGE_20_INFINITE_HUNGER_SCENE_SMOKE_OK
tests/smoke_package_22_job_training_origin.gd   exit=0 PACKAGE_22_JOB_TRAINING_ORIGIN_SMOKE_OK
```

The new regression is registered in `scripts/verify.ps1` after the Episode 62
Larkspur owner test. The full verifier was not run, per the lead's instruction.

## Limits

- Scope is `mossbell_day.tscn`. `mossbell_hunger.tscn` has no participant
  interaction areas; no other scene was migrated.
- While the owner holds the prompt in an overlap it uses the participant's
  short action label (for example `L — Enough Is a Defense`) rather than the
  station controller's longer situational text. Stepping clear restores the
  station prompt.
- The owner assumes the scene's single `Player` (the Mossbell Day scene has one
  and no guest-replica interaction path). If no player is found it leaves
  per-area input enabled rather than making the scene inert.
- `interaction_input_deferred` is a plain runtime flag set by this owner only.
  In scenes without the owner the flag stays `false` and behaviour is
  unchanged.
- In the story/training overlap, K is intentionally a no-op because Biomancer
  training exposes no alternate action; L remains the single primary action.
- `MossbellDayCircuit.refresh_prompt()` duplicates the scene's default prompt
  string. It is a bounded two-line release hook, not a new prompt system.
- `tests/smoke_package_16_mossbell_lived_slice.gd` (unregistered in
  `verify.ps1`) still fails at parse time on missing
  `ProgressionCatalog.BOND_*` constants. That failure occurs before any scene
  loads and is unrelated to this change; it was not repaired here.

## Exact files changed

- `game/scripts/world/mossbell_interaction_owner.gd` (new owner)
- `game/mossbell_day.tscn` (owner node and script reference)
- `game/scripts/world/mossbell_day_circuit.gd` (`refresh_prompt` release hook)
- `tests/smoke_ep63_mossbell_owner.gd` (new regression)
- `scripts/verify.ps1` (registers the new regression)
- `docs/implementation/mossbell-interaction-owner.md` (this document)
