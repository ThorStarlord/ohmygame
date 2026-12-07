# Episode 56 (final) — Reclaim the Gatehouse

**Status:** retained local candidate, **INTEGRATED ADVENTURE PARTIAL**. Runtime/tests `088990c`; full verifier passed.

## Executive verdict

The Castellan is now spatially the gatehouse confrontation: entering the arena closes a gatehouse portcullis behind the party; defeating the Castellan reopens it. The gatehouse is visible as the barrier that held the crossing, and its opening is the immediate consequence of the victory.

This is a meaningful spatial/dramatic culmination. It is not a complete ordinary adventure: the ordinary rescue/winch traversal was attempted but the bot stalled and was stopped; no ordinary route through the new content exists. The Castellan's combat, the Elite encounter and the rescue/winch return remain as before.

## Retained gatehouse culmination

- `game/scripts/world/gatehouse_gate.gd`.
- The gate spans the Castellan arena entrance at `z=-43.4`.
- Open before the encounter; closes when `BossDirector` starts `pack.boss`; opens on `encounter_completed`.
- Collision and mesh are removed/restored with the state; a warm OmniLight marks the reclaimed opening.
- No new progression authority, reward, or boss phase.
- `smoke_ep56_gatehouse.gd` asserts open → closed → open.
- Registered in `scripts/verify.ps1`.

## Ordinary traversal attempt

- Extended the existing bot to equip Acolyte, walk to the rescue, walk to the winch, command Protect, cast Ward, and hold.
- The run **stalled** after several minutes and was terminated; it did not produce an ordinary rescue/winch capture or complete the route.
- No direct method call or teleport was used in the attempted bot path; it failed to converge.
- This is a harness/navigation limitation, not evidence that the content is unplayable.

## Prior retained work

- Bridge rescue with actual windowed input; durable History; red scarf.
- Courtyard winch nonlethal isolation; damage-interruptible hold.
- Acolyte Ward + Sigrid Protect cover: all hostiles target Sigrid, player 100 HP, winch completes; without cover interrupted.
- Restored traffic includes the survivor.
- Castellan artillery reinforcement was attempted and reverted after it regressed Saga travel.

## Evidence

- `docs/assets/ep56-winch/2026-12-07T00-02-21/` — Acolyte/Sigrid/Ward winch.
- `docs/assets/ep56-gatehouse/2026-12-07T01-44-02/gate-closed.png` — Castellan in the closed gatehouse.
- `.../gate-open.png` — gate gone after defeat, warm road visible.
- `.../gatehouse.gif` — two-frame supplement.
- Prepared gatehouse state; Castellan removal is direct in the capture, not ordinary combat.

## Verification

- **Full verifier `VERIFY_OK` at `088990c`, `WORKTREE_DIRTY=false`.**
- `EP56_GATEHOUSE_OK`.
- `EP56_WINCH_OK`, `EP56_RESCUE_OK`, `EP55_TRAFFIC_OK`, `EP54_PROTECT_OK`, six outcome assertions.
- Ordinary First Journey 3/3, 0 defeats (without rescue/winch).
- No external CI.

## Limits

- No ordinary rescue/winch traversal.
- Castellan body/mechanics unchanged; the culmination is spatial/dramatic.
- Elite unchanged.
- Gatehouse capture prepared; Castellan is removed directly.
- No fresh/human review.
- The attempted bot extension was reverted and not retained.
