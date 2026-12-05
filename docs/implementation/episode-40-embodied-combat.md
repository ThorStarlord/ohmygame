# Episode 40 — Embodied Threat

**Status:** local candidate `feat/episode-40-embodied-combat`, from Episode 39 docs `9a428df`. Not canonical, not pushed.

## Actual enemy-visibility diagnosis

Runtime inspection showed the models were already present and visible. The failure was perceptual composition:

- Reaver/Hexer model scale `0.72`, collision capsule `0.5/1.8`.
- Camera `(10,12,10)`, fov 75 (~19 m).
- Dark bone material on an unlit bridge.
- Floating labels/beacons carried enemy identity.

The asset was not missing or unsuitable. The rendered body was simply too small/dark at the delivered camera distance.

## Files changed

- `game/scripts/visual/character_visual_catalog.gd` — Reaver/Hexer scale 0.72→0.88; Bombardier 0.72→0.84; Bulwark 0.8→0.9. Visual only.
- `game/ruined_causeway.tscn` — camera offset (8,10,8), fov 68.
- `game/scripts/visual/actor_visual.gd` — hostile-only no-shadow fill light (`range 2.8`, `energy 1.05`).
- `game/scripts/world/combat_presentation.gd` — compact readout `470×92`; nearest-target ring removed; beacons/HP/party labels retained.
- `game/scripts/runtime/area_strike.gd`, `line_strike.gd`, `hook_line.gd` — full boundary for the entire warning; alpha-only progress; stable source instance ID cancels the pending strike if the caster dies; HookLine full 2×width zone; LineStrike spawned at ground height.
- `tests/smoke_ep40_enemy_visibility.gd`, `smoke_ep40_telegraph.gd`, `smoke_ep40_legit_route.gd`; registered in both verifiers.
- `tests/play_ep40_walk.gd` — actual input route from Approach through the gate to Bridge/Courtyard.

## Authority preserved

- Collision capsules, attack reach, targeting, navigation, spawn positions, enemy behavior, statuses, cooldowns and encounter topology unchanged.
- Camera is presentation-only; player control and input ownership unchanged. It feeds screen-relative mouse aim for DPS, so the screen-to-world mapping changes with framing, though input rules do not.
- Telegraph timings/radii/width/length/damage unchanged.
- No new enemy, ability, status, progression resource or combat authority.

## Evidence

Before: `docs/assets/ep40-before/00-bridge-before.png` (Episode 39).
After: `docs/assets/ep40-after/00-bridge-arrival.png`, `01-bridge-contact.png`, `04-reaver-bodies-crop.png`, `06-reaver-hexer-bodies.png`, `07-reaver-hexer-crop.png`, `02-courtyard-arrival.png`, `03-courtyard-contact.png`, `05-telegraph-full-radius.png`, `legit-route-sequence.gif`.

Natural Bridge: 2 Reaver bodies visible, labels/HP, player and companion names. Prepared supporting frame shows Reaver + Hexer. Controlled telegraph shows full radius. Natural Fracture→cleanse was not observed; the Hexer did not survive/produce status in the captured window.

## Limits

- Enemy readability still depends partly on labels/beacons; no human test.
- No natural area strike captured in Courtyard; controlled geometry only.
- No natural Fracture/cleanse; no audio capture.
- No frame-time/draw measurement.
- Fresh/engineering rechecks pending.

## Receipt

- Parent `9a428df`; code/verifier pending.
- Atlas main `19a7c5a` / origin `6aa20c8` preserved.
- OhMyGame PR pending.
