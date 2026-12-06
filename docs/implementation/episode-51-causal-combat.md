# Episode 51 — Causal Combat Feedback v1

**Status:** retained episode candidate; macro-causal exchange with conditions. Runtime `21defc9`; evidence/full verifier `e54be3a`; docs this commit. Not canonical.

## Retained implementation

- `game/scripts/runtime/area_strike.gd`
  - Adds `resolved(hit_count: int, applied: float, absorbed: float)`.
  - `_resolve()` counts targets inside the existing radius, measures barrier before/after `Combatant.take_damage`, and emits actual health applied + barrier absorbed.
  - Impact is spawned after `_resolve()` and is outcome-coded by albedo/scale (no-hit pale small ring, mitigated blue, harmful orange).
  - Projectile/source glow enlarged for native visibility.
  - Reticle descends with its own progress; pre-impact unshaded emission attempt is a no-op and is not a retained claim.
- `game/scripts/runtime/line_strike.gd`
  - Adds the same `resolved` signal and actual hit/absorbed accounting.
  - Sweep moves over its own `delay_seconds`; pre-impact emission attempt is a no-op.
  - Hit flash is spawned at the first actual hit position with outcome colours.
- `game/scripts/player_controller.gd`
  - Adds `evaded(direction)`, emitted only after `Input.is_action_just_pressed("evade")` and successful `spend_stamina(25)`.
- `game/scripts/world/combat_presentation.gd`
  - Full-screen red flash on actual player health loss; cyan flash on actual evade; ground evade ring/streak.
  - `_sync_strike_cues()` derives `THROW`/`LINE` from live strikes so the first action cue is not lost when `action_started` was missed.
  - Shortens enemy marker beacons; prunes expired action pulses.
- `tests/diag_ep51_exchange.gd`: isolated single-Bombardier diagnostic (actual evade, displacement, area miss).
- `tests/play_ep51_exchange.gd`: recording begins before pack start; captures 1280×720; records health, barrier, positions, camera, source/strike metadata, outcomes, evade; asserts evade, area miss, line hit, displacement.

No changes to damage, delay, radius, targeting, AI, encounter composition or camera scripts.

## Evidence receipt

- `docs/assets/ep51-after/2026-12-06T09-01-32/`; 61 native stills in `frames/`.
- 61 frames at 22.9 fps, prepared courtyard entry.
- Area: 0 hits, 0 applied; line: 1 hit, 16 applied; HP 100→84 at frame 37; red flash; evade displacement 4.26 m.
- `worktree_dirty:true` is a test metadata bug (`OS.execute` returns `[""]` on clean tree); runtime tree clean at `21defc9`.
- `source_actor` is auto-generated node name; `bombardier_action_ms=-1` because the first action preceded connection. Source attribution uses the live strike + `THROW`/`LINE` markers.
- Pre-impact white flash not delivered; timers are present but not legibly perceived by fresh observer.
- GIFs are downscaled; stills are native.

## Verification

- Full verifier `VERIFY_OK` at `e54be3a` and again at `f0b847e`, `WORKTREE_DIRTY=false`; reviewed runtime `21defc9`. The later `e474382` commit adds native frame evidence only.
- Focused: `EP51_CAUSAL_OK`, `EP50_AREA_PRESENTATION_SMOKE_OK`, EP39/EP40 combat smokes.
- No Ep51 verifier smoke; no performance measurement; no human qualification.
