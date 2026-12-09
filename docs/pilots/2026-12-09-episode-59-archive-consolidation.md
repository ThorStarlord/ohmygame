# Episode 59 — Archive Consolidation: Unbroken Silence and Absolute Stillness

**Status:** retained and integrated, **HERALD CONSOLIDATION COMPLETE**. Focused
tests and both ordinary routes passed; the clean exact-head local verifier passed
at `f0e1ff6` (`VERIFY_OK`, `WORKTREE_DIRTY=false`; see
`docs/assets/ep59-verify/receipt.txt`).

## Executive verdict

The deferred consolidation is done. Unbroken Silence is now a real, visible,
damage-zero barrier instead of a hidden early-return flag with documentation.
The first Absolute Stillness is the only opening, it is opened by a **declared
interrupt** (not by any basic attack), and its two outcomes are distinct:

- **interrupted** with the Cantor's account read: barrier breaks, cast cancels,
  no Hush, no area strike;
- **completed** without the reading (or with it but missed): Hush lands on the
  party, the area strike lands, and then the barrier breaks.

The Cantor's reading is now durable knowledge. It survives a store reload and a
later entry seeds the prepared opening from History without re-reading, while
the counter stays per Herald instance so replay starts fresh. The lectern writes
transactionally, so a failed save cannot mark knowledge read.

The earlier `docs/pilots/2026-12-07-episode-57-herald.md` is left as a historical
record; its claims about a visible barrier and suppression are superseded by
this document and by the corrected implementation doc.

Both ordinary routes were exercised with real input and windowed captures:
the read-and-interrupt route and a no-read route that eats the resolved
Stillness and still defeats the Herald.

## Defects found

1. **The barrier was a hidden early return, not the documented visible
   zero-damage state.** `_barrier_active` started `true` and
   `receive_ability_hit` returned early, so ability hits applied no damage — but
   `combatant.damage_taken_multiplier` was never set to `0.0` (so any damage
   path that did not pass through `receive_ability_hit` was full damage), and
   `_barrier_mesh` / `_barrier_label` were never created. The committed old cast
   frame `docs/assets/ep57-ordinary/2026-12-07T07-47-24/05b-herald-cast.png`
   shows the plain Herald capsule with no sphere and no label, while its manifest
   claimed `cast_captured=true`. The old implementation and pilot docs claimed a
   visible barrier whose documented mechanism did not run; no test measured
   suppression, restoration or the visual at all.
2. **Restoration was hardcoded to `1.0`.** `_break_barrier` wrote
   `damage_taken_multiplier = 1.0` instead of restoring the pre-barrier value.
3. **Any damaging hit counted as an interrupt.** The rule was
   `interrupt_power > 0.0`, and basic attacks carry interrupt power (Shield
   Strike 14, Quick Shot 8). The existing tests passed a non-existent ability
   id (`ability.ranger.disrupting_shot`), masking the problem.
4. **Knowledge was session-only.** `ArchiveRunState.index_read` never seeded
   from durable History. After re-entry/save-reload a player who had read the
   lectern got no prepared opening, and the lectern was hidden so it could not
   be re-read.
5. **The lectern's durable write was not transactional.** It called
   `profile.add_history(...)` on the live profile and then
   `store.save(profile, -1)`, ignoring the result. A locked/IO failure left
   in-memory knowledge the durable profile did not have, and the save bypassed
   revision/audit/`profile_changed` handling.
6. **`_index_countered` was written but never read.** Nothing would have
   prevented a later Stillness from advertising the already-consumed opening
   once barrier visuals existed.

## Fixes

- `game/scripts/runtime/silence_herald.gd`
  - `_apply_barrier()` captures the prior multiplier, sets `0.0`, and creates
    the `UnbrokenSilence` sphere + label. `_break_barrier()` restores the
    captured value and hides both nodes. `health_at_barrier_break()` records
    health at the exact break frame.
  - Interrupt authority is Herald-specific: the ability id must be tagged
    `interrupt` in `PrototypeCatalog.create_abilities()` **and** carry
    `interrupt_power > 0.0`. `enemy_actor.gd` is unchanged.
  - Barrier break is first-Stillness-only and needs `ArchiveRunState.index_read`.
    Later Stillness casts are ordinary tagged-interrupt casts.
  - `_index_countered` now gates the prepared label and is exposed via
    `was_index_countered()`. `last_break_ability()` / `last_break_source()`
    attribute the ordinary break. `barrier_active()`, `barrier_mesh()`,
    `barrier_label()` are exposed for tests.
  - Labels stay truthful: `UNBROKEN SILENCE`, `ABSOLUTE STILLNESS`, and the
    prepared `EIRA: NOW — BREAK THE CAST` callout. No affinity is read or
    written, and the callout is not an action claim.
- `game/scripts/world/archive_run_state.gd`
  - Owns `INDEX_READ_HISTORY_ID`; `_ready` seeds `index_read` from the active
    profile's History. Counter state remains per Herald.
- `game/scripts/world/archive_lectern.gd`
  - Transactional write: clone, add History, revision + audit event, save with
    the expected revision, and only adopt/emit/set session knowledge on `OK`.
    Failures keep the live profile and session untouched and show a retry label.
- Tests:
  - `tests/smoke_ep57_index.gd` rewritten for durable reload/re-entry, real
    suppression, tagged interrupt, exact restoration, and replay.
  - `tests/smoke_ep57_barrier.gd` rewritten for the no-read route, real
    suppression, resolved consequences, restored damage, and later-Stillness
    authority.
  - `tests/play_ep57_ordinary.gd` rewritten for `read` / `--no-read`, real
    frames, barrier evidence, break attribution, and Hush counting.
  - New `tests/smoke_ep59_archive_herald.gd` for exact prior-multiplier
    restoration and failed-save integrity.
- `docs/implementation/episode-57-herald.md` rewritten to match behavior.

## Exact commands and results

Focused tests (headless, pinned Godot 4.7.2):

```powershell
& .tools\godot\4.7.2\Godot_v4.7.2-stable_win64_console.exe --headless --path . --script res://tests/smoke_ep57_index.gd
& .tools\godot\4.7.2\Godot_v4.7.2-stable_win64_console.exe --headless --path . --script res://tests/smoke_ep57_barrier.gd
& .tools\godot\4.7.2\Godot_v4.7.2-stable_win64_console.exe --headless --path . --script res://tests/smoke_ep59_archive_herald.gd
```

Actual output lines:

```text
EP57_INDEX_OK durable=yes revision=2 replay_barrier=0.0
EP57_BARRIER_OK absorbed_health=700 restored=1.0 hush=party later_interrupt=tag
EP59_ARCHIVE_HERALD_OK prior_multiplier=0.6 failed_save=locked durable=yes
```

Ordinary routes (windowed, real frames; `--headless` would set
`captures_supported=false`):

```powershell
& .tools\godot\4.7.2\Godot_v4.7.2-stable_win64_console.exe --fixed-fps 60 --path . --script res://tests/play_ep57_ordinary.gd
& .tools\godot\4.7.2\Godot_v4.7.2-stable_win64_console.exe --fixed-fps 60 --path . --script res://tests/play_ep57_ordinary.gd -- --no-read
```

Actual output lines:

```text
EP57_ORDINARY_OK mode=read interrupted=true resolved=false hush=false defeated=true hp=100
EP57_ORDINARY_OK mode=no-read interrupted=false resolved=true hush=true defeated=true hp=100
```

Read manifest (`read-2026-12-09T16-22-09`), selected fields:

```text
barrier_seen=true  barrier_broken=true  barrier_interrupted=true
barrier_break_ability="ability.ranger.disrupting_arrow"
barrier_break_source="Sigrid"
herald_health_at_barrier_break=700.0  herald_max_health=700.0
cantor_folio=true  index_read=true  knowledge_prepared=true
stillness_resolved=false  stillness_break_hush_count=0
catalogue_restored=true  herald_defeated=true  retries=0  player_health=100
```

No-read manifest (`no-read-2026-12-09T16-23-05`), selected fields:

```text
barrier_seen=true  barrier_broken=true  barrier_interrupted=false
herald_health_at_barrier_break=700.0  herald_max_health=700.0
cantor_folio=false  index_read=false  knowledge_prepared=false
stillness_resolved=true  party_hushed=true
stillness_break_hush_count=3  stillness_strike_seen=true
catalogue_restored=false  herald_defeated=true  retries=0  player_health=100
```

## What was actually exercised

- **Focused barrier suppression and restoration**: direct hits through
  `receive_ability_hit` with health and stability checked before/after; a
  declared interrupt with no reading; basic attacks with interrupt power; the
  completed Stillness Hush + radius-3.2 strike; normal damage after the break;
  later-Stillness basic-vs-tagged interrupt.
- **Exact multiplier restoration**: a standalone Herald was seeded with
  `damage_taken_multiplier = 0.6` before entering the tree; the barrier set it
  to `0.0` and restored exactly `0.6`.
- **Failed save**: a disposable profile was locked on disk
  (`*.profile.lock`); `_read_account()` reported `LOCKED`, left the live
  profile, revision, session flag and durable record unchanged; after removing
  the lock the retry committed revision +1 with a `world_event_recorded` audit
  event, and duplicate reads did not rewrite.
- **Durable knowledge / re-entry**: read the lectern through input, verified the
  History on disk, reloaded the `ProfileStore` from disk and re-entered the
  scene; `ArchiveRunState.index_read` was already true, the lectern and folio
  were hidden, and the prepared opening was available without re-reading.
- **Replay in the same session**: freed the first Herald, started the pack
  again; the new instance had a fresh barrier (`multiplier=0.0`), no inherited
  counter, and the persistent knowledge was still present.
- **Ordinary read route**: full traversal through real input; barrier visible
  before and during the first Stillness; interrupted; no Hush; Herald defeated;
  reading room catalogue restored.
- **Ordinary no-read route**: full traversal without folio or lectern; barrier
  visible; Stillness completed (3 Hush applications, strike seen); Herald
  defeated; catalogue stayed incomplete.

## Windowed capture evidence

Committed evidence is under `docs/assets/ep59-archive/` (`read/` and
`no-read/`), copied from the original windowed runs at
`C:/Users/Admin/AppData/Roaming/Godot/app_userdata/Atlas- First Journey/ep57-ordinary/`.
The table below keeps the original byte sizes and hashes.

| run | file | bytes | sha256 (first 16) | shows |
| --- | --- | --- | --- | --- |
| read | `05-herald.png` | 112955 | `2BD7ABAC01F8A7A2` | Herald with the translucent barrier and `UNBROKEN SILENCE` |
| read | `05b-herald-barrier-cast.png` | 109755 | `F9FFEFC2454AFB13` | barrier + `EIRA: NOW — BREAK THE CAST` |
| read | `07-reading-room.png` | 191989 | `CD40EEC5D9AC3775` | `CATALOGUE RESTORED — The Cantor's account is legible` |
| no-read | `05b-herald-barrier-cast.png` | 116724 | `CD3FD6D330916979` | barrier + `ABSOLUTE STILLNESS`; lectern reads `THE CANTOR'S ACCOUNT IS MISSING` |
| no-read | `07-reading-room.png` | 191356 | `C074DBDBD9FBA38C` | `CATALOGUE INCOMPLETE` |
| historical (committed) | `docs/assets/ep57-ordinary/2026-12-07T07-47-24/05b-herald-cast.png` | 106675 | `7FBCFC3F5B06B67F` | old cast with **no barrier visual** |

Run directories (retained locally):

- read: `.../read-2026-12-09T16-22-09/` (`manifest.json`, 1133 bytes)
- no-read: `.../no-read-2026-12-09T16-23-05/` (`manifest.json`, 1101 bytes)
- committed copies: `docs/assets/ep59-archive/read/`, `docs/assets/ep59-archive/no-read/`

The read run's captures are byte-identical to the earlier
`read-2026-12-09T16-17-19` run; the manifest differs only by `run_id` and the
added health-at-break fields, which is consistent with deterministic fixed-step
play.

## Registration needed in `scripts/verify.ps1`

Insert after the Episode 57 barrier block (currently lines 287–288, immediately
after `smoke_ep57_barrier.gd`):

```powershell
    Write-Host "== Episode 59 Silent Archive Herald consolidation =="
    & $godotPath --headless --path . --script res://tests/smoke_ep59_archive_herald.gd
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
```

The existing Episode 57 registrations do not check `$LASTEXITCODE`; the lead may
want to add `if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }` after
`smoke_ep57_index.gd` and `smoke_ep57_barrier.gd` as well.

## Remaining limits and unproven claims

- **Full verifier not run.** The shared worktree contains concurrent changes
  from other tasks, so this pass only ran the focused suite above. No
  `VERIFY_OK` is claimed.
- **Re-entry is a store reload inside one process**, not a fresh OS process:
  the test re-reads the profile from disk after freeing the scene. A fresh
  process would exercise the same disk path but was not run.
- **The ordinary read-route break was performed by Sigrid** with
  `ability.ranger.disrupting_arrow` (party role coverage gives her the Ranger
  kit under a Vanguard player). The player's own interrupt-tagged hit is covered
  by direct focused tests, not by a player-input ordinary break. The old pilot's
  "ordinary interrupt actor unlogged" limit is now resolved for this run: the
  actor and ability are recorded.
- **`EIRA: NOW — BREAK THE CAST` is a callout**, not an affinity or an action
  claim. No companion action is fabricated; the actual break source is in the
  manifest.
- **Unbroken Silence blocks damage, not status tags.** Slow/Mark applied
  directly by `AbilityExecutor` still land; this was not changed.
- **The folio still uses the legacy direct save** (`archive_folio.gd`,
  out of scope). A failed folio save can still mark the folio recovered for the
  session.
- **No mid-scene re-seed** if the profile is swapped without re-entering the
  scene.
- **Not exercised:** co-op/multiplayer, a real human playthrough, accessibility
  review, performance, and a fresh/human code review.
