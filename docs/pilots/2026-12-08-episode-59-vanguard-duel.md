# Episode 59 — Active Vanguard Duel (Incomplete)

**Status:** retained live diagnostic, **HEROIC-DEVELOPMENT PARTIAL**. Runtime/tests `b7cbe84`; full verifier passed.

## Executive verdict

Both Vanguard styles were played through live Harvest Keeper combat with actual attack and ability input.

```
DUEL counterguard hp=100.0->57.1 hostiles=1 attacks=54
DUEL bastion      hp=100.0->69.9 hostiles=1 attacks=54
EP59_VANGUARD_DUEL_DONE
```

- Both began at 100 HP with active hostiles and companions.
- 54 basic attacks and repeated `action_1/2/3` and `command_protect` were issued.
- **Counterguard** ended at 57.1 HP; **Bastion** at 69.9 HP.
- **Neither encounter completed**: one hostile remained after 40 s.
- Style selection used the diagnostic `set_counterguard`/`set_bastion` path, not keyboard selection.
- No ability acceptance/rejection trace or Guard measurement was recorded.

## What this establishes

- Both styles can be played in live combat.
- Bastion's defensive margin persists over a longer active window: 69.9 vs 57.1.
- The player survives both; the encounter does not resolve within the instrument's bounded window.

## What it does not establish

- Encounter completion.
- Which ability inputs were accepted or rejected.
- Guard generation/spending, Intercept, Hold the Line, Challenge or Shield Bash outcomes.
- Companion commands or contributions.
- Player-facing selection.
- Any equipment/preparation choice.
- No Archive or homecoming work.
- No fresh/human review.

## Limits

Diagnostic style selection; incomplete encounter; no accepted/rejected ability trace. Full verifier unchanged at `b7cbe84`.
