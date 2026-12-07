# Episode 58 (continued) — Restore the Capacity for Recovery

**Status:** retained local candidate, **INTEGRATED ADVENTURE PARTIAL**. Runtime/tests pending final commit.

## Executive verdict

The first Infinite Hunger site interaction is now ordinary-playable.

The Creature Yard's **overfull trough** heals nearby Hunger hostiles every two seconds. The player can set **one measure** at the trough with the existing `world_interact` action; the glow and excess stop, the trough is measured, and the healing aura ends. The creature shifts away from the overfull source.

The ordinary run recorded `trough_measured=true` after actual movement, combat and interaction input, at **HP 76**.

This is a local intervention, not yet a Regent link. The Regent and the other two sites remain unchanged.

## Interaction diagnosis

- The failed Regent measure used a timed banquet window and polling input; the prepared smoke passed but ordinary input did not sate the Regent.
- The new trough uses the stable **event-driven** path (`_unhandled_input`) that worked for the Causeway rescue, with a single press, one measurement, and no repeated activation.
- Prepared `EP58_TROUGH_OK` and ordinary `EP58_YARD_OK` both pass.

## Implemented

- `game/scripts/world/hunger_trough.gd`.
- Node at the Creature Yard `(12, 0.9, -10)`.
- While unmeasured, heals Hunger hostiles within 9 m for 4 every 2 s.
- Player in range presses `world_interact`: measurement is set once, healing stops, trough/glow close, creature shifts away.
- Session-local; no new resource, inventory, economy or persistence.
- `tests/smoke_ep58_trough.gd` asserts the measurement.
- Registered in `scripts/verify.ps1`.
- `tests/play_ep58_yard.gd` ordinary evidence.

## Ordinary evidence

`docs/assets/ep58-yard/2026-12-07T10-58-41/`:
- `00-garden-edge.png`, `01-garden-edge-clear.png`;
- `02-yard-fight.png`;
- `03-trough-before.png` — overfull trough and Eira's measure warning;
- `04-trough-measured.png` — **MEASURED — THE YARD CAN RECOVER**;
- `manifest.json` — `ordinary=true`, `prepared=false`, `trough_measured=true`, HP 76;
- `measure-the-yard.gif` — before/after.

## Limits

- Only the Creature Yard is developed.
- The measure's healing-aura stop is not yet asserted numerically against enemy HP; the state transition is asserted.
- Regent, Orchard and Harvest Keeper unchanged.
- No Living Restoration capture for this intervention.
- No fresh/human review.
- Ordinary input is synthetic.
