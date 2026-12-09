# Episode 59 — Active Vanguard Selection

**Status:** retained local capability, **HEROIC-DEVELOPMENT PARTIAL**. Runtime/tests pending final commit.

## Executive verdict

The historical Bastion/Counterguard keys were missing from the executable controller. They are restored as direct input handlers.

```
BASTION_END hp=100.0
COUNTER style=counterguard
COUNTER_END hp=81.0
EP59_VANGUARD_ACTIVE_OK
```

- Key **5** selects Bastion; key **4** selects Counterguard.
- Selection is player-facing through `_unhandled_input`.
- Both selections were exercised in a live Harvest Keeper encounter.
- Basic attacks were issued.
- No Guard Stance, Shield Bash, Intercept, Hold the Line or Protect input was exercised.
- The Bastion trial ended at 100 HP; Counterguard at 81. The result is suspicious because Bastion's exposure appears not to have produced damage, so it should not be treated as a clean comparison.

## What this establishes

- The style-selection capability existed historically and was missing from current input handling.
- A player can now choose the two disciplines with 4/5.
- The executable variant switches as expected.

## What it does not establish

- No complete encounter outcome for either style.
- No active defensive kit input.
- No clean comparative damage result; Bastion at 100 HP is anomalous.
- No equipment/preparation choice.
- No Archive or homecoming work.
- No fresh/human review.
- **Full verifier `VERIFY_OK` at `b7cbe84`, `WORKTREE_DIRTY=false`.**
