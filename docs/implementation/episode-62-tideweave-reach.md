# Episode 62 — Tideweave Reach: Bounded Second-Region Slice

**Status:** bounded second-region slice implemented and verified at the clean exact
head `fffb61f2bf9f5d4fd05d44a678d175bef29b7644` (`VERIFY_OK`,
`WORKTREE_DIRTY=false`, 85 registered invocations, 0 failed markers). Epoch VII is
begun, not closed. Receipt: `docs/assets/ep62-verify/receipt.txt`.

## Responsibility

Begin Epoch VII — Second-Region Test by constructing the smallest worthwhile
playable region that makes a materially different continuity strategy experientially
evident. The region is **Tideweave Reach**, whose civilization maintains continuity
through adaptive movement and durable relationships rather than permanent
structures. The Saga-shaped pressure is **Division**: the clean separation of
individual functioning parts from the relationships that let them function together.

Design authority:

- `docs/world/tideweave-reach.md` — regional conception;
- `docs/world/saga-division-tideweave.md` — Saga pressure;
- `docs/decisions/epoch-vii-transition.md` — epoch transition and exit condition.

## What is playable

### Entry and continuation

- A Causeway route marker, `TideweaveTravel` at (10, 1.2, 12), targets
  `game/tideweave_reach.tscn` and requires the existing
  `service.regional_travel`. A player who has completed a Saga and can use the
  Causeway Hearth can travel to the Reach through ordinary travel — no title debug
  button and no new service.
- The Reach has a return `SagaTravelArea` to the Ruined Causeway.
- The First Journey is untouched. The global First Journey footer is hidden in the
  second region (it previously showed a Lantern Vale objective and a 0/3 Saga count
  over the new region); the F1 overlay remains available. This is a path-based
  presentation exception, not a new journey authority.

### Arrival

A tidal lagoon with a central Tide Assembly raft, a Hearth-barge, a school raft, a
salvage raft, a tidecaller, Siftcrab colonies, lanterns, sandbars, rope lines and
the Divided Channel. The player and the founding companions arrive through the
ordinary player/party/camera authority. The HUD presents the region, the current
objective, the **tide ledger**, the civic station, companion reactions and the
interaction prompt.

### Civic activity — the Morning Weave

The Tide Assembly is an existing `OrdinaryLifeStation`:

- `L` tows the **school raft** to the sheltered reef; the children's lesson stays dry.
- `K` tows the **salvage raft** into the deep channel; storm salvage comes home.
- The other raft stays on the **tide ledger** for the next tide. Both priorities are
  legitimate; neither is a superior reward.
- The chosen raft moves into the tow lane; the tidecaller harness is drawn; the
  Assembly body and companion reactions change.

### The Division pressure

After the tow is set, the compact is cut:

- the tow-line parts without fraying; the unchosen raft drifts cleanly to the far
  side; the Hearth fire splits into two perfect flames; a bright seam line cuts the
  channel; the **Even Hand** rises over the far side.
- No crew becomes incompetent or monstrous. Each raft and crew remains whole and
  functional. The Unselected tow is still on the ledger.
- The Even Hand is an authored Node3D of mirrored white-gold halves, a bright seam,
  a crown ring and clean arms. It has no health bar and no dialogue. It emits seam
  pulses and a seam beam; it perfects separation.

### Guardian intervention — hold the line

- The player walks to the Divided Channel anchor and presses `L` to take up the
  compact.
- The far crew takes the other end. The player must stay inside the ring while the
  crews re-weave; progress fills over about five seconds.
- Seam pulses push the unguarded player back and reduce progress. **Hold the Line**
  (the existing Vanguard major) keeps the Guardian anchored. **Episode 63 removed
  the scene-supplied Guard**: the player must build Guard, or use the stamina brace
  (15 with Sigrid present, 30 alone); the companions' presence is a bounded
  contribution, not an unconditional resource. See
  `episode-63-tideweave-hearth.md`.
- No new combat, status, quest, dialogue, bond or interaction system is used. The
  pressure is positional and uses existing movement, guard, companion presence and
  interaction.

### Restoration

- On completion, one existing `world_event` History record is written:
  `history.tideweave.compact_renewed` (metadata: place, chosen tow, continuity
  strategy). A failed save leaves the pressure unresolved with a truthful retry
  hint; the scene does not claim a compact it did not write.
- The rafts re-link, the far raft returns, the Hearth fire is one ring, the tidecaller
  takes the chain, the compact ring lights, the Even Hand and seam line recede.
- The local tow choice resets on re-entry; the History restores the linked compact
  and leaves the choice open. The unselected tow remains a legitimate ledger entry.
- The civic choice after restoration can still change the day's tow; the Compact is
  the promise, not the priority.

## Authority and persistence

- No new profile field, schema version, item, reward, currency, relationship score,
  reputation, quest or dialogue authority.
- The only durable write in the Episode 62 civic act is the existing
  `HistoryRecord` authority through `ProgressionService.record_world_event`.
  Episode 63 adds Hearth domain commits through the existing
  `restore_hearth_domain` authority.
- Local `phase`, `choice`, `progress`, the far raft position and the visuals are
  session-local and reset with the scene.
- The player controller gained two small public helpers:
  `is_holding_line()` (read-only state) and `apply_external_push(direction, strength)`
  (reuses the existing evade impulse for the seam pulses). They do not add a system
  or persistent state.

## Architecture: what generalized

Reused without modification:

- `player_proxy.tscn`, `companion_proxy.tscn`, `PartyController`,
  `FixedIsometricCamera`, `InputBootstrap`;
- `OrdinaryLifeStation` for the civic activity (focus/clear/interact methods);
- `SagaTravelArea` for the route marker and return;
- `ProgressionService` / `HistoryRecord` / `record_world_event`;
- existing guard/Hold the Line ability, companion commands, Label3D presentation and
  the project's primitive-prop visual language.

Adapted or newly authored:

- `game/tideweave_reach.tscn` and `game/scripts/world/tideweave_reach.gd` — scene
  composition, HUD, Tide Assembly, Division state, Even Hand, anchor and restoration;
- one Causeway travel marker and one return marker;
- one path-based exception in `prototype_journey_ui.gd` to hide the Lantern Vale
  First Journey footer in the second region;
- two player-controller read-only/impulse helpers for the pressure.

Not generalized (deliberately): there is no generic region framework, Hearth
catalog entry, regional preparation, settlement simulation, dialogue engine or
second world-state authority. In Episode 62 the Hearth-barge was presentation only;
**Episode 63 gives it the existing Hearth identity
`hearth.tideweave.hearthbarge`**, two session moorings and a real Rest service. A
future production region would still need deeper Hearth/service integration.

## Independent corrective — Larkspur interaction owner

The demonstrated Artificer/Sigrid double-dispatch is corrected independently of
the region by a bounded Larkspur scene-level owner:
`game/scripts/world/larkspur_interaction_owner.gd` (new node `InteractionOwner`).
It collects the scene's interaction areas, defers their own input polling, chooses
exactly one recipient per press (availability, explicit priority, proximity,
name), and never falls through to another durable command after a failed or
completed interaction. It also owns the prompt during a meaningful overlap so the
visible hint names the same recipient. The old Origin/teaching pair guard and the
Waykeeper Hearth process/monitoring hack were removed. The Waykeeper teaching
volume moved from `(0, 0.9, 24)` `9x3x9` to `(0, 0.9, 19.0)` `9x3x3`, so its centre
is inside the walkable commons while it still overlaps the Origin choice.

Regression: `tests/smoke_ep62_interaction_owner.gd` — overlap one-command-per-press,
prompt/recipient agreement, ordinary station press, Origin/teaching ownership,
repeated presses, failed-persistence fail-closed and retry, and a walked teaching
approach. Marker:
`EP62_INTERACTION_OWNER_OK overlapping_once=true no_fallthrough=true owned_prompt=true reachable_teaching=true`.
Full record: `docs/implementation/larkspur-interaction-owner.md`.

The migration is deliberately Larkspur-only. Mossbell's ordinary-life scene still
has per-area dispatch and the same class of overlap remains possible there; it is
recorded as a limit, not silently claimed fixed.

## Files

- `game/tideweave_reach.tscn`
- `game/scripts/world/tideweave_reach.gd`
- `game/visual/tideweave_environment.tres`
- `game/ruined_causeway.tscn` (Tideweave route marker)
- `game/scripts/player_controller.gd` (two helpers)
- `game/scripts/world/prototype_journey_ui.gd` (second-region footer exception)
- `tests/play_ep62_tideweave_reach.gd`
- `game/scripts/world/larkspur_interaction_owner.gd` (independent corrective)
- `game/larkspur_commons.tscn` (owner node; Waykeeper teaching volume)
- `game/scripts/world/ordinary_life_station.gd`,
  `companion_personal_story_area.gd`, `origin_job_selection_area.gd`,
  `job_training_area.gd`, `job_mastery_reflection_area.gd`,
  `legacy_technique_area.gd`, `waykeeper_training.gd` (participant contract)
- `tests/smoke_ep62_interaction_owner.gd` (corrective regression)
- `docs/implementation/larkspur-interaction-owner.md`
- world/design docs listed above

## Verification

Focused markers (headless and windowed):

```
EP62_SCHOOL_OK choice=school restored=true durable=true
EP62_SALVAGE_DECLINED_OK durable=false
EP62_CAUSEWAY_TRAVEL_OK
EP62_TIDEWEAVE_REACH_OK
```

The focused test covers arrival, the school tow, the unselected raft on the ledger,
Division and the Even Hand, the Guardian's Hold the Line, exactly one durable
History commit, the restored compact, re-entry with a reset local choice, a declined
case that writes nothing, and ordinary Causeway travel to the Reach.

## Limits

- The slice is a prototype vertical: primitive geometry, label-led signage and
  simple authored movement; no finished art, audio, animation or cinematic.
- There is no full second-region campaign, no regional Hearth progression entry, no
  new regional preparation/service, and no complete Saga. Division is a bounded
  pressure, not a boss roster.
- The pressure is positional rather than a full combat encounter; it intentionally
  uses movement/guard/interaction rather than adding a new combat system.
- The failed-save path is implemented and truthful, but the focused test does not
  simulate a locked profile store; that remains a separate fault-injection case.
- The Causeway route requires `service.regional_travel`; the test uses a disposable
  profile with the Causeway Saga. The direct scene load is also available for focused
  tests and is disclosed as a diagnostic entry.
- No human play, balance, readability or release-readiness claim.
