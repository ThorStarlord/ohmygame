# Episode 56 (final) — Cooperative Winch Implementation

Status: **INTEGRATED ADVENTURE PARTIAL/SUBSTANTIAL**. Runtime/tests `0c7f944`; docs `458fe9f`; full passed.

## Gate winch staging

- `CausewayWinch` at `(2.0, 0.9, -16.0)`, label `GATE WINCH — HOLD E`.
- Visible after rescue History, before the Courtyard pack.
- Holding 1.4 s with no Bombardier arms the winch (`_armed`).
- `CausewayWinch._process` isolates the Bombardier when it appears after arming.
- If unarmed, the earlier during-combat path remains.
- No companion damage/health suppression.

## Ordinary route

`tests/play_ep56_ordinary.gd` now:
- rescues with actual input event;
- walks to the gate winch;
- holds before the Courtyard;
- walks into the Courtyard;
- fights remaining enemies;
- completes Elite/Castellan/gatehouse/return.

Result: `EP56_ORDINARY_OK rescued=true winched=true hp=100`; Bombardier isolated; road relit; gatehouse open.

## Limits

Ordinary companion-cover during the hold not demonstrated; Castellan/Elite unchanged; prepared cover evidence is historical.
