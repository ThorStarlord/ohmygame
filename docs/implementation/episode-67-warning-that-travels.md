# Episode 67 — The Warning That Travels

**Status:** implemented and verified at clean exact head
`47be41df15ed4344dfd71c6e1da2f944ea77b93c` (`VERIFY_OK`,
`WORKTREE_DIRTY=false`, 96 registered invocations, 0 failed markers); receipt
`docs/assets/ep67-verify/receipt.txt`. Epoch IX's second production proof is
substantially realized; the release-shaped coherence pass has begun. No Episode 68 or
Epoch X.

## 1 — Creative responsibility

A Tideweave salvage incident leaves an unresolved practical and intellectual
responsibility: a dangerous channel disturbance is real, but the exact technical
record is not the same thing as a usable public warning. Lantern Vale has the
archival pattern; Tideweave has the water, the crews and the local route knowledge.
The Guardian enables the investigation and the escort; the companions shape what
responsible action means.

The adventure does **not** require another Conceptual Incursion or a large boss.
Its climax is an expedition decision made practical: protect a traveling crew while
turning knowledge into a warning that can actually be used.

## 2 — Structure

### Act I — Lantern Vale record

A new `WarningRecordStation` in the Silent Archive reads the salvage record. The
player must hold a Tideweave Compact; the record is not durable. It establishes:

- Lantern Vale can identify the pattern and the hazard class;
- the technical annex is not a public route instruction;
- Tideweave's local knowledge must decide what the water will actually do.

Eira's `relationship.eira_responsible_disclosure` milestone (if genuinely present)
makes a **layered warning** available: a public route closure plus a restricted
technical annex. Sigrid's `relationship.sigrid_shared_authority` milestone (if
genuinely present) establishes the crew's shelter constraint before movement.
Neither milestone is fabricated; absent companions or milestones fall back to
truthful baseline characterization.

### Act II — The Reach's water

The player travels back through the Causeway and to Tideweave via ordinary route
markers. At the Reach, the Warning station offers:

- **Public warning** — precise channel closure; four responsibilities on the open
  route.
- **Controlled custody** — a sealed escort with three responsibilities; the warning
  is held until the crew is across.
- **Layered warning** (Eira milestone only) — public route closure plus restricted
  annex; three responsibilities on the inner route.

The choice is a practical tradeoff in warning timing, crew exposure and which
responsibilities the escort meets, not a reward multiplier.

### Act III — Escort and warning

A traveling crew raft moves with the party. The player clears transformed Tideweave
enemies (using existing actors/encounters/abilities), then sets the warning at the
channel with the existing interaction authority. The warning is written only after
the crew is protected. Sigrid's shelter constraint keeps the crew back during the
first responsibility; Eira's layered warning changes the route and annex.

The adventure uses **no Even Hand tether mechanic**. It is a protection/escort
responsibility: positioning, threat clearing, companion contribution and a
knowledge-informed route decision.

### Resolution and later life

Completion writes one existing `world_event` History:
`history.tideweave.warning_that_travels`, with disclosure mode and companion
milestones in metadata. It does **not** grant Saga milestones, Gold, Hearth domains
or mastery. A later visit shows `WarningPassageMarker` with the mode-specific public
route/custody/layered arrangement and a **Warning Navigator + LaterWarningCrew**.
The navigator can be consulted with L; the crew then takes the marked route. This is
a modest observable later-life activity, not a new inventory or quest system.

## 3 — Bounded session and lifecycle

`WarningExpedition` is a transient, non-serialized autoload for this one adventure:
record read, mode, milestone flags, crew-safe, stage. It is not a knowledge
inventory, reputation system or world-state catalog. Durable recognition uses the
existing History authority only.

The session records the owning profile id. Profile replacement resets it; explicit
return to title resets it; Atlas/Chronos and an active Tideweave Saga block the
station. Mid-expedition abandonment leaves no History. Failed warning persistence
remains retryable and does not mark the warning set. `smoke_ep67_warning_lifecycle`
pins profile isolation, title reset, fail-closed locked-profile persistence and one
committed History.

## 4 — Actual connected evidence

`tests/play_ep67_warning_travels.gd`:

- builds a legitimate disposable Causeway veteran with the existing Compact event;
- travels to the Silent Archive, reads the record, returns through the Causeway and
  travels to Tideweave using real markers;
- mature case: prepared Eira/Sigrid relationship milestones (disclosed) → layered
  warning, three actual escort responsibilities, warning set, one History, navigator
  consultation, later re-entry;
- baseline case: no milestones → controlled custody, three responsibilities, no
  layered option; no Saga/Gold progression from the warning;
- public case: no milestones → public warning, four responsibilities, also no
  Saga/Gold.

Observed:

```
EP67_RECORD_OK mature=true
EP67_DISCLOSURE_OK mode=layered
EP67_WAVE_OK index=0..2
EP67_WARNING_SET_OK abilities=6 companions=53 damage=548.0
EP67_LATER_LIFE_OK navigator=true
EP67_RECORD_OK mature=false
EP67_DISCLOSURE_OK mode=custody
EP67_WAVE_OK index=0..2
EP67_WARNING_SET_OK abilities=10 companions=103 damage=1055.0
EP67_BASELINE_OK
EP67_RECORD_OK mature=false
EP67_DISCLOSURE_OK mode=public
EP67_WAVE_OK index=0..3
EP67_WARNING_SET_OK abilities=16 companions=171 damage=1759.0
EP67_PUBLIC_OK
EP67_WARNING_TRAVELS_OK
```

The test asserts no Saga milestones or Gold from warning packs, and that a dead
companion cannot satisfy the Even Hand's cooperation gate after the coherence fix.

## 5 — Coherence corrections made

The independent coherence audit found consequential seams; Episode 67 corrects the
ones that block or falsify constructed content:

- **Atlas action O collided with companion major-use O.** Atlas entry/return is now
  **I**; companion major-use remains O. HUD/presentation/docs updated.
- **Even Hand protected damage could kill it.** Protected damage is clamped to leave
  at least 1 HP; cooperation is the only finish. A regression pins this.
- **A dead companion satisfied cooperation.** The boss now ignores dead companions;
  a regression pins it.
- **School tether overlapped the Migrant School station; one L did both.** Tether
  positions moved off station volumes; station interaction is gated during the Saga.
- **Wave 4 claimed a Hearth tether while severing the Assembly anchor.** Text now
  names the Assembly tether; the anchor is outside the Assembly station.
- **Warning waves used Tideweave Saga packs**, which would have granted Saga
  milestones. Warning packs are separate, and `records_progression=false` prevents
  any progression write.
- **Warning record station could be used during Atlas/Chronos.** It now refuses in
  another active context.
- **Tideweave HUD advertised M mute while M refines Core.** The stale hint is
  removed.
- **Progression report lists four archived Sagas while Chronos has three rifts.**
  This is retained as a truthful distinction: the report counts archive History, not
  Chronos reactivation content. No fake rift or report suppression is added.

The audit's remaining limits (pre-existing `smoke_package_12_second_scene` script
errors despite exit 0) are recorded, not hidden.

## 6 — Files

- `game/scripts/runtime/warning_expedition_session.gd` — bounded session.
- `game/scripts/world/warning_record_station.gd` — Archive record.
- `game/scripts/world/warning_expedition_director.gd` — choice/escort/warning.
- `game/silent_archive.tscn`, `game/tideweave_reach.tscn`, `project.godot` — wiring
  and the Atlas I key.
- `game/scripts/content/encounter_catalog.gd` — warning packs.
- `game/scripts/runtime/encounter_director.gd` — `records_progression`.
- `game/scripts/runtime/even_hand_boss.gd` — nonlethal protection/dead companions.
- `game/scripts/world/tideweave_saga_director.gd`, `tideweave_reach.gd` — tether and
  interaction fixes.
- `tests/play_ep67_warning_travels.gd`,
  `tests/smoke_ep67_even_hand_authority.gd`.

## 7 — Limits

- Eira/Sigrid milestones are prepared through existing relationship authority in the
  test; the actual personal-story interactions were not replayed. Absent-milestone
  behavior is exercised by the baseline profile.
- The Compact is prepared as the existing prerequisite; the Morning Weave intro is
  retained from Episodes 62–63 and separately tested.
- Prepared positioning is used to reach the Archive/station/waves; combat and
  interaction are real input/authority.
- Warning presentation is primitive geometry/labels; no production art, audio or
  human readability claim.
- The Warning session is a bounded autoload, not a generic adventure framework.
- Epoch IX is not automatically closed; no Episode 68/Epoch X.
