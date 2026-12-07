# Episode 56 (final) — Implementation

Status: **INTEGRATED ADVENTURE PARTIAL**. Runtime/tests `088990c`; full verifier passed.

## GatehouseGate

- `game/scripts/world/gatehouse_gate.gd`, node at `(0,0,-43.4)`.
- Open initially; closes on `BossDirector.encounter_started(pack.boss)`; opens on `encounter_completed`.
- Builds a 12 m mesh, collision and warm light.
- No progression, save, reward or boss-phase change.
- `tests/smoke_ep56_gatehouse.gd` asserts the three states and is registered in `scripts/verify.ps1`.

## Ordinary traversal attempt

The bot was extended under `EP56_ORDINARY` to rescue, protect, Ward and hold the winch. It stalled and was terminated; the extension was reverted. No ordinary rescue/winch capture exists.

## Retained prior implementation

- `CausewayRescue`: input event, durable rescue History, red scarf.
- `CausewayWinch`: nonlethal isolation, 1.4 s hold, damage interrupt.
- `PrototypeEncounterDirector.remove_enemy_nonlethal`.
- `CausewayTraffic` survivor walker.
- Castellan artillery support script was removed after regression.

## Evidence

Gatehouse prepared stills in `docs/assets/ep56-gatehouse/2026-12-07T01-44-02/`; winch/companion evidence in `docs/assets/ep56-winch/2026-12-07T00-02-21/`.

## Limits

No ordinary rescue/winch route; prepared gatehouse capture; no fresh/human review.
