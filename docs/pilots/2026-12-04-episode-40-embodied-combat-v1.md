# Episode 40 Pilot — Expressive Combat Production v2

**Code:** `feat/episode-40-embodied-combat`, branched from Episode 39 docs `9a428df` (code `56e7fca`).
**Status:** local candidate; not canonical, not pushed. Full verifier `VERIFY_OK` at `ef02f64`, `WORKTREE_DIRTY=false`.

## Recovered foundation

Episode 39 code `56e7fca`, docs `9a428df`; verifier `VERIFY_OK` at `71ea055`; full title-to-ending 3/3, 0 defeats. The Episode 38 character foundation is preserved. Episode 39's bridge readout, beacons, HP markers and status/cleanse distinction are the starting point.

## Root cause of the enemy-body failure

Direct runtime inspection of the actual bridge:

- All three enemies instantiate their real models; `model.visible = true`, scale `0.72`, `model.position.y = -0.9`.
- Reavers use `Skeleton_Minion.glb`, Hexer `Skeleton_Mage.glb`; proxy capsules are hidden as intended.
- Collision capsules remain radius `0.5`, height `1.8`.
- Camera was `offset (10,12,10)`, fov `75`, roughly 19 m from the player.
- A 1.15 m-tall skeleton at that distance projects to roughly 30–35 px, with dark bone material against the unlit bridge.
- The tactical layer compensated with labels/beacons, so the player could read *where* an enemy was without seeing *what* it was.

**Rejected:** missing models, failed instantiation, hidden proxy, collision misalignment, asset unsuitability. **Supported:** visual scale + camera distance + dark material/lighting + label compensation.

## Production changes

### Enemy bodies

- Reaver and Hexer visual model scale `0.72 → 0.88`; Bombardier `0.72 → 0.84`; Bulwark `0.8 → 0.9`. **Collision, reach, targeting, navigation and encounter topology are unchanged.**
- Causeway camera `(10,12,10)/fov75 → (8,10,8)/fov68`; closer tactical framing without changing control or camera ownership.
- Enemy-only `OmniLight3D` fill (`range 2.8`, `energy 1.05`, no shadow) attached at `y1.1` to the actor visual. No party or world relighting.
- Existing spawn/idle/run/attack/death animations retained.

### Interface

- Episode 39 panel reduced to three compact lines (`THREATS / STATUS / ACTION`, `470×78`, font 12); no blank separators. Threat state now says `MELEE`/`RANGED`/`CAST` (capability), not a fabricated `STRIKE`/`FRACTURE` commitment.
- Nearest-hostile target ring **removed**: nearest is not the player's selected target and the ring implied a targeting relationship the authority does not provide.
- Enemy beacons/HP labels remain supporting aids, not the primary representation.

### Spatial telegraphs

- `AreaStrike` and `LineStrike` now display the **full authored boundary for the whole warning interval**; progress is expressed by alpha only.
- Radius `2.0`, width `3.2`, length `3.8`, delays, damage and resolution are unchanged.
- A real Courtyard/Elite defect was found and fixed: area/line/hook strikes could resolve after their caster died, passing a freed source (and losing facing mitigation if null). Pending strikes now cancel when their source instance ID becomes invalid; this intentionally removes posthumous damage and preserves source attribution while the caster lives. HookLine also now displays its full 2×width hit zone and no longer shrinks; LineStrike is spawned at ground height.

## Legitimate route

`tests/play_ep40_walk.gd` uses actual movement/attack input:
- Approach activates three Reavers; attacks clear them; the gate opens.
- The player walks to the Bridge and the Bridge activates **2 hostiles**.
- The player continues to the Courtyard and activates its encounter.

This replaces the Episode 39 prepared bridge-trigger probe. The earlier blockage was real: Approach was not cleared, so the gate stayed closed.

## What was actually observed

- Bridge arrival: two **Skeleton Minion Reavers** with blades, white bone bodies, red beacons, `Reaver 4m 70%` / `Reaver 3m 70%`, player and Sigrid/Eira labels. Reaver bodies are now visible at normal distance.
- Prepared supporting frame (`06-reaver-hexer-bodies.png`): Reaver bodies and the maroon **Skeleton Mage Hexer** with staff; explicit prepared state, not natural bridge evidence.
- Courtyard: Bulwark/Reaver bodies visible; Bombardier killed early; no natural area telegraph captured.
- Controlled `05-telegraph-full-radius.png`: full orange emissive boundary around the party; supporting geometry evidence, not a natural Bombardier cast. The first controlled still lacked the rim and a fresh observer could not read it as a threat; the rim was added after that observation and has no fresh recheck.
- Natural **Fracture → Eira cleanse was not observed** in the legitimate bridge run; the Hexer did not survive long enough / did not produce a visible status in the captured window. This remains a negative result, not a fabricated sequence.

## Evidence

- `docs/assets/ep40-before/00-bridge-before.png` — Episode 39 bridge, dark/small enemies.
- `docs/assets/ep40-after/00-bridge-arrival.png`, `01-bridge-contact.png` — legitimate Bridge.
- `docs/assets/ep40-after/04-reaver-bodies-crop.png`, `06-reaver-hexer-bodies.png`, `07-reaver-hexer-crop.png`.
- `docs/assets/ep40-after/02-courtyard-arrival.png`, `03-courtyard-contact.png`.
- `docs/assets/ep40-after/05-telegraph-full-radius.png` — controlled.
- `docs/assets/ep40-after/legit-route-sequence.gif` — four frames, not continuous motion.

## Tests

- `smoke_ep40_enemy_visibility` — 3 hostiles, visible models, scale ≥0.84, hostile fill, capsule `0.5/1.8` unchanged.
- `smoke_ep40_telegraph` — full boundary at 0.2 s, source-death cancellation, resolution/cleanup.
- `smoke_ep40_legit_route` — actual Approach clear, gate opening, Bridge activation.
- Episode 39 smoke still passes.

## Fresh 40a (after enemy repair, before telegraph rim)

- Reaver and Hexer silhouettes are separable without labels: bone-white skull/eye sockets for Reaver; maroon bent cone-hat/skirt for Hexer.
- Friend/foe still relies heavily on orange vs pale nameplates and the red tether; body alone is not reliable.
- Bulwark and Bombardier had no visible body in the captured courtyard frames; their plates pointed into crate stacks/off-frame.
- The controlled rose/disc telegraph was hue-only and contained only allies; it did not read as hostile. The bright orange rim was added after this observation.
- Guardian body reads as a domed brute with shield; identity depends on white plate/HUD.
- No companion health/status; Eira carries every logged action; Sigrid only appears as floating QUICK SHOT text.

## Limits

- Enemies are readable but still small; the solution combines scale, camera, fill and labels. No human readability test.
- No natural Hexer/Fracture/cleanse evidence.
- Courtyard natural area telegraph not captured; controlled geometry only.
- Camera closer changes framing for the whole Causeway; no frame-time measurement.
- No audio capture/listening.
- Engineering recheck pending; fresh 40a pre-rim only.

## Disposition

**PARTLY / STRONGER FOUNDATION.** Enemy bodies are now actually present and distinguishable in legitimate Bridge/Courtyard play, and the dangerous radius is no longer visually shrunk during its warning. Tactical causality for Fracture/cleanse remains unobserved in natural play.

## Receipt

- Code pending commit; parent `9a428df`
- Full verifier `VERIFY_OK` at `ef02f64`, `WORKTREE_DIRTY=false`
- Atlas main `19a7c5a` / origin `6aa20c8` preserved
- OhMyGame PR pending
