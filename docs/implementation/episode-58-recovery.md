# Episode 58 (continued) — Recovery Antagonists

Status: **INTEGRATED ADVENTURE PARTIAL**. Runtime/tests `eff7b46`; full verifier passed.

## Harvest Keeper

- Existing Excess Harvest: 1.7 s, 45 self-heal, Unsated to party within 10 m.
- New `HungerKeeperWarning` label at `(0,0.9,-18)`.
- Reads the Keeper cast and shows **EXCESS HARVEST — INTERRUPT: 45 RECOVERY**.
- No new action, no changed values.

## Regent

- `_banquet_used` arms one Endless Banquet at ≤75% HP.
- Prepared check: 532→602 (70 heal).
- No barrier, timed measure or health inflation.

## Tests

- `smoke_ep58_recovery` asserts Keeper 45 and Regent 70.
- `smoke_ep58_overgrowth`, `smoke_ep58_trough` retained.
- Registered.

## Ordinary

`play_ep58_yard`: Garden Edge → Orchard/cut → Keeper → Creature Yard/measure → Regent. No Keeper/Regent cast capture.

## Limits

Prepared checks; no fresh restoration journey; no human.
