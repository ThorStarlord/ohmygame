# Episode 58 (continued) — Restore the Capacity to Flourish

**Status:** retained local candidate, **INTEGRATED ADVENTURE PARTIAL**. Runtime/tests `pending`; full verifier pending.

## Executive verdict

The Orchard now has a spatial intervention. An overgrown passage blocks the short route from the Orchard to the Harvest Keeper. The player can cut it back with the existing `world_interact` action; the flowering edge remains, and the route opens. The ordinary route used it.

The Regent no longer opens with a wasted Endless Banquet at full health. The banquet is armed once the Regent falls to **75%**, so the self-healing cast can occur when it matters. The ordinary route defeated the Regent; the banquet frame was not captured.

## Orchard

- `HungerOvergrowth` wall at `(-5, 0.9, -13)` blocking the short Orchard→Keeper passage.
- Event-driven `world_interact`; one cut; collision disabled; wall hidden; preserved flower remains.
- No healing aura, resource or forced route.
- `EP58_OVERGROWTH_OK`.
- Ordinary route: Orchard clear → overgrown passage cut → Keeper.

## Regent

- Removed the opening `_mechanic_index = 2`.
- Added `_banquet_used`: when health first reaches ≤75%, the next action is Endless Banquet.
- Normal rotation afterward: Unsated Brand, Overripe Bloom, Crossing Roots.
- No barrier, timed measure or health inflation.
- Ordinary route defeated the Regent at HP 83.
- The banquet itself was not captured; no numerical cast/heal trace.

## Trough

- Retained: heal 130→134, stop 134→134 after measure.
- Creature Yard ordinary measure works.

## Limits

- Harvest Keeper unchanged (existing Excess Harvest).
- Orchard intervention is a route shortcut, not a full encounter redesign.
- Regent banquet capture/heal trace absent.
- No Living Restoration capture.
- No fresh/human review.
- **Full verifier `VERIFY_OK` at `d4d796f`, `WORKTREE_DIRTY=false`.**
