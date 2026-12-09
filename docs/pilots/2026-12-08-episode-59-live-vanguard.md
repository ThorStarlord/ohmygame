# Episode 59 — Live Vanguard Comparison

**Status:** retained live diagnostic, **HEROIC-DEVELOPMENT PARTIAL**. Runtime/tests `fa06ca9`; full verifier passed.

## Executive verdict

Bastion and Counterguard were compared in the same live Harvest Keeper encounter on the earned trained profile.

```
TRIAL bastion      hp=100.0->86.3 taken_mult=0.72 sigrid=90.0 eira=90.0
TRIAL counterguard hp=100.0->81.0 taken_mult=1.00 sigrid=90.0 eira=90.0
```

- No damage was injected.
- Hostiles and companions were active.
- Both trials began at player 100, Sigrid 90, Eira 90.
- Bastion absorbed/prevented enough to end at 86.3; Counterguard ended at 81.0.
- Both companions remained at 90 in both trials.
- The effective `damage_taken_multiplier` was 0.72 vs 1.00, matching the executable variant.

## What this establishes

- The historical Bastion/Counterguard distinction is live, not catalog-only.
- Bastion provides a measurable survival margin under identical exposure.
- Counterguard pays for its offensive/role advantage with more incoming damage.

## What it does not establish

- No player ability input (Guard Stance, Shield Bash, Intercept, Hold the Line).
- No deliberate positioning or companion command.
- No Guard generation/spend measurement.
- No encounter completion or recovery comparison.
- Style selection used the diagnostic `set_bastion/set_counterguard` path, not a player-facing selection surface.
- No equipment or preparation choice.
- No Archive or homecoming work.
- No fresh/human review.

## Limits

Live diagnostic only. The styles are numerically distinct; the player-facing way to choose them and the active abilities remain unexercised.
