# Archive Folio — Transactional Recovery

Status: **FIXED** on `feat/episode-59-lantern-vale`. The Cantor's folio recovery
is now the same durable transaction as the lectern reading. Focused tests pass;
the full verifier is not run here (the lead runs it).

## Defect

`game/scripts/world/archive_folio.gd::_recover()` wrote the folio's History to
the live profile and then saved that same object with
`store.save(_progression.profile, -1)`, ignoring the returned `SaveCode`:

```gdscript
if not _progression.profile.add_history(history):
    return
_progression.store.save(_progression.profile, -1)   # result ignored
_recovered = true
_label.text = "CANTOR'S ACCOUNT RECOVERED"
```

Consequences on a `LOCKED`, `IO_ERROR` or `REVISION_CONFLICT` save, or on a
non-durable fallback profile:

- the folio was marked recovered, relabelled and hidden even though nothing was
  written durably;
- the live profile now carried History the durable profile did not have;
- retrying required leaving and re-entering the scene;
- a later `ProgressionService._commit` (for example the lectern reading) would
  clone the live profile and save the folio History inside another transaction,
  so the record could reach disk with no folio audit event or revision of its
  own;
- the write bypassed the revision increment, the `world_event_recorded` audit
  event, the `profile_changed` signal and the store's compare-and-swap
  (`expected_previous_revision`) entirely.

This was recorded as retained responsibility 1 in
`docs/implementation/episode-59-closure.md`.

## Bounded fix

No persistence primitive changed: `ProfileStore`, the envelope, locks,
migrations and `ProgressionService._commit` are untouched.

### 1. One durable world-event helper

`ProgressionService.record_world_event(record, payload)` sits next to
`record_training` and reuses the existing transaction:

- reject a null record or empty record id; reject when no profile is loaded;
- return `ok`/`idempotent` immediately when `profile.has_history(record.record_id)`;
- default an empty `kind` to `world_event` and a missing `completed_at_unix` to now;
- clone the profile, `add_history` on the clone, and delegate to
  `_commit(candidate, "world_event:<record_id>", &"world_event_recorded", record.record_id, payload)`.

`_commit` still performs, in order: the applied-command check, the
non-durable-profile refusal (`IO_ERROR`), revision `+1`, the audit event, the
CAS save against the expected previous revision, adoption of the candidate only
on `OK`, `last_persistence_code` / `last_persistence_message`, the
`persistence_failed` signal on a failed save, and `profile_changed` on adoption.

### 2. Folio recovery uses the helper

`archive_folio.gd::_recover()` now:

- guards `_progression == null` and `not _progression.has_profile()` before
  touching the profile;
- builds the same `HistoryRecord` (`history.silent_archive.cantor_folio`,
  kind `world_event`, source `silent_archive.cantor_folio`, place
  `silent_archive`, wing `scriptorium`) and passes the matching audit payload;
- on `ok`/`idempotent` sets `_recovered`, writes `CANTOR'S ACCOUNT RECOVERED`
  and plays the existing hide tween;
- on any failure sets `_save_failed`, writes
  `THE CANTOR'S ACCOUNT COULD NOT BE SAVED — TRY AGAIN`, and leaves the node
  visible with its interaction still monitoring, so the same folio can be
  retried in place.

### 3. Lectern deliberately untouched

`archive_lectern.gd`'s hand-rolled transactional block was left as it is.
Routing it through `_commit` would not be behaviour-preserving: `_commit` also
records `world_event:<record_id>` in `applied_command_ids` and sets
`durable_profile_available = true` after adoption, neither of which the lectern
does today. Because the refactor was conditional on full preservation, the
lectern keeps its current code and its existing test coverage.

## Files changed

- `game/scripts/progression/progression_service.gd` — added
  `record_world_event`; no other method changed.
- `game/scripts/world/archive_folio.gd` — recovery now delegates to the helper
  and surfaces failures instead of claiming them.
- `tests/smoke_ep59_archive_herald.gd` — extended with the folio transaction
  check (the test was already registered in `scripts/verify.ps1`; the verifier
  script was not edited).
- `docs/implementation/episode-57-herald.md`,
  `docs/implementation/episode-59-closure.md` — folio sentences marked fixed.

## Verification

Run from the repository root with the bundled engine:

```powershell
& .\.tools\godot\4.7.2\Godot_v4.7.2-stable_win64_console.exe --headless --path . --script res://tests/smoke_ep59_archive_herald.gd
& .\.tools\godot\4.7.2\Godot_v4.7.2-stable_win64_console.exe --headless --path . --script res://tests/smoke_ep57_index.gd
& .\.tools\godot\4.7.2\Godot_v4.7.2-stable_win64_console.exe --headless --path . --script res://tests/smoke_ep57_barrier.gd
```

Results:

| test | marker | exit |
| --- | --- | --- |
| `smoke_ep59_archive_herald.gd` | `EP59_ARCHIVE_HERALD_OK prior_multiplier=0.6 failed_save=locked durable=yes folio=locked,retry,idempotent,refused` | `0` |
| `smoke_ep57_index.gd` | `EP57_INDEX_OK durable=yes revision=3 replay_barrier=0.0` | `0` |
| `smoke_ep57_barrier.gd` | `EP57_BARRIER_OK absorbed_health=700 restored=1.0 hush=party later_interrupt=tag` | `0` |

`smoke_ep57_barrier.gd` also prints two pre-existing
`Can't use get_node() with absolute paths from outside the active scene tree`
errors from `encounter_director.gd`; they were present before this change and
the test still exits `0`.

The extended `smoke_ep59_archive_herald.gd` proves, on disposable
`user://tests/ep59-archive-herald` profiles:

1. locked store: `last_persistence_code == LOCKED`, no folio History in memory,
   revision unchanged, `_recovered == false`, folio visible, failure label
   shown, durable profile unchanged (no History, same revision);
2. lock removed, retry: folio History present, revision exactly `+1`, live and
   durable revisions equal, last durable audit event is `world_event_recorded`
   with entity `history.silent_archive.cantor_folio` at that revision, folio
   hidden after the tween;
3. retry again: no revision advance, no new audit event, and the durable
   revision is unchanged (the helper returns idempotent before `_commit`);
4. fresh profile with `durable_profile_available = false`: no History, no
   revision change, no save attempted (`last_persistence_code` unchanged),
   folio still visible with the failure label and durable profile unchanged.

The `smoke_ep57_index.gd` revision marker moved from `2` to `3` because the
folio recovery now counts as its own durable commit; the test only asserts
relative revision changes and still passes.

## Limits / not claimed

- The full `scripts/verify.ps1` was **not** run in this shared worktree; the lead
  runs it. Only the three commands above were run.
- No windowed ordinary-play route (`tests/play_ep57_ordinary.gd`) was re-run;
  the headless integration test exercises the same scene, transaction and
  visibility/label assertions.
- No human review, co-op/multiplayer or fresh-OS-process re-entry was exercised.
- Not claimed: stale-lock recovery, `causeway_rescue.gd`'s identical legacy
  save shape, and the store-wide `-1` CAS bypass elsewhere; all remain out of
  scope.
- The folio failure label persists until a successful retry or scene re-entry;
  that is intentional so the last failure stays visible.
- `_commit` itself was not modified, so its existing behaviour (including the
  distinct messages and codes it returns) is inherited unchanged.
