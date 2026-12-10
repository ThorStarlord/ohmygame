# Endgame Atlas Runtime Reconciliation

**Date:** 2026-12-10
**Candidate:** branch `feat/episode-59-lantern-vale`, HEAD `2652cee` (clean at inspection start)
**Scope:** reconcile the retained Endgame Atlas construction (Packages 26–33) against the
runtime that actually ships at HEAD, and identify the smallest composition path to a
completed Rift Echo adventure.

> **Important working-tree caveat.** The checkout became dirty during this analysis.
> From ~19:26 local time another agent was writing an uncommitted Episode 64 Rift Echo
> composition (`project.godot`, `ruined_causeway.tscn`, encounter catalog/director,
> itemization/progression, session, five legacy tests, plus new untracked scripts/tests).
> All HEAD findings below are pinned to `git archive HEAD` in a disposable directory so
> they are not contaminated by that in-flight work. The in-flight snapshot is reported
> separately in §6 and must not be cited as HEAD behaviour.

---

## 1. Bottom line

1. **At HEAD, no Endgame Atlas capability is live.** The data catalog parses, but the
   session script itself fails to load (it calls a `ProgressionService` method that does
   not exist), and the presentation and both choice-area scripts fail as dependent
   compiles. `EndgameAtlas` is not an autoload, `atlas_corruption` is not an input action,
   and no Atlas node exists in `ruined_causeway.tscn` or `silent_archive.tscn`.
2. **All seven Package 26–33 smoke tests fail to parse at HEAD**, and **none of them is
   invoked by either verifier**. The implementation docs repeatedly claim “Both
   verification entrypoints include Package N” — that is false at HEAD.
3. **The two-corruption catalog is real retained design data** (definitions, modifiers,
   choices, difficulty step, pack maps, History/unlock IDs), but no runtime consumes it.
   Every `pack.atlas.*` ID is unknown to `EncounterCatalog`, so even a wired director
   would spawn nothing.
4. **The concurrent Episode 64 work already reconstructs most of the missing glue**
   (autoload, input, atlas pack table, director transformation, reward method, focus
   definitions, scene presentation/environment, veteran return station). Do not rebuild
   those pieces. Its remaining gaps are concrete and listed in §6.
5. **Live reusable systems are healthy and tested**: persistent equipment/progression,
   companion identity/shared history, co-op host authority, regional preparation,
   restored Causeway presentation/return, and failure/retry. The composition path should
   compose these, not replace them.

**Strongest single defect:** `game/scripts/runtime/endgame_atlas_session.gd:192` calls
`progression.record_atlas_corruption_completed(...)`. That method does not exist in
`ProgressionService` at HEAD. `--check-only` therefore reports:

```text
SCRIPT ERROR: Parse Error: Cannot infer the type of "result" variable because
the value doesn't have a set type.
  at: GDScript::reload (res://game/scripts/runtime/endgame_atlas_session.gd:192)
ERROR: Failed to load script ".../endgame_atlas_session.gd" with error "Parse error".
```

Because `endgame_atlas_presentation.gd`, `atlas_modifier_choice_area.gd`, and
`atlas_difficulty_choice_area.gd` statically reference `EndgameAtlasSession`, they fail
as “Failed to compile depended scripts”. Registering the claimed autoload at HEAD would
therefore fail to load the script at project startup.

---

## 2. Live-capability table (HEAD `2652cee`)

“Wired” means reachable from a loadable scene/session. “Tested” means a current test
executes it at HEAD. All tests were run with the bundled Godot 4.7.2 (§4).

| Claimed capability | Code at HEAD | Wired? | Tested? | Status | Evidence |
|---|---|---|---|---|---|
| Corruption catalog (Rift Echo, Echo Chorus, modifiers, choices, difficulty, pack maps, reward IDs) | `game/scripts/content/endgame_atlas_catalog.gd` (409 lines) | No | No | **Retained data, dead** | Parses (`--check-only` exit 0); no consumer except dead session/tests |
| Atlas session / eligibility / pack resolution / pressure | `endgame_atlas_session.gd` | No | No | **Unloadable** | Parse error line 192; not in `project.godot` autoload (lines 14–18) |
| Entry/return control (`N`) | Session `_process` line 20 | No | No | **Dead** | `atlas_corruption` absent from `project.godot` input map; `N` is `item_reforge_focus` (line 167) |
| Transformed encounter spawning | Atlas catalog `pack_map` | No | No | **Dead** | `EncounterCatalog.pack()` has no `pack.atlas.*` entries (lines 83–116); director never calls session |
| Encounter-start pressure (Fracture/Hushed) | Session `apply_encounter_start_pressure` | No | No | **Dead** | No caller; session unloadable |
| Modifier choice anchors | `atlas_modifier_choice_area.gd` | No | No | **Unloadable / never instanced** | Scene grep for Atlas nodes in `ruined_causeway.tscn` = 0; `silent_archive.tscn` = 0 |
| Difficulty choice / Interlocked Trial | `atlas_difficulty_choice_area.gd` + catalog step | No | No | **Unloadable / never instanced** | Same; only Rift Echo has `difficulty_steps` |
| Presentation (light, instructions) | `endgame_atlas_presentation.gd` | No | No | **Unloadable / no node** | Compile-fails on session; no `AtlasPresentation` node in either source scene |
| Rift Echo environment layer (Package 33) | — | No | No | **Not present** | Package 33 test expects `AtlasRiftEchoEnvironment`; scene has no such node |
| First-clear History + permanent unlock | Catalog IDs only | No | No | **Dead** | No `record_atlas_corruption_completed` in `ProgressionService` (HEAD has only `record_encounter_completed`, line 114) |
| Deterministic reward focus (Resonant/Lucid) | Catalog unlock IDs only | No | No | **Dead** | `ItemizationCatalog` at HEAD only defines Edge/Bastion/Cadence (lines 18–25); no Resonant/Lucid, no unlock gate |
| Atlas / Chronos / ordinary-travel isolation | Session checks Chronos on entry | Partial | No | **One-sided / false claim** | `ChronosSession` and `SagaTravelArea` contain no Atlas checks (0 grep matches), so V-travel or Chronos open while Atlas is active |
| Atlas smoke verification | 7 tests, 26–33 | No | No | **Dead tests** | All 7 parse-fail at HEAD; zero entries in `verify.ps1` / `verify.sh` |

**Catalog content that is real** (and worth preserving):
two Corruptions (`corruption.ruined_causeway.rift_echo`,
`corruption.silent_archive.echo_chorus`), six modifier IDs, four authored choices,
`DIFFICULTY_CAUSEWAY_INTERLOCKED` with five additional-enemy overlays, 18 `pack.atlas.*`
IDs, completion History IDs, and `unlock.atlas.focus.resonant` / `unlock.atlas.focus.lucid`.

---

## 3. Dead / superseded list (HEAD)

| Item | Why dead / superseded |
|---|---|
| `EndgameAtlasSession` autoload | Documented in `package-26` line 24, but absent from `project.godot` autoload at HEAD. |
| `N`-key Corruption entry/return | Documented in `package-26` line 25; no `atlas_corruption` action exists. |
| `EndgameAtlasPresentation` scene component | `package-28` claims it is applied to the existing light/instructions; no scene instantiates it. |
| Atlas modifier anchors on Ruined Causeway and Silent Archive | `package-30` line 44 / `package-31` line 39 claim authored anchors; neither scene contains them. |
| Atlas difficulty anchors | `package-32` line 43 claim; no scene evidence. |
| Package 27 `active_requested_pack` contract | `package-27` lines 31–36 claim the director distinguishes requested vs spawned pack. HEAD director has only `active_pack`; the property does not exist. |
| Package 28 travel/Chronos isolation | `package-28` lines 44–48 claim Saga travel and Chronos Archive are blocked during Atlas. Neither `SagaTravelArea` nor `ChronosSession` reads Atlas. |
| Package 30/31 effective modifier provenance | Docs claim first-clear History records effective modifier IDs; HEAD has no atlas completion path at all, and the in-flight path currently writes only `modifier_choice_id` (§6). |
| Atlas Pack 26–33 smoke tests | All parse-fail at HEAD; never included in either verifier. |
| `tests/smoke_package_14_regional_network.gd` | Stale test referencing removed `ProgressionCatalog` members (`REGION_LANTERN_VALE`, `regional_support_active`, `SUPPORT_RECOVERY_RESERVE`); not in either verifier. Regional preparation itself is live and tested elsewhere. |

---

## 4. Test commands and results

Command shape (bundled Godot, HEAD snapshot):

```powershell
$godot = 'H:\GithubRepositories\atlas-ep59b\.tools\godot\4.7.2\Godot_v4.7.2-stable_win64_console.exe'
git archive --format=zip -o $env:TEMP\atlas-head.zip HEAD
Expand-Archive $env:TEMP\atlas-head.zip $env:TEMP\atlas-head-run
& $godot --headless --path $env:TEMP\atlas-head-run --script res://tests/<test>.gd
```

### 4.1 Package 26–33 Atlas smokes — ALL FAIL AT HEAD

| Test | Exit | First failure | Marker |
|---|---:|---|---|
| `smoke_package_26_endgame_atlas_first_corruption.gd` | 1 | `Parse Error: Cannot find member "FOCUS_RESONANT"` (also `REFORGE_ORE_COST`, type inference) | none |
| `smoke_package_27_endgame_atlas_second_corruption.gd` | 1 | `Parse Error: Cannot find member "FOCUS_LUCID"`; `Function "get_node()" not found in base self` | none |
| `smoke_package_28_endgame_atlas_presentation.gd` | 1 | `Function "get_node()" not found in base self` (SceneTree script) | none |
| `smoke_package_30_atlas_modifier_selection.gd` | 1 | `Cannot infer the type of "invalid_choice_result"/"mastered"` | none |
| `smoke_package_31_atlas_echo_choice.gd` | 1 | `Function "get_node()" not found in base self` | none |
| `smoke_package_32_atlas_bounded_difficulty.gd` | 1 | `Function "get_node()" not found in base self` | none |
| `smoke_package_33_rift_presentation_slice.gd` | 1 | `Function "get_node()" not found in base self` | none |

Additionally:

```text
--check-only res://game/scripts/runtime/endgame_atlas_session.gd  -> exit 1, parse error line 192
--check-only res://game/scripts/content/endgame_atlas_catalog.gd   -> exit 0
```

Verifier evidence: `verify.ps1` and `verify.sh` contain **zero** matches for
`endgame_atlas`, `atlas_*`, or `rift_echo`; `git log -S 'smoke_package_28_endgame' --
scripts/verify.ps1 scripts/verify.sh` returns no commit. The docs’ “Both verification
entrypoints include Package 26–33” claim was never true in this history.

### 4.2 Live capability tests — PASS (used by the composition path)

| Test | Exit | Marker |
|---|---:|---|
| `smoke_encounters.gd` | 0 | `ENCOUNTER_SMOKE_OK` |
| `smoke_package_11_itemization.gd` | 0 | `PACKAGE_11_ITEMIZATION_SMOKE_OK` |
| `smoke_package_15_living_continuity_network.gd` | 0 | `PACKAGE_15_LIVING_CONTINUITY_NETWORK_SMOKE_OK` |
| `smoke_package_15_living_restoration.gd` | 0 | `PACKAGE_15_LIVING_RESTORATION_SMOKE_OK` |
| `smoke_companion_identity_relationship.gd` | 0 | `COMPANION_IDENTITY_RELATIONSHIP_SMOKE_OK` |
| `smoke_package_26_host_authoritative_coop.gd` | 0 | `PACKAGE_26_HOST_AUTHORITATIVE_COOP_SMOKE_OK` |
| `smoke_first_journey_retry.gd` | 0 | `FIRST_JOURNEY_RETRY_SMOKE_OK` |
| `smoke_ep28_return_visit.gd` | 0 | `EP28_RETURN_VISIT_OK` |
| `smoke_ep55_traffic.gd` | 0 | `EP55_TRAFFIC_OK children=6` |
| `smoke_ep56_gatehouse.gd` | 0 | `EP56_GATEHOUSE_OK` |
| `smoke_ep58_recovery.gd` | 0 | `EP58_RECOVERY_OK` (plus keeper/regent markers) |
| `smoke_ep59_archive_herald.gd` | 0 | `EP59_ARCHIVE_HERALD_OK ...` |
| `smoke_progression_domain.gd` | 0 | `PROGRESSION_DOMAIN_SMOKE_OK` |
| `smoke_package_14_regional_network.gd` | 1 | stale parse errors; not in verifier |

This is the evidence that the lead should **not** rebuild character/equipment,
companion, co-op, regional-preparation, restored-Causeway, or retry systems.

---

## 5. Smallest composition path to a completed Rift Echo adventure

The Rift Echo run can be completed with **retained content + defaults**; Packages 30–33
selection/presentation are optional for functional completion. The minimum is:

### P0 — Reuse the concurrent core glue (do not rewrite)

The in-flight Episode 64 change already supplies the five files that HEAD lacks:

1. `project.godot`: `EndgameAtlas` autoload + `atlas_corruption` action.
2. `game/scripts/content/encounter_catalog.gd`: `pack.atlas.causeway.*` and
   `pack.atlas.archive.*` tables.
3. `game/scripts/runtime/encounter_director.gd`: resolve `atlas.resolve_pack()`, append
   `atlas.additional_enemy_ids()`, call `apply_encounter_start_pressure()`, route boss
   completion to `atlas.record_encounter_completed()`, preserve the canonical requested
   pack for gates.
4. `game/scripts/progression/progression_service.gd`:
   `record_atlas_corruption_completed(corruption, choice, difficulty)`.
5. `game/scripts/progression/itemization_catalog.gd`: `FOCUS_RESONANT` / `FOCUS_LUCID`
   and unlock-gated reforge (or substitute the existing Edge/Bastion/Cadence foci).

If that work lands, the lead should not re-add it. If starting from HEAD, this is the
minimum core.

### P1 — Scene entry (one node + one instructions line)

Add to `game/ruined_causeway.tscn`:

```text
AtlasPresentation (Node, script endgame_atlas_presentation.gd)
  saga_id = &"saga.ruined_causeway"
  light_path = ../DirectionalLight3D
  instructions_path = ../HUD/Instructions
  environment_root_path = ../AtlasRiftEchoEnvironment   # optional
```

and update `HUD/Instructions` with the `N` entry/return hint. Package 28’s test asserts
the ordinary text contains `"N Atlas after mastery"`; the in-flight scene currently does
not add it, which is why that test still fails. The concurrent uncommitted scene already
adds `AtlasPresentation` + `AtlasRiftEchoEnvironment`; only the text is missing.

The entry surface may be the concurrent `VeteranReturn` station (`world_interact`) rather
than a global hotkey. If `N` remains the entry key, resolve the collision with
`item_reforge_focus` before shipping (§7).

### P2 — Encounter transformation (functional core)

Director flow per canonical pack:

```text
trigger pack_id (pack.approach/bridge/courtyard/elite/boss)
  -> atlas.resolve_pack(pack_id)                 # pack.atlas.causeway.*
  -> EncounterCatalog.pack(transformed)          # spawn transformed enemies
  -> append atlas.additional_enemy_ids(pack_id)  # Interlocked Trial overlay, optional
  -> atlas.apply_encounter_start_pressure(tree)  # Fracture (default) / Hushed
  -> on completion: atlas.record_encounter_completed(transformed)
  -> gates still receive the canonical requested pack id
```

Either default choice is valid: `CHOICE_CAUSEWAY_FRACTURE` + `DIFFICULTY_STANDARD`
requires no anchor/scene work. `Rift Barrage` / `Interlocked Trial` add variety but are
not required for a completed run.

### P3 — Reward call (existing authority only)

On boss completion, session calls:

```text
ProgressionService.record_atlas_corruption_completed(
    active_corruption_id,
    active_modifier_choice_id,
    active_difficulty_id
)
```

It must:

- append one `HistoryRecord` (`kind = &"atlas_corruption"`, completion History ID,
  metadata containing `modifier_ids` and `difficulty_id`);
- append one `permanent_unlocks` entry (`unlock.atlas.focus.resonant` / `...lucid`);
- commit through the existing transactional `_commit` path (candidate clone, audit
  event, idempotent command ID, save/verify before adoption);
- return idempotent on replay, without revising the profile;
- use the existing Evergreen Core crafted-focus persistence for reward expression.

**No new profile schema, item slot, currency, or repeated first-clear reward.**

### P4 — First-clear recognition and return

- On `corruption_completed`, append/emit a bounded line:
  `RIFT ECHO CLEARED — <History>; Resonant Focus entitlement earned.`
  The concurrent `CausewayAtlasAdventure` already does the first half; it does not name
  the reward.
- On `N` (or station interaction), `session.clear()` then reload
  `origin_scene_path`. The restored-camp presentation already appears from source-Saga
  History via `CausewayReturnVisit`, `CausewayTraffic`, `CausewayRescue`,
  `CausewayWinch`, and `GatehouseGate`; no new return system is needed.
- Preserve the existing `PrototypeRetryUI` scene-reload semantics. With the session
  autoload, a retry reloads into the active Corruption, which is a valid “retry the
  attempt” behaviour; partial `completed_pack_ids` are transient and the durable reward
  is only committed at boss completion.

### P5 — Tests

Replace or repair the seven dead smoke tests, or add one end-to-end play test that:

1. builds a disposable profile with all five Causeway packs + Connected Hearth;
2. begins Rift Echo;
3. starts each director pack and resolves it;
4. asserts transformed spawn counts, Fracture pressure, boss completion;
5. asserts first-clear History + unlock + idempotent replay + save/reload;
6. asserts N/return clears the session and the restored camp is visible;
7. runs headless with an explicit `*_OK` marker.

Add the chosen test to both `verify.ps1` and `verify.sh`. The concurrent
`tests/play_ep64_veteran_return.gd` is the right shape but did not produce a completion
marker within the probe budget; treat it as in-flight, not evidence.

---

## 6. In-flight Episode 64 snapshot (uncommitted; observed 19:26–19:43)

This is **not** HEAD. It is recorded so the lead does not duplicate work and so the
remaining deltas are visible.

### What it already does

- Adds `EndgameAtlas` autoload and `atlas_corruption` (`N`) input (§5 P0).
- Adds all 18 atlas packs to `EncounterCatalog`.
- Rewrites `PrototypeEncounterDirector.start_pack` to resolve/append/pressure, and
  `_record_progression` to route Atlas completions to the session.
- Adds `ProgressionService.record_atlas_corruption_completed`.
- Re-adds `FOCUS_RESONANT` / `FOCUS_LUCID` and an unlock gate in
  `reforge_equipped_core_focus`.
- Adds to `ruined_causeway.tscn`: `AtlasPresentation`, `AtlasRiftEchoEnvironment`,
  `CausewayAtlasAdventure`, `VeteranReturn` station and `TidewisePassage`.
- Adds new scripts `atlas_rift_echo_environment.gd`, `causeway_atlas_adventure.gd`,
  `veteran_return_station.gd`.
- Adds `coordinated_passage_active` to the session and the optional Tidewise passage
  (requires Tideweave Compact + Hearth Connection).
- Fixes `get_node` → `root.get_node` in five legacy tests.

### In-flight test results (snapshot, not HEAD)

| Test | Result | Failure |
|---|---|---|
| `smoke_package_26...` | **PASS** | `PACKAGE_26_ENDGAME_ATLAS_FIRST_CORRUPTION_SMOKE_OK` |
| `smoke_package_33...` | **PASS** | `PACKAGE_33_RIFT_PRESENTATION_SLICE_SMOKE_OK` |
| `smoke_package_27...` | fail | line 87: `active_requested_pack` does not exist on the director |
| `smoke_package_28...` | fail | line 58: ordinary instructions lack `"N Atlas after mastery"`; Silent Archive also has no `AtlasPresentation` |
| `smoke_package_30...` | fail | line 165: History metadata has no `modifier_ids` |
| `smoke_package_31...` | fail | line 116: History metadata has no `modifier_ids`; anchors also absent (line 125) |
| `smoke_package_32...` | fail | line 81: `active_requested_pack`; anchors absent (line 122) |
| `tests/play_ep64_veteran_return.gd` | inconclusive | no completion marker within 6000 frames; `tmp_ep64_load.gd` also silent |

Note: `--quit-after` makes Godot exit 0 even after an assertion error, so markers and
error lines are authoritative, not exit codes.

### In-flight gaps / risks

1. **Input collision.** `atlas_corruption` and `item_reforge_focus` both use `N`
   (`project.godot:167`). At the Causeway Hearth, pressing `N` can both reforge the Core
   and enter/return Atlas. Resolve before shipping (different key, or gate Atlas to the
   station interaction, or suppress Hearth reforge during Atlas).
2. **Interaction ownership.** `VeteranReturnStation` uses `L` at `(-4, 1.2, 11)`; the
   `CausewayReturnVisit` crew uses `L`/`K` near `(0, 0.9, 11.8)`; `HearthServiceArea`
   uses `J/C/N/M/Z`. There is no Causeway interaction owner (unlike Larkspur/Mossbell),
   so one `L` press can drive multiple handlers. Add an owner or separate the volumes.
3. **`active_requested_pack` missing.** The function is preserved (`active_pack` is the
   canonical requested ID; `_active_transformed_pack` is separate), but the old test
   contract expects the property. Either add a read-only alias or update tests.
4. **Effective modifier provenance missing.** `record_atlas_corruption_completed`
   writes `modifier_choice_id` only. Package 30/31 expect `metadata.modifier_ids` with
   the effective baseline + choice IDs. Derive via
   `EndgameAtlasCatalog.modifier_ids(corruption, choice)`.
5. **Silent Archive presentation missing.** Only Causeway gets `AtlasPresentation`;
   Package 28 asserts the Archive presentation as well. Add the node or scope the
   contract to Rift Echo only.
6. **Modifier/difficulty selection surfaces missing.** No `AtlasFractureChoice`,
   `AtlasBarrageChoice`, `AtlasStandardDifficulty`, `AtlasInterlockedDifficulty`
   nodes in the scene. Defaults are sufficient for a completed run, but Packages 30/32
   parity is not composed.
7. **Locked focus cycling.** `FOCUS_RESONANT`/`FOCUS_LUCID` are inserted into
   `CRAFTED_FOCUSES`, so a non-veteran pressing “cycle focus” can hit the unlock error
   after Cadence instead of wrapping. `cycle_equipped_core_focus` should skip locked
   foci or stop at the last unlocked one.
8. **No Atlas companion/co-op recognition.** `record_atlas_corruption_completed` does
   not append companion shared history or call `CoopSessionAuthority.record_host_saga_
   completion(source_saga)`. If the adventure is co-op/companion-bearing, decide this
   explicitly; do not invent an Atlas-specific companion milestone.
9. **Isolation still one-sided.** Neither `ChronosSession` nor `SagaTravelArea` checks
   `EndgameAtlas.is_active()`. Package 28’s isolation claim remains false even after
   the in-flight work.
10. **`CausewayAtlasAdventure` does not restore the approach trigger/gate** after a
    manual `clear()` without scene reload. Current return reloads the scene, so this is
    latent rather than observed.

---

## 7. Authority that must be preserved

| Authority | Preserve |
|---|---|
| Durable progression | `ProgressionService._commit` transactional candidate/save/audit; idempotent command IDs; append-only `HistoryRecord`; `permanent_unlocks`; no new schema (PlayerProfile `CURRENT_SCHEMA_VERSION = 8`). |
| Reward expression | Existing Evergreen Core crafted-focus persistence and reforge costs (`FOCUS_GOLD_COST`, `FOCUS_ORE_COST`); one deterministic entitlement, no repeat farm. |
| Session | `EndgameAtlasSession` owns only transient active corruption/choice/difficulty/origin/completed packs; never serialized; `can_begin` eligibility; `clear()` emits. |
| Encounter identity | `PrototypeEncounterDirector.encounter_completed` must keep emitting the canonical requested pack ID so `EncounterGate`/multi-gates preserve authored topology; transformed identity is for spawning/telemetry/Atlas completion only. |
| Companion biography | Existing `CompanionRelationshipCatalog` shared-history milestone on Saga completion via `_append_companion_shared_history`; no Atlas-specific companion record without a decision. |
| Co-op | `CoopSessionAuthority` host/world-owner authority; only the host commits world progression; guest recognition goes through existing `CoopParticipationReceipt` for the source Saga, not a new Atlas ledger. |
| Failure/retry | `PrototypeRetryUI` scene reload; durable History/hearth/equipment untouched; no new loss economy. |

---

## 8. Established defects (record separately; do not “fix” in this report)

1. **Atlas runtime unloadable at HEAD.** `endgame_atlas_session.gd:192` calls
   `ProgressionService.record_atlas_corruption_completed`, which does not exist. This is
   the root cause of the presentation/choice-area compile cascade.
2. **Documentation asserts delivered integration that HEAD never had.** Package 26 claims
   the autoload and N key; Package 28 claims scene presentation and travel/Chronos
   isolation; Packages 30–33 claim scene anchors and verifier inclusion. `project.godot`,
   both scenes, `verify.ps1`, `verify.sh`, and `git log -S` contradict those claims.
3. **Atlas reward IDs do not resolve in current itemization.** `unlock.atlas.focus.
   resonant` / `...lucid` are catalog-only; `ItemizationCatalog` at HEAD has only Edge,
   Bastion, Cadence and no focus-unlock mapping.
4. **Atlas pack IDs are not resolvable.** `EncounterCatalog.pack()` has no
   `pack.atlas.*`; a wired director would spawn nothing.
5. **Isolation is one-sided.** Atlas blocks itself during Chronos, but Chronos and Saga
   travel do not block during Atlas.
6. **Stale Package 14 regional-network test** references removed `ProgressionCatalog`
   symbols; it is not in the verifier, so it silently rots.
7. **Seven stale Atlas smokes** are unparseable, absent from the verifier, and written as
   `SceneTree` scripts that call Node-only `get_node()`. They cannot have run in this
   history.

---

## 9. Exact files inspected

**Runtime / content**
- `game/scripts/content/endgame_atlas_catalog.gd`
- `game/scripts/runtime/endgame_atlas_session.gd`
- `game/scripts/runtime/endgame_atlas_presentation.gd`
- `game/scripts/world/atlas_modifier_choice_area.gd`
- `game/scripts/world/atlas_difficulty_choice_area.gd`
- `game/scripts/runtime/encounter_director.gd`
- `game/scripts/runtime/encounter_trigger.gd`
- `game/scripts/content/encounter_catalog.gd`
- `game/scripts/progression/progression_service.gd`
- `game/scripts/progression/itemization_catalog.gd`
- `game/scripts/progression/player_profile.gd`
- `game/scripts/progression/progression_catalog.gd`
- `game/scripts/progression/regional_preparation_catalog.gd`
- `game/scripts/progression/hearth_service_area.gd`
- `game/scripts/progression/progression_hud.gd`
- `game/scripts/runtime/coop_session_authority.gd`
- `game/scripts/runtime/chronos_session.gd`
- `game/scripts/runtime/saga_travel_area.gd`
- `game/scripts/world/causeway_return_visit.gd`
- `game/scripts/world/causeway_traffic.gd`
- `game/scripts/world/causeway_rescue.gd`
- `game/scripts/world/causeway_winch.gd`
- `game/scripts/world/prototype_journey_ui.gd`
- `game/scripts/world/prototype_retry_ui.gd`
- `game/ruined_causeway.tscn`
- `game/silent_archive.tscn`
- `project.godot`

**Tests**
- `tests/smoke_package_26_endgame_atlas_first_corruption.gd`
- `tests/smoke_package_27_endgame_atlas_second_corruption.gd`
- `tests/smoke_package_28_endgame_atlas_presentation.gd`
- `tests/smoke_package_30_atlas_modifier_selection.gd`
- `tests/smoke_package_31_atlas_echo_choice.gd`
- `tests/smoke_package_32_atlas_bounded_difficulty.gd`
- `tests/smoke_package_33_rift_presentation_slice.gd`
- `tests/smoke_package_14_regional_network.gd`
- Live tests listed in §4.2 (11, 15, 26 coop, companion, retry, ep28/55/56/58/59,
  progression domain, encounters)

**Docs**
- `docs/systems/endgame-atlas.md`
- `docs/systems/failure-recovery-and-difficulty.md`
- `docs/decisions/endgame-atlas-reward-authority.md`
- `docs/decisions/endgame-atlas-presentation-grammar.md`
- `docs/decisions/endgame-atlas-bounded-difficulty.md`
- `docs/decisions/endgame-atlas-two-corruption-generalization.md`
- `docs/decisions/endgame-atlas-authored-modifier-selection.md` (referenced)
- `docs/decisions/post-package-28-endgame-atlas-depth.md`
- `docs/decisions/veteran-progression-and-equipment-loops.md`
- `docs/implementation/package-26/27/28/30/31/32/33-*endgame*`
- `scripts/verify.ps1`, `scripts/verify.sh`

**In-flight (uncommitted, separately reported)**
- `game/scripts/world/causeway_atlas_adventure.gd` (untracked)
- `game/scripts/world/atlas_rift_echo_environment.gd` (untracked)
- `game/scripts/world/veteran_return_station.gd` (untracked)
- `tests/play_ep64_veteran_return.gd`, `tests/tmp_ep64_load.gd` (untracked)
- Modified `project.godot`, `ruined_causeway.tscn`, encounter catalog/director,
  itemization/progression, session, five legacy tests.

---

## 10. Recommended next decision for the lead

**Do not rebuild Atlas from scratch.** Choose one of:

- **A. Ship the concurrent Episode 64 composition** (VeteranReturn station + Tidewise
  passage + retained Atlas), after closing the §6 gaps that matter to its scope.
  Functional Rift Echo completion is close: Package 26 and Package 33 already pass in
  the in-flight snapshot, and the missing pieces are small (input collision, HUD line,
  provenance, one alias, Silent Archive node).
- **B. Ship the minimal retained Rift Echo** with defaults (Fracture/Standard), the
  five-file glue, one `AtlasPresentation` node, HUD text, reward call, and a single
  end-to-end test. This drops Package 30–33 selection/presentation parity but preserves
  all durable authority and the restored-world return.

Either way, keep Packages 26–33 as the design/authority source, but treat their
“implementation complete” status as **not runtime-complete**. The live systems in §4.2
are the foundation the adventure should compose with.
