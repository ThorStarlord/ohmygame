# Episode 59 — Discipline Selection Integrity and Training Revision 6 → 8

**Status:** retained and integrated; repository investigation and correction
complete; deterministic smoke run passes locally and in the clean exact-head local
verifier at `f0e1ff6` (`VERIFY_OK`, `WORKTREE_DIRTY=false`; see
`docs/assets/ep59-verify/receipt.txt`). Hosted verification and human field
qualification not claimed.

## Responsibility

Determine whether player-facing Job-discipline selection has one durable,
coherent authority; correct demonstrated integrity defects without inventing
progression; and establish what a legitimately trained schema-6 profile
experiences across the 6 → 7 → 8 migrations.

## Executive verdict

Three selection-integrity defects were demonstrated and fixed:

1. a reused command id could report a successful Bastion/Counterguard selection
   while leaving the previous discipline stored;
2. a session-only style change survived `reload_from_disk()`, leaving the
   executable Vanguard variant disagreeing with durable identity;
3. the player-facing selector had a fail-open branch that changed combat state
   with no loaded profile and no persistence.

The 6 → 8 investigation found **no profile loss and no fabricated unlocks** on a
real serialized schema-6 profile. The v6 → v7 migration intentionally creates
empty `job_discipline_experience`; therefore a v6 selection is preserved as a
selection but is **not** retroactively counted as v7 experience. This matches the
canonical Job-mastery rule and is reported here as a semantic boundary, not a
loss defect.

## Defects, with pre-fix evidence

A temporary in-root probe against HEAD `bde114d` produced:

```
PROBE_REPLAY first=true second=true third=true third_idem=true selected=discipline.vanguard.counterguard rev=2
PROBE_AFTER_DIAGNOSTIC style=counterguard
PROBE_AFTER_RELOAD style=counterguard
PROBE_FAIL_OPEN result=true style=bastion profile_null=true
```

### 1. Reused command id silently discarded a new selection

`ProgressionService.set_job_discipline()` used the deterministic command id
`job_discipline:<job>:<discipline>`. `_commit()` treats an already-applied command
id as an idempotent replay and does not compare the requested state.

Sequence: select Bastion (`test:reused`), select Counterguard, select Bastion with
the reused id. The third call returned `ok=true, idempotent=true`, but the stored
selection was still Counterguard and the revision did not advance. The probe read
`selected=discipline.vanguard.counterguard rev=2` after that request.

This was not hypothetical: read-only inspection of the retained earned profile
`user://tests/ep56-ordinary/ep56-ordinary-2105162.profile.json` (revision 13)
shows both deterministic ids already applied while the current selection is
Counterguard, so a default-id Bastion request against that profile was affected.

`smoke_package_21_persistent_job_discipline.gd` had recorded the original
deterministic-id contract, but that test is stale and is not registered in
`scripts/verify.ps1` (it still asserts schema v6 and a `set_bastion(false)`
signature).

### 2. Variant and profile disagreed after reload

`VanguardVariantController` had a second raw KEY_4/KEY_5 handler in
`_unhandled_input()` that called `set_counterguard()` / `set_bastion()` directly.
Those setters changed executable combat state without writing the profile. The
same physical keys are mapped to `select_counterguard` / `select_bastion`
actions, so two authorities observed one event.

Durability had already regressed earlier: commit `ec62ad5` ("feat: persist
Vanguard discipline selection") made the variant persist and restore choices, but
merge `b0ba9f9` ("Merge historical Endgame/identity stack with current main
winning overlapping paths") dropped that code; `b7cbe84` later re-added only a raw
non-persisting key handler. No `profile_loaded` handler existed on the player
controller, so loading a profile while a scene was live could not repair the
variant. The probe changed the style to Counterguard with a stored Bastion
profile and `reload_from_disk()` left it at Counterguard.

The raw handler was also not Job-relative: it changed the Vanguard variant while
another Job was active, even though keys 4/5 are documented as Job-relative
discipline slots.

### 3. Fail-open selector without a loaded profile

`select_current_job_discipline()` changed the Vanguard variant cosmetically and
returned `true` when `/root/Progression` had no profile. The probe set
`profile = null`, called the selector, and observed `result=true style=bastion
profile_null=true` with nothing durable recorded. A failed save had the same
shape: the request failed but no player-facing signal existed.

### Validation baseline

`PlayerProfile.selected_job_discipline()` already validated the stored id and
fell back to the documented Vanguard Counterguard default; it did not return
stored ids blindly at this revision. `set_job_discipline()` already rejected
locked Jobs and foreign disciplines. The correction hardens this into explicit
fail-closed checks rather than replacing working validation.

## Fixes

### One authoritative selection path

    select_counterguard / select_bastion action
    -> PrototypePlayerController.select_current_job_discipline()
    -> ProgressionService.set_job_discipline()
    -> durable commit
    -> PrototypePlayerController._sync_vanguard_discipline()
    -> VanguardVariantController.apply_discipline()

- Removed `VanguardVariantController._unhandled_input()`; the mapped actions are
  the only player-facing selector.
- `select_current_job_discipline()` now refuses to change the variant when no
  profile is loaded or when the durable commit fails, warns, and returns `false`.
  The cosmetic fallback was removed.
- `VanguardVariantController.set_counterguard()` / `set_bastion()` remain as
  explicit session-only application helpers for synchronization, tests, and the
  disclosed `QualificationBootstrap` diagnostic scenarios. They are documented as
  non-persisting and are not a second selector.
- Added `VanguardVariantController.apply_discipline()` and `discipline_id()` so
  the catalog-to-style mapping and the variant/profession agreement are directly
  inspectable.
- `PrototypePlayerController` now listens to `ProgressionService.profile_loaded`
  and re-synchronizes the Vanguard style, so scene entry, reload, and profile swap
  cannot leave the executable variant disagreeing with storage.

### Durable and validated selection

- `ProgressionService.set_job_discipline()` now rejects, with distinct messages:
  unknown Job, unlocked-but-not-trained Job, unknown discipline, and a discipline
  owned by another Job. `PlayerProfile.set_job_discipline()` repeats the
  production-Job/unlocked/belongs checks as defense in depth.
- The default command id is now ephemeral (`_ephemeral_command_id`), matching
  other state-dependent mutations. If a caller explicitly reuses an old command
  id and `_commit()` reports an idempotent replay while the stored selection still
  differs, the service retries once with a unique id so success always means the
  requested durable state exists.
- Repeated selection of the already selected and experienced discipline remains
  idempotent and does not advance the revision.
- A selection for a trained but non-active Job persists normally and does not
  disturb the active Job's discipline.

### Bastion composition

`JobDisciplineCatalog.modifiers()` still returns neutral values for
Counterguard/Bastion. That is intentional: the executable identity is
`VanguardVariantController`:

```
COUNTER damage=1.25 role=1.20 taken=1.00
BASTION damage=0.78 role=0.85 taken=0.72
```

The new test asserts both the neutral catalog result and the executable variant
multipliers, and asserts that `current_job_discipline()`,
`vanguard_variant.discipline_id()`, and `vanguard_style_name()` agree. This is
coherent composition, not a missing-modifier bug.

## Revision 6 → 8 investigation

### Method

The test writes a real serialized schema-6 profile envelope
(`format_version = 1`, SHA-256 checksum over the JSON payload) into a disposable
`user://tests/` root and loads it through `ProfileStore`, so the actual
`ProfileMigrator` and `PlayerProfile.from_dictionary` path runs. The fixture is a
plausible trained v6 identity:

- Origin `job.acolyte`;
- `unlocked_jobs` = three starter Jobs plus trained `job.arcanist`;
- `history.saga.silent_archive` and `history.guardian.waykeeper_training`;
- v6 selections `job.vanguard → Bastion` and `job.arcanist → Evoker`;
- permanent unlock `access.causeway.history_archive`, founding companion roster;
- one acquired/equipped Wayfinder Core with no v8 focus/quality fields;
- no `job_discipline_experience`, `mastered_jobs`, `legacy_technique_id`, economy,
  or materials (all introduced by v7/v8).

### Findings

After 6 → 7 → 8:

- revision 7, schema 8, Origin, permanent unlock, active Job, `unlocked_jobs`
  (exactly four Jobs), both v6 discipline selections, both History records, the
  companion roster, the inventory item and its equip slot are preserved;
- no Job, History, mastery, Legacy Technique, item, Gold, or material is
  fabricated;
- v7/v8 defaults only are added: empty experience/mastery/Legacy, empty materials,
  zero Gold, and item `crafted_focus_id = ""` / `quality_band = "quality.reliable"`;
- a subsequent schema-8 serialization round-trip preserves the same evidence;
- `job_discipline_experience` is empty, so `experienced_job_disciplines()` is
  empty even though a v6 selection exists.

### Truthful interpretation of the v6 experience boundary

Schema v6 stored only the current discipline selection. Schema v7 introduced
explicit exploration evidence (`job_discipline_experience`) for mastery. The
canonical rule in
[Job Mastery and Legacy Technique](../systems/job-mastery-and-legacy-technique.md)
and Package 24 is explicit: migration creates empty mastery/experience state and
does not reinterpret an old selected discipline as proof of exploration or
mastery. The verified behavior matches that rule.

The consequence is a semantic boundary, not data loss: a migrated v6 player must
explicitly select a discipline once under v7 before it can count toward mastery,
including re-selecting the discipline already carried over. Re-selection is a new
explicit act; the verified test shows it records exactly that one discipline and
does not fabricate the paired discipline, experience for other Jobs, or mastery.

Deliberately **not** implemented: backfilling `job_discipline_experience` from v6
`job_disciplines`. That would contradict the canonical no-retroactive-attribution
rule and would invent exploration evidence the v6 profile never stored.

## Verification

All commands use the pinned binary:

    .tools\godot\4.7.2\Godot_v4.7.2-stable_win64_console.exe

Focused test:

    & .tools\godot\4.7.2\Godot_v4.7.2-stable_win64_console.exe --headless --path . --script res://tests/smoke_ep59_discipline_integrity.gd

Observed result (exit 0) with markers:

```
INVALID_DISCIPLINE_REJECTION_OK revision=0
COMMAND_REPLAY_APPLIED_OK selected=discipline.vanguard.bastion revision=3
TRAINED_NON_ACTIVE_JOB_SELECTION_OK
PERSISTENCE_FAILURE_ISOLATION_OK
BASTION_SCENE_ENTRY_AGREEMENT_OK
COUNTERGUARD_DURABLE_SELECTION_OK revision=1
COUNTERGUARD_RELOAD_AGREEMENT_OK
COUNTERGUARD_SCENE_ENTRY_AGREEMENT_OK
BASTION_KEY_ACTION_DURABLE_OK revision=2
RELOAD_AGREEMENT_OK
FAIL_CLOSED_ON_PERSISTENCE_FAILURE_OK
NON_VANGUARD_JOB_SELECTION_OK
SCHEMA6_TO_8_PRESERVED_OK ...
SCHEMA8_SERIALIZATION_ROUND_TRIP_OK
POST_MIGRATION_EXPLICIT_SELECTION_OK experience={ "job.vanguard": ["discipline.vanguard.bastion"] } revision=8
EP59_DISCIPLINE_INTEGRITY_OK
```

The fail-closed subtest intentionally emits one `push_warning` for the refused
save; the process still exits 0.

Related registered tests re-run individually (all exit 0):

- `tests/smoke_package_23_eight_job_disciplines.gd` → `PACKAGE_23_EIGHT_JOB_DISCIPLINES_SMOKE_OK`
- `tests/smoke_package_24_legacy_technique.gd` → `PACKAGE_24_LEGACY_TECHNIQUE_SMOKE_OK`
- `tests/smoke_ep59_vanguard_builds.gd` → `COUNTER damage=1.25 role=1.20 taken=1.00`, `BASTION damage=0.78 role=0.85 taken=0.72`, `EP59_VANGUARD_BUILDS_OK`
- `tests/smoke_package_22_job_training_origin.gd` → `PACKAGE_22_JOB_TRAINING_ORIGIN_SMOKE_OK`

Additional regression subset (all exit 0): `smoke_architecture`, `smoke_jobs`,
`smoke_party`, `smoke_first_playable_scene`, `smoke_progression_domain`,
`smoke_package_21_eight_job_production_breadth`,
`smoke_package_25_production_core_crafting`, `smoke_ep59_waykeeper`.

The focused test is not yet registered in `scripts/verify.ps1`; the registration
lines are reported to the lead (the verifier file was intentionally not edited).

Full local verifier:

    & powershell -NoProfile -ExecutionPolicy Bypass -File scripts\verify.ps1

Observed result: exit 0, `VERIFY_OK_NONQUALIFYING_DIRTY_WORKTREE`, 65 test `OK`
markers. The worktree was dirty because this correction coexists with other
in-progress contributor changes, so this is not a qualifying clean-hosted
verification. The log also showed pre-existing `add_child` script errors from
enemy spawn code (`enemy_actor.gd`, `castellan_boss.gd`) in unrelated tests that
still reported `OK`; those are outside this scope and are not claimed fixed.

Verifier registration needed (not applied; `scripts/verify.ps1` was intentionally
not edited):

```powershell
    Write-Host "== Episode 59 discipline and training integrity =="
    & $godotPath --headless --path . --script res://tests/smoke_ep59_discipline_integrity.gd
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
```

## Files changed

- `game/scripts/progression/progression_service.gd`
- `game/scripts/progression/player_profile.gd`
- `game/scripts/progression/job_discipline_catalog.gd`
- `game/scripts/player_controller.gd`
- `game/scripts/runtime/vanguard_variant_controller.gd`
- `tests/smoke_ep59_discipline_integrity.gd` (new)
- `docs/systems/production-job-disciplines.md`
- `docs/systems/job-training-and-origin.md`
- this pilot

No migration code changed: the 6 → 8 path already preserved the profile
correctly and the intentional empty-experience rule is documented rather than
rewritten.

## Limits

- Headless synthesized key input was exercised; no human attended a live window.
- No balance claim: the test asserts executable multipliers, not encounter
  outcomes. Live Bastion/Counterguard exposure and Guard-economy measurements are
  separate Episode 59 work.
- Only Vanguard has an executable variant identity. The other seven Jobs remain
  catalog-modifier disciplines; the test uses Acolyte and Arcanist only to prove
  durable non-Vanguard selection.
- The schema-6 fixture is authored to be plausible and complete enough to exercise
  identity, History, roster, inventory and migration defaults. It is not a copy of
  a player's live file.
- The canonical package-24/implementation text still says migration creates empty
  experience state; this pilot confirms that reading and does not change it.
- No hosted CI run is claimed. The local full verifier was non-qualifying because
  the worktree contains concurrent contributor changes.
- Concurrent work by other contributors in this checkout was not inspected or
  modified outside the listed files.
