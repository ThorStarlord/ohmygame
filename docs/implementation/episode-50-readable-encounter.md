# Episode 50 — Readable Encounter

**Status:** PARTIAL retained candidate; runtime `179fb3d`; not canonical, not pushed.

## Implementation

- `game/scripts/runtime/area_strike.gd`: presentation-only projectile arc, source glow, tall center beacon, rotating reticle, full-radius fill/rim, large resolution impact with a self-owned tween that frees after ~0.32 s. Damage/delay/radius/free timing unchanged.
- `game/scripts/runtime/line_strike.gd`: joins `line_strike` group for strict commit-cue lookup; damage/delay/width/free timing unchanged.
- `game/scripts/world/combat_presentation.gd`: connects hostile `action_started`, verifies a live strike with matching `source_actor`, then temporarily appends `THROW`/`LINE` and recolors that enemy's marker. No false cue for instant Reaver/Hexer actions.
- `tests/smoke_ep50_area_presentation.gd`: asserts projectile visibility, full danger radius, impact exists, source death cancels strike.
- `tests/play_ep50_final.gd`: prepared courtyard entry, actual input, 90 native frames at ~30 fps, assertions for warning/Bombardier/images, manifest with SHA/dirty/camera/strike/health.
- `tests/play_ep50_threshold.gd`: threshold diagnostic at the occluded gate position.
- `scripts/verify.ps1` and `scripts/verify.sh`: register the area presentation smoke.

## Authority

No combat damage, delay, radius, targeting, AI, companion, encounter topology, gate, camera, HUD layout, History, Hearth, Chronos, travel, save or profile state changed by the presentation. The commit cue is gated by a live authoritative strike.

## Recognition / claim ceiling

Fresh observation found the artillery warning clearly improved and the Bombardier/Bulwark cues visible, but the Bombardier appeared static with no perceptible projectile, the impact read as a colour change, the player's evade was not legible, and HP damage at 492 ms belongs to the overlapping Bulwark line rather than the area that resolves at 1362 ms. The encounter is recognizable as a warning/hazard beat, not as a causal exchange.

## Limits

Prepared entry, no ordinary traversal; small Bombardier at native; Bulwark line less readable; no human qualification; no performance measurement.

## Receipt

- Runtime `179fb3d`; parent `27e76ec`; Ep48 full verifier `VERIFY_OK` at `f5cc2d2`.
- Atlas main `19a7c5a` / origin `6aa20c8`; not pushed, no Atlas PR, not merged.
