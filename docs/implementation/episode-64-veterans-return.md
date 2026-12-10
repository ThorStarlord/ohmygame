# Episode 64 — A Veteran's Return

**Status:** implemented and verified at clean exact head
`b7cad4d06e7b860bdf265b8f77a7d3f58ca70f35` (`VERIFY_OK`,
`WORKTREE_DIRTY=false`, 88 registered invocations, 0 failed markers). Epoch VIII is
the current epoch; Epoch VII is reconciled and closed. Receipt
`docs/assets/ep64-verify/receipt.txt`.

## Responsibility

Advance from the accumulated accomplishments rather than repeating them: reconcile
the retained Endgame Atlas construction against the actual runtime, then build one
completed veteran adventure in which a legitimately progressed character returns to
the restored Causeway and exercises developed identity under transformed rules.

## Historical reconciliation

The retained Packages 26–33 catalog and docs were largely **not live** at the
Episode 63 head. The independent reconciliation
(`docs/analysis/2026-12-10-endgame-runtime-reconciliation.md`) established:

- `EndgameAtlasSession` called a `ProgressionService.record_atlas_corruption_completed`
  method that did not exist;
- `EndgameAtlas` was not an autoload and `atlas_corruption` was not an input action;
- the Causeway and Archive scenes had no Atlas nodes;
- `EncounterCatalog.pack()` had no `pack.atlas.*` entries;
- `ItemizationCatalog` had no Resonant/Lucid Focus or unlock gate;
- all seven historical Package 26–33 smokes were unregistered and failed to parse.

Episode 64 repaired only what the completed adventure required, using the existing
authorities.

## Delivered authority

### Atlas session and entry

- `EndgameAtlas` autoload (`endgame_atlas_session.gd`).
- `atlas_corruption` input action on **O** (not N, which remains the ordinary
  focus-reforge action).
- Existing eligibility: mastered source-Saga History, Connected/unbreached source
  Hearth, source scene; Chronos isolation preserved.
- Session owns only challenge selection, modifier/difficulty choice, in-run pack
  completion, and the optional Tidewise passage flag. Nothing is serialized into
  `PlayerProfile`.

### Transformed encounters

- All Rift Echo and Echo Chorus `pack.atlas.*` compositions are defined in the
  existing `EncounterCatalog`.
- `PrototypeEncounterDirector` resolves the canonical request through
  `EndgameAtlasSession.resolve_pack()`, adds Interlocked-Trial enemies when selected,
  applies the authored encounter-start pressure, spawns transformed enemies, preserves
  the **canonical** pack identity for gates/telemetry, and sends the transformed pack
  to Atlas completion. Ordinary Saga progression is not called for Atlas packs.
- A completed boss calls `ProgressionService.record_atlas_corruption_completed()`.

### First-clear authority

`record_atlas_corruption_completed` uses only existing durable authority:

- one `HistoryRecord` (`history.atlas.ruined_causeway.rift_echo` or
  `history.atlas.silent_archive.echo_chorus`) with effective modifier/difficulty
  provenance;
- one `permanent_unlocks` entitlement (`unlock.atlas.focus.resonant` / `lucid`);
- one existing transactional `_commit`; no Gold/Ore first-clear grant, schema bump,
  second authority or equipment ladder.
- Replay returns idempotently without another commit.

`ItemizationCatalog` now contains the intended **Resonant Focus** (+10% stability
damage, +4 interrupt power) and **Lucid Focus** (2% damage-taken reduction, 4%
role-resource gain), gated by their veteran entitlements. Focus cycling skips locked
foci instead of stalling.

### The Causeway adventure

- `AtlasPresentation` applies the Rift Echo light/instructions and reveals the
  `AtlasRiftEchoEnvironment` markers/lights only while the Corruption is active.
- `VeteranReturnStation` at the restored camp reads the actual Profile:
  - sealed before Causeway mastery;
  - “RIFT ECHO / O — Enter” when eligible;
  - “VETERAN OF THE RIFT / O — Replay” after first clear;
  - **Tidewise passage** option when Tideweave's `history.tideweave.compact_renewed`
    and the portable Hearth's `continuity.tideweave.connection` are present.
- `CausewayAtlasAdventure` implements the optional practical opportunity: with the
  Tidewise passage selected, the approach responsibility is read in advance (trigger
  and gate removed) and a side passage opens to the bridge. Bridge, courtyard, elite
  and boss remain; the baseline run is unchanged and fully viable without it.
- Return via O reloads the restored Causeway and clears session state; the camp marker
  still remembers the clear through History. No durable state is written by the
  station or the passage.

The Tideweave option is an interregional practical opportunity, not a stat bonus or a
mandatory checklist: it changes which responsibility the veteran must personally
carry, and only for players who actually renewed the Compact and restored the Hearth
Connection.

## Exercise

`tests/play_ep64_veteran_return.gd` builds disposable profiles through the actual
progression authority (five Causeway packs → Connected Hearth; for the coordinated
case, Tideweave Compact + three Hearth domains). It then:

1. enters Rift Echo through the real station/input path;
2. checks the presentation and the optional Tidewise passage (approach removed,
   passage built);
3. clears bridge/courtyard/elite/boss through the actual directors and enemy
   combatants;
4. checks exactly one first-clear commit, History, Resonant unlock, and reforge/
   modifiers;
5. returns with O and checks the veteran marker on the restored Causeway;
6. re-enters and verifies replay idempotency (no revision/History change);
7. repeats the complete baseline run without Tideweave (approach present, full route
   viable).

```
EP64_VETERAN_COORDINATED_OK first_clear=true resonant=true replay_idempotent=true
EP64_VETERAN_BASELINE_OK first_clear=true resonant=true replay_idempotent=true
EP64_VETERAN_RETURN_OK
```

## Files

- `project.godot` — `EndgameAtlas` autoload, `atlas_corruption` action (O).
- `game/scripts/content/encounter_catalog.gd` — authored Atlas packs.
- `game/scripts/runtime/encounter_director.gd` — transformation/pressure/completion,
  canonical gate identity.
- `game/scripts/runtime/endgame_atlas_session.gd` — Tidewise session flag.
- `game/scripts/progression/progression_service.gd` — Atlas first-clear authority,
  Resonant/Lucid gate, locked-focus-safe cycling.
- `game/scripts/progression/itemization_catalog.gd` — Resonant/Lucid Focus.
- `game/scripts/world/veteran_return_station.gd` — camp recognition and Tidewise
  choice.
- `game/scripts/world/causeway_atlas_adventure.gd` — optional route organization.
- `game/scripts/world/atlas_rift_echo_environment.gd` — bounded presentation.
- `game/ruined_causeway.tscn` — Atlas presentation/environment, veteran station,
  Tidewise passage.
- `tests/play_ep64_veteran_return.gd` — fail-closed connected exercise.
- `scripts/verify.ps1` — registered focused check.

## Limits

- **One Corruption is composed end to end** (Rift Echo). Echo Chorus data/reward
  authority is repaired, but its scene presentation and full adventure are not
  composed.
- No in-world modifier/difficulty anchor is added; the default Fracture Echo +
  Standard Echo path is exercised. Interlocked Trial/Barrage data remain available
  through the session API but are not a player-facing selection in this slice.
- The historical Package 27/28/30–33 smokes remain unregistered and partly
  non-fail-closed; they are evidence input, not the current qualification.
- No human play, balance, readability, presentation-polish or release-readiness
  claim; no Echo Chorus adventure, seasonal reset, entry fee, endless tier or second
  equipment treadmill.
- No Episode 65.
