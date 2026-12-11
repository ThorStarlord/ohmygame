# Epoch IX Coherence Review — 2026-12-11

**Status:** INDEPENDENT READ-ONLY REVIEW. Not a balance, visual, human-play, or release qualification claim. **Episode 67 disposition:** the key collision, Even Hand protection/dead companions, tether overlap, warning progression leakage, warning context guard and stale HUD were corrected; see `docs/analysis/2026-12-11-episode-67-coherence-pass.md`. Remaining items are retained as limits/next responsibility.

**Candidate:** `d72800f58ec416f4b5c034180e29c969fce4ac3f` (`feat/episode-59-lantern-vale`). The worktree was clean when the audit began. It became dirty during the audit because the Episode 67 warning work was being written concurrently; that work is **not** part of this review. To keep HEAD evidence stable, every test below ran against a clean `git archive HEAD` snapshot in a separate temporary directory. No git write command, runtime, scene, test, owner save, or live profile was modified. One diagnostic test (`tests/diag_ep67_coherence.gd`) and this report are the only additions.

## Verdict

The accumulated game is **connected at HEAD**: First Journey → Causeway → Tideweave travel works through the ordinary route markers; Compact-only Tideweave progress cannot claim the Saga in ProgressionCatalog or Chronos; the completed Saga grants a distinct History, a Connected portable Hearth, and a memorial; Atlas/Chronos entry, return, and isolation pass their focused regression; durable equipment/Hearth/History survive reload.

The consequential defects are in the **Tideweave climax and its legibility**, not in save authority:

- the Even Hand can be killed while protected. The 15% allowance is damage, not a nonlethal gate (high; already being closed by an uncommitted working-tree change at the time of audit);
- a dead companion still satisfies the companion-proximity cooperation condition (high; unaddressed);
- `O` is both Atlas entry and the companion "use major" command, and `X` is both the player's major and the Tideweave/Veteran station choice (medium);
- the School tether overlaps the Migrant School station, so one `L` press restores the tether **and** dispatches the station (medium);
- the fourth Saga wave says "Hearth tether" but severs the Assembly anchor (medium);
- the progression report advertises four archived Sagas after Tideweave mastery while the Chronos Archive has only three reactivation rifts (medium);
- the Tideweave HUD says `M mute`, but `M` is Core refine and no mute action exists (low-medium).

No established hard blocker was found at HEAD. The closest player-facing risks are the protected-kill bypass and the fact that leaving/returning mid-Saga restarts the sequence rather than resuming it.

## Findings

### F1 — High — The Even Hand can be defeated while protected

**HEAD evidence:** [`even_hand_boss.gd`](../../game/scripts/runtime/even_hand_boss.gd) `:169-171` (HEAD) applies `combatant.take_damage(incoming * 0.15, source)` while `_protected` is true. `Combatant.take_damage()` clamps against current health but does not make the hit nonlethal, and `_on_defeated()`/the encounter director accept the death. A synthetic probe (`EP67_DIAG_EVEN_HAND_PROTECTED_KILL_OK`) defeated the 760 HP boss with one protected hit in the bounded harness. This bypasses the three-tether + companion cooperation condition that is the Saga's authored climax.

**Current working tree:** an uncommitted change clamps protected damage to leave 1 HP ([`even_hand_boss.gd`](../../game/scripts/runtime/even_hand_boss.gd) current `:174-176`). That is the right direction, but it is not in HEAD and has no regression yet. **Smallest correction:** keep the clamp (or make protected hits nonlethal explicitly), and add a `smoke_ep66_even_hand.gd` assertion that a protected finisher cannot defeat the boss while `is_protected()` is true.

### F2 — High — A dead companion satisfies the Even Hand's cooperation gate

**Evidence:** [`even_hand_boss.gd`](../../game/scripts/runtime/even_hand_boss.gd) `:343-351` (HEAD) scans `party_companion` and checks only `global_position.distance_squared_to(...)`. It never checks the companion `Combatant.current_health` or a living/defeated state. Companion controllers have no defeat handler, so a defeated companion node stays in the group and at its last position. The synthetic probe (`EP67_DIAG_DEAD_COMPANION_COOPERATION_OK`) killed Sigrid, placed her body within 8m, and `is_cooperation_active()` returned true. This lets a player deliberately or accidentally sacrifice a companion and still open the vulnerability window.

**Smallest correction:** require a living `Combatant` in `_companion_within_range()` (and in the `TideweaveReach` Sigrid brace check at `:180`, which also tests only node validity). Because there is no revive service, pair this with an explicit recovery path: the player can leave and re-enter the scene (which resets the Saga) or a Hearth/retry reset. Add a regression that kills both companions and asserts the boss stays protected, then re-enters and sees a fresh Saga.

### F3 — Medium — `O` is both Atlas entry and companion major use; `X` is both player major and station choice

**Evidence:** [`project.godot`](../../project.godot) maps `command_major_use` to `O` (`:156` at HEAD) and `atlas_corruption` to `O` (`:200` at HEAD). [`party_controller.gd`](../../game/scripts/runtime/party_controller.gd) `:56-57` calls `command_major_use()` on that action; [`endgame_atlas_session.gd`](../../game/scripts/runtime/endgame_atlas_session.gd) `:20-22` begins Atlas on the same physical key. Both read `is_action_just_pressed()` in `_process`; neither consumes the other. After Causeway mastery, pressing `O` for the companion command can reload the scene into Atlas, and pressing `O` to enter Atlas also commands companion majors. The on-screen Causeway legend advertises `O Atlas Rift Echo` but not `O companion major`, so the collision is under-advertised. The documented O-vs-N separation is intact (`N` is `item_reforge_focus`), but O is not free.

Separately, [`veteran_return_station.gd`](../../game/scripts/world/veteran_return_station.gd) `:51-52` reads `major_ability` (`X`) to toggle the Tidewise passage while [`player_controller.gd`](../../game/scripts/player_controller.gd) `:112-113` executes ability slot 5 on the same key. The Tideweave compact-hold hint also names `X` as "Hold the Line" (`tideweave_reach.gd:152,198`), which is only true for Vanguard (`is_holding_line`).

**Smallest correction:** move one binding per collision and add an input-map uniqueness assertion. `atlas_corruption` is the natural one to move off `O` (or make Atlas entry station-only, as the VeteranReturn station already offers). Do not treat this as a text-only fix; the scene reload makes accidental Atlas entry consequential. Owner decision is required because [Episode 64](../../docs/implementation/episode-64-veterans-return.md) explicitly chose O for Atlas.

### F4 — Medium — School tether and Migrant School station double-dispatch on one `L`

**Evidence:** [`tideweave_saga_director.gd`](../../game/scripts/world/tideweave_saga_director.gd) `:123-127` places the School tether at `(-8, 0, 7)` with a 3.6×3×3.6 area. [`tideweave_reach.gd`](../../game/scripts/world/tideweave_reach.gd) `:1247-1265` places `MigrantSchool` at `(-8, 1.2, 5)` with a 5×3×5 area. The volumes overlap. Both [`tideweave_tether.gd`](../../game/scripts/world/tideweave_tether.gd) `:86-92` and [`ordinary_life_station.gd`](../../game/scripts/world/ordinary_life_station.gd) `:28-39` read `world_interact` (`L`), and [`tideweave_reach.gd`](../../game/scripts/world/tideweave_reach.gd) `interact_station()` (`:460` ff.) has no `_saga_active` guard. The synthetic probe (`EP67_DIAG_DOUBLE_DISPATCH_OK`) severed the School tether, stood at `(-8, 0.9, 6.5)`, and one `L` press restored the tether while also restoring the Hearth Memory domain through the School lesson. The Assembly tether (`Tether1` at `(0, 0, 2.2)`) likewise overlaps the Tide Assembly station, though its restored-phase branch only changes the local tow choice.

**Smallest correction:** early-return from `interact_station()` while `_saga_active` (the Saga needs tether interaction, not station interaction), or mark both stations `interaction_input_deferred = true` for the duration and dispatch them through the director after the Saga. Add a regression that presses `L` once at the overlap and asserts exactly one state change.

### F5 — Medium — Wave 4 narrates a "Hearth tether" but severs the Assembly anchor

**Evidence:** [`tideweave_saga_director.gd`](../../game/scripts/world/tideweave_saga_director.gd) `:43-48` sets wave index 3's hint to "Restore the Hearth tether; the portable Hearth is the crossing's memory" and `sever` to `1`. Its `_build_anchors()` (`:123-127`) maps index `1` to `"Assembly tether"` at `(0, 0, 2.2)`, index `0` to School, and index `2` to Salvage; there is no Hearth anchor. The synthetic probe (`EP67_DIAG_WAVE_LABEL_OK`) confirmed `Tether1` is at the Assembly position. A player looking for a Hearth tether will find no such object, and the actual severed bond is the Assembly's.

**Smallest correction:** change the wave-4 objective/hint to "Assembly tether" (the Hearth-barge has no anchor), or add a genuine Hearth anchor and raise `REQUIRED_TETHERS`/update the three-tether contract. The text correction is smallest and preserves the existing mechanic.

### F6 — Medium — Four archived Sagas are reported; only three can be reactivated

**Evidence:** [`progression_catalog.gd`](../../game/scripts/progression/progression_catalog.gd) `:355-369` includes `SAGA_TIDEWEAVE_WATERS_DIVIDE` in `archived_saga_ids()` as soon as its five milestones and History exist. [`progression_report.gd`](../../game/scripts/progression/progression_report.gd) `:42,102-103` prints "Chronos: 4 archived Saga context(s) available." [`chronos_archive.tscn`](../../game/chronos_archive.tscn) `:62-99` has exactly three `ChronosPortalArea` rifts: Causeway, Silent Archive, Infinite Hunger. There is no Tideweave rift. `ChronosSession.can_open_archive(profile, tideweave)` is nevertheless true after the Saga because the Connected portable Hearth unlocks `service.history_archive`. The synthetic probe (`EP67_DIAG_SAGA_OK ... archived_report=4 chronos_rifts=3`) confirms the mismatch.

**Smallest correction:** either add a Tideweave rift to the Chronos Archive (scope increase, and the historical Tideweave scene has no Chronos handling), or filter the report/archive predicate to Sagas with a reactivation rift. Until then, the report's count is misleading, and Tideweave mastery is not actually a Chronos context.

### F7 — Low-Medium — Tideweave advertises `M mute`; `M` refines the Core and no mute action exists

**Evidence:** [`tideweave_reach.gd`](../../game/scripts/world/tideweave_reach.gd) `:875-878` prints `WASD move | L interact | K alternate | X Hold the Line | V travel | M mute`. [`project.godot`](../../project.godot) maps `item_refine_quality` to `M` (`:172` at HEAD), and [`hearth_service_area.gd`](../../game/scripts/progression/hearth_service_area.gd) `:27-28` executes it while the player is on the Hearth-barge. There is no `mute` input action (checked by the diagnostic: `mute_action=false`), and Tideweave has no audio node. Pressing `M` at the barge refines a Core rather than muting; pressing it elsewhere does nothing. Larkspur uses a real local mute handler on `M`; Mossbell uses `F9`.

**Smallest correction:** remove `M mute` from the Tideweave controls, or replace it with `F9 mute` and add the existing local-audio mute pattern. Do not leave a prompt that invokes a progression action.

### F8 — Low — Title still instructs "Complete three Saga paths" after First Journey is complete; Tideweave is invisible there

**Evidence:** [`first_journey_title.gd`](../../game/scripts/world/first_journey_title.gd) `_update_progress()` `:41-49` sets `FIRST JOURNEY COMPLETE` but leaves `_detail` at its default "Complete three Saga paths and carry their History into tomorrow" (`:127-130`) because the `elif progression.profile.revision > 0` branch is skipped when `finished` is true. [`prototype_journey_status.gd`](../../game/scripts/world/prototype_journey_status.gd) `:7-11` intentionally lists only the original three Sagas; the title, help, and story panels never name Tideweave. The synthetic probe (`EP67_DIAG_TITLE_STALE_OK`) confirms the stale detail.

**Smallest correction:** set `_detail` in the `finished` branch to a truthful line that says the saved world remains open and the Causeway route markers include the separate Tideweave Saga. This is the cheapest fix for the First Journey → Tideweave discoverability gap.

### F9 — Low-Medium — Tideweave's compact-hold hints assume Vanguard

**Evidence:** [`tideweave_reach.gd`](../../game/scripts/world/tideweave_reach.gd) `:152,186-200` says "Hold the Line (X)" and "X — Hold the Line"; `_seam_pulse()` (`:142`) checks `_player.is_holding_line()`. The player can carry any unlocked Job into Tideweave (`player_loadout_controller.gd:17-21` restores `profile.active_job`), and `is_holding_line()` is Vanguard-specific. A non-Vanguard player sees a false instruction and has only the `K` stamina brace as the reliable response.

**Smallest correction:** phrase the hint as "X — major ability (Vanguard: Hold the Line)" or gate the hint on the current Job's ability. This preserves the mechanic while making the constructed choice readable.

### F10 — Low-Medium — Leaving mid-Saga restarts the sequence rather than resuming

**Evidence:** [`tideweave_saga_director.gd`](../../game/scripts/world/tideweave_saga_director.gd) is scene-local; `_ready()` (`:58-79`) starts with `_active = false`, `_wave_index = 0`, `_closed = false`, and `_eligible()` (`:152-162`) requires only the Compact and no Saga History. Completed wave milestones are durable, but the sequence index is not. Leaving to the Causeway during the Even Hand and returning re-runs waves 0–3 before the boss. This is not a hard block (the milestones are idempotent and the player can restart), but it is a continuity failure at the Saga's most demanding point.

**Smallest correction:** either persist the wave index in the Tideweave session (not `PlayerProfile`) and rebuild the director at that index, or state explicitly that leaving restarts the crossing and provide a station prompt. Do not add a new durable schema for this.

### F11 — Medium (evidence integrity) — A registered test prints a SCRIPT ERROR and still exits 0

**Evidence:** `tests/smoke_package_12_second_scene.gd` starts four directors, then immediately `scene.queue_free()` and `quit(0)` (`:59-62`). Enemies still process a physics tick; [`enemy_actor.gd`](../../game/scripts/runtime/enemy_actor.gd) `:449` calls `get_tree().current_scene.add_child(strike)` on a null `current_scene` (likewise `:472,482`). The test log contains repeated `SCRIPT ERROR: Cannot call method 'add_child' on a null value` and still prints `PACKAGE_12_SECOND_SCENE_SMOKE_OK`; the process exit code is 0. `verify.ps1` checks only exit codes, so this errors pass the canonical gate.

**Smallest correction:** guard `get_tree().current_scene` (and the tree) before adding strike/hook nodes, and stop/queue-free the directors before the test frees the scene. The verifier should treat unexpected engine script errors as failures, or at minimum this test must not print them.

### F12 — Low — Focused-test coverage gaps for the seams above

**Evidence:** [`smoke_first_journey_route.gd`](../../tests/smoke_first_journey_route.gd) `:10-35` asserts Causeway → Archive and Causeway → Larkspur but never Causeway → Tideweave or the Tideweave return. [`smoke_package_13_chronos_scene.gd`](../../tests/smoke_package_13_chronos_scene.gd) asserts exactly the three existing rifts, so it does not catch the four-archive report mismatch. `smoke_ep66_even_hand.gd` pins the 15% protected hit and the vulnerable finisher, but not protected nonlethality or a dead companion. No test covers the School tether/Migrant School overlap or the title stale-copy case. The new diagnostic is synthetic and is not registered in the verifier.

**Smallest correction:** extend the existing focused tests where possible (route topology, Even Hand contract, Chronos archive count) rather than adding a second framework. The diagnostic can remain an unregistered probe or be folded into those files.

## Answers to the requested questions

### 1 — First Journey → ordinary return → Tideweave travel/discoverability

The chain is implemented and tested. `first_journey_title.gd` continues into `game/ruined_causeway.tscn`; the Causeway's `TideweaveTravel` marker at `(10, 1.2, 12)` targets `game/tideweave_reach.tscn` and requires `hearth.causeway_camp`'s `service.regional_travel` ([`ruined_causeway.tscn`](../../game/ruined_causeway.tscn) `:185-193`). The return `ReturnCauseway` marker is ungated ([`tideweave_reach.gd`](../../game/scripts/world/tideweave_reach.gd) `:1013-1023`). `play_ep62_tideweave_reach.gd` (exit 0, `EP62_CAUSEWAY_TRAVEL_OK`), `play_ep63_tideweave_hearth.gd` (exit 0), `play_ep64_veteran_return.gd` (exit 0), and `play_ep66_waters_divide.gd` (exit 0) all exercise this route with real travel actions. The First Journey title/route/completion/playthrough smokes all exit 0.

Discoverability is the weak link, not connectivity. The route sign is hidden until travel is unlocked (`saga_travel_area.gd:20-22`), so before the first Saga the player sees only an invisible area and a locked prompt if they happen to stand in it. After the first Saga, the third sign is visible at the Causeway camp, but the title, help, story, and First Journey objective never name Tideweave. After First Journey completion the title even keeps the stale three-Saga instruction (F8).

### 2 — Compact-only versus complete Saga mastery

| State | What it grants | What it does not grant |
|---|---|---|
| Compact-only (`history.tideweave.compact_renewed`, up to People/Memory/Connection) | one `world_event` History; Hearth Kindled (2–3 domains); `service.rest` + `service.field_crafting`; visible Saga invitation | no Tideweave milestone, no `history.saga.tideweave_waters_divide`, no Saga memorial, no School "crossing" board, no `service.history_archive`/`service.regional_travel` on the portable Hearth, no `archived_saga_ids` entry, no Chronos archive from Tideweave |
| Complete Saga (five packs) | five milestones; separate Saga History; Connected Hearth (all six services); Assembly memorial; School crossing state; later-life re-entry | the Chronicle/First Journey count still says three Sagas; there is no Chronos rift for Tideweave |

The separation is sound in authority: `ProgressionCatalog.is_saga_complete()` requires the five milestone IDs; `archived_saga_ids()` additionally requires the Saga History; `ChronosSession.can_reactivate()` uses both; `PrototypeJourneyStatus` explicitly excludes Tideweave. The synthetic probe `EP67_DIAG_COMPACT_OK` confirms Compact-only is `saga_history=false`, `hearth=kindled`, `invitation=true`, `archive=false`. `EP67_DIAG_SAGA_OK` confirms the complete Saga is `saga_history=true`, `hearth=connected`, `memorial=true`. **Compact does not masquerade as Saga mastery.**

The Saga is reachable from ordinary play after the Compact: the invitation is at `(0, 1.2, 11.5)` in the Reach and the Compact-only character sees it. It is not visible from the title or First Journey UI, and the HUD does not point back to the invitation. A low-severity state-derivation note: `TideweaveReach._sync_from_history()` returns early if the Compact History is missing (`:404-408`), so a profile with Saga History but no Compact would render as not-complete; that state is not reachable through ordinary play because the Compact is a Saga prerequisite, but the scene should derive mastery from the Saga History independently.

### 3 — Endgame Atlas and Chronos entry/return; context isolation; new content

At HEAD both contexts pass their focused contracts. `play_ep64_veteran_return.gd` (exit 0, `EP64_VETERAN_RETURN_OK`), `play_ep65_echo_chorus.gd` (exit 0, `EP65_ECHO_CHORUS_OK`), and `smoke_ep65_context_authority.gd` (exit 0, `EP65_CONTEXT_AUTHORITY_OK`) cover Atlas entry, first clear, abort, defeat/retry, title exit, durable reload, and the bidirectional Chronos/Atlas refusals. `smoke_package_13_chronos_scene.gd` and `smoke_package_13_chronos_reactivation.gd` exit 0. Ordinary travel is blocked during both contexts by [`saga_travel_area.gd`](../../game/scripts/runtime/saga_travel_area.gd) `:42-47,69-77`; Atlas and Chronos refuse each other through [`endgame_atlas_session.gd`](../../game/scripts/runtime/endgame_atlas_session.gd) `:39-61` and [`chronos_session.gd`](../../game/scripts/runtime/chronos_session.gd) `:20-37,133-138`.

New Tideweave content at HEAD is reachable only through ordinary travel and is therefore blocked while Atlas/Chronos are active. The uncommitted Episode 67 work is different: it adds scene-local content to `silent_archive.tscn` and `tideweave_reach.tscn` (see the merge-gate note below). The existing `WarningRecordStation` reads `L` with no Atlas/Chronos guard, and the warning director starts encounter packs without a context check. That is a genuine integration risk for Episode 67, not a HEAD defect.

### 4 — Durable character/equipment/Hearth/companion continuity

The Progression autoload survives scene replacement; ProfileStore is the only durable writer. `smoke_ep65_context_authority.gd` stage 10 reloads from disk and confirms the Atlas first-clear History, Causeway Saga History, permanent unlock, equipped Core/focus, and connected Hearth services persist; `smoke_package_11_itemization.gd` and `smoke_progression_domain.gd` exit 0. The player's active Job is restored from `profile.active_job` ([`player_loadout_controller.gd`](../../game/scripts/runtime/player_loadout_controller.gd) `:17-21`); Hearth domains and companion roster/bond state live in the profile. `play_ep63` re-enters Tideweave and confirms the same Hearth identity/services and the School state; `play_ep66` returns through the Causeway and confirms the memorial/School/Hearth persist.

Caveats: Tideweave's player and Hearth service set `active_saga_id` to empty ([`tideweave_reach.tscn`](../../game/tideweave_reach.tscn) `:30`; [`tideweave_reach.gd`](../../game/scripts/world/tideweave_reach.gd) `:1204`), so Saga-contextual item modifiers/`C Adapt Core` are not active there; equipment persists but adaptation is not a usable Tideweave affordance, and the HUD does not mention it. Companions are scene-local nodes that respawn at their authored starting jobs; the durable roster/bond authority is not lost, but no test directly asserts a companion relationship milestone across the Tideweave round trip. Both facts are continuity gaps in presentation/test coverage, not observed durable loss.

### 5 — Discoverability/readability of markers and constructed choices

The travel markers are readable once unlocked: `saga_travel_area.gd` builds a sign label and a centered prompt with the destination name, and reports the Atlas/Chronos/locked reasons in `travel_prompt_text()`. `play_ep62`/`play_ep63` exercise the real `V` action. The Causeway's three route areas are at `x = -5, 5, 10`, separated enough not to overlap each other; Tideweave is the third sign.

The constructed choices are less legible:

- **O/X collisions** (F3): the on-screen legends do not explain that `O` also commands companion majors or that `X` at the VeteranReturn station also uses the player's major.
- **School tether/station overlap** (F4): the same `L` press does two things at the same location.
- **Hearth tether label** (F5): the wave text names an object that does not exist.
- **Tideweave HUD** (F7): `M mute` is false; `B` (Chronos, available after the Saga) and `P` (no ProgressionHud node in Tideweave) are not mentioned. The Tideweave HUD is the only in-scene control legend and it is incomplete.
- **Vanguard assumption** (F9): `X Hold the Line` is not true for other Jobs.
- **Title** (F8): after First Journey completion, the title says the world remains open but keeps the stale "Complete three Saga paths" instruction and does not mention Tideweave.

### 6 — Even Hand protected damage / companion requirement: bypasses and obstructions

- **Protected chip kill:** confirmed at HEAD (F1). The boss is damage-reduced, not nonlethal; the cooperation mechanic can be skipped by attrition. The uncommitted working-tree clamp addresses it; lock it with a test.
- **Dead companion:** confirmed (F2). A dead companion's node remains in `party_companion` and satisfies proximity. This is a bypass and makes the "companion present" requirement semantically false.
- **No companion present:** ordinary Tideweave always spawns Sigrid and Eira, so the absent-companion case is not reachable in the authored scene. If both are dead, HEAD still counts their bodies; if F2 is fixed without a revive/reset, the boss would be unopenable, but the player can leave and re-enter to reset the Saga (F10). Add a deliberate recovery path when tightening F2.
- **Tethers unreachable:** the raft cluster is contiguous (Assembly at `(0,4)`, School at `(-8,5)`, Salvage at `(8,5)`, Hearth-barge at `(0,-2)`, with touching/overlapping decks), and the anchors sit on those decks. Existing tests use prepared positioning, so walking reachability is not directly proven, but no geometry obstruction was found. The School anchor is also inside the School station's interaction volume (F4).
- **Boss ignored while another objective completes:** there is no alternate Saga completion. The boss can be ignored while the player runs to tethers or rests; that is the intended loop. The protected chip kill is the only way to complete the encounter without the loop.
- **Leave/return:** leaving mid-Saga resets the sequence (F10); it does not block completion, but it loses boss progress and forces a replay. `Retry` and ordinary return are available.

### 7 — Established consequential defect blocking reach/continuation

**No hard blocker was established at HEAD.** The 18 focused runs all exit 0 and the full Tideweave Saga test completes end-to-end. The consequential defects above are bypasses (F1/F2), state collisions (F3/F4), misleading prompts (F5–F9), a continuity reset (F10), and an evidence-integrity gap (F11). The WIP Episode 67 integration (below) is the only item that could become a blocker if merged unguarded.

## Merge-gate note: the in-progress Episode 67 work (not HEAD)

The working tree was dirty during the audit. These observations are **not** part of HEAD and may already be changing; they are recorded because the task asks whether new Tideweave/adventure content can be added without breaking the accumulated product.

1. **Warning packs reuse the Tideweave Saga's progression IDs.** The untracked `game/scripts/world/warning_expedition_director.gd` lists `pack.tideweave.arrival/school/salvage/warden` (`:27-42`) and starts them through `PrototypeEncounterDirector` (`:252-267`). `PrototypeEncounterDirector._record_progression()` ([`encounter_director.gd`](../../game/scripts/runtime/encounter_director.gd) `:117-145`) calls `ProgressionService.record_encounter_completed(pack_id)`, which grants Tideweave milestones, Gold/Ore, Hearth domains, and potentially the Saga History ([`progression_service.gd`](../../game/scripts/progression/progression_service.gd) `:178-305`; [`progression_catalog.gd`](../../game/scripts/progression/progression_catalog.gd) `:159-168`). Four warning waves would therefore advance the Tideweave Saga to 4/5 without the Saga, and the invitation (which requires only the Compact) would still let the player finish it. The WIP test `tests/play_ep67_warning_travels.gd` does not assert that Tideweave Saga History is absent after the warning.
   - **Required:** give the warning adventure its own encounter progression (no `encounter_progression` entry) or add a director mode that suppresses `record_encounter_completed`; assert `not profile.has_history(&"history.saga.tideweave_waters_divide")` after the warning in the Episode 67 test.

2. **The Silent Archive warning station has no Atlas/Chronos guard.** The untracked `game/scripts/world/warning_record_station.gd` `_process()` (`:50-52`) reads `world_interact` whenever the player is inside; the untracked `game/silent_archive.tscn` adds `WarningRecord` at `:464-466`. Atlas Echo Chorus runs in that same scene, and Chronos can reactivate the Silent Archive historically. Without an `EndgameAtlas.is_active()` / `Chronos.is_historical_context_active()` guard, the warning adventure can be started inside either context. The Tideweave warning director has the same absence of a Chronos guard (B from a completed Tideweave Hearth opens the Chronos archive; the session can survive the scene change).
   - **Required:** guard both warning entry points and add a context-isolation test (start Atlas/Chronos, attempt the warning, assert no session start and no History write).

These are merge gates for Episode 67, not findings against `d72800f`.

## Test receipt

Environment: pinned Godot `4.7.2.stable.official.ed1daf0bf`; clean `git archive HEAD` snapshot; disposable `user://tests/...` profile roots; no owner/live profile touched.

All 18 runs exited 0:

| Run | Marker |
|---|---|
| `smoke_first_journey_title.gd` | `FIRST_JOURNEY_TITLE_SMOKE_OK` |
| `smoke_first_journey_route.gd` | `FIRST_JOURNEY_ROUTE_TOPOLOGY_SMOKE_OK` |
| `smoke_first_journey_completion.gd` | `FIRST_JOURNEY_COMPLETION_SMOKE_OK` |
| `playthrough_first_journey.gd` | `FIRST_JOURNEY_PLAYTHROUGH_OK` |
| `play_ep62_tideweave_reach.gd` | `EP62_TIDEWEAVE_REACH_OK` (+ school/salvage/travel markers) |
| `play_ep63_tideweave_hearth.gd` | `EP63_TIDEWEAVE_HEARTH_OK` (+ `EP63_HEARTH_OK`, `EP63_COMPACT_FAULT_OK`) |
| `play_ep64_veteran_return.gd` | `EP64_VETERAN_RETURN_OK` (+ coordinated/baseline markers) |
| `smoke_ep65_context_authority.gd` | `EP65_CONTEXT_AUTHORITY_OK` |
| `play_ep65_echo_chorus.gd` | `EP65_ECHO_CHORUS_OK` |
| `smoke_ep66_even_hand.gd` | `EP66_EVEN_HAND_OK` |
| `play_ep66_waters_divide.gd` | `EP66_WATERS_DIVIDE_OK` (+ waves/cooperation/later-life) |
| `smoke_package_13_chronos_scene.gd` | `PACKAGE_13_CHRONOS_SCENE_SMOKE_OK` |
| `smoke_package_13_chronos_reactivation.gd` | `PACKAGE_13_CHRONOS_REACTIVATION_SMOKE_OK` |
| `smoke_package_12_second_scene.gd` | `PACKAGE_12_SECOND_SCENE_SMOKE_OK` — but logged `SCRIPT ERROR` (F11) |
| `smoke_package_11_itemization.gd` | `PACKAGE_11_ITEMIZATION_SMOKE_OK` |
| `smoke_progression_domain.gd` | `PROGRESSION_DOMAIN_SMOKE_OK` |
| `smoke_world_consequences.gd` | `WORLD_CONSEQUENCES_SMOKE_OK` |
| `tests/diag_ep67_coherence.gd` (new, unregistered) | `EP67_COHERENCE_DIAG_OK failures=0` |

Diagnostic markers (synthetic contract probes, not active play):

```
EP67_DIAG_COMPACT_OK saga_history=false hearth=kindled invitation=true archive=false
EP67_DIAG_SAGA_OK saga_history=true hearth=connected memorial=true archived_report=4 chronos_rifts=3
EP67_DIAG_INPUT_OK atlas=O companion_major=O player_major=X refine=M mute_action=false
EP67_DIAG_EVEN_HAND_PROTECTED_KILL_OK
EP67_DIAG_DEAD_COMPANION_COOPERATION_OK
EP67_DIAG_WAVE_LABEL_OK hint=Hearth anchor=Tether1 position=Assembly
EP67_DIAG_DOUBLE_DISPATCH_OK tether_restored=true school_lesson=true
EP67_DIAG_TITLE_STALE_OK status=complete default_instruction=stale
EP67_DIAG_HUD_M_OK prompt=M-mute action=false refine=M
```

The `smoke_package_12_second_scene.gd` log contains repeated:

```
SCRIPT ERROR: Cannot call method 'add_child' on a null value.
   at: PrototypeEnemyActor._spawn_area_strike (res://game/scripts/runtime/enemy_actor.gd:449)
```

and still exits 0 with the success marker (F11).

## Limits

- No human/active-play evidence, no readability/balance/visual qualification, and no full `verify.ps1` run; the lead owns the full verifier.
- Tests were run against a clean HEAD snapshot, not the concurrently changing working tree. The uncommitted protected-damage clamp and the Episode 67 files are therefore described from source/diff inspection, not from a qualifying runtime run.
- `play_ep66_waters_divide.gd` uses prepared positioning for waves/tethers/boss; it proves authority and end-to-end progression, not walking reachability or companion AI reliability.
- The synthetic diagnostic proves the existence of the F1/F2/F4 behaviors in bounded harnesses; it does not claim a human player would reliably reproduce the protected kill or the dead-companion setup.
- Line numbers are HEAD line numbers unless the working tree is explicitly named. The working tree was dirty at `06:40` local time with Episode 67 edits; re-check before merging.
