# Episode 59 — Bounded Protective Economy Exercise

**Status:** retained live evidence, **HEROIC-DEVELOPMENT SUBSTANTIAL**. Runtime/tests `bde114d` plus `tests/play_ep59_guard_chain.gd`.

## Executive verdict

The disposable profile produced by the retained equipment transaction was loaded
into live combat and the Bastion Guard chain was measured against the ordinary
Hearthsteel baseline.

```
TRIAL equipped rev=14 core=core.wayfinder focus=focus.cadence quality=quality.reliable
CONFIG equipped style=bastion discipline=discipline.vanguard.bastion
       item_role=1.1872 role_mult=1.00912 gain=18.1642 max=100.0
FOUR equipped expected=72.657 actual=72.657 deviation=0.000
STEP equipped 5 hold_the_line ok=true before=72.657 after=30.821
STEP equipped 6 intercept ally=Eira ok=true before=30.821 after=28.985
CONFIG baseline core=core.hearthsteel role_mult=0.85000 gain=15.3000
FOUR baseline expected=61.200 actual=61.200 deviation=0.000
STEP baseline 5 hold_the_line ok=true before=61.200 after=16.500
STEP baseline 6 intercept ok=false reason=unavailable
EP59_GUARD_CHAIN_SUMMARY equipped_hold=30.82 baseline_hold=16.50 delta=14.32
EP59_GUARD_CHAIN_OK
```

- The historical prediction **holds exactly**: four successful resource-gaining
  actions followed by Hold the Line leave **30.8208 Guard** with Wayfinder Core +
  Cadence Focus, versus **16.5000 Guard** without them.
- The developed equipment also makes the **subsequent Intercept affordable**
  (20 Guard): it executes and leaves 28.985 Guard after its own successful gain.
  The Hearthsteel baseline cannot afford Intercept (16.5 < 20) and reports the
  real failure reason `unavailable`.
- No damage was injected, no Guard was granted directly, and hostile processing
  was live throughout.

## Recovered profile

`user://tests/ep56-ordinary/ep56-ordinary-2105162.profile.json`, revision **13**,
last written 2026-12-09 14:05:17, SHA-256
`DC989CB798D51EC614208ADC1886A5F1BC6C45DFC358ADA54BBCAF8127F288B7`.

- equipped Evergreen Core: `item.causeway.wayfinder` (`core.wayfinder`), focus
  `focus.cadence`, quality `quality.reliable`, no contextual imprint;
- 80 Gold, 3 Refinement Ore; Vanguard selected discipline `counterguard` at
  revision 11, with both Vanguard disciplines already experienced.

The exercise **copied** this profile into two disposable roots
(`user://tests/ep59-guard/equipped`, `.../baseline`); the retained profile was
not modified. Both copies selected **Bastion** through the player-facing
`ProgressionService.set_job_discipline` path with a diagnostic command id (the
profile selected Bastion once in an earlier episode, and the default command id
is idempotent for the same job+discipline pair — see incidental finding below).

## Prepared encounter and disclosed choices

- Scene: `res://game/mossbell_hunger.tscn`; pack `pack.hunger.regent`
  (Regent of Plenty) at `BossDirector`.
- Bastion selected before scene initialization; the variant and stored
  discipline were verified to agree after `_ready`.
- Prepared positioning: player 7 m in front of the boss spawn, Sigrid 4.2 m
  forward on FOLLOW, Eira behind the player at 2.0 m on HOLD so she is a valid
  Hold the Line / Intercept recipient.
- Abilities invoked through the normal `AbilityExecutor.execute` command path,
  exactly as `PrototypePlayerController._execute_slot` would.
- Four successes were four legal Guard Stance casts (3 s cooldown each), not
  fabricated grants.

## Effective configuration after scene initialization

| | equipped | baseline |
|---|---|---|
| Core / focus | Wayfinder / Cadence | Hearthsteel / none |
| Quality | Reliable | Reliable |
| Item role-gain | 1.1872 | 1.0000 |
| Discipline | Bastion (neutral discipline table) | Bastion |
| Bastion variant role-gain | 0.85 | 0.85 |
| Effective role multiplier | **1.00912** | **0.85000** |
| Guard per successful ability | **18.16416** | **15.30000** |
| Guard maximum | 100 | 100 |

`role_resource_gain_multiplier()` = item 1.1872 × discipline 1.0 × legacy 1.0 ×
Bastion variant 0.85. The profile carries no contextual imprint; the Infinite
Hunger imprint is not owned, so no saga-contextual term applies.

## Measured trace

Equipped:

| step | action | Guard before | Guard after | note |
|---|---|---|---|---|
| 1 | Guard Stance | 0.000 | 18.164 | success |
| 2 | Guard Stance | 18.164 | 36.328 | success |
| 3 | Guard Stance | 36.328 | 54.492 | success |
| 4 | Guard Stance | 54.492 | 72.657 | success |
| 5 | Hold the Line | 72.657 | **30.821** | success, cost 60, then its own `guard` gain |
| 6 | Intercept | 30.821 | **28.985** | success, cost 20, then its own `protect` gain; Eira protected |

Baseline:

| step | action | Guard before | Guard after | note |
|---|---|---|---|---|
| 1–4 | Guard Stance ×4 | 0.000 | 61.200 | 15.300 each |
| 5 | Hold the Line | 61.200 | **16.500** | success, cost 60 |
| 6 | Intercept | 16.500 | 16.500 | **failed `unavailable`** |

The arithmetic is exact: Hold the Line itself carries the `guard` tag, so it
also grants one role gain after its 60 cost. That is why the retained profile's
prediction is 5 × 18.16416 − 60 = 30.8208 rather than 4 × 18.16416 − 60.

## Protective consequence

- Hold the Line was affordable and executed in both configurations; its 6 s
  window opened (`hold_remaining=6.00`).
- With the developed equipment, **Intercept executes** and leaves Eira genuinely
  protected (`_protected_actor == Eira`, `_intercept_remaining` 3.0 → 1.0 s). The
  ordinary baseline cannot make that second intervention at all.
- **Limitation:** the Regent died to companion pressure at step 4 in both trials,
  before the Hold window could produce a hostile hit. The instrument admitted a
  fresh ordinary Keeper during the window as a fallback, but no party damage
  landed within it. A damage-reduction value was therefore **not** observed, and
  is not claimed. The genuine protective consequences established here are the
  affordability/execution difference and the real protected-ally state.

## First failed transition and the adapted attempt

1. The first packaged attempt used `pack.hunger.keeper`. The Keeper died at about
   6 s, and the protection read then dereferenced a freed node and aborted the
   trial. That is the exact first failed transition: **the live target did not
   survive the 9 s measurement chain**.
2. Materially adapted attempt: Regent of Plenty (760 HP) instead of the Keeper;
   the hostile is re-acquired each read and protection reads are null-guarded;
   physics-frame timing is used for real-time windows. That run produced the
   exact chain above.

## What this establishes

- The retained equipment configuration is live and effective after scene
  initialization: 1.1872 item role gain, 1.00912 effective multiplier.
- Bastion's actual resource economy matches the recorded prediction exactly.
- The practical relationship is real: the developed equipment converts a
  Hold-the-Line-only turn into **Hold the Line followed by Intercept**.
- A preparatory finding: default discipline command ids are idempotent per
  job+discipline, so re-selecting a discipline used earlier is a no-op unless a
  unique command id is supplied. This is a player-facing integrity concern and
  is being investigated separately in this episode.

## What this does not establish

- No observed damage-reduction value for Hold the Line or Intercept.
- No ordinary (unprepared) encounter capture; the boss was prepared.
- No comparison of party survival or recovery burden.
- No claim that the equipment is balanced, optimal, or better than every other
  Core; only that its role-gain relationship works as predicted.
- No player-facing choice of Bastion beyond the existing discipline command path.

## Evidence

- `docs/assets/ep59-guard-chain/guard-chain.log` (full console output, exit 0).
- `docs/assets/ep59-guard-chain/manifest.json`.
- `tests/play_ep59_guard_chain.gd`.

## Limits

Prepared encounter entry and prepared party positioning; two disposable copies
of the retained profile. The clean exact-head local verifier passed at `f0e1ff6`
(`VERIFY_OK`, `WORKTREE_DIRTY=false`; see
`docs/assets/ep59-verify/receipt.txt`); this live instrument is not part of that
suite and is retained as its own evidence.
