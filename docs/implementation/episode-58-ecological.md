# Episode 58 (continued) — Orchard and Regent Phase

Status: **INTEGRATED ADVENTURE PARTIAL**. Runtime/tests `d4d796f`; docs `8860af6`; full verifier passed.

## Overgrowth

- `game/scripts/world/hunger_overgrowth.gd`, node at `(-5,0.9,-13)`.
- StaticBody wall + collision; 2.8 m interaction area.
- `world_interact` clears collision/mesh and leaves the flowering edge.
- `smoke_ep58_overgrowth` asserts `_cleared`.
- Registered.

## Regent phase

- `HungerRegent` no longer starts at mechanic index 2.
- `_banquet_used`; first action at ≤75% HP is Endless Banquet.
- Rotation: Unsated Brand, Overripe Bloom, Crossing Roots.
- No new mechanic or persistence.

## Ordinary route

Garden Edge → Orchard → overgrowth cut → Keeper → Creature Yard/measure → Regent. Manifest `trough_measured=true`, `regent_defeated=true`, HP83.

## Limits

Keeper unchanged; no banquet/restoration capture.
