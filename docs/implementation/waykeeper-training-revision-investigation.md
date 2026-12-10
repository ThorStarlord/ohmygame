# Waykeeper Training Revision Investigation

**Status:** established and **corrected in integration**. The second command is
identified from retained audit evidence and reproduced live; the targeted
single-owner guard and a null-safety fix are applied, and the registered
regression `tests/smoke_ep61_interaction_ownership.gd` proves the corrected
ownership. The temporary diagnostic was folded into that regression. This is not
a full-verifier run; the full verifier receipt is recorded with the Episode 61
integration.

## Question

Why did one `L` interaction advance the Episode 59 guarded Waykeeper profile
revision 6 → 8 while the ordinary run advanced 6 → 7? Which command fired second?

## Answer

The extra durable command was (it actually commits *before* training because of
scene tree order):

```
command: origin_job:job.acolyte
event:   origin_job_selected
entity:  job.acolyte
payload: {"biography_only":true,"origin_job":"job.acolyte"}
```

It came from `OriginJobSelectionArea.attempt_select()` on the `OriginAcolyte`
area at Larkspur — not from `waykeeper_training.gd`, the Hearth, or progression.
One `L` press was consumed independently by two `Area3D` scripts that both poll
`Input.is_action_just_pressed("world_interact")` in `_process`:

1. `OriginAcolyte` at `(0, 1.2, 17)` — an `OriginJobSelectionArea`, not a
   `JobTrainingArea` — `Shape_travel` 4×3×4 (x -2…2, z 15…19);
2. `WaykeeperTraining` at `(0, 0.9, 24)`, `Shape_station` 9×3×9
   (x -4.5…4.5, z 19.5…28.5).

The player capsule is radius 0.5. The teaching's south face (z 19.5) is exactly
one capsule radius north of `OriginAcolyte`'s north face (z 19.0). The capsule
therefore begins to overlap the teaching at centre z 19.0, exactly where it
still touches the Origin area (which ends at z 19.0 and stays in contact through
the physics margin up to about z 19.54). The reachable teaching band is therefore
roughly z 19.0–19.5: the south limit is where the capsule first touches the
teaching, and the north limit is the boundary wall. That entire reachable band is
inside the Origin area's contact band, so the player cannot stand in the teaching
without also being inside `OriginAcolyte`. The Episode 59 guarded arrival at
`(0, 0.9, 19.50)` is the far edge of this coincidence. In other words, moving the
teaching from z 13 to z 24 fixed the Hearth prompt collision and created an exact
capsule-radius adjacency with the Origin Acolyte teaching area.

Tree order decides which commits first. `OriginAcolyte` appears before
`WaykeeperTraining` in `larkspur_commons.tscn`, so the origin command committed
at revision 7 and the training command at revision 8. That also explains why the
training History itself is the *later* event.

## Retained audit evidence

The guarded run used the retained disposable profile
`user://tests/ep56-ordinary/ep56-ordinary-2105162.profile.json` (now revision 13,
SHA-256
`DC989CB798D51EC614208ADC1886A5F1BC6C45DFC358ADA54BBCAF8127F288B7`, last written
2026-12-09 14:05:17). Its own audit log contains both commands in the same
second:

| revision | event_type | entity_id | local time | applied command |
| --- | --- | --- | --- | --- |
| 7 | `origin_job_selected` | `job.acolyte` | 2026-12-08 14:39:37 | `origin_job:job.acolyte` |
| 8 | `training_completed` | `history.guardian.waykeeper_training` | 2026-12-08 14:39:37 | `training:history.guardian.waykeeper_training` |

The profile had no Origin Job at that point, and `select_origin_job()` commits
only while `origin_job` is empty. The Origin Acolyte press therefore was not an
idempotent no-op; it advanced the revision.

The ordinary run's profile
`ep56-ordinary-3497005.profile.json` (revision 8) shows the contrast:

| revision | event_type | entity_id | local time |
| --- | --- | --- | --- |
| 7 | `training_completed` | `history.guardian.waykeeper_training` | 2026-12-08 14:34:14 |
| 8 | `origin_job_selected` | `job.acolyte` | 2026-12-08 14:38:30 |

The ordinary run stood at the old arrival point `(0, 0.9, 14)`. The teaching was
then at `(0, 0.9, 13)` and `OriginAcolyte` begins at z 15.0; the capsule reached
only z 14.5, so the Origin area was not active and only training committed. The
`origin_job_selected` event at 14:38:30 is 4 min 16 s after that ordinary
training commit, so it did not share the ordinary press. Its position is not
recorded in the audit; the guarded geometry reproduces the same command, and the
guarded profile's rev 7/8 events are in the same second. This is consistent with
the defect, not an artifact of a prior training attempt: training is idempotent,
and the retained ordinary profile shows only one training event.

The Hearth guard is not the issue. `HearthCommons` is at `(0, 1.2, 9)` with a
z range of 4.5–13.5; at z≈19.5 it is far away and was `process=false`,
`monitoring=false` in the reproduction, as the guard intended.

## Live reproduction

`tests/diag_ep61_waykeeper_revision.gd` builds a fresh disposable profile
(`PlayerProfile.create_default`, then one transactional Causeway rescue History;
Vanguard is a starter Job and no Origin Job is selected), loads
`res://game/larkspur_commons.tscn`, walks the real player to the teaching volume,
and presses `world_interact` through the InputMap action. It reads the profile's
real `audit_events` and `applied_command_ids`.

Run:

```
.tools\godot\4.7.2\Godot_v4.7.2-stable_win64_console.exe --headless --path . --script res://tests/diag_ep61_waykeeper_revision.gd
```

Observed (exit 0):

```
EP61_REVISION_ARRIVE label=origin-enabled pos=(0.0, 0.9, 19.49668) training_overlap=true origin_overlap=true training_active=true origin_active=true origin_process=true hearth_active=false hearth_process=false hearth_monitoring=false prompt=L — Take up the Waykeeper teaching
EP61_REVISION_BEFORE label=origin-enabled rev=1 audit=1 commands=1
EP61_REVISION_AFTER label=origin-enabled rev=3 audit=3 delta=2
EP61_REVISION_EVENT label=origin-enabled index=2 rev=2 type=origin_job_selected entity=job.acolyte payload={"biography_only":true,"origin_job":"job.acolyte"}
EP61_REVISION_EVENT label=origin-enabled index=3 rev=3 type=training_completed entity=history.guardian.waykeeper_training payload={"source_id":"training.guardian.waykeeper","training_id":"history.guardian.waykeeper_training"}
EP61_REVISION_COMMAND label=origin-enabled added=origin_job:job.acolyte
EP61_REVISION_COMMAND label=origin-enabled added=training:history.guardian.waykeeper_training
```

The ownership control repeats the same press with
`OriginAcolyte.set_process(false)` — same scene, position, and teaching:

```
EP61_REVISION_AFTER label=origin-disabled rev=2 audit=2 delta=1
EP61_REVISION_EVENT label=origin-disabled index=2 rev=2 type=training_completed entity=history.guardian.waykeeper_training payload={"source_id":"training.guardian.waykeeper","training_id":"history.guardian.waykeeper_training"}
EP61_REVISION_COMMAND label=origin-disabled added=training:history.guardian.waykeeper_training
EP61_REVISION_EXACT_SECOND_COMMAND=origin_job:job.acolyte
EP61_WAYKEEPER_REVISION_OK
```

Removing the Origin area's processing removes exactly one command. That is the
ownership proof: the extra revision is the Origin area, not a second training
commit.

## Verdict

**Established.** This is a duplicate-interaction-ownership defect in the Larkspur
scene, not a schema, migration, Hearth, or training-transaction defect. The
training path itself is idempotent and wrote exactly one History record. The
ordinary 6 → 7 capture was correct for its position; the guarded 6 → 8 run was
correct for its position, but wrong for interaction ownership.

The defect is **not inside `waykeeper_training.gd` alone**: that file cannot stop
`OriginJobSelectionArea._process` from consuming the same input frame. A fix
confined to `waykeeper_training.gd` would have to disable unrelated sibling
areas, which is not a legitimate ownership model.

## Corroborating same-class observation (Episode 61)

The lead reported a second instance of the same class while testing Episode 61:
standing at `(-16, 0.9, 4)` and pressing `L` once advanced the revision 15 → 17
with two durable commands in one frame — a Sigrid shared-authority
`companion_relationship_progressed` event and an Artificer `job_trained` event.
That is the same ownership failure: two interaction areas consumed one
just-pressed `world_interact`.

Read-only scene geometry confirms the overlap:

- `SigridPersonalStory` at `(-16, 1.2, 4)`, `Shape_station` 9×3×9
  (x -20.5…-11.5, z -0.5…8.5);
- `ArtificerTraining` at `(-16, 1.2, 6)`, `Shape_travel` 4×3×4
  (x -18…-14, z 4…8).

Their shared volume is x -18…-14, z 4…8, so the reported point is inside both.
(The Sigrid area uses `Shape_station`, 9×3×9, not the smaller `Shape_travel`.) This corroborates the architecture diagnosis but is **not** the cause of
the Waykeeper 6 → 8: the Waykeeper press overlapped `OriginAcolyte`, not
`ArtificerTraining`. It is further reason to prefer a scene-level single-owner
arbiter over a Waykeeper-only special case.

## Applied correction and regression

The bounded two-file guard was applied after this report:

- `WaykeeperTraining.owns_interaction()` is true while the unrecorded teaching
  has an active player.
- `OriginJobSelectionArea._process` returns without selecting when the sibling
  `WaykeeperTraining` owns the interaction and overlaps the player. After the
  teaching is recorded, the Origin area selects normally. The applied lookup is
  the sibling `get_parent().get_node_or_null("WaykeeperTraining")`, not a
  `current_scene` lookup, so an instantiated Larkspur scene in a test works the
  same way.
- `WaykeeperTraining._on_body_entered/_on_body_exited` now null-check
  `get_tree().current_scene` before looking up the Hearth; tearing down the scene
  used to emit a `get_node_or_null`-on-null script error from the body-exit
  handler even though the test exited 0.

The registered regression is `tests/smoke_ep61_interaction_ownership.gd` (new):

- at the overlap point `(0, 0.9, 19.25)`, one press commits exactly one command,
  `training:history.guardian.waykeeper_training`, and leaves `origin_job` empty;
- the second press at the same point selects `origin_job:job.acolyte` and does not
  write training again;
- at `(0, 0.9, 16.5)` — inside the Origin area, outside the teaching — one press
  selects the Acolyte origin directly and writes no training.

Markers:

```
EP61_OWNERSHIP_OVERLAP_OK training_first=true origin_after=true
EP61_OWNERSHIP_ORIGIN_OK direct=true
EP61_INTERACTION_OWNERSHIP_OK teaching_wins=true origin_yields=true
```

Verified with the bundled Godot (exit 0). `smoke_ep59_waykeeper.gd` →
`EP59_WAYKEEPER_OK`; `smoke_ep59_discipline_integrity.gd` →
`EP59_DISCIPLINE_INTEGRITY_OK`. No full verifier run in the contributor report;
the lead runs it.

The diagnostic `tests/diag_ep61_waykeeper_revision.gd` was a temporary
investigation artifact and was removed after the regression was registered; its
output is preserved above.

## Proposed minimal correction (historical, superseded by the applied fix)

Targeted two-file guard: the unrecorded teaching wins the press while the player
is actually in its volume; after training is recorded it yields. The Origin Job
is still selectable before training from the rest of its volume (z 15.0–19.0,
outside the teaching's capsule contact). This is independent of
`larkspur_commons.tscn` and of `larkspur_morning_circuit.gd`.

```diff
--- a/game/scripts/world/waykeeper_training.gd
+++ b/game/scripts/world/waykeeper_training.gd
@@ class WaykeeperTraining
 func _training_recorded() -> bool:
     var progression := get_node_or_null("/root/Progression") as ProgressionService
     return progression != null and progression.has_profile() and progression.profile.has_history(&"history.guardian.waykeeper_training")
+
+
+## True while the unrecorded teaching is the deliberate owner of the interaction.
+func owns_interaction() -> bool:
+    return (
+        _active_player != null
+        and is_instance_valid(_active_player)
+        and not _training_recorded()
+    )
```

```diff
--- a/game/scripts/world/origin_job_selection_area.gd
+++ b/game/scripts/world/origin_job_selection_area.gd
@@ class OriginJobSelectionArea
 func _process(_delta: float) -> void:
     if _active_player == null or not is_instance_valid(_active_player):
         return
-    if Input.is_action_just_pressed("world_interact"):
-        attempt_select()
+    if not Input.is_action_just_pressed("world_interact"):
+        return
+    if _teaching_owns_interaction():
+        return
+    attempt_select()
+
+
+func _teaching_owns_interaction() -> bool:
+    var scene := get_tree().current_scene
+    if scene == null:
+        return false
+    var teaching := scene.get_node_or_null("WaykeeperTraining") as WaykeeperTraining
+    return (
+        teaching != null
+        and teaching.owns_interaction()
+        and teaching.overlaps_body(_active_player)
+    )
```

The accompanying regression test should reuse `tests/diag_ep61_waykeeper_revision.gd`
but flip the first scenario's expectation from `delta=2` to:

- `delta=1`, only `training:history.guardian.waykeeper_training` applied;
- a second press at the same spot, after training is recorded, applies
  `origin_job:job.acolyte` (the teaching yields rather than permanently
  suppressing the Origin interaction).

Longer-term the durable fix is one interaction arbiter per scene: one authority
chooses the highest-priority active interaction and dispatches once, while the
areas expose `can_interact`/`interact` instead of polling `world_interact` in
`_process`. Note that `_unhandled_input` + `get_viewport().set_input_as_handled()`
in the teaching would **not** fix this: the competing Origin area polls the
`Input` singleton state in `_process` and never sees the handled flag.

## Verification performed

| Command | Result |
| --- | --- |
| `diag_ep61_waykeeper_revision.gd` (temporary, removed) | `EP61_WAYKEEPER_REVISION_OK`, exit 0; delta 2 with Origin active, delta 1 with Origin processing disabled |
| `smoke_ep61_interaction_ownership.gd` (applied regression) | `EP61_INTERACTION_OWNERSHIP_OK`, exit 0; training-first, Origin-after, Origin-only |
| `smoke_ep59_waykeeper.gd` | `EP59_WAYKEEPER_OK`, exit 0 |
| `smoke_ep59_discipline_integrity.gd` | `EP59_DISCIPLINE_INTEGRITY_OK`, exit 0 (one documented intentional `push_warning`) |

No full verifier run here; the lead runs it. The applied source changes are listed
below.

## Files changed

- `game/scripts/world/waykeeper_training.gd` — `owns_interaction()` plus null-safe
  Hearth lookup on body enter/exit.
- `game/scripts/world/origin_job_selection_area.gd` — the bounded single-owner
  guard.
- `tests/smoke_ep61_interaction_ownership.gd` — the registered regression.
- `docs/implementation/waykeeper-training-revision-investigation.md` — this report.

The temporary diagnostic `tests/diag_ep61_waykeeper_revision.gd` was removed after
the regression was registered.

## Limits

- Headless synthesized InputMap action press, not a human windowed session.
- The disposable reproduction is a constructed profile (default starter profile
  plus the real Causeway rescue History), not the retained Episode 56 profile.
  The retained profile's audit log supplies the original event evidence.
- The exact walking stop varied by a few centimetres; the test re-places the
  player inside the known overlap band only if physics margin did not leave both
  areas active. The retained pilot's `(0, 0.9, 19.50)` and the reproduced
  `19.49668` are the same band.
- The applied patch is a targeted guard, not a general fix; the durable
  single-owner arbiter remains open. The Artificer/Sigrid overlap remains a
  separate open instance.
- The teaching centre at `(0, 0.9, 24)` is beyond the north boundary wall
  (z 20.3); only its capsule-contact edge at about z 19.0–19.5 is reachable. That
  placement is the source of the collision and is a separate scene/usability
  decision for the lead, not changed here.
- The retained profile files are historical disposable test artifacts under
  `user://tests/`; no owner/live profile was read or written.
- Concurrent contributor changes in `larkspur_morning_circuit.gd`,
  `renewal_yard_workshop.gd`, and Episode 61 test files were present in the
  working tree and were not modified or reviewed as part of this diagnostic.
