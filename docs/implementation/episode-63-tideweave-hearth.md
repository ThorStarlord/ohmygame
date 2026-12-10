# Episode 63 — The Hearth That Travels

**Status:** implemented and verified at clean exact head
`2a392cd7b0cb370d67ef7de082bb1abaa2c0111b` (`VERIFY_OK`,
`WORKTREE_DIRTY=false`, 87 registered invocations, 0 failed markers). Epoch VII is
assessed in `docs/analysis/2026-12-10-epoch-vii-assessment.md`; receipt
`docs/assets/ep63-verify/receipt.txt`.

## Responsibility

Deepen Tideweave Reach from a single landing/pressure into a functioning regional
civilization by realizing the portable Hearth, a second ordinary institution
(the Migrant School), and a later consequence of the renewed Compact. Continuity
must be carried by movement and relationships, not by adding another isolated set
piece.

## The portable Hearth

### Legitimate Hearth identity

`hearth.tideweave.hearthbarge` is a real entry in the existing Hearth authority:

- `ProgressionCatalog.HEARTH_TIDEWEAVE_HEARTHBARGE`;
- five local continuity objectives (`continuity.tideweave.shelter/people/memory/
  craft/connection`) mapped to the canonical five domains;
- `ProgressionCatalog.hearth_objectives` and `sync_hearth_services` treat it like
  any other Hearth, so its stage and services are derived from restored domains;
- `ProgressionService.restore_hearth_domain` is the only writer; no new Hearth
  method, schema, network authority, maintenance obligation or generic level.

The scene's Hearth-barge carries a `HearthServiceArea` with the same Hearth id, a
Helm station, and a HUD status. The status reads the actual Hearth state and the
actual Compact History separately, so a renewed Compact can never imply a service
that the Hearth has not unlocked.

### Two moorings, one Hearth

The Helm station moves the **same barge** between:

- the **sheltered reef** mooring (assembly side);
- the **deep-channel** mooring (cut side).

Only the scene position and `_mooring` change; the Hearth id, restored domains,
stage, services and audit history do not. The `HearthServiceArea`, Helm and status
move with the barge. After two domains (People from the Morning Weave, Memory from
the School's own lesson), the Hearth is `kindled` and the existing `service.rest`
is unlocked. The focused test damages the player at the deep-channel mooring,
rests at the same Hearth, then re-enters at the reef and rests again — proving the
service is attached to the Hearth, not the coordinates.

### Hearth domains and civic activity

- Morning Weave tow → `continuity.tideweave.people`.
- Migrant School's own route lesson → `continuity.tideweave.memory`.
- School shared passage (after Compact) → `continuity.tideweave.connection`.

A failed Hearth-domain write leaves the live state unchanged and surfaces a retry
hint; the status remains truthful. Three domains keep the Hearth `kindled` with
Rest/Field Crafting; no preparation service is falsely claimed (the existing
regional-preparation catalog remains Lantern Vale-specific).

## The Migrant School

A second ordinary institution on the existing school raft:

- **Own route lesson** (`L`): always available. The school can teach its own crew
  without anyone else; this restores the Hearth Memory domain.
- **Salvage crew's storm lesson** (`K`): available only after the Compact is
  renewed. Before that, the crew is competent and safe on its side; the school
  simply cannot borrow what they know. The school remains competent during
  Division; its missing capability is cooperation, not competence.
- **Joint lesson / shared passage** (`L` after both lessons and Compact): the
  teacher and salvage navigator carry the joint lesson onto the school skiff,
  bringing it alongside the Hearth-barge. The skiff follows the Hearth to either
  mooring; the Hearth Connection domain is restored. This is the later consequence
  of the Compact: not a line and not only a visual, but a changed institution and
  a durable Hearth capability.

The HUD `SchoolBoard` states the actual state: own lesson, storm lesson withheld,
storm lesson available, or joint lesson travelling with the Hearth.

## Guardian expressions

The Episode 62 scene supplied 60 Guard unconditionally so Hold the Line would work.
That is removed. The pressure now supports:

- **Hold the Line** (Vanguard major): the distinctive protective solution. The
  player must have Guard (for example from Guard Stance) — no scene grant.
- **Brace** (`K`): any Job can spend stamina to hold the near anchor. The cost is
  **15 with Sigrid present** (she braces the far side) and **30 without**. The
  brace lasts 8 seconds; it is a bounded, understandable companion contribution,
  not an unconditional resource.
- Seam pulses push and reduce progress when neither protection is active. The
  pressure is not weakened to make every build identical; a player without Guard
  or stamina can wait, regenerate and retry.

The focused test exercises Hold the Line with a Vanguard (Guard built through
Guard Stance) and a stamina brace in the fault case.

## Persistence and failure

- Compact: one existing `history.tideweave.compact_renewed` `world_event`.
- Hearth: existing `hearth_states` + `restore_hearth_domain` commits.
- School/shared passage: session state plus the durable Hearth Connection domain;
  re-entry restores the skiff/board from the Hearth + Compact.
- Mooring: session-local; no durable identity change.
- **Fault injection:** with the disposable profile lock in place, the Compact write
  fails; the scene stays in `holding`, writes no History, does not advance the
  revision, and says the compact could not be saved. Unlocking and retrying commits
  exactly once (`EP63_COMPACT_FAULT_OK fail_closed=true retry_once=true`).

## Files

- `game/scripts/progression/progression_catalog.gd` — Tideweave Hearth id,
  objectives, domain mapping, `hearth_objectives`.
- `game/scripts/world/tideweave_reach.gd` — Hearth service/Helm/status, two
  moorings, Migrant School, shared passage, Hearth domains, brace/Hold the Line,
  HUD status/board, getters.
- `tests/play_ep63_tideweave_hearth.gd` — focused connected experience + fault
  injection.
- `tests/play_ep62_tideweave_reach.gd` — updated for the Hearth People commit and
  the stamina brace (the old scene-granted Guard path is gone).
- `game/scripts/world/mossbell_interaction_owner.gd`,
  `game/mossbell_day.tscn`, `game/scripts/world/mossbell_day_circuit.gd`,
  `tests/smoke_ep63_mossbell_owner.gd`,
  `docs/implementation/mossbell-interaction-owner.md` — independent Mossbell
  corrective.
- `docs/world/tideweave-reach.md`, `docs/world/saga-division-tideweave.md` —
  updated Hearth/School/Guardian design.

## Verification

```
EP63_HEARTH_OK school=true mooring=true rest=true hold_the_line=true compact=true shared_passage=true
EP63_COMPACT_FAULT_OK fail_closed=true retry_once=true
EP63_TIDEWEAVE_HEARTH_OK

EP63_MOSSBELL_OWNER_OK ...
```

The focused test travels from the Causeway through the existing marker, teaches
the School's own lesson, moves the same Hearth to the deep channel, restores People
through the Morning Weave, checks Rest at the moving Hearth, resolves Division with
Hold the Line, takes the salvage lesson and shared passage, confirms the school
skiff follows, re-enters with the same Hearth stage/services and the joint board,
and checks Rest again at the reef. The fault case locks the profile for the Compact
write and proves fail-closed retry.

## Limits

- The Hearth is `kindled` (three domains), not `connected`; the slice deliberately
  does not manufacture a fifth domain, Saga completion, rewards or First Journey
  requirements.
- No regional preparation at the Tideweave Hearth (the existing catalog remains
  Lantern Vale-specific); Rest/Field Crafting are the demonstrated services.
- The school's activity is an authored station/state machine, not a generic
  education/dialogue/quest system.
- The portable Hearth is represented by scene geometry moving between two moorings,
  not a general mobile-Hearth simulation.
- No human play, balance, presentation polish or release-readiness claim.
