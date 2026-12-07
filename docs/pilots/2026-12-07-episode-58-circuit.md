# Episode 58 (continued) — From Local Recovery to Ecological Adventure

**Status:** retained local candidate, **INTEGRATED ADVENTURE PARTIAL**. Runtime/tests `61de92a`; full verifier pending.

## Executive verdict

The Creature Yard intervention is now numerically proven and part of a complete ordinary Infinite Hunger route.

- The overfull trough heals an injured hostile **130 → 134** over one 2 s interval.
- Setting the measure stops further trough healing: **134 → 134** over the next interval.
- The ordinary route clears Garden Edge, Orchard, Creature Yard (with measure), Harvest Keeper and the Regent: **trough_measured=true**, **regent_defeated=true**, HP 84.
- The Regent now opens with **Endless Banquet**, making its self-restoration the first practical problem rather than a late mechanic that never occurs.

This is a substantial site-and-culmination increment. Orchard and Harvest Keeper still use their existing encounters; there is no new Orchard intervention or Living Restoration capture.

## Trough consolidation

- `EP58_TROUGH_OK heal=130.0->134.0 stop=134.0`.
- Companions disabled during the isolated healing measurement so enemy HP change is attributable to the trough.
- Measurement is event-driven, single-use, session-local.
- After measurement the aura stops; the creature shifts away and the trough closes.

## Full circuit ordinary route

`tests/play_ep58_yard.gd` now:

- Garden Edge.
- Orchard.
- Creature Yard, trough measure.
- Harvest Keeper.
- Regent.

All by actual movement/combat/interaction input, disposable profile, no teleportation or fabricated History.

Manifest: `ordinary=true`, `prepared=false`, `trough_measured=true`, `regent_defeated=true`, HP 84.

## Regent

- `HungerRegent` opens with `Endless Banquet` instead of Hush/Echo first.
- Its existing **Unsated Brand**, **Overripe Bloom**, **Endless Banquet** and **Crossing Roots** remain.
- No barrier, no timed measure, no artificial health inflation.
- Ordinary evidence captured the Regent approach and defeat; the banquet frame itself was not captured.
- The route's HP 84 and defeat indicate the opening banquet did not prevent completion.

## Limits

- Orchard and Harvest Keeper unchanged; no distinct new site mechanics.
- The Regent's first banquet is not visually captured.
- No Living Restoration capture.
- No numerical Regent heal/interrupt assertion.
- Trough scope only; no Orchard/Keeper tests.
- No fresh/human review.
- **Full verifier `VERIFY_OK` at `11cf37b`, `WORKTREE_DIRTY=false`.**
