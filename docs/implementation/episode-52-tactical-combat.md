# Episode 52 — Implementation

Runtime `b5859e6`; evidence/full verifier `9c6be71`; docs this commit. Not canonical.

## Presentation

- Area: orange fill, white rim, contracting `TimerRing` bound to `_elapsed / delay_seconds`; white imminent rim/beacon; source ring; larger projectile.
- Line: blue fill/edges/sweep; sweep bound to own delay; outcome flash at first actual hit.
- Distinct outcomes from real `take_damage`/barrier deltas; labels `AREA MISS/HIT -N/BLOCKED`, `LINE MISS/HIT -N/BLOCKED`, `CANCELLED`.
- Impact and label are independent nodes; impact frees fast, label lives long enough to read.
- CombatPresentation: live-source cues with separate colours; cyan evade cue; red actual-damage screen flash; pulse cleanup.
- Player `evaded` only after stamina-paid evade.

## Evidence / verification

- Prepared: 66 frames, clean manifest, area 0 / line 16, extra 8 Reaver, evade 1.
- Ordinary: 74 frames, walk route; area cancelled, outcome not established.
- Diagnostics: six scenarios, all authority outcomes correct.
- Full verifier `VERIFY_OK` at `9c6be71`, worktree clean.
- Rendering-dependent recognition remains separate from deterministic assertions.
