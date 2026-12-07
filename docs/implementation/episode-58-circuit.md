# Episode 58 (continued) — Circuit and Regent

Status: **INTEGRATED ADVENTURE PARTIAL**. Runtime/tests `61de92a`; docs `11cf37b`; full verifier passed.

## Trough

- heal assertion added: injured hostile 130 → 134; after measure 134 → 134.
- The test disables companions for attribution and uses `Combatant.take_damage` to start below max.

## Regent

- `HungerRegent._ready` sets `_mechanic_index = 2`, so the first mechanic is Endless Banquet.
- Existing mechanics unchanged.
- No timed measure, barrier or health inflation.

## Ordinary route

`play_ep58_yard.gd` extended to Garden Edge → Orchard → Creature Yard (measure) → Harvest Keeper → Regent. Manifest `trough_measured=true`, `regent_defeated=true`, HP84.

## Limits

Orchard/Keeper unchanged; banquet frame not captured; no restoration capture; no fresh/human review.
