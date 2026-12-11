# Episode 65 — The Veteran's Choice

**Status:** implemented and verified at clean exact head
`b0236ca2f4e4616e3f757e91afb9f5fbc7754a92` (`VERIFY_OK`,
`WORKTREE_DIRTY=false`, 91 registered invocations, 0 failed markers). Receipt
`docs/assets/ep65-verify/receipt.txt`. Continues Epoch VIII; does not start
Episode 66.

## Responsibility

Turn the executable Rift Echo adventure into a meaningful veteran experience:
visible challenge selection, actual preparation, actively played combat, frozen
configuration and a truthful failure/abort boundary. This continues Epoch VIII; it
does not start Episode 66.

## 1 — Visible challenge selection

The restored Causeway's **Veteran Return** station now owns the pre-entry surface:

- `L` cycles the authored modifier choice: Fracture Echo ↔ Rift Barrage.
- `K` cycles the authored difficulty: Standard Echo ↔ Interlocked Trial.
- `X` toggles the Tidewise passage when Tideweave's Compact + portable Hearth
  Connection are present.
- `I` enters/replays Rift Echo.

The marker explains practical differences in responsibility terms:

- **Fracture Echo** — opening Fracture pressure; cleanse or endure it.
- **Rift Barrage** — Bombardier-heavy bridge, courtyard, elite and boss; no opening
  Fracture.
- **Standard Echo** — baseline transformed responsibilities; no extra interlock.
- **Interlocked Trial** — adds a Hexer or Bombardier to every responsibility.

Selection is stored in the existing `EndgameAtlasSession`; the HUD reflects the
active effective configuration. The session rejects modifier/difficulty changes
while an attempt is active, so the selected configuration is frozen for the attempt.
No generic modifier framework, tier ladder or reward multiplier is added.

## 2 — Veteran preparation

The focused exercise builds a disposable veteran through actual progression
authority (five Causeway packs → Connected Hearth), then makes two existing
preparation decisions:

- **Bastion Focus** through the existing crafted-focus/reforge authority
  (damage-taken ×0.96).
- **Route Support** through existing regional preparation at the Causeway Hearth
  (stamina recovery ×1.20).

Both are verified effective before entry. Equipment, companion biography/Hearth
restoration and the earned Focus survive abort/return. No resource is fabricated and
History is not converted into an automatic statistical bonus; the Focus/preparation
are existing player-facing systems.

## 3 — Actively played transformed combat

`tests/play_ep65_veteran_choice.gd` drives the real player and companion actors via
input actions; it does not call `take_damage`, inject lethal damage, free enemies or
invoke synthetic completion.

- Selection: Barrage + Interlocked; Tidewise option present but not taken.
- Prepared positioning: the player is placed at the authored camp and approach
  trigger (disclosed).
- Combat: the bot moves, faces, basic-attacks and rotates existing abilities; party
  companions act through their own AI/ability authority.
- Accepted ability signals and actual enemy health changes are recorded, not input
  requests.

Observed in the focused run:

```
EP65_PREPARATION_OK equipment=bastion preparation=route_support
EP65_SELECTION_OK modifier=barrage difficulty=interlocked frozen=true
EP65_ACTIVE_COMBAT_OK abilities=6 companion_abilities=22 damage=290.0 enemies=4
EP65_ABORT_OK durable=true first_clear=false
EP65_CONTRAST_OK modifier=fracture difficulty=standard enemies=3 damage=225.0
EP65_VETERAN_CHOICE_OK
```

The Barrage/Interlocked approach responsibility therefore produced four transformed
enemies, six accepted player abilities, twenty-two companion abilities and 290
points of actual enemy health loss. The Fracture/Standard contrast produced three
enemies and 225 damage, confirming the selection changes the effective problem and
not only the label.

## 4 — Abort, failure and context authority

After the actively played responsibility, the attempt is aborted with `O` before the
boss. The test verifies:

- no first-clear History is written;
- no revision is written by the abort;
- the Bastion Focus, companion/equipment state and Hearth restoration remain;
- Atlas session state clears and the restored Causeway returns.

The independent context corrective established and fixed four consequential defects:

1. Chronos could open (and reactivate history) while Atlas was active; a historical
   Causeway boss could then route completion into the active Atlas. Chronos now
   refuses in `_process`, `can_open_archive`, and `begin_historical_context`.
2. Ordinary Saga travel was authorized while Atlas was active, leaving a stale
   origin and silently dropping ordinary progression. Travel now refuses and the
   prompt explains the return requirement.
3. Return-to-title from the Retry UI left Atlas (and Chronos) active, so a later
   Continue could start ordinary geography under corrupted rules. The title exit now
   clears both transient contexts while Retry still preserves the active attempt.
4. Journey title/walk-home exits leaked Atlas. Both now clear the transient contexts
   through one shared helper.

The fail-closed regression also establishes that Atlas was already refused during
Chronos, abort is non-destructive, selection is frozen during a run and retained
between runs, defeat/retry keeps the same attempt, durable equipment/biography/Hearth
identity survives every transition, and first clear remains exactly one idempotent
commit. The preferred policy is a non-destructive return/retry with durable identity
preserved; no loss economy is added.

## 5 — Echo Chorus

Echo Chorus is composed end to end in the Silent Archive:

- Hushed Pulse and Split Resonance are selected at the retained hub anchors; Standard
  Chorus is the real Archive difficulty step. Visible `[SELECTED]` matches the
  effective session, and anchors hide while a run is active.
- Hushed applies the existing cleanseable Hushed resource pressure at every encounter
  start; Split removes the opening Hushed and resolves Choir/Scriptorium to
  asymmetric split packs with visibly different wing responsibilities.
- Canonical pack identity is preserved for `ThresholdGate`, `CantorGate` and
  `ConvergenceGate`; transformed enemies are spawned under the canonical request.
- The Herald is defeated by actual player/companion input. Exactly one Lucid History
  and one Lucid unlock are written; return and a full Split replay are idempotent.
- A bounded primitive environment distinguishes the Hushed veil from Split wing
  spires; ordinary Archive play is unchanged and the Herald/ordinary knowledge
  authority is untouched.
- **Resonant Focus is intentionally not a gate here.** Its +4 interrupt bonus only
  feeds existing `interrupt_power > 0` checks; the Herald's knowledge-gated opening
  has no magnitude threshold, so Resonant creates no distinct Echo Chorus window
  without changing ordinary Herald authority. The omission is documented rather than
  forcing a new threshold.

```
EP65_ECHO_CHORUS_OK first_clear=true lucid=true hush_pressure=true split_asymmetric=true canonical_gate=true return=true replay_idempotent=true defeats=0
```

## 6 — Files

- `game/scripts/world/veteran_return_station.gd` — selection surface,
  responsibility descriptions, freeze semantics, Tidewise option.
- `game/ruined_causeway.tscn` — HUD/station context.
- `game/scripts/runtime/endgame_atlas_presentation.gd` — I return hint.
- `project.godot` — Atlas action on I, away from the focus-reforge N key.
- `game/scripts/world/archive_echo_chorus_environment.gd`,
  `game/silent_archive.tscn`, `game/scripts/content/endgame_atlas_catalog.gd` —
  Echo Chorus composition.
- `game/scripts/runtime/chronos_session.gd`,
  `game/scripts/runtime/saga_travel_area.gd`,
  `game/scripts/world/prototype_retry_ui.gd`,
  `game/scripts/world/prototype_journey_ui.gd` — authority corrections.
- `tests/play_ep65_veteran_choice.gd`,
  `tests/smoke_ep65_context_authority.gd`,
  `tests/play_ep65_echo_chorus.gd` — focused checks.
- `scripts/verify.ps1` — registered checks.

## Limits

- Rift Echo's actively played evidence is one transformed responsibility plus a
  contrast; the full Rift Echo first clear is established by Episode 64, while Echo
  Chorus is fully actively played end to end.
- Prepared positioning is disclosed; route walking is not the subject of the Rift
  evidence.
- Echo Chorus presentation is primitive geometry, not production art; no screenshot
  qualification (headless).
- Legacy Package 28/31 smokes remain historical parse failures and are not restored
  blindly.
- No human play, balance, readability, presentation-polish or release-readiness
  claim.
- Epoch VIII reconciliation is a candidate, not an automatic next epoch.
- No Episode 66.
