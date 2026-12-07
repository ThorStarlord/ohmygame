# Episode 58 (continued) — Creature Yard Implementation

Status: **INTEGRATED ADVENTURE PARTIAL**. Runtime/tests `a1bfb6b`; full verifier passed.

## HungerTrough

- `game/scripts/world/hunger_trough.gd`, node at `(12,0.9,-10)`.
- Heals hostile combatants within 9 m by 4 every 2 s while `_measured=false`.
- `_unhandled_input` on `world_interact` in a 3 m area calls `_set_measure` once.
- Measurement hides the glow, shifts the trough/creature, changes the label, and stops healing.
- No persistence or resource.

## Tests

- `smoke_ep58_trough`: starts the Creature Yard pack, presses interact, asserts `_measured`.
- `play_ep58_yard`: ordinary Garden Edge + Creature Yard route, capture before/after.
- Trough smoke registered.

## Limits

Regent/other sites unchanged; no numerical heal-stop assertion; no restoration capture.
