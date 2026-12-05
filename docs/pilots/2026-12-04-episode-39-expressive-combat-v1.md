# Episode 39 Pilot — Expressive Combat Production v1

**Code:** `feat/episode-39-expressive-combat`, branched from Episode 38 docs `db48a60`. Episode 39 code `56e7fca`.
**Status:** local candidate; not canonical, not pushed. Full verifier `VERIFY_OK` at `e2a3258`; final beacon/label head `56e7fca` with its own verifier.

## Mission

Make existing tactical combat meaningfully perceptible through artistic production — not new combat mechanics.

## Recovered foundation

Episode 38 code `5a155c4`, docs `db48a60`, verifier `VERIFY_OK`, clean. The head/chest/hips offset defect was a double-offset from overwriting the BoneAttachment global transform; repaired and independently confirmed stable across idle/run/attack. The pivot regression was fixed afterward. Character foundation is coherent at bounded scale; Hearth mutual attention remains an expressive carryover, not a combat blocker.

## Selected encounter

**Ruined Causeway bridge** (`pack.bridge`): **Reaver ×2 + Hexer**. Verified in the actual runtime and EncounterCatalog.

The encounter was exercised via a **prepared starting position at the bridge trigger**, with normal encounter activation, actual player attack input and existing companion AI. This is a prepared state, not a naturally walked full route; the earlier world-space walk was blocked at the Approach gate.

## Actual baseline limitation

The combat HUD is a debug line (Job/Guard/HP/Stamina) plus the progression panel. It shows no threats, distances, active conditions, or companion actions. Status effects are invisible except through numerical consequences. Companion abilities are invisible except through health changes. The enemies are dark silhouettes on a dark bridge and often unreadable. The Hexer's Fracture has no visible identity beyond later damage.

## Production built

### Tactical readout

A presentation-only CanvasLayer (`combat_presentation.gd`) with a left panel:

- **THREATS** — each hostile's actual name, distance, and state:
  - Reaver `STRIKE` at ≤1.8 m, otherwise `CLOSING`;
  - Hexer `FRACTURE` at ≤10 m;
  - Bombardier `ARTILLERY`, Bulwark `LINE`, interruptible casts `CAST`;
  - no invented windup, reach, area, or interrupt window.
- **CONDITION** — party barrier (`GUARD n`) and `active_status_ids()` (`FRACTURE`, `HUSHED`, `UNSATED`).
- **LAST COMPANION ACTION** — the actual `ability_executed` signal, actor, ability and target; no action is shown unless executed.

### World feedback

- Damage/heal numbers on actual `health_changed` deltas.
- `status_applied` → status name; `status_removed` → `CLEANSED <status>`.
- Restrained short-lived Label3D; no permanent labels.
- Two original synth WAVs: a low impact and a soft two-note cleanse, played only on actual damage/cleanse. No new control.

### What did not change

No damage, cooldowns, AI, target selection, status durations, Stability, enemy composition, encounter flow, camera, input, profile or History authority. No new telegraph was added because the bridge Reaver/Hexer author direct attacks/status, not area strikes; presenting a cast window would be false.

## Evidence

- Baseline: `docs/assets/ep39-before/00..02-causeway-before.png` (Episode 38 code).
- Candidate: `docs/assets/ep39-after/00..02-causeway-after.png`, `combat-sequence.gif`.
- The candidate panel shows Reaver 1.8/1.5 STRIKE, Hexer 6.4 FRACTURE, GUARDIAN GUARD 28, Eira Mend → GUARDIAN.
- No audio listening; WAVs are playback assets, not qualified mix.

## Fresh and independent qualification

**Fresh 39a (stills/GIF only):** the readout was the only concrete threat signal; it could not identify a Reaver body, saw no attack/impact/health bar, could not tell friend from foe, and reported that the world did not express the fight. In response, world-space **red enemy markers (`Name distance HP%`)** and **party name markers** were added, plus an actual-target ring and larger labels (`04-world-markers-crop.png`). **Fresh 39b (marker build, before beacons):** read `Reaver 2m 100%`, `Reaver 2m 25%`, `Hexer 7m 79%`, `GUARDIAN`/`EIRA`/`MEND`; but could not see the Reaver bodies, saw `BROLD`/`CAYDE` labels floating over paving, found the panel huge and the threat labels stacked over the Guardian. In response, **red vertical enemy beacons** were added at each actual hostile and party labels were restricted to the player, Sigrid and Eira. No fresh re-observation of the beacon build exists.

**Engineering recheck — SOUND WITH CONDITIONS:** presentation-only confirmed; conditions were a false `CLEANSED` on natural expiry, the player's own ability appearing under “LAST COMPANION ACTION”, an unscoped GUARD test, blank ability labels, panel overflow and marker visibility. The cleanse path now uses a separate `status_cleansed` signal (expiry no longer emits it), the player is excluded, the panel says `BARRIER`, labels use split() and are larger/actor-parented, and the smoke checks world labels. No second engineering recheck was obtained.

## Performance and lifecycle

The readout adds one panel/label and short-lived labels; audio players are two. No measurement yet of draw cost or frame time. The presentation connects only to existing signals and scans hostile/party groups every 0.3 s. Freed actors are guarded with instance IDs/validity checks.

## Limits

- Combat baseline is dark and enemies are hard to see; the readout compensates textually rather than fixing enemy visibility.
- Fracture/cleanse was not observed in the captured run; only Guard and Eira's Mend were visible.
- No telegraphs because the selected bridge has no area/line attacks.
- Damage numbers are brief and absent from the final stills.
- Prepared bridge-trigger state, not a full natural approach/encounter walk.
- No human combat qualification.

## Disposition

**PARTLY.** The readout and world markers make actual threats, party identity, barrier and the last companion action visible; a fresh observer still could not read the enemy bodies in the pre-marker evidence. After markers were added, no fresh recheck exists. The encounter now exposes actual threats, distances, conditions, guard and the last companion action, all bound to runtime state. It does not yet make the enemies themselves visually legible, and the key Fracture→cleanse relationship was not observed. This is a truthful presentation increment, not a complete combat-readability result.

## Receipt

- Code `56e7fca`; parent `db48a60`
- Full verifier `VERIFY_OK` at `e2a3258`; final head `56e7fca`
- Atlas local main `19a7c5a`, origin main `6aa20c8`; preserved
- OhMyGame PR pending
